import type { Locale } from './locale.ts'
import { FREE_YEAR, type SchoolYear } from './subject.ts'

const FREE_LABEL: Record<Locale, string> = {
  'de-CH': 'Ohne Klasse',
  'fr-CH': 'Sans degré',
  'it-CH': 'Senza classe',
  en: 'No school year',
  rm: 'Senza classa',
}

/**
 * How a school year is named. Inside the app a school year is always 1–9
 * (1 = first year of Primarschule, after two years of Kindergarten). The
 * regions count differently: Romandie counts from the first Kindergarten year
 * (HarmoS: year 1 = "3H"), Ticino has five years of scuola elementare and four
 * of scuola media. See docs/curriculum-notes.md section 6.
 *
 * For now the naming follows the language; a separate curriculum setting
 * (LP21 / PER / Ticino) comes with the curriculum mappings.
 */
export function schoolYearLabel(year: SchoolYear, locale: Locale): string {
  if (year === FREE_YEAR) return FREE_LABEL[locale]
  switch (locale) {
    case 'de-CH':
      return `${year}. Klasse`
    case 'fr-CH':
      return `${year + 2}H`
    case 'it-CH':
      return year <= 5 ? `${year}ª elementare` : `${year - 5}ª media`
    case 'rm':
      return `${year}. classa`
    case 'en':
      return `Year ${year}`
  }
}

/** Lehrplan 21 cycle of a school year: 1 (years 1–2), 2 (3–6), 3 (7–9); none without a year. */
export function cycleOf(year: SchoolYear): 1 | 2 | 3 | undefined {
  if (year === FREE_YEAR) return undefined
  if (year <= 2) return 1
  if (year <= 6) return 2
  return 3
}
