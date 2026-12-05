/**
 * Loading a pack from its folder: the module named by `exports["."]` in its
 * package.json (default `src/index.ts`), and the theory notes under `topics/`.
 * Node runs the TypeScript sources directly (type stripping).
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import type { PackDef } from '@openmathesis/pack-sdk'
import { ensureSdk } from './init.ts'

function isPack(value: unknown): value is PackDef {
  return (
    typeof value === 'object' &&
    value !== null &&
    (value as { kind?: unknown }).kind === 'content' &&
    Array.isArray((value as { generators?: unknown }).generators)
  )
}

export function entryOf(dir: string): string {
  const manifest = join(dir, 'package.json')
  if (existsSync(manifest)) {
    const json = JSON.parse(readFileSync(manifest, 'utf8')) as { exports?: unknown }
    const exp = json.exports
    const main = typeof exp === 'string' ? exp : (exp as Record<string, unknown> | undefined)?.['.']
    if (typeof main === 'string') return join(dir, main)
  }
  return join(dir, 'src/index.ts')
}

/** The pack exported by the folder's entry module: the default export, or the one named export that is a pack. */
export async function loadPack(dir: string): Promise<PackDef> {
  ensureSdk(dir)
  const entry = resolve(entryOf(dir))
  const module = (await import(pathToFileURL(entry).href)) as Record<string, unknown>
  if (isPack(module['default'])) return module['default']
  const packs = Object.values(module).filter(isPack)
  if (packs.length !== 1) {
    throw new Error(`${entry} must export exactly one content pack (found ${packs.length})`)
  }
  return packs[0]!
}

/** Theory notes by folder name: `topics/<folder>/theory.md`. */
export function loadTheoryNotes(dir: string): Map<string, string> {
  const notes = new Map<string, string>()
  const topics = join(dir, 'topics')
  if (!existsSync(topics)) return notes
  for (const entry of readdirSync(topics, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const file = join(topics, entry.name, 'theory.md')
    if (existsSync(file)) notes.set(entry.name, readFileSync(file, 'utf8'))
  }
  return notes
}
