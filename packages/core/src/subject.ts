import type { Locale } from './locale.ts'
import type { LocalizedText } from './text.ts'

/** A school year as used inside the app: 1–9 for compulsory school, higher later (PLAN.md 7.2). */
export type SchoolYear = number

export const FIRST_SCHOOL_YEAR = 1
export const LAST_SCHOOL_YEAR = 9

export type SubjectGroup =
  'language' | 'mathematics' | 'nature-society' | 'arts' | 'sport' | 'media' | 'career'

/** A school subject, shown as a coloured tile on the home screen (PLAN.md 7.1). */
export interface SubjectDef {
  /** Stable id, e.g. `math`, `german`. */
  readonly id: string
  /** Lehrplan 21 abbreviation, e.g. `MA`, `D`, `NMG`. */
  readonly code: string
  readonly names: LocalizedText
  /** Tile colour, `#rrggbb`. Text on it must reach 4.5:1 contrast (checked by tests). */
  readonly color: string
  /** Icon key; the app maps it to an icon component. */
  readonly icon: string
  readonly group: SubjectGroup
  /** School years in which the subject is shown, inclusive. */
  readonly years: readonly [SchoolYear, SchoolYear]
  /** For language subjects: the locale this subject teaches. */
  readonly languageOf?: Locale
  /** First school year in which this language is shown when it is not the school language. */
  readonly foreignFromYear?: SchoolYear
}

/** A large part of a subject, e.g. the three Lehrplan 21 areas of mathematics. */
export interface AreaDef {
  readonly id: string
  /** Lehrplan 21 code, e.g. `MA.1`. */
  readonly code: string
  readonly names: LocalizedText
  readonly icon: string
}

/**
 * Subjects to show for a student, in display order: the school language first,
 * then mathematics, then the other subjects in their given order. Without a
 * school year every subject is shown.
 */
export function subjectsForStudent(
  subjects: readonly SubjectDef[],
  locale: Locale,
  schoolYear?: SchoolYear,
): SubjectDef[] {
  const isSchoolLanguage = (s: SubjectDef) => s.languageOf === locale
  const visible = subjects.filter((s) => {
    if (schoolYear === undefined) return true
    const [from, to] = s.years
    if (schoolYear < from || schoolYear > to) return false
    if (s.languageOf && !isSchoolLanguage(s) && s.foreignFromYear !== undefined) {
      return schoolYear >= s.foreignFromYear
    }
    return true
  })
  const rank = (s: SubjectDef) => (isSchoolLanguage(s) ? 0 : s.group === 'mathematics' ? 1 : 2)
  return visible
    .map((s, index) => ({ s, index }))
    .sort((a, b) => rank(a.s) - rank(b.s) || a.index - b.index)
    .map(({ s }) => s)
}
