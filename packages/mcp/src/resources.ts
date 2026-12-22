/** What an agent can read: guides, specs, the skill graph, theory notes and examples. */
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { LOCALES } from '@openmathesis/core'
import { loadPack, loadTheoryNotes } from '@openmathesis/pack-cli'
import { TOPIC_ICONS } from '@openmathesis/pack-sdk'
import { THEME_LICENSES } from '@openmathesis/pack-sdk/theme'
import { type McpServer, ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js'
import { TOPIC_FILES } from './topic-tools.ts'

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

export function registerResources(server: McpServer): void {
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
}
