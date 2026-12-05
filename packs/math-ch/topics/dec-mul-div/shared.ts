/**
 * Shared pieces of dec.mul-div: decimals as digits and places (the Dec of
 * dec-add-sub), products and quotients as math, the estimate (Überschlag),
 * amounts with units, and the money input.
 */
import { E, R, rat, type Expr, type Rational } from '@openmathesis/core'
import type { InputSpec, PlaceValueTableScene, Said, Step, Toolkit } from '@openmathesis/pack-sdk'
import { decValue, digitAt, ten, wholeDigitCount, type Dec } from '../dec-add-sub/numbers.ts'
import type { SemiData } from '../num-div-1digit/generators.ts'
import { MUL1_GENERATOR, type Mul1Data } from '../num-mul-semi/one-digit.ts'
import { placeParts } from '../num-mul-semi/shared.ts'
import { MUL2_GENERATOR, type Mul2Data } from '../num-mul-semi/two-digit.ts'

export const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** The decimal of a terminating value with as few places as possible (2.50 → 2.5). */
export function decOf(v: Rational): Dec {
  const p = R.decimalPlaces(v) ?? 0
  return { m: Math.round((v.n * ten(p)) / v.d), p }
}

/** x without trailing zeros. */
export const trim = (x: Dec): Dec => decOf(decValue(x))

/** True if x is a positive decimal as written with at most `maxPlaces` places. */
export const isDec = (x: Dec, maxPlaces = 3): boolean =>
  Number.isInteger(x.m) && x.m > 0 && Number.isInteger(x.p) && x.p >= 0 && x.p <= maxPlaces

/** A trailing zero after the point (2.50), allowed only for money. */
export const hasTrailingZero = (x: Dec): boolean => x.p > 0 && x.m % 10 === 0

/** Significant digits of a whole number (4500 → 2, 2305 → 4). */
export const significant = (m: number): number => String(m).replace(/0+$/, '').length

export const numOf = (x: Dec): Expr => E.num(decValue(x))
export const n = (v: number | Rational): Expr => E.num(v)
export const times = (a: Expr, b: Expr): Expr => E.mul(a, b)
export const divided = (a: Expr, b: Expr): Expr => E.divide(a, b)

/** The digits of x as a whole number of its last place: 2.35 → 235 (hundredths). */
export const digitsOf = (x: Dec): number => x.m

/** Places of a value (0 for a whole number); the value must terminate. */
export const placesOf = (v: Rational): number => R.decimalPlaces(v) ?? 0

/** A terminating value only: bugs whose value never ends are left out. */
export const terminates = (v: Rational): boolean => R.decimalPlaces(v) !== undefined

/**
 * The rough factor of an estimate: a whole number from 1 up, below 1 one
 * significant digit (0.45 → 0.5, 0.8 → 0.8).
 */
export function rough(x: Rational): Rational {
  if (R.compare(x, rat(1)) >= 0) return rat(Math.max(1, Math.round(R.toNumber(x))))
  let k = 1
  while (R.compare(R.mul(x, rat(ten(k))), rat(1)) < 0) k++
  const scaled = R.mul(x, rat(ten(k)))
  return rat(Math.round(scaled.n / scaled.d), ten(k))
}

/** "2.35 · 4 ≈ 2 · 4 = 8" as one piece of math, read "… ist ungefähr …". */
export function estimate(t: Toolkit, exact: Expr, roughExpr: Expr, value: Rational): Said {
  const eq = E.eq(roughExpr, E.num(value))
  return {
    text: `$${t.latex(exact)} \\approx ${t.latex(eq)}$`,
    spoken: t.say('dec.muldiv.approx', { a: exact, b: eq }).spoken,
  }
}

/** "a ≈ b" for a rounded result, read "… ist gerundet …". */
export function roundedEq(t: Toolkit, exact: Expr, value: Rational): Said {
  return {
    text: `$${t.latex(exact)} \\approx ${t.latex(E.num(value))}$`,
    spoken: t.say('dec.muldiv.rounded', { a: exact, b: E.num(value) }).spoken,
  }
}

/** Units of the amounts in this topic. */
export type Unit = 'km' | 'm' | 'cm' | 'mm' | 'kg' | 'g' | 'l' | 'ml' | 's'

/** "2.5 km", read "2 Komma 5 Kilometer". */
export const qty = (t: Toolkit, v: Rational, u: Unit): Said => t.say('dec.qty', { v, u })

/** The number input; `after` is the unit or "Fr.". */
export function numberInput(after?: string): InputSpec {
  return { kind: 'number', keypad: 'decimal', ...(after ? { after } : {}) }
}

export const moneyInput = (t: Toolkit): InputSpec => numberInput(t.msg('dec.money.unit'))

/** The answer of a money amount: two places unless it is whole francs (Fr. 10.–). */
export const moneyPlaces = (v: Rational): { places?: number } =>
  R.isInteger(v) ? {} : { places: 2 }

/** One row of a place-value table: the digits of x, empty outside them. */
function rowOf(x: Dec, places: readonly number[]): (number | null)[] {
  return places.map((k) => (k >= wholeDigitCount(x) || k < -x.p ? null : digitAt(x, k)))
}

/** A place-value table with x and, under it, the result y (digits moved). */
export function shiftTable(x: Dec, y: Dec): PlaceValueTableScene {
  const top = Math.max(wholeDigitCount(x), wholeDigitCount(y)) - 1
  const bottom = -Math.max(x.p, y.p)
  const places: number[] = []
  for (let k = top; k >= bottom; k--) places.push(k)
  return {
    type: 'place-value-table',
    places,
    rows: [{ digits: rowOf(x, places) }, { digits: rowOf(y, places), op: '=' }],
  }
}

/** v · 10^k (k < 0: divided by 10^−k). */
export const shifted = (v: Rational, k: number): Rational =>
  k >= 0 ? R.mul(v, rat(ten(k))) : R.div(v, rat(ten(-k)))

// Whole-number steps that open into the semi-written skills ----------------------------

const noZero = (v: number) => !String(v).includes('0')

/**
 * The step "x · y = …" with whole numbers, opened into num.mul1.semi (one factor
 * 3–9) or num.mul2.semi (two digits times two or three digits, no zero digit).
 */
export function wholeProduct(said: Said, x: number, y: number): Step {
  const [small, big] = x <= y ? [x, y] : [y, x]
  if (small >= 3 && small <= 9 && big >= 11 && placeParts(big).length >= 2) {
    const data: Mul1Data = { d: small, n: big, way: 'split', form: 'bare' }
    return {
      ...said,
      uses: 'num.mul1.semi',
      sub: { skill: 'num.mul1.semi', generator: MUL1_GENERATOR, data },
    }
  }
  if (small >= 12 && small <= 99 && big <= 999 && x !== y && noZero(small) && noZero(big)) {
    const data: Mul2Data = { a: x, b: y, way: 'cross', grid: false }
    return {
      ...said,
      uses: 'num.mul2.semi',
      sub: { skill: 'num.mul2.semi', generator: MUL2_GENERATOR, data },
    }
  }
  return said
}

/** The step "a : d = …" with whole numbers, opened into num.div1.semi when d is 2–9 and the quotient has two digits or more. */
export function wholeQuotient(said: Said, a: number, d: number): Step {
  if (d >= 2 && d <= 9 && a % d === 0 && a / d >= 10) {
    const data: SemiData = { a, d }
    return {
      ...said,
      uses: 'num.div1.semi',
      sub: { skill: 'num.div1.semi', generator: 'num.div1.semi.basic', data },
    }
  }
  return said
}
