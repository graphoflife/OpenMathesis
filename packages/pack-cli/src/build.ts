/**
 * `omp pack build`: a pack folder → one pack file (PLAN.md section 13, spec:
 * docs/specs/pack-format.md). The generators are bundled with the pack SDK's
 * guest dispatcher into one script for the sandbox; lessons, summaries and
 * "Wozu?" cards are rendered for every locale; theory notes are included.
 * Optionally instances are pre-generated for devices that run no pack code.
 */
import { existsSync, readFileSync } from 'node:fs'
import { dirname, isAbsolute, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { compareVersions, packFileOf, type PackDef, type PackFile } from '@openmathesis/pack-sdk'
import { pregenerate } from '@openmathesis/pack-host'
import { LOCALES } from '@openmathesis/core'
import { build } from 'rolldown'
import { entryOf, loadPack, loadTheoryNotes } from './load.ts'

/** First-party packs a third-party pack may build on, by id: their folders in this repository. */
const FIRST_PARTY: Readonly<Record<string, string>> = {
  'math-ch': fileURLToPath(new URL('../../../packs/math-ch', import.meta.url)),
  'math-ch-sek2': fileURLToPath(new URL('../../../packs/math-ch-sek2', import.meta.url)),
}

export interface PackConfig {
  readonly license: string
  readonly author?: string
  /** Packs this one builds on; `path` is a folder (relative to the pack) for packs outside this repository. */
  readonly requires: readonly {
    readonly id: string
    readonly version: string
    readonly path?: string
  }[]
}

/**
 * The pack's settings from its package.json: `license`, `author` and
 * `openmathesis.requires` (`[{ "id": "math-ch", "version": "0.1.0" }]`).
 */
export function readPackConfig(dir: string): PackConfig {
  const file = join(dir, 'package.json')
  const json = existsSync(file)
    ? (JSON.parse(readFileSync(file, 'utf8')) as {
        license?: unknown
        author?: unknown
        openmathesis?: { requires?: unknown }
      })
    : {}
  const author =
    typeof json.author === 'string'
      ? json.author
      : typeof json.author === 'object' && json.author && 'name' in json.author
        ? String(json.author.name)
        : undefined
  const requires = Array.isArray(json.openmathesis?.requires)
    ? (json.openmathesis.requires as PackConfig['requires'])
    : []
  return {
    license: typeof json.license === 'string' ? json.license : 'UNLICENSED',
    ...(author ? { author } : {}),
    requires,
  }
}

/** The packs a pack builds on, loaded from their folders. */
export async function loadBasePacks(dir: string, config = readPackConfig(dir)): Promise<PackDef[]> {
  const packs: PackDef[] = []
  for (const r of config.requires) {
    const folder = r.path ? (isAbsolute(r.path) ? r.path : join(dir, r.path)) : FIRST_PARTY[r.id]
    if (!folder) throw new Error(`requires ${r.id}: unknown pack; give its folder as "path"`)
    const pack = await loadPack(folder)
    if (pack.id !== r.id) throw new Error(`requires ${r.id}: ${folder} holds ${pack.id}`)
    if (compareVersions(pack.version, r.version) < 0)
      throw new Error(`requires ${r.id} ${r.version}, found ${pack.version}`)
    packs.push(pack)
  }
  return packs
}

const SDK = fileURLToPath(import.meta.resolve('@openmathesis/pack-sdk'))

/** A module of message catalogs: `messages.ts` or `messages-<part>.ts`. */
const MESSAGES_MODULE = /[\\/]messages(-[\w-]+)?\.[cm]?[jt]s$/

/**
 * The same module with every export an empty catalog. The pack file carries
 * the messages once, as data; the host passes them into the sandbox
 * (`PackSandbox`), so the script need not carry them a second time.
 */
export function emptyCatalogs(code: string, id: string): string {
  if (/^export\s+(default|\*|\{)/m.test(code))
    throw new Error(`${id}: a messages module may only use "export const" and "export function"`)
  const empty = JSON.stringify(Object.fromEntries(LOCALES.map((l) => [l, {}])))
  const names = [...code.matchAll(/^export\s+(const|function)\s+(\w+)/gm)]
  return names
    .map(([, kind, name]) =>
      kind === 'function'
        ? `export function ${name}() { return '' }`
        : `export const ${name} = ${empty}`,
    )
    .join('\n')
}

/**
 * The generators as one script: the pack's entry module plus the guest
 * dispatcher, which sets `globalThis.__omp`. Minified, no imports left. The
 * pack's own messages modules are left out (`emptyCatalogs`).
 */
export async function bundleGenerators(dir: string): Promise<string> {
  const entry = resolve(entryOf(dir))
  const own = resolve(dir) + sep
  const guest = `
import * as m from ${JSON.stringify(entry)}
import { guestDispatch } from ${JSON.stringify(SDK)}
const isPack = (v) => !!v && v.kind === 'content' && Array.isArray(v.generators)
const pack = isPack(m.default) ? m.default : Object.values(m).find(isPack)
if (!pack) throw new Error('the entry module exports no content pack')
globalThis.__omp = guestDispatch(pack)
`
  const output = await build({
    input: 'omp-guest',
    cwd: dirname(entry),
    platform: 'neutral',
    plugins: [
      {
        name: 'omp-guest',
        resolveId: (id) => (id === 'omp-guest' ? '\0omp-guest' : null),
        load: (id) => (id === '\0omp-guest' ? guest : null),
        transform: (code, id) =>
          id.startsWith(own) && !id.includes(`${sep}node_modules${sep}`) && MESSAGES_MODULE.test(id)
            ? { code: emptyCatalogs(code, id), moduleType: 'js' }
            : null,
      },
    ],
    write: false,
    output: { format: 'iife', minify: true },
  })
  const chunk = output.output.find((o) => o.type === 'chunk')
  if (!chunk || chunk.type !== 'chunk') throw new Error('bundling produced no script')
  return chunk.code
}

export interface BuildOptions {
  /** Pre-generate this many instances per level (devices that run no pack code). */
  readonly pregen?: number
  /** Leave the code out (only with `pregen`). */
  readonly noCode?: boolean
}

/** Builds the pack file for a folder. */
export async function buildPackFile(dir: string, options: BuildOptions = {}): Promise<PackFile> {
  const config = readPackConfig(dir)
  const pack = await loadPack(dir)
  const theory = Object.fromEntries(loadTheoryNotes(dir))
  if (options.noCode && !options.pregen) throw new Error('--no-code needs --pregen')
  const code = options.noCode ? undefined : await bundleGenerators(dir)
  const pregen = options.pregen ? pregenerate(pack, options.pregen) : undefined
  return packFileOf(pack, {
    license: config.license,
    ...(config.author ? { author: config.author } : {}),
    ...(config.requires.length
      ? { requires: config.requires.map((r) => ({ id: r.id, version: r.version })) }
      : {}),
    ...(Object.keys(theory).length ? { theory } : {}),
    ...(code ? { code } : {}),
    ...(pregen ? { pregen } : {}),
  })
}
