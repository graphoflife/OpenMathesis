/**
 * The mathematics of a parabola f(x) = a(x − u)² + v shared by the generators
 * of fn.quadratic (theory.md section 1): the normal form a·x² + b·x + c with
 * b = −2au and c = au² + v, the zeros u ± √(−v/a), and the three forms as
 * expressions. Every parabola is stored by a, u, v (rationals, plain JSON).
 */
import { E, R, rat, UP, type Expr, type Rational, type Rng, type UPoly } from '@openmathesis/core'
import type { Toolkit } from '@openmathesis/pack-sdk'

export type Q = Rational

export const x = E.v('x')
export const xSquared = E.pow(x, 2)

/** f(x). */
export const fx = E.apply('f', x)

export const num = (v: Q | number): Expr => (typeof v === 'number' ? E.num(v) : E.num(v.n, v.d))

/** The value written in place of x: in brackets when negative. */
export const valueOf = (v: Q): Expr => (R.sign(v) < 0 ? E.group(num(v)) : num(v))

export const toNumber = (v: Q): number => v.n / v.d

/** The coefficients b, c of the normal form. */
export function coeffs(a: Q, u: Q, v: Q): { b: Q; c: Q } {
  return {
    b: R.mul(rat(-2), R.mul(a, u)),
    c: R.add(R.mul(a, R.mul(u, u)), v),
  }
}

/** a(x − u)² + v at x. */
export const valueAt = (a: Q, u: Q, v: Q, at: Q): Q => {
  const d = R.sub(at, u)
  return R.add(R.mul(a, R.mul(d, d)), v)
}

/** a·x² + b·x + c as a polynomial (lowest power first). */
export const normalPoly = (a: Q, b: Q, c: Q): UPoly => UP.of(c, b, a)

/**
 * a·x² + b·x + c, terms with coefficient 0 left out, a fraction coefficient in front (½x²). The
 * number c stays one number node (not \frac), so answers keep their shape.
 */
export const normalExpr = (a: Q, b: Q, c: Q): Expr =>
  E.sum([E.term(a, xSquared), E.term(b, x), R.sign(c) === 0 ? undefined : num(c)])

/**
 * a·x² + b·x + c with a number in place of x as this topic writes it: (−2) · 3² − 8 · 3 + 3, the
 * value as a decimal (0.5², not (½)²) and a negative a in brackets. `UP.atExpr` writes fractions
 * and −2 · 3², so this form stays here.
 */
export function normalAtExpr(a: Q, b: Q, c: Q, at: Q): Expr {
  const p = E.pow(valueOf(at), 2)
  const parts: Expr[] = [R.eq(a, rat(1)) ? p : E.mul(valueOf(a), p)]
  const bx = E.mul(num(R.abs(b)), valueOf(at))
  if (R.sign(b) !== 0) parts.push(R.sign(b) < 0 ? E.neg(bx) : bx)
  if (R.sign(c) !== 0) parts.push(num(c))
  return E.add(...parts)
}

/** x − r (x + 3 for r = −3, x for r = 0). */
export const bracketOf = (r: Q): Expr => (R.sign(r) === 0 ? x : E.add(x, num(R.neg(r))))

/** a(x − u)² + v. */
export const vertexExpr = (a: Q, u: Q, v: Q): Expr =>
  E.sum([
    E.term(a, R.sign(u) === 0 ? xSquared : E.pow(E.group(bracketOf(u)), 2)),
    R.sign(v) === 0 ? undefined : num(v),
  ])

/** a(x − x₁)(x − x₂), a factor x written without brackets. */
export function factoredExpr(a: Q, z1: Q, z2: Q): Expr {
  const factor = (r: Q) => (R.sign(r) === 0 ? x : E.group(bracketOf(r)))
  const zeroFirst = R.sign(z2) === 0 ? [z2, z1] : [z1, z2]
  return E.term(a, E.mul(factor(zeroFirst[0]!), factor(zeroFirst[1]!)))!
}

/** The zeros of a(x − u)² + v when they are rational, smaller first; [] if none. */
export function rationalZeros(a: Q, u: Q, v: Q): Q[] | undefined {
  const s = R.div(R.neg(v), a)
  if (R.sign(s) < 0) return []
  if (R.sign(s) === 0) return [u]
  const r = sqrtQ(s)
  return r ? [R.sub(u, r), R.add(u, r)] : undefined
}

const intSqrt = (n: number): number | undefined => {
  if (n < 0) return undefined
  const r = Math.round(Math.sqrt(n))
  return r * r === n ? r : undefined
}

/** The root of a rational square (9/4 → 3/2), or undefined. */
export function sqrtQ(q: Q): Q | undefined {
  const n = intSqrt(q.n)
  const d = intSqrt(q.d)
  return n === undefined || d === undefined ? undefined : rat(n, d)
}

/** "f(x) = …" as an equation. */
export const fEq = (e: Expr) => E.eq(fx, e)

/** A random nonzero integer in −max…max. */
export const nonzero = (rng: Rng, max: number): number =>
  rng.int(1, max) * (rng.chance(0.5) ? -1 : 1)

/** u = −b/(2a) = … = u, as LaTeX. */
export function uFormula(t: Toolkit, a: Q, b: Q, u: Q): string {
  const rule = E.neg(E.frac(E.v('b'), E.mul(E.num(2), E.v('a'))))
  const step = E.neg(E.frac(num(b), E.mul(E.num(2), valueOf(a))))
  return t.latex(E.chain('=', E.v('u'), rule, step, num(u)))
}

/** f(u) = a·u² + b·u + c = v, as LaTeX. */
export function vFormula(t: Toolkit, a: Q, b: Q, c: Q, u: Q): string {
  return t.latex(
    E.chain(
      '=',
      E.apply('f', num(u)),
      normalAtExpr(a, b, c, u),
      num(UP.at(normalPoly(a, b, c), u)),
    ),
  )
}
