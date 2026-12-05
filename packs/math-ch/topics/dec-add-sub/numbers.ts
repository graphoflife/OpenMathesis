/**
 * Decimals as written (digits and decimal places), shared by the decimal
 * topics: exact values, digits by place, the place-value table and the number
 * with trailing zeros kept (0.50), in the locale's notation.
 */
import { E, R, rat, type Rational } from '@openmathesis/core'
import type { PlaceValueTableScene, Said, Toolkit } from '@openmathesis/pack-sdk'

/** A decimal as written: m · 10^−p (p decimal places, trailing zeros allowed: 0.50 is m 50, p 2). */
export interface Dec {
  readonly m: number
  readonly p: number
}

export const ten = (k: number): number => 10 ** k
export const decValue = (x: Dec): Rational => rat(x.m, ten(x.p))
export const wholeOf = (x: Dec): number => Math.floor(x.m / ten(x.p))
/** The digits after the point read as a whole number ("05" → 5). */
export const decimalDigitsOf = (x: Dec): number => x.m % ten(x.p)
export const wholeDigitCount = (x: Dec): number => String(wholeOf(x)).length
/** Digit of x at place k (0 = ones, −1 = tenths); 0 beyond its digits. */
export const digitAt = (x: Dec, k: number): number =>
  k < -x.p ? 0 : Math.floor(x.m / ten(k + x.p)) % 10

/** Place names for message selects: 1 tens, 0 ones, −1 tenths … −3 thousandths. */
export type PlaceName =
  'thousands' | 'hundreds' | 'tens' | 'ones' | 'tenths' | 'hundredths' | 'thousandths'
const PLACE_NAMES: Readonly<Record<number, PlaceName>> = {
  3: 'thousands',
  2: 'hundreds',
  1: 'tens',
  0: 'ones',
  [-1]: 'tenths',
  [-2]: 'hundredths',
  [-3]: 'thousandths',
}
export const placeName = (k: number): PlaceName => PLACE_NAMES[k] ?? 'ones'

/** The places of x from its highest whole digit (at least the ones) to its last decimal place. */
export function placesOfDec(x: Dec, minTop = 0): number[] {
  const top = Math.max(minTop, wholeDigitCount(x) - 1)
  const out: number[] = []
  for (let k = top; k >= -x.p; k--) out.push(k)
  return out
}

/** A place-value table with x in one row; the whole part from its first digit on. */
export function decTable(x: Dec, conceal = false): PlaceValueTableScene {
  const places = placesOfDec(x)
  const digits = places.map((k) => (k >= wholeDigitCount(x) ? null : digitAt(x, k)))
  return {
    type: 'place-value-table',
    places,
    rows: [{ digits }],
    ...(conceal ? { conceal: true } : {}),
  }
}

/** The locale's decimal sign in LaTeX ("." or "{,}"). */
const latexPoint = (t: Toolkit): string => t.latex(E.num(rat(1, 10))).slice(1, -1)

/** LaTeX of x with all its written places (0.50 keeps its 0). */
export function decLatex(t: Toolkit, x: Dec): string {
  const v = decValue(x)
  const base = t.latex(E.num(v))
  const shown = x.m % ten(x.p) === 0 ? 0 : placesShown(x)
  const missing = x.p - shown
  if (missing <= 0) return base
  return shown === 0
    ? `${base}${latexPoint(t)}${'0'.repeat(missing)}`
    : `${base}${'0'.repeat(missing)}`
}

/** Decimal places of x without its trailing zeros. */
function placesShown(x: Dec): number {
  let m = x.m
  let p = x.p
  while (p > 0 && m % 10 === 0) {
    m /= 10
    p--
  }
  return p
}

/** x as inline math with its spoken form, trailing zeros kept in both. */
export function decSaid(t: Toolkit, x: Dec): Said {
  const v = decValue(x)
  const shown = placesShown(x)
  const missing = x.p - shown
  let spoken = t.speak(v)
  if (missing > 0) {
    const comma = t.speak(rat(1, 10)).split(' ')[1] ?? ''
    const zeros = Array.from({ length: missing }, () => '0').join(' ')
    spoken = shown === 0 ? `${spoken} ${comma} ${zeros}` : `${spoken} ${zeros}`
  }
  return { text: `$${decLatex(t, x)}$`, spoken }
}

/**
 * A money amount for running text: "Fr. 3.45", "Fr. 5.–" (de-CH), "3,45 francs"
 * (fr-CH), spoken "3 Franken 45". Core has no money notation, so the
 * `dec.money` messages write it (as pct-calc does).
 */
export function money(t: Toolkit, v: Rational): Said {
  const whole = R.isInteger(v)
  const fr = R.floor(v)
  return t.say('dec.money', {
    x: t.num(v, whole ? {} : { minFractionDigits: 2 }),
    fr,
    rp: Math.round(R.toNumber(R.mul(R.sub(v, rat(fr)), rat(100)))),
    cents: whole ? 'none' : fr === 0 ? 'only' : 'some',
  })
}

/** x for running text and labels: "3.05", "0,50" (trailing zeros kept). */
export const decText = (t: Toolkit, x: Dec): string =>
  t.num(decValue(x), { minFractionDigits: x.p })
