/**
 * Generators of eq.inequalities (theory.md section 7).
 * - eq.ineq.linear.basic (linear.ts): is n a solution / one step with a positive factor; dividing by a
 *   negative number; x on both sides; brackets and fractions; largest or smallest whole number and word
 *   problems; "all x" or "no x".
 * - eq.ineq.quadratic.basic (quadratic.ts): pure x² ⋚ d; factored form; normal form; a < 0, a common
 *   factor x and half zeros; D = 0 and D < 0; roots as boundaries. Solution sets as choices, or the
 *   number of whole solutions.
 */
import { linearGenerator } from './linear.ts'
import { quadraticGenerator } from './quadratic.ts'

export { linearGenerator, quadraticGenerator }

export const generators = [linearGenerator, quadraticGenerator]
