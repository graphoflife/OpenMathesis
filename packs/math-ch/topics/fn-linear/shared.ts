/**
 * Shared helpers of fn.linear: lines y = m·x + q with a rational slope (plain JSON as [n, d]),
 * terms and equations for display and answers, points and plane scenes.
 */
import { E, R, rat, type AnswerValue, type Expr, type Rational, type Rng } from '@openmathesis/core'
import type { PlaneScene, Said, Toolkit } from '@openmathesis/pack-sdk'

export const x = E.v('x')
export const y = E.v('y')

/** A slope as [numerator, denominator], denominator positive (plain JSON). */
export type Slope = readonly [number, number]

export const slope = (m: Slope): Rational => rat(m[0], m[1])

/** y at x for y = m·x + q. */
export const yAt = (m: Slope, q: number, x0: number): Rational =>
  R.add(R.mul(slope(m), rat(x0)), rat(q))

export const isWhole = (r: Rational) => r.d === 1
export const toNum = (r: Rational) => R.toNumber(r)

/** A coefficient: a fraction (2/3), or a decimal (3.5) for prices and measures. */
export const coef = (m: Rational, decimal = false): Expr => (decimal ? E.num(m) : E.fractionExpr(m))

/** m·x as written: x, −x, 3x, −2/3 x; in front (first) or after a plus sign. */
export function mxTerm(m: Rational, first = true, decimal = false): Expr {
  const abs = R.abs(m)
  const positive = R.eq(abs, R.ONE) ? x : E.mul(coef(abs, decimal), x)
  if (m.n > 0) return positive
  if (!first || R.eq(abs, R.ONE) || !decimal) return E.neg(positive)
  return E.mul(E.num(m), x)
}

/** The term m·x + q, collected: 2x + 1, −x − 3, 5, 2/3 x. */
export function lineTerm(m: Rational, q: Rational, decimal = false): Expr {
  if (m.n === 0) return E.num(q)
  if (q.n === 0) return mxTerm(m, true, decimal)
  return E.add(mxTerm(m, true, decimal), E.num(q))
}

/** The term q + m·x (intercept first). */
export function lineTermSwapped(m: Rational, q: Rational): Expr {
  if (m.n === 0 || q.n === 0) return lineTerm(m, q)
  return E.add(E.num(q), mxTerm(m, false))
}

/** The equation y = m·x + q. */
export const lineEq = (m: Rational, q: Rational, decimal = false) =>
  E.eq(y, lineTerm(m, q, decimal))

/** An expression answer value for a line. */
export const lineValue = (m: Rational, q: Rational): AnswerValue => ({
  kind: 'expression',
  value: lineTerm(m, q),
})

/** A value put in for x: in brackets when negative. */
export const factor = (v: number) => (v < 0 ? E.group(E.num(v)) : E.num(v))

/** m · x0 + q with the value in place of x, without the result: 2 · (−3) + 1. */
export function insertTerm(m: Rational, q: number, x0: number): Expr {
  const product = R.eq(m, R.ONE) ? factor(x0) : E.mul(coef(m), factor(x0))
  return q === 0 ? product : E.add(product, E.num(q))
}

/** A point P(3|5) / P(3, 5) in the locale's notation. */
export function pt(t: Toolkit, label: string, px: number, py: number): Said {
  return t.say('fn.pt', { label, x: px, y: py })
}

/** Label for an input box: "$y =$". */
export const label = (t: Toolkit, name: string) => `${t.math(E.v(name))} =`

/** Whether any number is negative (signed keypad). */
export const anyNegative = (...values: readonly number[]) => values.some((v) => v < 0)

/** Window of the plane scenes, both axes. */
export const W = 8

/** A plane with one line, concealed (the description would read the equation). */
export function linePlane(
  m: Rational,
  q: number,
  extra: Partial<PlaneScene> = {},
  range: readonly [number, number] = [-W, W],
): PlaneScene {
  return {
    type: 'plane',
    x: range,
    y: range,
    conceal: true,
    ...extra,
    lines: [{ kind: 'line', m: toNum(m), q, tone: 'a' }, ...(extra.lines ?? [])],
  }
}

/** The slope triangle from (x1|y1): run d to the right (tone b), then rise r (tone c). */
export function triangle(x1: number, y1: number, d: number, r: number): PlaneScene['lines'] {
  return [
    { kind: 'segment', from: [x1, y1], to: [x1 + d, y1], tone: 'b' },
    { kind: 'segment', from: [x1 + d, y1], to: [x1 + d, y1 + r], tone: 'c' },
  ]
}

export const sign = (rng: Rng) => (rng.chance(0.5) ? -1 : 1)

/** A money amount: "Fr. 6.–" or "Fr. 3.50". */
export function money(t: Toolkit, value: Rational): Said {
  return isWhole(value)
    ? t.say('fn.money-whole', { francs: toNum(value) })
    : t.say('fn.money', { amount: t.num(value, { minFractionDigits: 2 }) })
}

/** rise / run as a fraction with the minus in front: −2/3, not (−2)/3. */
export function signedFrac(rise: number, run: number): Expr {
  const f = E.frac(E.num(Math.abs(rise)), E.num(Math.abs(run)))
  return rise * run < 0 ? E.neg(f) : f
}
