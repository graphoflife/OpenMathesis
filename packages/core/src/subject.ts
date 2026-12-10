import type { Locale } from './locale.ts'
import type { LocalizedText } from './text.ts'

/**
 * A school year as used inside the app (PLAN.md 7.2): 1–9 compulsory school,
 * 10–13 Gymnasium, 14–15 the two semesters of a first university year
 * (docs/curriculum-notes.md section 7).
 */
export type SchoolYear = number

export const FIRST_SCHOOL_YEAR = 1
/** Last year of compulsory school (Lehrplan 21, PER, Ticino). */
export const LAST_COMPULSORY_YEAR = 9
/** Last year of the Gymnasium in the longest cantonal track. */
export const LAST_GYMNASIUM_YEAR = 13
export const LAST_SCHOOL_YEAR = 15
/**
 * A profile without a school year ("ohne Klasse", PLAN.md 7.2): the student
 * learns what they want. Every subject and topic, no "later" markers, and the
 * engine calibrates from a wide prior.
 */
export const FREE_YEAR = 0
/** The school years a profile can choose, "ohne Klasse" last. */
export const SCHOOL_YEAR_CHOICES: readonly SchoolYear[] = [
  ...Array.from(
    { length: LAST_SCHOOL_YEAR - FIRST_SCHOOL_YEAR + 1 },
    (_, i) => FIRST_SCHOOL_YEAR + i,
  ),
  FREE_YEAR,
]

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
  /**
   * Level labels shown instead of school years wherever the subject's topics
   * and skills name a year (overview, topic page, skill map). Inside, the
   * engine keeps its year scale; a subject learnt outside school maps its
   * levels onto it, e.g. CEFR A1 = years 3–5 (`subjectYearsLabel`).
   */
  readonly levels?: readonly SubjectLevel[]
  /**
   * Pages and tools the subject offers beside practice: the Rechenblatt (also beside its items) and
   * the page of where the subject is used ("Wo man Mathe braucht", worded for it). Screens ask
   * `hasTool` instead of comparing subject ids.
   */
  readonly tools?: readonly SubjectTool[]
}

export type SubjectTool = 'rechenblatt' | 'uses'

export function hasTool(
  subject: Pick<SubjectDef, 'tools'> | undefined,
  tool: SubjectTool,
): boolean {
  return subject?.tools?.includes(tool) === true
}

/** A level label of a subject and the school years it stands for. */
export interface SubjectLevel {
  /** Shown as it is in every language, e.g. `A1`. */
  readonly label: string
  /** First and last school year of the level, inclusive. */
  readonly years: readonly [SchoolYear, SchoolYear]
}

/** The level label of a school year (decimal years count by their whole year), if the subject has levels. */
export function subjectLevelOf(
  subject: Pick<SubjectDef, 'levels'> | undefined,
  year: number,
): string | undefined {
  const whole = Math.floor(year)
  return subject?.levels?.find((l) => whole >= l.years[0] && whole <= l.years[1])?.label
}

/**
 * The level labels of a range of school years ("A1", "A1–A2"), or undefined
 * when the subject has no levels (the app then names the school years).
 */
export function subjectYearsLabel(
  subject: Pick<SubjectDef, 'levels'> | undefined,
  years: readonly [number, number],
): string | undefined {
  const from = subjectLevelOf(subject, years[0])
  const to = subjectLevelOf(subject, years[1])
  if (from === undefined || to === undefined) return undefined
  return from === to ? from : `${from}–${to}`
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
    if (schoolYear === undefined || schoolYear === FREE_YEAR) return true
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
