/**
 * Generators of alg.powers-logs (theory.md), one per skill:
 * - alg.pow.rational.basic (rational.ts): unit fractions as exponents, m/n with whole results,
 *   negative exponents and fraction bases, roots of x as one power, simplifying roots.
 * - alg.log.def.basic (logdef.ts): powers of the base, zero and negative exponents, translating
 *   the two forms, fractional results, the unknown as base or Numerus.
 * - alg.log.laws.basic (loglaws.ts): one law with exact values, two logs to one value, splitting
 *   with x, change of base with the calculator, which law is true.
 */
import { algLogDefGenerator } from './logdef.ts'
import { algLogLawsGenerator } from './loglaws.ts'
import { algPowRationalGenerator } from './rational.ts'

export { algLogDefGenerator, algLogLawsGenerator, algPowRationalGenerator }

export const generators = [algPowRationalGenerator, algLogDefGenerator, algLogLawsGenerator]
