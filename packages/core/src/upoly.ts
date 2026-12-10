/**
 * Polynomials in one variable as dense coefficient lists, lowest power first:
 * `p[i]` is the coefficient of xⁱ, so [−4, 0, 1] is x² − 4. One convention for
 * every topic (calculus, polynomial functions, quadratics); data stored highest
 * power first is read with `fromHighest`.
 *
 * Built on the sparse normal form of poly.ts: `toExpr` writes the polynomial
 * with `polyToExpr` (collected form, school order) and `fromExpr` reads one
 * with `toPoly`. Coefficients are exact rationals; the operations return
 * trimmed lists (no zero leading coefficient; the zero polynomial is []).
 */
import { group, num, pow, sum, term, v, type Expr } from './expr.ts'
import { toPoly } from './poly.ts'
import * as R from './rational.ts'
import type { Rational } from './rational.ts'
import { polyToExpr, type CollectOptions } from './simplify.ts'

/** Coefficients, lowest power first. */
export type UPoly = readonly Rational[]

const q = (x: number | Rational): Rational => (typeof x === 'number' ? R.rat(x) : x)

/** Without zero coefficients at the top. */
export function trim(p: readonly Rational[]): UPoly {
  let n = p.length
  while (n > 0 && p[n - 1]!.n === 0) n--
  return n === p.length ? p : p.slice(0, n)
}

/** A polynomial from coefficients, lowest power first: of(−4, 0, 1) is x² − 4. */
export const of = (...coefficients: readonly (number | Rational)[]): UPoly =>
  trim(coefficients.map(q))

/** A polynomial from coefficients, highest power first: fromHighest([1, 0, −4]) is x² − 4. */
export const fromHighest = (coefficients: readonly (number | Rational)[]): UPoly =>
  trim(coefficients.map(q).reverse())

/** The coefficients highest power first (for data that is stored that way). */
export const toHighest = (p: UPoly): Rational[] => [...p].reverse()

/** The degree; −1 for the zero polynomial. */
export const degree = (p: UPoly): number => trim(p).length - 1

/** The coefficient of xⁱ (0 above the degree). */
export const coefficient = (p: UPoly, i: number): Rational => p[i] ?? R.ZERO

/** The value at x (Horner). */
export const at = (p: UPoly, x: number | Rational): Rational =>
  p.reduceRight<Rational>((acc, c) => R.add(R.mul(acc, q(x)), c), R.ZERO)

export const add = (a: UPoly, b: UPoly): UPoly =>
  trim(
    Array.from({ length: Math.max(a.length, b.length) }, (_, i) =>
      R.add(a[i] ?? R.ZERO, b[i] ?? R.ZERO),
    ),
  )

/** k · p. */
export const scale = (p: UPoly, k: number | Rational): UPoly => trim(p.map((c) => R.mul(c, q(k))))

export const sub = (a: UPoly, b: UPoly): UPoly => add(a, scale(b, -1))

export function mul(a: UPoly, b: UPoly): UPoly {
  if (a.length === 0 || b.length === 0) return []
  const out: Rational[] = Array.from({ length: a.length + b.length - 1 }, () => R.ZERO)
  a.forEach((ca, i) =>
    b.forEach((cb, j) => {
      out[i + j] = R.add(out[i + j]!, R.mul(ca, cb))
    }),
  )
  return trim(out)
}

/** The derivative p'. */
export const diff = (p: UPoly): UPoly => trim(p.slice(1).map((c, i) => R.mul(c, R.rat(i + 1))))

/** The antiderivative with constant 0. */
export const anti = (p: UPoly): UPoly =>
  p.length === 0 ? [] : trim([R.ZERO, ...p.map((c, i) => R.div(c, R.rat(i + 1)))])

/** The definite integral from lo to hi. */
export function integrate(p: UPoly, lo: number | Rational, hi: number | Rational): Rational {
  const F = anti(p)
  return R.sub(at(F, hi), at(F, lo))
}

/** k · (x − r₁)(x − r₂)…; a root repeated stands for a double root. */
export const fromRoots = (k: number | Rational, roots: readonly (number | Rational)[]): UPoly =>
  roots.reduce<UPoly>((p, r) => mul(p, [R.neg(q(r)), R.ONE]), trim([q(k)]))

export interface ToExprOptions extends CollectOptions {
  /** The variable (default x). */
  readonly variable?: string
}

/**
 * The polynomial as an expression in collected form, highest power first:
 * 2x³ − x + 5. A fraction coefficient is written as `polyToExpr` does (x²/2),
 * or in front (½x²) with `fractionFactor`. The zero polynomial is 0.
 */
export function toExpr(p: UPoly, options: ToExprOptions = {}): Expr {
  const name = options.variable ?? 'x'
  const sparse = new Map<string, Rational>()
  p.forEach((c, i) => {
    if (c.n !== 0) sparse.set(i === 0 ? '' : i === 1 ? name : `${name}^${i}`, c)
  })
  return polyToExpr(sparse, options)
}

/**
 * The polynomial with a value shown in place of x, term by term, as a step
 * writes it before working it out: 3 · 2² − 3, 2 · (−1)³ + 4 · (−1). A
 * negative or fractional value is bracketed.
 */
export function atExpr(p: UPoly, value: number | Rational): Expr {
  const x = q(value)
  const plain = x.n >= 0 && x.d === 1
  const shown = plain ? num(x) : group(x.d === 1 ? num(x) : fractionOf(x))
  const parts: (Expr | undefined)[] = []
  for (let i = p.length - 1; i >= 0; i--) {
    const c = p[i]!
    parts.push(i === 0 ? term(c) : term(c, i === 1 ? shown : pow(shown, i)))
  }
  return sum(parts)
}

const fractionOf = (x: Rational): Expr => {
  const body: Expr = { t: 'div', num: num(Math.abs(x.n)), den: num(x.d) }
  return x.n < 0 ? { t: 'neg', arg: body } : body
}

/** The polynomial of an expression in one variable, or undefined (other letters, not a polynomial). */
export function fromExpr(e: Expr, variable = 'x'): UPoly | undefined {
  const sparse = toPoly(e)
  if (!sparse) return undefined
  const out: Rational[] = []
  for (const [key, c] of sparse) {
    let power: number
    if (key === '') power = 0
    else if (key === variable) power = 1
    else if (key.startsWith(`${variable}^`) && !key.includes('*')) {
      power = Number(key.slice(variable.length + 1))
    } else return undefined
    while (out.length <= power) out.push(R.ZERO)
    out[power] = c
  }
  return trim(out)
}

/** xⁿ as an expression: x for n = 1. */
export const xPow = (n: number, variable = 'x'): Expr =>
  n === 1 ? v(variable) : pow(v(variable), n)
