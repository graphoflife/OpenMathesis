import { mathOutline, MATH_PACK } from '@openmathesis/pack-math-ch/outline'
import { sek2Outline, SEK2_PACK } from '@openmathesis/pack-math-ch-sek2/outline'
import { nmgOutline, NMG_PACK } from '@openmathesis/pack-nmg-ch/outline'
import { nlOutline, NL_PACK } from '@openmathesis/pack-nl-de/outline'
import { outlineOf, type PackDef, type PackFile, type PackOutline } from '@openmathesis/pack-sdk'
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

/**
 * The built-in content packs in load order (PLAN.md 18 E): their outline (the app starts from it)
 * and their metadata. `learning/packContent.ts` adds the generators in this order, the packs screen
 * refuses these ids for an import; a test checks both against this list.
 */
export const BUILT_IN_PACKS = [
  { outline: mathOutline, meta: MATH_PACK },
  { outline: sek2Outline, meta: SEK2_PACK },
  { outline: nmgOutline, meta: NMG_PACK },
  { outline: nlOutline, meta: NL_PACK },
] as const

export const BUILT_IN_IDS: ReadonlySet<string> = new Set(BUILT_IN_PACKS.map((p) => p.outline.id))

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

/** The imported content packs, whole (learning/packContent.ts adds the built-in pack). */
export function importedContentPacks(): readonly PackDef[] {
  return imported
}

let outlines: readonly PackOutline[] | undefined

/**
 * The outlines of the content packs: the built-in packs' come
 * precomputed (its generators load later), the imported packs' are computed
 * from the packs, which are in memory already.
 */
export function contentOutlines(): readonly PackOutline[] {
  outlines ??= [...BUILT_IN_PACKS.map((p) => p.outline), ...imported.map(outlineOf)]
  return outlines
}

/** The imported packs as listed on the packs screen. */
export function importedPackInfo(): readonly ImportedPackInfo[] {
  return info
}

/** Installed content packs: subject, areas, the language a language pack teaches (built-in and imported). */
export function installedPacks(): readonly {
  id: string
  subject: string
  areas: PackDef['areas']
  language?: PackDef['language']
}[] {
  return [
    ...BUILT_IN_PACKS.map((p) => p.meta),
    ...imported.map((p) => ({
      id: p.id,
      subject: p.subject,
      areas: p.areas,
      ...(p.language ? { language: p.language } : {}),
    })),
  ]
}

/**
 * The voices the installed language packs need, with their subject: the
 * settings say how to install a missing one (docs/architecture/dutch.md 5).
 */
export function neededVoices(): readonly { readonly lang: string; readonly subject: string }[] {
  return installedPacks().flatMap((p) =>
    p.language ? [{ lang: p.language.lang, subject: p.subject }] : [],
  )
}

export { SUBJECTS }

/** A subject is available when at least one installed pack provides content for it. */
export function isSubjectAvailable(subjectId: string): boolean {
  return installedPacks().some((pack) => pack.subject === subjectId)
}
