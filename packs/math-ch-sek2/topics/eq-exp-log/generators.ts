/**
 * Generators of eq.exp-log (theory.md), one per skill:
 * - eq.exp.same-base.basic (samebase.ts): powers of the base, negative exponents and x + q,
 *   a common base with fractional results, linear exponents on both sides, a quadratic
 *   exponent (choose the solution set).
 * - eq.exp.log.basic (explog.ts): bˣ = c, a · bˣ = c (also savings), b^(px + q) = c, two bases,
 *   substitution; exact (ln) or rounded to 2 decimals.
 * - eq.log.basic (logeq.ts): the definition, equal logs, two logs with a false solution,
 *   domain and solution set with a valid negative solution.
 */
import { eqExpLogGenerator } from './explog.ts'
import { eqLogGenerator } from './logeq.ts'
import { eqExpSameBaseGenerator } from './samebase.ts'

export { eqExpLogGenerator, eqExpSameBaseGenerator, eqLogGenerator }

export const generators = [eqExpSameBaseGenerator, eqExpLogGenerator, eqLogGenerator]
