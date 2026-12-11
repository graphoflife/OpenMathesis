export * from './locale.ts'
export * from './text.ts'
export * from './typography.ts'
export * from './bytes.ts'
export * from './color.ts'
export * from './subject.ts'
export * from './school-year.ts'
export * from './rng.ts'
/** Rational arithmetic as a namespace (R.add, R.mul, …); the common names also directly. */
export * as R from './rational.ts'
export { rat, gcd, lcm, isRational, ZERO, ONE, type Rational } from './rational.ts'
export * from './notation.ts'
export * from './units.ts'
export * from './money.ts'
/** Expression builders as a namespace (E.add, E.num, E.v, …). */
export * as E from './expr.ts'
export {
  toLatex,
  toText,
  variablesOf,
  isImplicitFactor,
  isNegative,
  negTakesProduct,
  fractionExpr,
  mixedExpr,
  FN_NAMES,
  REL_OPS,
  PI,
  EULER,
  INF,
  childrenOf,
  mapChildren,
  isEulerBase,
  isTenBase,
  type Expr,
  type Equation,
  type FnName,
  type ConstName,
  type RelOp,
} from './expr.ts'
/** Dense polynomials in one variable, lowest power first, as a namespace (UP.at, UP.diff, …). */
export * as UP from './upoly.ts'
export type { UPoly } from './upoly.ts'
export * from './parse.ts'
export * from './poly.ts'
export * from './evaluate.ts'
export * from './form.ts'
export * from './simplify.ts'
export * from './calculus.ts'
export * from './answer.ts'
export * from './words.ts'
