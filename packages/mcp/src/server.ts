/**
 * The OpenMathesis MCP server (PLAN.md section 13; docs/architecture/mcp.md):
 * a thin wrapper over `omp` so an AI agent can write a content pack or a
 * theme, check its own work and build the file a teacher loads onto the
 * students' devices.
 *
 * Every folder an agent names is resolved inside the server's root (the
 * folder it was started in, or `--root`); nothing outside it is read or written.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Worker } from 'node:worker_threads'
import type { JobResult } from './jobs.ts'
import { LOCALES, type Locale } from '@openmathesis/core'
import {
  buildTheme,
  initPack,
  loadBasePacks,
  loadPack,
  loadTheoryNotes,
  parseTheoryNote,
  readPackJson,
  topicDir,
  writePackJson,
} from '@openmathesis/pack-cli'
import { THEME_LICENSES, TOPIC_ICONS } from '@openmathesis/pack-sdk'
import { McpServer, ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js'
import { z } from 'zod'

const REPO = fileURLToPath(new URL('../../..', import.meta.url))
const MATH = join(REPO, 'packs/math-ch')

/** Documents the agent can read, by resource name. */
const DOCS: Readonly<Record<string, { file: string; title: string }>> = {
  'guide-packs': { file: 'docs/authoring/packs.md', title: 'Writing a content pack (start here)' },
  'guide-themes': { file: 'docs/authoring/themes.md', title: 'Making a theme' },
  'spec-pack-format': { file: 'docs/specs/pack-format.md', title: 'The pack file format' },
  'spec-theme-pack': { file: 'docs/specs/theme-pack.md', title: 'The theme pack format' },
  'spec-problem-contract': {
    file: 'docs/specs/problem-contract.md',
    title: 'Generators, prompts, steps, messages, lessons',
  },
  'spec-answers': { file: 'docs/specs/answers.md', title: 'Answer kinds and how they are checked' },
  'theory-template': {
    file: 'docs/authoring/theory-template.md',
    title: 'The format of a theory note (write it first)',
  },
  'scene-catalog': { file: 'docs/authoring/scene-catalog.md', title: 'Pictures a pack can use' },
  'young-learners': {
    file: 'docs/authoring/young-learners.md',
    title: 'Hints and feedback for years 1–2',
  },
  'content-pipeline': {
    file: 'docs/authoring/content-pipeline.md',
    title: 'Building a topic in four short runs',
  },
}

/** A complete topic of the mathematics pack, as an example to copy from. */
const EXAMPLE_TOPIC = 'topics/frac-add-sub'

/** Runs a job of jobs.ts in a fresh worker thread (see there). */
function runJob(job: string, args: Record<string, unknown>) {
  return new Promise<ReturnType<typeof text>>((done) => {
    const worker = new Worker(new URL('./worker.ts', import.meta.url), {
      workerData: { job, args },
    })
    worker.once('message', (r: JobResult) => done(r.isError ? fail(r.text) : text(r.text)))
    worker.once('error', (e: Error) => done(fail(e.message)))
    worker.once('exit', (code) => {
      if (code !== 0) done(fail(`the job stopped (exit code ${code})`))
    })
  })
}

const text = (t: string) => ({ content: [{ type: 'text' as const, text: t }] })
const fail = (t: string) => ({ content: [{ type: 'text' as const, text: t }], isError: true })

const Localized = z
  .object(
    Object.fromEntries(LOCALES.map((l) => [l, z.string().min(1)])) as Record<Locale, z.ZodString>,
  )
  .describe('The same text in de-CH, fr-CH, it-CH, en and rm (Swiss spelling: never ß)')

const TOPIC_FILES = ['generators.ts', 'messages.ts', 'lessons.ts', 'summary.ts', 'uses.ts'] as const

export interface ServerOptions {
  /** Folder the agent works in; every path is resolved inside it. */
  readonly root: string
}

