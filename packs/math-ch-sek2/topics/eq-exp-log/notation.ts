/**
 * Numbers and values of eq.exp-log: how the topic writes a number (a decimal when it
 * terminates, else a fraction), rounding to two decimals, and solution sets. The math itself
 * is built with core's expressions (`E.log`, `E.pow`, `E.set`, `E.rel`).
 */
import { E, R, rat, type Expr, type Rational } from '@openmathesis/core'
import type { Said, Toolkit } from '@openmathesis/pack-sdk'

/** A rational as an expression: a terminating value as a decimal, else a fraction. */
export function numExpr(v: number | Rational): Expr {
  const r = typeof v === 'number' ? rat(v) : v
  if (r.d === 1 || terminating(r)) return E.num(r)
  const f = E.frac(E.num(Math.abs(r.n)), E.num(r.d))
  return r.n < 0 ? E.neg(f) : f
}

/** A rational written as a fraction (1/27), whole numbers plain. */
export function fracExpr(v: Rational): Expr {
  if (v.d === 1) return E.num(v)
  const f = E.frac(E.num(Math.abs(v.n)), E.num(v.d))
  return v.n < 0 ? E.neg(f) : f
}

/** True if the rational has a finite decimal expansion. */
export function terminating(r: Rational): boolean {
  let d = r.d
  while (d % 2 === 0) d /= 2
  while (d % 5 === 0) d /= 5
  return d === 1
}

/** The base as an expression: a number or Euler's e. */
export const baseExpr = (b: number | 'e'): Expr => (b === 'e' ? E.EULER : E.num(b))

/** Natural logarithm as a core expression (the form of the answers). */
export const lnOf = (v: Expr | number | Rational): Expr =>
  E.fn('ln', typeof v === 'object' && 't' in v ? v : numExpr(v))

/** bᵏ for integers. */
export const ipow = (b: number, k: number): Rational => R.pow(rat(b), k)

/** A number rounded to two decimals, as a rational. */
export const round2 = (v: number): Rational => rat(Math.round(v * 100), 100)

/** True if v·100 lies within 0.02 of a rounding boundary (rounding would be ambiguous). */
export const nearBoundary = (v: number): boolean =>
  Math.abs(v * 100 - Math.floor(v * 100) - 0.5) < 0.02

/** The tolerance of rounded answers (calculator results). */
export const TOLERANCE = rat(1, 100)

/**
 * A solution set L = {a; b}, sorted; the letter and the spoken sentence ("L enthält 3 und 5")
 * from the messages.
 */
export function setSaid(t: Toolkit, values: readonly Rational[]): Said {
  const sorted = [...values].sort((a, b) => R.compare(a, b)).map(numExpr)
  const letter = E.v(t.msg('eq.exp-log.set.letter'))
  const size = sorted.length === 0 ? 'none' : sorted.length === 1 ? 'one' : 'two'
  return {
    text: t.math(E.rel(letter, '=', E.set(...sorted))),
    spoken: t.say('eq.exp-log.set.read', { size, a: sorted[0] ?? 0, b: sorted[1] ?? 0 }).spoken,
  }
}

/** Two sets are equal (as sets of rationals). */
export function sameSet(a: readonly Rational[], b: readonly Rational[]): boolean {
  const key = (s: readonly Rational[]) =>
    [...new Set(s.map((v) => `${v.n}/${v.d}`))].sort().join(',')
  return key(a) === key(b)
}
