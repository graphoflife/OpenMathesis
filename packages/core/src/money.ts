/**
 * Swiss money per locale (docs/curriculum-notes.md section 5; PLAN.md decision
 * log, phase 9). Amounts are whole numbers of rappen, so arithmetic stays exact.
 *
 * Display: the franc symbol, a no-break space, the amount in the locale's number
 * notation with two decimals ("Fr. 3.50" in de-CH and rm, "Fr. 3,50" in fr-CH
 * and it-CH, "CHF 3.50" in en). Whole francs end in ".–" ("Fr. 8.–"),
 * except in English ("CHF 8"). An amount below one franc keeps the franc form
 * ("Fr. 0.80"); "80 Rp." is the unit `rp` (`unitWord`, `unitSymbol`).
 *
 * Spoken: francs, then rappen without their unit ("3 Franken 50"), whole
 * francs alone ("8 Franken"), rappen alone below one franc ("80 Rappen").
 * Numbers are spoken as digits, as everywhere else (the voice reads them).
 */
import type { Locale } from './locale.ts'
import { NOTATION, formatNumber } from './notation.ts'
import { fromNumber, isInteger, mul, rat, type Rational } from './rational.ts'
import { UNIT_SPACE, unitSymbol, unitWord } from './units.ts'

/** What follows the amount of whole francs: "Fr. 8.–", but "CHF 8" in English. */
const WHOLE_SUFFIX: Readonly<Record<Locale, string>> = {
  'de-CH': '.–',
  'fr-CH': '.–',
  'it-CH': '.–',
  en: '',
  rm: '.–',
}

export interface MoneyFormatOptions {
  /** Only the number ("3.50", "8"), for a table cell or a label under a unit heading. */
  readonly bare?: boolean
}

export interface MoneySpeechOptions {
  /** "0 Franken 80" instead of "80 Rappen", where the spoken rappen would give the answer away. */
  readonly spokenFrancs?: boolean
}

function check(rappen: number): void {
  if (!Number.isSafeInteger(rappen) || rappen < 0) {
    throw new RangeError(`money needs a whole, non-negative number of rappen, got ${rappen}`)
  }
}

/** Whole francs and the rappen left of an amount in rappen: 350 → [3, 50]. */
export function francsAndRappen(rappen: number): readonly [number, number] {
  check(rappen)
  return [Math.floor(rappen / 100), rappen % 100]
}

/** The amount in rappen of a value in francs (3.5 → 350); throws if it is not a whole number of rappen. */
export function toRappen(francs: Rational | number): number {
  const scaled = mul(typeof francs === 'number' ? fromNumber(francs) : francs, rat(100))
  if (!isInteger(scaled)) throw new RangeError('not a whole number of rappen')
  return scaled.n
}

/** An amount for display: "Fr. 3.50", "Fr. 8.–", "Fr. 0.80" (de-CH), "CHF 3.50" (en). */
export function formatMoney(
  rappen: number,
  locale: Locale,
  options: MoneyFormatOptions = {},
): string {
  const [francs, rest] = francsAndRappen(rappen)
  const notation = NOTATION[locale]
  const amount =
    rest === 0
      ? formatNumber(francs, notation)
      : formatNumber(rat(rappen, 100), notation, { minFractionDigits: 2 })
  if (options.bare) return amount
  const suffix = rest === 0 ? WHOLE_SUFFIX[locale] : ''
  return `${unitSymbol('fr', locale)}${UNIT_SPACE}${amount}${suffix}`
}

/** An amount as it is read: "3 Franken 50", "8 Franken", "80 Rappen" (de-CH). */
export function speakMoney(
  rappen: number,
  locale: Locale,
  options: MoneySpeechOptions = {},
): string {
  const [francs, rest] = francsAndRappen(rappen)
  const fr = `${francs} ${unitWord('fr', locale, francs)}`
  if (rest === 0) return fr
  if (francs === 0 && !options.spokenFrancs) return `${rest} ${unitWord('rp', locale, rest)}`
  return `${fr} ${rest}`
}
