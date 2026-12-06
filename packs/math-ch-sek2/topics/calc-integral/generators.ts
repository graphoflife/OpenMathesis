/**
 * Generators of calc.integral (theory.md), one per skill:
 * - calc.int.antiderivative.basic (antiderivative.ts): check a given F, powers and sums, sin, cos,
 *   eˣ and 1/x, roots and fractions as powers, a linear inner function, F through a point.
 * - calc.int.definite.basic (definite.ts): F(b) − F(a) with F given, polynomials, exact values
 *   with π, e and ln, a linear inner function, reversed bounds, the split rule and a missing bound.
 * - calc.int.area.basic (area.ts): a graph above the x-axis, a parabola and the x-axis, a change
 *   of sign, between two graphs, three intersections.
 * - calc.int.apply.basic (apply.ts): stock from a rate, mean value, volumes of rotation, the
 *   meaning of ∫r dt and the mean of a rate.
 */
import { calcIntAntiderivativeGenerator } from './antiderivative.ts'
import { calcIntApplyGenerator } from './apply.ts'
import { calcIntAreaGenerator } from './area.ts'
import { calcIntDefiniteGenerator } from './definite.ts'

export {
  calcIntAntiderivativeGenerator,
  calcIntApplyGenerator,
  calcIntAreaGenerator,
  calcIntDefiniteGenerator,
}

export const generators = [
  calcIntAntiderivativeGenerator,
  calcIntDefiniteGenerator,
  calcIntAreaGenerator,
  calcIntApplyGenerator,
]
