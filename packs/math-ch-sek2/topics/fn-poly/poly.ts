/**
 * Shared helpers of fn.poly (theory.md section 1): integer polynomials as coefficient lists
 * (highest power first in the instance data, read with `UP.fromHighest`), factored forms,
 * Horner's scheme, and small helpers for points and choices. Terms, sums and polynomials are
 * written with core's `E.term`, `E.sum` and `UP`. Everything is plain JSON and pure.
 */
import { E, R, rat, UP, type Expr, type Rational, type Rng, type UPoly } from '@openmathesis/core'
import type { Said, Toolkit } from '@openmathesis/pack-sdk'

export type Q = Rational

export const x = E.v('x')

export const q = (n: number, d = 1): Q => rat(n, d)

/** A number or rational as an expression; fractions as \frac, the sign in front. */
export const num = (v: Q | number): Expr => E.fractionExpr(typeof v === 'number' ? rat(v) : v)

/** The value put in for x: in brackets when negative. */
export const valueOf = (v: Q | number): Expr => {
  const r = typeof v === 'number' ? rat(v) : v
  return R.sign(r) < 0 ? E.group(num(r)) : num(r)
}

export const toNumber = (v: Q): number => v.n / v.d

/** x − r (x + 3 for r = −3, x for r = 0). */
export const bracketOf = (r: number): Expr => (r === 0 ? x : E.add(x, E.num(-r)))

/** One factor (x − r)^m of a factored form; x^m for r = 0. */
export function factorOf(r: number, m = 1): Expr {
  if (r === 0) return UP.xPow(m)
  const g = E.group(bracketOf(r))
  return m === 1 ? g : E.pow(g, m)
}

export interface Root {
  readonly r: number
  readonly m: number
}

/** k (x − r₁)^m₁ (x − r₂)^m₂ …, a factor x first. */
export function factoredExpr(k: number, roots: readonly Root[]): Expr {
  const sorted = [...roots].sort((p, s) => (p.r === 0 ? -1 : s.r === 0 ? 1 : 0))
  const factors = sorted.map((f) => factorOf(f.r, f.m))
  const body = factors.length === 1 ? factors[0]! : E.mul(...factors)
  return E.term(k, body)!
}

/** k · Π (x − r)^m. */
export const fromRoots = (k: number, roots: readonly Root[]): UPoly =>
  UP.fromRoots(
    k,
    roots.flatMap(({ r, m }) => new Array<number>(m).fill(r)),
  )

/** The coefficients as instance data stores them: whole numbers, highest power first. */
export const coefficientsOf = (p: UPoly): number[] => UP.toHighest(p).map(R.toNumber)

/** p(a) of coefficients stored highest power first, for a whole number a. */
export const valueAt = (c: readonly number[], a: number): number =>
  R.toNumber(UP.at(UP.fromHighest(c), a))

/** Horner's scheme: the bottom row (quotient coefficients, then the remainder). */
export function horner(c: readonly number[], a: number): number[] {
  const row: number[] = []
  let acc = 0
  for (const k of c) {
    acc = acc * a + k
    row.push(acc)
  }
  return row
}

/** "p(x) = …" as an equation. */
export const pEq = (e: Expr, name = 'p'): ReturnType<typeof E.eq> => E.eq(E.apply(name, x), e)

/** A random nonzero integer in −max…max. */
export const nonzero = (rng: Rng, max: number): number =>
  rng.int(1, max) * (rng.chance(0.5) ? -1 : 1)

/** n distinct integers from `pool`, ascending. */
export function distinctFrom(rng: Rng, pool: readonly number[], n: number): number[] {
  return rng
    .shuffle([...pool])
    .slice(0, n)
    .sort((a, b) => a - b)
}

export const range = (from: number, to: number): number[] =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i)

/** True if the rational is a short decimal (at most two places), so it can be typed exactly. */
export function isShort(v: Q): boolean {
  let d = v.d
  for (const p of [2, 5]) while (d % p === 0) d /= p
  return d === 1 && v.d <= 100
}

/** A point (x | y) as inline math. */
export const pointMath = (t: Toolkit, px: Q | number, py: Q | number): string =>
  `$\\left(${t.latex(num(px))}\\,\\middle|\\,${t.latex(num(py))}\\right)$`

/** A point (x | y) as a message with its spoken form; whole numbers as numbers. */
export function pointSaid(t: Toolkit, px: Q | number, py: Q | number): Said {
  const arg = (v: Q | number) => {
    const r = typeof v === 'number' ? rat(v) : v
    return isShort(r) ? r : num(r)
  }
  return t.say('fn.poly.point', { x: arg(px), y: arg(py) })
}

/** Zeros x = a, x = b, … as a list for a message: all but the last, and the last. */
export function zeroList(t: Toolkit, zeros: readonly number[]): { items: Said; last: Said } {
  const said = (vs: readonly number[]): Said => ({
    text: vs.map((z) => t.math(E.eq(x, E.num(z)))).join(', '),
    spoken: vs.map((z) => t.speak(E.eq(x, E.num(z)))).join(', '),
  })
  return { items: said(zeros.slice(0, -1)), last: said(zeros.slice(-1)) }
}

/** The last step of a compound answer: the numbers as they go into the boxes. */
export const entriesSaid = (
  t: Toolkit,
  values: readonly number[],
  units: readonly string[],
): Said =>
  t.say('fn.poly.entries', {
    entries: values.map((v, i) => `${t.num(v)} ${units[i] ?? ''}`).join(' '),
  })

/** Ascending, without repeats. */
export const sortedSet = (values: readonly number[]): number[] =>
  [...new Set(values)].sort((a, b) => a - b)

/** Labels of the boxes for zeros in ascending order. */
export const ZERO_UNITS = ['x₁', 'x₂', 'x₃'] as const
