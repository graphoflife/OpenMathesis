/**
 * Helpers shared by the generators of frac-convert: place names and place-value tables, the hundred
 * square, equation chains and repeating decimals (written with a bar and spoken).
 */
import { E, gcd, R, rat, type Expr, type Rational } from '@openmathesis/core'
import {
  type DotFieldScene,
  type PlaceValueTableScene,
  type Said,
  type Toolkit,
  speakMath,
} from '@openmathesis/pack-sdk'

export const pow10 = (k: number) => 10 ** k
export const digitCount = (n: number) => String(n).length

/** Place names for 1, 2, 3 decimal places (message select keys). */
export type Unit = 'tenths' | 'hundredths' | 'thousandths'
const UNITS: readonly Unit[] = ['tenths', 'hundredths', 'thousandths']
export const unitOf = (places: number): Unit => UNITS[Math.min(Math.max(places, 1), 3) - 1]!

/** Proper numerators of d that share no divisor with it. */
export function coprime(d: number): number[] {
  const out: number[] = []
  for (let n = 1; n < d; n++) if (gcd(n, d) === 1) out.push(n)
  return out
}

/** The smallest of 10, 100, 1000 that d divides, if any. */
export function powerFor(d: number): number | undefined {
  return [10, 100, 1000].find((p) => p % d === 0)
}

/**
 * How n/d becomes tenths, hundredths or thousandths: expand a/b by k to
 * a·k / P. Reduce first (a/b in lowest terms) only when d itself divides no
 * power of ten up to 1000; undefined when that does not help either (thirds).
 */
export function toDecRoute(n: number, d: number) {
  const direct = powerFor(d)
  if (direct !== undefined) return { reduce: false, a: n, b: d, P: direct, k: direct / d }
  const f = rat(n, d)
  const P = powerFor(f.d)
  return P === undefined ? undefined : { reduce: true, a: f.n, b: f.d, P, k: P / f.d }
}

/** Decimal places of a terminating value (0 for a whole number). */
export const placesOf = (v: Rational): number => R.decimalPlaces(v) ?? 0

/** v ≥ 0 rounded half up to p places. */
export function roundTo(v: Rational, p: number): Rational {
  const s = pow10(p)
  return rat(Math.floor((2 * v.n * s + v.d) / (2 * v.d)), s)
}

/** v ≥ 0 with the digits after the p-th place cut off. */
export function cutTo(v: Rational, p: number): Rational {
  const s = pow10(p)
  return rat(Math.floor((v.n * s) / v.d), s)
}

/** The digit after the p-th place of v ≥ 0. */
export const nextDigit = (v: Rational, p: number): number =>
  Math.floor((v.n * pow10(p + 1)) / v.d) % 10

/**
 * Math as a message argument. A mixed-number node has fields `n` and `d` and
 * would be taken for a Rational (by message arguments and by `t.speak`), so it
 * goes in as finished text, spoken with `speakMath`.
 */
export function mathSaid(t: Toolkit, e: Expr): Said {
  return { text: t.math(e), spoken: speakMath(e, t.locale) }
}

/** "a = b = c" as one piece of math (an Equation has two sides only). */
export function chain(t: Toolkit, ...parts: readonly Expr[]): Said {
  const equals = t.speak(E.eq(E.num(0), E.num(0))).slice(2, -2)
  return {
    text: `$${parts.map((p) => t.latex(p)).join(' = ')}$`,
    spoken: parts.map((p) => speakMath(p, t.locale)).join(` ${equals} `),
  }
}

/** Digits of 0 ≤ v < 10 in a place-value table from the ones to the last place. */
export function placeTable(v: Rational, places: number): PlaceValueTableScene {
  const cols = Array.from({ length: places + 1 }, (_, i) => (i === 0 ? 0 : -i))
  const scaled = Math.round((v.n * pow10(places)) / v.d)
  const digits = cols.map((p) => Math.floor(scaled / pow10(places + p)) % 10)
  return { type: 'place-value-table', places: cols, rows: [{ digits }] }
}

/** Hundred square with p cells shaded (p a whole number up to 100). */
export function hundredSquare(p: number): DotFieldScene | undefined {
  if (!Number.isInteger(p) || p < 1 || p > 100) return undefined
  return { type: 'dot-field', rows: 10, cols: 10, squares: true, fill: [{ count: p, tone: 'a' }] }
}

// Repeating decimals ----------------------------------------------------------------------

interface Expansion {
  readonly whole: number
  /** Digits before the repeating part. */
  readonly pre: string
  /** The repeating digits (empty when the decimal ends). */
  readonly period: string
  /** The remainder that comes back. */
  readonly remainder: number
}

/** Long division n : d, stopped when a remainder comes back. */
export function expansion(n: number, d: number): Expansion {
  const whole = Math.floor(n / d)
  let r = n % d
  const seen = new Map<number, number>()
  let digits = ''
  while (r !== 0 && !seen.has(r)) {
    seen.set(r, digits.length)
    r *= 10
    digits += String(Math.floor(r / d))
    r %= d
  }
  if (r === 0) return { whole, pre: digits, period: '', remainder: 0 }
  const at = seen.get(r)!
  return { whole, pre: digits.slice(0, at), period: digits.slice(at), remainder: r }
}

/** 0.1\overline{6}, with the locale's decimal sign. */
export function repeatingLatex(t: Toolkit, n: number, d: number): string {
  const x = expansion(n, d)
  const sep = t.latex(E.num(rat(1, 10))).slice(1, -1)
  return `${x.whole}${sep}${x.pre}\\overline{${x.period}}`
}

/** A repeating decimal as text with its spoken form ("0.1, Periode 6"). */
export function repeatingSaid(t: Toolkit, n: number, d: number): Said {
  const x = expansion(n, d)
  const start = rat(x.whole * pow10(x.pre.length) + Number(x.pre || '0'), pow10(x.pre.length))
  const bare = x.pre === '' ? 'yes' : 'no'
  return {
    text: `$${repeatingLatex(t, n, d)}$`,
    spoken: t.say('frac.to-dec.repeating', { start, bare, digits: x.period }).spoken,
  }
}

/** "f = 0.3̅" as one piece of math. */
export function equalsRepeating(t: Toolkit, f: Expr, n: number, d: number): Said {
  return {
    text: `$${t.latex(f)} = ${repeatingLatex(t, n, d)}$`,
    spoken: t.say('frac.to-dec.equals', { f: mathSaid(t, f), rep: repeatingSaid(t, n, d) }).spoken,
  }
}

/** "x ≈ r" as one piece of math. */
export function approxSaid(t: Toolkit, x: Expr, r: Rational): Said {
  return {
    text: `$${t.latex(x)} \\approx ${t.latex(E.num(r))}$`,
    spoken: t.say('frac.to-dec.approx', { x: mathSaid(t, x), r }).spoken,
  }
}

/** Choice items: `order[i]` is the base option shown at place i. */
export function validOrder(order: readonly number[], count: number): boolean {
  return order.length === count && [...order].sort((a, b) => a - b).every((v, i) => v === i)
}
