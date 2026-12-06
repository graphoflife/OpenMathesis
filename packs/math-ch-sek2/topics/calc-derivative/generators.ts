/**
 * Generators of calc.derivative (theory.md), one per skill:
 * - calc.diff.rate.basic (rate.ts): average rate from a table and from a term, the difference
 *   quotient as a term in h, its limit, the quotient for a small h, the meaning of f'(a).
 * - calc.diff.power.basic (power.ts): one power, polynomials, roots and reciprocals, mixed
 *   terms, f'(a) of a polynomial.
 * - calc.diff.tangent.basic (tangent.ts): slope, y-intercept and equation of the tangent,
 *   tangents to c/x and c·√x, the zero of the tangent.
 * - calc.diff.functions.basic (functions.ts): sin, cos, eˣ, sums with factors, ln x and
 *   powers, f'(a) at 0, π/2, π, 1 or e.
 * - calc.diff.rules.basic (rules.ts): outer and inner function, product rule, chain rule with
 *   a linear and a general inner function, quotient rule, a rule inside a rule.
 */
import { calcDiffFunctionsGenerator } from './functions.ts'
import { calcDiffPowerGenerator } from './power.ts'
import { calcDiffRateGenerator } from './rate.ts'
import { calcDiffRulesGenerator } from './rules.ts'
import { calcDiffTangentGenerator } from './tangent.ts'

export {
  calcDiffRateGenerator,
  calcDiffPowerGenerator,
  calcDiffTangentGenerator,
  calcDiffFunctionsGenerator,
  calcDiffRulesGenerator,
}

export const generators = [
  calcDiffRateGenerator,
  calcDiffPowerGenerator,
  calcDiffTangentGenerator,
  calcDiffFunctionsGenerator,
  calcDiffRulesGenerator,
]
