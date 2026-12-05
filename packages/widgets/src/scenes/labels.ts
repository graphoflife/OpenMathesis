/**
 * Short words the scene pictures need, in every locale. Longer text
 * alternatives come from describeScene in the pack SDK. Romansh is AI-written
 * and unreviewed (gate G4).
 */
import { formatNumber, NOTATION, rat, type Locale } from '@openmathesis/core'

/** Column heads of the place-value table (Stellenwerttafel), places −6 to 9. */
const PLACE_HEADS: Record<Locale, Record<number, string>> = {
  'de-CH': {
    9: 'Mrd',
    8: 'HM',
    7: 'ZM',
    6: 'M',
    5: 'HT',
    4: 'ZT',
    3: 'T',
    2: 'H',
    1: 'Z',
    0: 'E',
    [-1]: 'z',
    [-2]: 'h',
    [-3]: 't',
    [-4]: 'zt',
    [-5]: 'ht',
    [-6]: 'm',
  },
  'fr-CH': {
    9: 'UMrd',
    8: 'CMio',
    7: 'DMio',
    6: 'UMio',
    5: 'CM',
    4: 'DM',
    3: 'UM',
    2: 'C',
    1: 'D',
    0: 'U',
    [-1]: 'd',
    [-2]: 'c',
    [-3]: 'm',
    [-4]: 'dm',
    [-5]: 'cm',
    [-6]: 'mi',
  },
  'it-CH': {
    9: 'uG',
    8: 'hM',
    7: 'daM',
    6: 'uM',
    5: 'hk',
    4: 'dak',
    3: 'uk',
    2: 'h',
    1: 'da',
    0: 'u',
    [-1]: 'd',
    [-2]: 'c',
    [-3]: 'm',
    [-4]: 'dm',
    [-5]: 'cm',
    [-6]: 'mi',
  },
  en: {
    9: 'B',
    8: 'HM',
    7: 'TM',
    6: 'M',
    5: 'HTh',
    4: 'TTh',
    3: 'Th',
    2: 'H',
    1: 'T',
    0: 'O',
    [-1]: 't',
    [-2]: 'h',
    [-3]: 'th',
    [-4]: 'tth',
    [-5]: 'hth',
    [-6]: 'mth',
  },
  rm: {
    9: 'Mia',
    8: 'TMio',
    7: 'DMio',
    6: 'Mio',
    5: 'TM',
    4: 'DM',
    3: 'M',
    2: 'T',
    1: 'D',
    0: 'U',
    [-1]: 'd',
    [-2]: 't',
    [-3]: 'm',
    [-4]: 'dm',
    [-5]: 'tm',
    [-6]: 'mio',
  },
}

export function placeHead(place: number, locale: Locale): string {
  const value = place >= 0 ? rat(10 ** place) : rat(1, 10 ** -place)
  return PLACE_HEADS[locale][place] ?? formatNumber(value, NOTATION[locale])
}

/** A number as the locale writes it; floats are rounded to thousandths first. */
export function formatValue(value: number, locale: Locale): string {
  return formatNumber(rat(Math.round(value * 1000), 1000), NOTATION[locale])
}

/** An operator as the locale writes it: '·' and ':' become × and ÷ in English. */
export function operator(op: string, locale: Locale): string {
  if (op === '·') return NOTATION[locale].times
  if (op === ':') return NOTATION[locale].divide
  return op
}

/** Franc and Rappen on coins and notes. */
export const CURRENCY: Record<Locale, { franc: string; rappen: string }> = {
  'de-CH': { franc: 'Fr.', rappen: 'Rp.' },
  'fr-CH': { franc: 'fr.', rappen: 'ct.' },
  'it-CH': { franc: 'fr.', rappen: 'ct.' },
  en: { franc: 'Fr.', rappen: 'Rp.' },
  rm: { franc: 'fr.', rappen: 'rp.' },
}

/** The two sides of a coin: heads (0) and tails (1). */
export const COIN_SIDES: Record<Locale, [string, string]> = {
  'de-CH': ['Kopf', 'Zahl'],
  'fr-CH': ['face', 'pile'],
  'it-CH': ['testa', 'croce'],
  en: ['heads', 'tails'],
  rm: ['chau', 'cifra'],
}

/**
 * A round step for an axis: 1, 2, 2.5 or 5 times a power of ten, about `top / 5`. With `whole`
 * (counts), never 2.5 and never below 1.
 */
export function niceStep(top: number, whole = false, ticks = 5): number {
  if (!(top > 0)) return 1
  const raw = top / ticks
  const power = 10 ** Math.floor(Math.log10(raw))
  const factors = whole ? [1, 2, 5, 10] : [1, 2, 2.5, 5, 10]
  const m = factors.find((f) => f * power >= raw) ?? 10
  return whole ? Math.max(1, m * power) : m * power
}
