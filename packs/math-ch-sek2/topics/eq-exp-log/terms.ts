/** The linear and quadratic terms of eq.exp-log, built with core's `E.term` and `E.sum`. */
import { E, type Expr } from '@openmathesis/core'

const x = E.v('x')

/** p·x + q (p may be 0). */
export const linExpr = (p: number, q: number): Expr => E.sum([E.term(p, x), E.term(q)])

/** a·x² + p·x + q. */
export const quadExpr = (a: number, p: number, q: number): Expr =>
  E.sum([E.term(a, E.pow(x, 2)), E.term(p, x), E.term(q)])

/** c · (p·x + q) as written, with the bracket. */
export const timesLin = (c: number, p: number, q: number): Expr =>
  c === 1 ? linExpr(p, q) : E.mul(E.num(c), E.group(linExpr(p, q)))

export { x as X_EXPR }
