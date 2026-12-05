import { mathPack, MATH_PACK } from '@openmathesis/pack-math-ch'
import type { PackDef, PackFile } from '@openmathesis/pack-sdk'
import { SUBJECTS } from '@openmathesis/subjects'

/** What the app knows about an imported pack besides its content. */
export interface ImportedPackInfo {
  readonly id: string
  readonly version: string
  readonly names: PackFile['names']
  readonly subject: string
  readonly license: string
  readonly author?: string
  readonly hasCode: boolean
  readonly topics: number
  readonly skills: number
  /** Why it could not be started, if it could not. */
  readonly error?: string
}

const imported: PackDef[] = []
const info: ImportedPackInfo[] = []

/**
 * Registers the imported content packs (PLAN.md section 13). Called once at
 * start, before the app's modules that read the packs are loaded
 * (main.tsx → packs/startup.ts); installing or removing a pack restarts the app.
 */
export function registerImportedPacks(
  packs: readonly PackDef[],
  about: readonly ImportedPackInfo[],
) {
  imported.push(...packs)
  info.push(...about)
}

/** The content packs: the built-in mathematics pack and the imported ones. */
export function contentPacks(): readonly PackDef[] {
  return [mathPack, ...imported]
}

/** The imported packs as listed on the packs screen. */
export function importedPackInfo(): readonly ImportedPackInfo[] {
  return info
}

/** Installed content packs: subject, areas (built-in and imported). */
export function installedPacks(): readonly {
  id: string
  subject: string
  areas: PackDef['areas']
}[] {
  return [MATH_PACK, ...imported.map((p) => ({ id: p.id, subject: p.subject, areas: p.areas }))]
}

export { SUBJECTS }

/** A subject is available when at least one installed pack provides content for it. */
export function isSubjectAvailable(subjectId: string): boolean {
  return installedPacks().some((pack) => pack.subject === subjectId)
}