export function createServer(options: ServerOptions): McpServer {
  const root = resolve(options.root)
  const inRoot = (path: string): string => {
    const full = resolve(root, path)
    const rel = relative(root, full)
    if (rel.startsWith('..') || resolve(root, rel) !== full)
      throw new Error(`${path} is outside the working folder ${root}`)
    return full
  }
  const guard =
    <A>(f: (args: A) => Promise<ReturnType<typeof text>> | ReturnType<typeof text>) =>
    async (args: A) => {
      try {
        return await f(args)
      } catch (e) {
        return fail(e instanceof Error ? e.message : String(e))
      }
    }

  const server = new McpServer({ name: 'openmathesis', version: '1.0.0' })

  // Resources -----------------------------------------------------------------------

  for (const [name, doc] of Object.entries(DOCS)) {
    server.registerResource(
      name,
      `omp://docs/${name}`,
      { title: doc.title, mimeType: 'text/markdown' },
      (uri) => ({
        contents: [{ uri: uri.href, text: readFileSync(join(REPO, doc.file), 'utf8') }],
      }),
    )
  }
  server.registerResource(
    'math-skills',
    'omp://math/skills',
    {
      title: 'The mathematics skill graph (areas, topics, skills with years and prerequisites)',
      mimeType: 'application/json',
    },
    async (uri) => {
      const math = await loadPack(MATH)
      const graph = {
        pack: { id: math.id, version: math.version },
        areas: math.areas.map((a) => ({ id: a.id, code: a.code, name: a.names.en })),
        topics: math.topics.map((t) => ({
          id: t.id,
          area: t.area,
          name: t.names.en,
          years: t.years,
          skills: t.skills,
        })),
        skills: math.skills.map((s) => ({
          id: s.id,
          name: s.names.en,
          year: s.year,
          tier: s.tier,
          kind: s.kind,
          prerequisites: s.prerequisites,
          generators: math.generators.filter((g) => g.skill === s.id).map((g) => g.id),
        })),
      }
      return { contents: [{ uri: uri.href, text: JSON.stringify(graph, null, 1) }] }
    },
  )
  server.registerResource(
    'math-theory',
    new ResourceTemplate('omp://math/theory/{folder}', {
      list: () => ({
        resources: [...loadTheoryNotes(MATH).keys()].map((folder) => ({
          uri: `omp://math/theory/${folder}`,
          name: `theory ${folder}`,
          mimeType: 'text/markdown',
        })),
      }),
    }),
    { title: 'Theory notes of the mathematics pack', mimeType: 'text/markdown' },
    (uri, { folder }) => {
      const note = loadTheoryNotes(MATH).get(String(folder))
      if (!note) throw new Error(`no theory note ${String(folder)}`)
      return { contents: [{ uri: uri.href, text: note }] }
    },
  )
  server.registerResource(
    'example-topic',
    'omp://examples/topic',
    {
      title: 'A complete topic folder of the mathematics pack (fractions), to copy from',
      mimeType: 'text/plain',
    },
    (uri) => {
      const dir = join(MATH, EXAMPLE_TOPIC)
      const parts = ['theory.md', ...TOPIC_FILES, 'content.ts']
        .filter((f) => existsSync(join(dir, f)))
        .map((f) => `===== ${EXAMPLE_TOPIC}/${f} =====\n${readFileSync(join(dir, f), 'utf8')}`)
      return { contents: [{ uri: uri.href, text: parts.join('\n\n') }] }
    },
  )
  server.registerResource(
    'example-theme',
    'omp://examples/theme-tennis',
    { title: 'A complete theme folder (tennis), to copy from', mimeType: 'text/plain' },
    (uri) => {
      const dir = join(REPO, 'docs/examples/theme-tennis')
      const parts = ['theme.json', 'ball.svg', 'racket.svg', 'cup.svg', 'court.svg'].map(
        (f) => `===== ${f} =====\n${readFileSync(join(dir, f), 'utf8')}`,
      )
      return { contents: [{ uri: uri.href, text: parts.join('\n\n') }] }
    },
  )
  server.registerResource(
    'lists',
    'omp://lists',
    { title: 'Allowed values: topic icons, licences, locales', mimeType: 'application/json' },
    (uri) => ({
      contents: [
        {
          uri: uri.href,
          text: JSON.stringify(
            { topicIcons: TOPIC_ICONS, themeLicenses: THEME_LICENSES, locales: LOCALES },
            null,
            1,
          ),
        },
      ],
    }),
  )

  // Tools: the pack ------------------------------------------------------------------

  server.registerTool(
    'create_pack',
    {
      title: 'Create a pack folder',
      description:
        'Creates a new content pack folder (like `omp init`). Use extends "math-ch" for a ' +
        'mathematics chapter: its areas and skills can then be used as areas and prerequisites.',
      inputSchema: {
        dir: z.string().describe('Folder to create, relative to the working folder'),
        id: z.string().regex(/^[a-z][a-z0-9-]{1,39}$/),
        names: Localized,
        subject: z.string().default('math'),
        extends: z.enum(['math-ch']).optional(),
        license: z.enum(['CC0-1.0', 'CC-BY-4.0', 'MIT', 'Apache-2.0']).default('CC0-1.0'),
        author: z.string().optional(),
      },
    },
    guard(async (a) => {
      const dir = inRoot(a.dir)
      const base = a.extends
        ? (
            await loadBasePacks(dir, {
              license: '',
              requires: [{ id: a.extends, version: '0.0.0' }],
            })
          )[0]
        : undefined
      const files = initPack(dir, {
        id: a.id,
        subject: a.subject,
        names: a.names,
        license: a.license,
        ...(a.author ? { author: a.author } : {}),
        ...(base ? { extends: { id: base.id, version: base.version } } : {}),
      })
      return text(
        `Created ${files.join(', ')} in ${a.dir}. Next: add_topic, then write_theory for it, ` +
          'then add_skill, scaffold_topic and the write_* tools. Read omp://docs/guide-packs first.',
      )
    }),
  )

  server.registerTool(
    'add_area',
    {
      title: 'Add an area',
      description:
        'Adds an area (a large part of a subject, an LP21 area) to the pack. Not needed when extending math-ch.',
      inputSchema: {
        dir: z.string(),
        id: z.string().regex(/^[a-z][a-z0-9-]*$/),
        code: z.string().describe('LP21 code, e.g. "MA.1"'),
        icon: z.string().default('area-numbers'),
        names: Localized,
      },
    },
    guard((a) => {
      const dir = inRoot(a.dir)
      const json = readPackJson(dir)
      if (json.areas.some((x) => x.id === a.id)) throw new Error(`area ${a.id} exists`)
      json.areas.push({ id: a.id, code: a.code, icon: a.icon, names: a.names })
      writePackJson(dir, json)
      return text(`Added area ${a.id}.`)
    }),
  )

  server.registerTool(
    'add_topic',
    {
      title: 'Add a topic',
      description:
        'Adds a topic (a unit a teacher would name, 2–8 skills) to src/pack.json. Write its ' +
        'theory note next (write_theory), before any code.',
      inputSchema: {
        dir: z.string(),
        id: z.string().regex(/^[a-z][a-z0-9]*(\.[a-z0-9]+(-[a-z0-9]+)*)+$/),
        area: z.string().describe('An area of this pack or of math-ch (numbers, shapes, measures)'),
        names: Localized,
        icon: z.enum(TOPIC_ICONS),
        years: z.tuple([z.number(), z.number()]),
        lp21: z.array(z.string()).optional(),
      },
    },
    guard((a) => {
      const dir = inRoot(a.dir)
      const json = readPackJson(dir)
      if (json.topics.some((t) => t.id === a.id)) throw new Error(`topic ${a.id} exists`)
      json.topics.push({
        id: a.id,
        area: a.area,
        names: a.names,
        icon: a.icon,
        years: a.years,
        skills: [],
        ...(a.lp21 ? { lp21: a.lp21 } : {}),
      })
      writePackJson(dir, json)
      return text(`Added topic ${a.id}. Next: write_theory (${topicDir('', a.id)}/theory.md).`)
    }),
  )

  server.registerTool(
    'add_skill',
    {
      title: 'Add a skill',
      description:
        'Adds a skill to a topic. The index is assigned automatically. Prerequisites may be ' +
        'skills of this pack or of math-ch (see omp://math/skills).',
      inputSchema: {
        dir: z.string(),
        id: z.string().regex(/^[a-z][a-z0-9]*(\.[a-z0-9]+(-[a-z0-9]+)*)+$/),
        topic: z.string(),
        names: Localized,
        year: z.number().min(1).max(13.9),
        tier: z.enum(['basic', 'extended']),
        kind: z.enum(['concept', 'procedure', 'fact']),
        prerequisites: z.array(z.string()).default([]),
        lp21: z.array(z.string()).optional(),
      },
    },
    guard((a) => {
      const dir = inRoot(a.dir)
      const json = readPackJson(dir)
      const topic = json.topics.find((t) => t.id === a.topic)
      if (!topic) throw new Error(`unknown topic ${a.topic}; add_topic first`)
      if (json.skills.some((s) => s.id === a.id)) throw new Error(`skill ${a.id} exists`)
      const index = json.skills.reduce((m, s) => Math.max(m, s.index + 1), 0)
      json.skills.push({
        id: a.id,
        index,
        topic: a.topic,
        names: a.names,
        year: a.year,
        tier: a.tier,
        kind: a.kind,
        prerequisites: a.prerequisites,
        ...(a.lp21 ? { lp21: a.lp21 } : {}),
      })
      json.topics = json.topics.map((t) =>
        t.id === a.topic ? { ...t, skills: [...t.skills, a.id] } : t,
      )
      writePackJson(dir, json)
      return text(`Added skill ${a.id} (index ${index}) to ${a.topic}.`)
    }),
  )

  server.registerTool(
    'write_theory',
    {
      title: 'Write a theory note',
      description:
        "Writes the topic's theory note (topics/<folder>/theory.md) in the format of " +
        'omp://docs/theory-template, and reports format problems. Write it before the code.',
      inputSchema: { dir: z.string(), topic: z.string(), markdown: z.string() },
    },
    guard((a) => {
      const folder = topicDir(inRoot(a.dir), a.topic)
      mkdirSync(folder, { recursive: true })
      writeFileSync(join(folder, 'theory.md'), a.markdown)
      const note = parseTheoryNote(a.markdown)
      return text(
        note.problems.length
          ? `Written, with problems:\n${note.problems.join('\n')}`
          : `Written ${basename(folder)}/theory.md (${note.tags.length} misconception tags).`,
      )
    }),
  )

  server.registerTool(
    'scaffold_topic',
    {
      title: 'Write the skeleton of a topic',
      description:
        "Writes the topic's code files (generators, messages, lessons, summary, uses) as a " +
        'skeleton that loads; every placeholder starts with TODO and fails validation until ' +
        'replaced. Needs the topic, its skills and its theory note. Returns the files.',
      inputSchema: { dir: z.string(), topic: z.string() },
    },
    guard((a) => runJob('scaffold', { ...a, dir: inRoot(a.dir), root })),
  )

  const writeTopicFile = (file: (typeof TOPIC_FILES)[number], what: string) =>
    server.registerTool(
      `write_${file.replace('.ts', '').replace(/s$/, '')}`,
      {
        title: `Write ${file}`,
        description: `Replaces topics/<folder>/${file} of a topic (${what}). TypeScript using only @openmathesis/core and @openmathesis/pack-sdk.`,
        inputSchema: { dir: z.string(), topic: z.string(), source: z.string() },
      },
      guard((a) => {
        const folder = topicDir(inRoot(a.dir), a.topic)
        if (!existsSync(join(folder, 'content.ts'))) throw new Error('scaffold_topic first')
        if (/\bimport\b[^;]*from\s+['"](?!@openmathesis\/(core|pack-sdk)['"]|\.\/)/.test(a.source))
          throw new Error(
            'only @openmathesis/core, @openmathesis/pack-sdk and ./ files may be imported',
          )
        writeFileSync(join(folder, file), a.source)
        return text(
          `Wrote ${basename(folder)}/${file}. Check it with validate_pack (topic ${a.topic}).`,
        )
      }),
    )
  writeTopicFile('generators.ts', 'the generators: generate, answer, bugs, render, explain, hints')
  writeTopicFile('messages.ts', 'every text in five languages')
  writeTopicFile('lessons.ts', 'the lessons, at least one per skill')
  writeTopicFile('summary.ts', 'the theory to look at')
  writeTopicFile('uses.ts', 'the "Wozu?" cards')

  server.registerTool(
    'read_file',
    {
      title: 'Read a file of a pack',
      description: 'Reads a text file inside the working folder (to review your own work).',
      inputSchema: { path: z.string() },
    },
    guard((a) => text(readFileSync(inRoot(a.path), 'utf8'))),
  )

  server.registerTool(
    'validate_pack',
    {
      title: 'Validate a pack',
      description:
        'Runs the validator (omp validate): structure, every generator for many seeds in five ' +
        'languages, answers, mistakes, steps, texts, lessons, theory notes. Fix every ERROR.',
      inputSchema: {
        dir: z.string(),
        topic: z.string().optional(),
        seeds: z.number().int().min(1).max(500).default(50),
        sandbox: z
          .boolean()
          .default(false)
          .describe('Run the generators in the sandbox, as on a device'),
      },
    },
    guard((a) => runJob('validate', { ...a, dir: inRoot(a.dir), root })),
  )

  server.registerTool(
    'sample_problems',
    {
      title: 'Sample problems',
      description:
        'Shows generated problems as a student would get them: prompt, spoken text, pictures, ' +
        'answer, typical mistakes with feedback, hints and the steps. Read them critically.',
      inputSchema: {
        dir: z.string(),
        generator: z.string(),
        levels: z.array(z.number().int()).optional(),
        count: z.number().int().min(1).max(10).default(3),
        locale: z.enum([...LOCALES, 'all']).default('de-CH'),
      },
    },
    guard((a) => runJob('sample', { ...a, dir: inRoot(a.dir), root })),
  )

  server.registerTool(
    'render_preview',
    {
      title: 'Preview one problem as data',
      description:
        'The exact prompt (with scenes), answer spec, mistakes and steps of one instance as JSON, ' +
        'the way the app receives them.',
      inputSchema: {
        dir: z.string(),
        generator: z.string(),
        level: z.number().int().default(0),
        seed: z.string().default('preview'),
        locale: z.enum(LOCALES).default('de-CH'),
      },
    },
    guard((a) => runJob('preview', { ...a, dir: inRoot(a.dir), root })),
  )

  server.registerTool(
    'build_pack',
    {
      title: 'Build the pack file',
      description:
        'Builds <id>-<version>.ompack in the pack folder, checks its structure and runs every ' +
        'generator in the sandbox. This file is what a teacher loads in the app.',
      inputSchema: {
        dir: z.string(),
        pregen: z
          .number()
          .int()
          .min(1)
          .max(200)
          .optional()
          .describe('Also pre-generate instances per level'),
      },
    },
    guard((a) => runJob('build', { ...a, dir: inRoot(a.dir), root })),
  )

  // Tools: themes -------------------------------------------------------------------

  server.registerTool(
    'create_theme',
    {
      title: 'Create or update a theme',
      description:
        'Writes a theme folder (theme.json and SVG pictures), validates it (contrast, licence, ' +
        'SVG) and builds <id>.theme.json when there are no errors. Format: omp://docs/spec-theme-pack.',
      inputSchema: {
        dir: z.string(),
        theme: z.record(z.string(), z.unknown()).describe('theme.json without "files"'),
        svgs: z.record(z.string(), z.string()).default({}).describe('file name → SVG text'),
      },
    },
    guard((a) => {
      const dir = inRoot(a.dir)
      mkdirSync(dir, { recursive: true })
      writeFileSync(join(dir, 'theme.json'), `${JSON.stringify(a.theme, null, 2)}\n`)
      for (const [name, svg] of Object.entries(a.svgs)) {
        if (basename(name) !== name || !name.endsWith('.svg'))
          throw new Error(`bad file name ${name}`)
        writeFileSync(join(dir, name), svg)
      }
      const { report, json } = buildTheme(dir)
      const lines = report.issues.map(
        (i) =>
          `${i.level === 'error' ? 'ERROR' : 'warn '} ${i.code}${i.where ? ` (${i.where})` : ''}: ${i.message}`,
      )
      if (!json) return fail(['Not built:', ...lines].join('\n'))
      const id = (report.theme as { id: string }).id
      const out = join(dir, `${id}.theme.json`)
      writeFileSync(out, json)
      return text([`Built ${relative(root, out)}.`, ...lines].join('\n'))
    }),
  )

  // Prompts -------------------------------------------------------------------------

  server.registerPrompt(
    'new-chapter',
    {
      title: 'A new mathematics chapter',
      description: 'Write a chapter (one topic with its skills) as a pack that extends math-ch',
      argsSchema: {
        subject: z.string().describe('What the chapter is about, e.g. "Rechnen mit Zeitspannen"'),
        years: z.string().describe('School years, e.g. "4–5"'),
        dir: z.string().describe('Folder for the pack'),
      },
    },
    (a) => ({
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: [
              `Write an OpenMathesis content pack in the folder "${a.dir}" with one new mathematics topic: ${a.subject}, for school years ${a.years}.`,
              'Work in this order, and do not skip a step:',
              '1. Read omp://docs/guide-packs, omp://docs/theory-template, omp://docs/spec-problem-contract and omp://examples/topic. Look at omp://math/skills to find prerequisites and to avoid duplicating an existing topic.',
              '2. create_pack with extends "math-ch"; add_topic (area: one of math-ch\'s areas); write_theory — the full theory note — before any code; add_skill for each skill in the note.',
              '3. scaffold_topic, then replace every TODO with write_generator, write_message, write_lesson, write_summary and write_use. Five languages, Swiss spelling (never ß), French spacing rules.',
              '4. validate_pack until there are no errors; sample_problems in de-CH and one other language and read them as a teacher would; fix what reads badly.',
              '5. build_pack. Report the file name and anything you were unsure about.',
            ].join('\n'),
          },
        },
      ],
    }),
  )

  server.registerPrompt(
    'new-theme',
    {
      title: 'A new theme',
      description: 'Make a theme pack "in the style of" something',
      argsSchema: {
        style: z.string().describe('e.g. "a clay tennis court", "autumn forest"'),
        dir: z.string(),
      },
    },
    (a) => ({
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: [
              `Make an OpenMathesis theme "in the style of" ${a.style}, in the folder "${a.dir}".`,
              'Read omp://docs/guide-themes, omp://docs/spec-theme-pack and omp://examples/theme-tennis first.',
              'Draw every picture yourself as simple flat SVG; no logos, characters or copied artwork. Names in five languages. Licence CC0-1.0.',
              'Call create_theme and fix every reported problem (usually contrast) until it builds.',
            ].join('\n'),
          },
        },
      ],
    }),
  )

  return server
}
