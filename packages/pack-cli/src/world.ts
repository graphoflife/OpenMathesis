/**
 * `omp world validate` and `omp world coverage` (docs/specs/world-pack.md):
 * the structural checks of `@openmathesis/world`, and the situations checked
 * like generators by `validatePack` (seeds, answers, bugs, steps, five
 * locales), with the subject packs as the base their skills come from.
 */
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import type { PackDef } from '@openmathesis/pack-sdk'
import {
  validateWorld,
  worldCoverage,
  type WorldIssue,
  type WorldPackDef,
} from '@openmathesis/world'
import { entryOf } from './load.ts'
import { validatePack, type Issue, type ValidateOptions } from './validate.ts'

const isWorld = (x: unknown): x is WorldPackDef =>
  typeof x === 'object' && x !== null && (x as { kind?: unknown }).kind === 'world'

/** The world pack exported by a folder's entry module. */
export async function loadWorld(dir: string): Promise<WorldPackDef> {
  const entry = resolve(entryOf(dir))
  const module = (await import(pathToFileURL(entry).href)) as Record<string, unknown>
  if (isWorld(module['default'])) return module['default']
  const worlds = Object.values(module).filter(isWorld)
  if (worlds.length !== 1) throw new Error(`${entry} must export exactly one world pack`)
  return worlds[0]!
}

/** The situations as a content pack for `validatePack`. */
export function situationPack(world: WorldPackDef, subject: string): PackDef {
  return {
    kind: 'content',
    id: `${world.id}-situations`,
    version: world.version,
    subject,
    names: world.names,
    areas: [],
    topics: [],
    skills: [],
    generators: world.situations,
    lessons: [],
    summaries: [],
    uses: [],
    messages: world.messages,
  }
}

export interface WorldReport {
  readonly structure: readonly WorldIssue[]
  /** The situations' generator checks; "unused message" is left out (quests use the rest). */
  readonly situations: readonly Issue[]
}

export function validateWorldPack(
  world: WorldPackDef,
  subjects: readonly PackDef[],
  options: Omit<ValidateOptions, 'base'> = {},
): WorldReport {
  const structure = validateWorld(world, subjects)
  const report = validatePack(situationPack(world, subjects[0]?.subject ?? 'math'), {
    ...options,
    base: subjects,
  })
  const situations = report.issues.filter(
    (i) =>
      !/unused|never used|no lesson|no summary|no topics|no theory/i.test(
        `${i.where} ${i.message}`,
      ),
  )
  return { structure, situations }
}

export { worldCoverage }
