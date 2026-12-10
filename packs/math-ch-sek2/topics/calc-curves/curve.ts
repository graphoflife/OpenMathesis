/**
 * Polynomials shared by the generators of calc.curves: instance data keep
 * integer coefficients, constant first (the order of core's UP), and are read
 * as UP polynomials at the boundary; factored and shifted forms, the value of
 * a polynomial at a number, and number bugs.
 */
import {
  E,
  R,
  UP,
  rat,
  type AnswerValue,
  type Expr,
  type Rational,
  type UPoly,
} from '@openmathesis/core'
import { distinctBugs, numberValue, type BugDef } from '@openmathesis/pack-sdk'

export const x = E.v('x')

/** A polynomial with integer coefficients, constant first: [1, 9, −6, 1] is x³ − 6x² + 9x + 1. */
export type Poly = readonly number[]

/** −0 as 0. */
const z = (n: number): number => (n === 0 ? 0 : n)

export const num = (v: number | Rational): Expr => (typeof v === 'number' ? E.num(z(v)) : E.num(v))

/** A number in place of x: in brackets when negative. */
export const valueOf = (v: number): Expr => (v < 0 ? E.group(E.num(v)) : E.num(z(v)))

/** The instance's coefficients as a core polynomial (both constant first). */
export const up = (p: Poly): UPoly => UP.of(...p)

/** The value at a whole number or a half, as a number. */
export const polyAt = (p: Poly, at: number): number => R.toNumber(UP.at(up(p), R.fromNumber(at)))

/** The derivative, as integer coefficients again. */
export const polyDiff = (p: Poly): number[] => UP.diff(up(p)).map(R.toNumber)

/** The degree (highest power with a nonzero coefficient), −1 for 0. */
export const degree = (p: Poly): number => UP.degree(up(p))

/** f(at), f′(at) or f″(at), at a number or an expression. */
export const fAt = (at: Expr | number, primes = 0): Expr =>
  E.apply('f', typeof at === 'number' ? num(at) : at, { primes })

/** f(x) = … (or f′(x) = …) for a polynomial. */
export const fEq = (p: Poly, primes = 0): Expr => E.chain('=', fAt(x, primes), UP.toExpr(up(p)))

/** x − r (x + 3 for r = −3, x for r = 0). */
export const bracketOf = (r: number): Expr =>
  r === 0 ? x : r > 0 ? E.sub(x, E.num(r)) : E.add(x, E.num(-r))

/** k(x − r₁)(x − r₂)…, a factor x without brackets and first. */
export function factoredExpr(k: number, roots: readonly number[]): Expr {
  const sorted = [...roots].sort((a, b) => (a === 0 ? -1 : b === 0 ? 1 : a - b))
  const factors = sorted.map((r) => (r === 0 ? x : E.group(bracketOf(r))))
  return E.term(k, factors.length === 1 ? factors[0]! : E.mul(...factors))!
}

/** a(x − u)ⁿ + c. */
export const powerExpr = (a: number, u: number, n: number, c: number): Expr =>
  E.sum([E.term(a, E.pow(u === 0 ? x : E.group(bracketOf(u)), n)), E.term(c)])

/** The integer zeros of a polynomial (−60 … 60), smallest first. */
export function intRoots(p: Poly): number[] {
  if (degree(p) <= 0) return []
  const out: number[] = []
  for (let v = -60; v <= 60; v++) if (polyAt(p, v) === 0) out.push(v)
  return out
}

/** A value rounded to `places` decimals, as a rational. */
export function rounded(value: number, places: number): Rational {
  const f = 10 ** places
  return rat(Math.round(value * f), f)
}

/** A point answer value. */
export const pointValue = (px: number, py: number): AnswerValue => ({
  kind: 'point',
  x: z(px),
  y: z(py),
})

/** A candidate number bug: a tag and its value (undefined: does not apply). */
export interface NumBug {
  readonly tag: string
  readonly value: Rational | number | undefined
}

/** Number bugs without those that do not apply or lie within the tolerance of the answer. */
export function numberBugs(
  correct: Rational,
  tolerance: Rational | undefined,
  list: readonly NumBug[],
): BugDef[] {
  const kept: BugDef[] = []
  for (const b of list) {
    if (b.value === undefined) continue
    const value = typeof b.value === 'number' ? rat(b.value) : b.value
    if (tolerance && R.compare(R.abs(R.sub(value, correct)), tolerance) <= 0) continue
    kept.push({ tag: b.tag, answer: numberValue(value) })
  }
  return distinctBugs(numberValue(correct), kept)
}

/** A rotation of options: shown[i] = options[(i + rot) % n]; the shown index of option j. */
export const shownIndex = (j: number, rot: number, n: number): number => (j - rot + n) % n
export const rotate = <T>(options: readonly T[], rot: number): T[] =>
  options.map((_, i) => options[(i + rot) % options.length]!)

/** A cubic with stationary points m − h and m + h: a(x³ − 3mx² + 3(m² − h²)x) + c. */
export function cubicOf(a: number, m: number, h: number, c: number): number[] {
  return [c, z(3 * a * (m - h) * (m + h)), z(-3 * a * m), a]
}

/** a(x − u)² + v as coefficients. */
export const quadOf = (a: number, u: number, v: number): number[] => [
  z(a * u * u + v),
  z(-2 * a * u),
  a,
]

/** a(x − u)ⁿ + c expanded. */
export function powerPoly(a: number, u: number, n: number, c: number): number[] {
  const out: number[] = []
  let binom = 1
  for (let k = 0; k <= n; k++) {
    // coefficient of x^k: a · C(n, k) · (−u)^(n−k)
    out.push(z(a * binom * (-u) ** (n - k)))
    binom = (binom * (n - k)) / (k + 1)
  }
  out[0] = z(out[0]! + c)
  return out
}

export const maxAbs = (p: Poly): number => Math.max(...p.map((c) => Math.abs(c)))
