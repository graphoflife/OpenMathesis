/**
 * Generators of calc.limits (theory.md section 7), one per skill:
 * - calc.limit.point.basic (point.ts): the limit from a value table, by substituting, 0/0 by
 *   factoring and cancelling, one-sided limits (|x − a|, piecewise, the sign at a pole) and
 *   cancelling with coefficients.
 * - calc.limit.infinity.basic (infinity.ts): basic functions at ±∞, rational functions with a
 *   smaller or equal numerator degree, horizontal and vertical asymptotes, and "which case?".
 * - calc.continuity.basic (continuity.ts): classify a point, a one-sided limit at a join, one
 *   parameter, filling a gap, and two parameters.
 */
import { calcContinuityGenerator } from './continuity.ts'
import { calcLimitInfinityGenerator } from './infinity.ts'
import { calcLimitPointGenerator } from './point.ts'

export { calcContinuityGenerator, calcLimitInfinityGenerator, calcLimitPointGenerator }

export const generators = [
  calcLimitPointGenerator,
  calcLimitInfinityGenerator,
  calcContinuityGenerator,
]
