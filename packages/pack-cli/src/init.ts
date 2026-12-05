/**
 * `omp init`: a new pack folder that loads, validates and builds at once
 * (docs/authoring/packs.md). The curriculum is JSON (`src/pack.json`), so
 * people and agents (the MCP server) edit it without touching code; topic
 * folders (`topics/<folder>/`) hold the code, and `src/topics.ts` is written
 * by `omp` from the folders that exist.
 */
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { LocalizedText } from '@openmathesis/core'
import type { AreaDef, SkillDef, TopicDef } from '@openmathesis/pack-sdk'
import { topicFolder } from './scaffold.ts'

const REPO = fileURLToPath(new URL('../../..', import.meta.url))

/** The JSON part of a pack made with `omp init`. */
export interface PackJson {
  id: string
  version: string
  subject: string
  names: LocalizedText
  areas: AreaDef[]
  topics: TopicDef[]
  skills: SkillDef[]
}

export interface InitOptions {
  readonly id: string
  readonly subject: string
  readonly names: LocalizedText
  readonly license?: string
  readonly author?: string
  /** A first-party pack this one extends (its areas and skills can be used), e.g. `math-ch`. */
  readonly extends?: { readonly id: string; readonly version: string }
}

const INDEX = `/**
 * The pack (made with omp init). Curriculum: pack.json; content: the topic
 * folders, listed in topics.ts (written by omp, do not edit).
 */
import { definePack, mergeMessages, type PackDef } from '@openmathesis/pack-sdk'
import data from './pack.json' with { type: 'json' }
import { CONTENT } from './topics.ts'

const json = data as unknown as Pick<
  PackDef,
  'id' | 'version' | 'subject' | 'names' | 'areas' | 'topics' | 'skills'
>

export default definePack({
  ...json,
  kind: 'content',
  generators: CONTENT.flatMap((c) => c.generators),
  lessons: CONTENT.flatMap((c) => c.lessons),
  summaries: CONTENT.flatMap((c) => (c.summary ? [c.summary] : [])),
  uses: CONTENT.flatMap((c) => c.uses ?? []),
  messages: mergeMessages(...CONTENT.map((c) => c.messages)),
})
`

const README = (o: InitOptions) => `# ${o.names['de-CH'] ?? o.names.en ?? o.id}

An OpenMathesis content pack (made with \`omp init\`).

1. Add areas, topics and skills to \`src/pack.json\`.
2. Write each topic's theory note first: \`topics/<folder>/theory.md\`
   (format: docs/authoring/theory-template.md in the OpenMathesis repository).
3. \`omp scaffold <this folder> <topic id>\` writes the topic's code files; fill in every TODO.
4. \`omp validate <this folder> --third-party\` until there are no errors.
5. \`omp pack build <this folder>\` writes the pack file to load in the app
   (Settings → Packs → "Paket laden").

Guide: docs/authoring/packs.md.
`

/** Writes `src/topics.ts`: one import per topic folder that has a `content.ts`. */
export function writeTopicIndex(dir: string): string[] {
  const topics = join(dir, 'topics')
  const folders = existsSync(topics)
    ? readdirSync(topics, { withFileTypes: true })
        .filter((e) => e.isDirectory() && existsSync(join(topics, e.name, 'content.ts')))
        .map((e) => e.name)
        .sort()
    : []
  const name = (f: string) => `t_${f.replace(/[^a-z0-9]/gi, '_')}`
  const lines = [
    '// Written by omp (init, scaffold): the topic folders with content. Do not edit.',
    "import type { TopicContent } from '@openmathesis/pack-sdk'",
    ...folders.map((f) => `import { content as ${name(f)} } from '../topics/${f}/content.ts'`),
    '',
    `export const CONTENT: readonly TopicContent[] = [${folders.map(name).join(', ')}]`,
    '',
  ]
  writeFileSync(join(dir, 'src', 'topics.ts'), lines.join('\n'))
  return folders
}

/** True for a folder made with `omp init` (the curriculum is JSON). */
export const isInitPack = (dir: string): boolean => existsSync(join(dir, 'src', 'pack.json'))

export function readPackJson(dir: string): PackJson {
  return JSON.parse(readFileSync(join(dir, 'src', 'pack.json'), 'utf8')) as PackJson
}

export function writePackJson(dir: string, json: PackJson): void {
  writeFileSync(join(dir, 'src', 'pack.json'), `${JSON.stringify(json, null, 2)}\n`)
}

/** True if `@openmathesis/pack-sdk` resolves from the folder (a node_modules on the way up has it). */
export function sdkResolvable(dir: string): boolean {
  let d = resolve(dir)
  for (;;) {
    if (existsSync(join(d, 'node_modules', '@openmathesis', 'pack-sdk'))) return true
    const up = dirname(d)
    if (up === d) return false
    d = up
  }
}

/** Links the SDK into the folder unless it already resolves (see `linkSdk`). */
export function ensureSdk(dir: string): void {
  if (existsSync(join(dir, 'package.json')) && !sdkResolvable(dir)) linkSdk(dir)
}

/**
 * Makes the SDK resolvable from a folder outside the workspace packages: links
 * `node_modules/@openmathesis/{core,pack-sdk}` to the packages here.
 */
export function linkSdk(dir: string): void {
  const scope = join(dir, 'node_modules', '@openmathesis')
  mkdirSync(scope, { recursive: true })
  for (const name of ['core', 'pack-sdk']) {
    const link = join(scope, name)
    if (!existsSync(link)) symlinkSync(join(REPO, 'packages', name), link, 'dir')
  }
}

/** Creates the pack folder. Refuses a folder that already has a package.json. */
export function initPack(dir: string, o: InitOptions): string[] {
  if (!/^[a-z][a-z0-9-]{1,39}$/.test(o.id))
    throw new Error('id: lowercase letters, digits and hyphens, 2–40 characters')
  if (existsSync(join(dir, 'package.json'))) throw new Error(`${dir} already has a package.json`)
  mkdirSync(join(dir, 'src'), { recursive: true })
  mkdirSync(join(dir, 'topics'), { recursive: true })
  const pkg = {
    name: `openmathesis-pack-${o.id}`,
    version: '0.1.0',
    private: true,
    license: o.license ?? 'CC0-1.0',
    ...(o.author ? { author: o.author } : {}),
    type: 'module',
    exports: { '.': './src/index.ts' },
    openmathesis: { requires: o.extends ? [o.extends] : [] },
  }
  writeFileSync(join(dir, 'package.json'), `${JSON.stringify(pkg, null, 2)}\n`)
  writePackJson(dir, {
    id: o.id,
    version: '0.1.0',
    subject: o.subject,
    names: o.names,
    areas: [],
    topics: [],
    skills: [],
  })
  writeFileSync(join(dir, 'src', 'index.ts'), INDEX)
  writeFileSync(join(dir, 'README.md'), README(o))
  writeTopicIndex(dir)
  ensureSdk(dir)
  return ['package.json', 'src/pack.json', 'src/index.ts', 'src/topics.ts', 'README.md']
}

/** The folder a topic's files go to. */
export const topicDir = (dir: string, topic: string): string =>
  join(dir, 'topics', topicFolder(topic))
