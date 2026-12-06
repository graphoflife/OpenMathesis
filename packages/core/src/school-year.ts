import type { Locale } from './locale.ts'
import { FREE_YEAR, LAST_COMPULSORY_YEAR, LAST_GYMNASIUM_YEAR, type SchoolYear } from './subject.ts'

const FREE_LABEL: Record<Locale, string> = {
  'de-CH': 'Ohne Klasse',
  'fr-CH': 'Sans degré',
  'it-CH': 'Senza classe',
  en: 'No school year',
  rm: 'Senza classa',
}

/** Years after compulsory school: Gymnasium (10–13) and university semesters (14–15). */
function upperLabel(year: SchoolYear, locale: Locale): string {
  if (year > LAST_GYMNASIUM_YEAR) {
    const semester = year - LAST_GYMNASIUM_YEAR
    switch (locale) {
      case 'de-CH':
        return `Uni, ${semester}. Semester`
      case 'fr-CH':
        return `Uni, ${semester === 1 ? '1er' : `${semester}e`} semestre`
      case 'it-CH':
        return `Uni, ${semester}° semestre`
      case 'rm':
        return `Uni, ${semester}. semester`
      case 'en':
        return `University, semester ${semester}`
    }
  }
  const gym = year - LAST_COMPULSORY_YEAR
  switch (locale) {
    case 'de-CH':
      return `${year}. Schuljahr`
    case 'fr-CH':
      return `${gym === 1 ? '1re' : `${gym}e`} gymnase`
    case 'it-CH':
      return `${gym}ª liceo`
    case 'rm':
      return `${year}. onn da scola`
    case 'en':
      return `Year ${year}`
  }
}

/**
 * How a school year is named. Inside the app year 1 is the first year of
 * Primarschule (after two years of Kindergarten); 10–15 follow compulsory
 * school (Gymnasium, then a first university year). The
 * regions count differently: Romandie counts from the first Kindergarten year
 * (HarmoS: year 1 = "3H"), Ticino has five years of scuola elementare and four
 * of scuola media. See docs/curriculum-notes.md section 6.
 *
 * For now the naming follows the language; a separate curriculum setting
 * (LP21 / PER / Ticino) comes with the curriculum mappings.
 */
export function schoolYearLabel(year: SchoolYear, locale: Locale): string {
  if (year === FREE_YEAR) return FREE_LABEL[locale]
  if (year > LAST_COMPULSORY_YEAR) return upperLabel(year, locale)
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

/**
 * Lehrplan 21 cycle of a school year: 1 (years 1–2), 2 (3–6), 3 (7–9); none
 * without a year or after compulsory school.
 */
export function cycleOf(year: SchoolYear): 1 | 2 | 3 | undefined {
  if (year === FREE_YEAR || year > LAST_COMPULSORY_YEAR) return undefined
  if (year <= 2) return 1
  if (year <= 6) return 2
  return 3
}
