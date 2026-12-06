/**
 * Shared pieces of fn.trig (theory.md section 1): angles are stored in whole degrees and shown
 * as multiples of π, exact values come from the unit circle of geo.trig-general, and the solutions
 * of sin x = c, cos x = c and tan x = c in [0, 2π) come from one solution by the mirror rule.
 */
import { E, PI, R, rat, type AnswerValue, type Expr, type Rational } from '@openmathesis/core'
import { distinctBugs, type BugDef } from '@openmathesis/pack-sdk'
import { exactExpr, exactValue, type Exact } from '../geo-trig-general/geo.ts'

export const KT = 'fn.trig'
export type TrigFn = 'sin' | 'cos' | 'tan'

export const x = E.v('x')
export const t = E.v('t')

/** q·π as a term: π/6, 5π/6, −π/4, 2π, 0. */
export function piTerm(q: Rational): Expr {
  if (q.n === 0) return E.num(0)
  const n = Math.abs(q.n)
  const top = n === 1 ? PI : E.mul(E.num(n), PI)
  const body = q.d === 1 ? top : E.frac(top, E.num(q.d))
  return q.n < 0 ? E.neg(body) : body
}

/** An angle in degrees as a multiple of π: 150 → 5π/6. */
export const radOf = (deg: number): Expr => piTerm(rat(deg, 180))

/** 2π/b as a term (b a whole number or 1/2). */
export const periodOf = (b: Rational): Expr => piTerm(R.div(rat(2), b))

export const mod360 = (deg: number) => ((deg % 360) + 360) % 360

/** All solutions in [0°, 360°) of fn x = fn θ, smallest first. */
export function solutionsDeg(fn: TrigFn, theta: number): number[] {
  const raw =
    fn === 'sin' ? [theta, 180 - theta] : fn === 'cos' ? [theta, -theta] : [theta, theta + 180]
  return [...new Set(raw.map(mod360))].sort((a, b) => a - b)
}

/** The smallest positive solution of fn x = fn θ, in degrees. */
export const smallestPositive = (fn: TrigFn, theta: number) =>
  Math.min(...solutionsDeg(fn, theta).map((s) => (s === 0 ? 360 : s)))

/** The exact value fn θ (θ a multiple of 30° or 45°). */
export const valueAt = (fn: TrigFn, theta: number): Exact => exactValue(fn, mod360(theta))!

export const valueExpr = (fn: TrigFn, theta: number): Expr => exactExpr(valueAt(fn, theta))

/** fn(arg). */
export const fnOf = (fn: TrigFn, arg: Expr): Expr => E.fn(fn, arg)

export const expr = (value: Expr): AnswerValue => ({ kind: 'expression', value })

/** x rounded to `places` decimals as an exact rational. */
export const dec = (value: number, places: number): Rational =>
  rat(Math.round(value * 10 ** places), 10 ** places)

export const RAD = Math.PI / 180

/**
 * distinctBugs for a rounded number answer checked with a tolerance: a bug within the tolerance
 * would count as correct, so it is dropped, and so is a value that does not exist.
 */
export function farBugs(
  correct: Rational,
  tolerance: number,
  bugs: readonly (BugDef | undefined)[],
): BugDef[] {
  const c = R.toNumber(correct)
  return distinctBugs(
    { kind: 'number', value: correct },
    bugs.map((b) => {
      if (!b || b.answer.kind !== 'number') return b
      const v = R.toNumber(b.answer.value)
      if (!Number.isFinite(v)) return undefined
      return Math.abs(v - c) <= tolerance + 1e-9 ? undefined : b
    }),
  )
}

/** A number bug, rounded to `places`. */
export const numBug = (tag: string, value: number, places: number): BugDef => ({
  tag,
  answer: { kind: 'number', value: dec(value, places) },
})

/** Rotates options so the right one is not always in the same place: option i shows item (i + rot). */
export function rotate<T>(items: readonly T[], rot: number): T[] {
  const n = items.length
  return items.map((_, i) => items[(i + rot) % n]!)
}
/** The option index of item `k` after rotate(items, rot). */
export const rotatedIndex = (k: number, rot: number, n: number) => (k - (rot % n) + n) % n
