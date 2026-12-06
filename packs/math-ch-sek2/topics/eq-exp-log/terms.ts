/** Small term builders shared by the generators of eq.exp-log: clean signs, no "+ −3". */
import { E, R, rat, type Expr, type Rational } from '@openmathesis/core'
import { numExpr } from './notation.ts'

const x = E.v('x')

/** c · term with c ≠ 0: x, −x, 3x, −3x. */
function scaled(c: number, term: Expr): Expr {
  if (c === 1) return term
  if (c === -1) return E.neg(term)
  return c < 0 ? E.neg(E.mul(E.num(-c), term)) : E.mul(E.num(c), term)
}

/** A sum of terms with clean signs: the first term as is, later negatives as "− a". */
function sum(terms: readonly Expr[]): Expr {
  if (terms.length === 0) return E.num(0)
  if (terms.length === 1) return terms[0]!
  const [first, ...rest] = terms
  return E.add(first!, ...rest)
}

/** p·x + q (p may be 0). */
export function linExpr(p: number, q: number | Rational): Expr {
  const qr = typeof q === 'number' ? rat(q) : q
  const terms: Expr[] = []
  if (p !== 0) terms.push(scaled(p, x))
  if (qr.n !== 0 || terms.length === 0) {
    if (terms.length === 0) terms.push(numExpr(qr))
    else terms.push(qr.n < 0 ? E.neg(numExpr(R.neg(qr))) : numExpr(qr))
  }
  return sum(terms)
}

/** a·x² + p·x + q. */
export function quadExpr(a: number, p: number, q: number): Expr {
  const terms: Expr[] = [scaled(a, E.pow(x, 2))]
  if (p !== 0) terms.push(scaled(p, x))
  if (q !== 0) terms.push(q < 0 ? E.neg(E.num(-q)) : E.num(q))
  return sum(terms)
}

/** c · (p·x + q) as written, with the bracket. */
export const timesLin = (c: number, p: number, q: number): Expr =>
  c === 1 ? linExpr(p, q) : E.mul(E.num(c), E.group(linExpr(p, q)))

/** x = value as an equation. */
export const xIs = (v: Expr): ReturnType<typeof E.eq> => E.eq(x, v)

export { x as X_EXPR }
