/**
 * Generators of fn.poly (theory.md section 7), one per skill:
 * - fn.power.basic (power.ts): values of xⁿ, points on the graph, symmetry, behaviour at ±∞ and
 *   near 0, term and description.
 * - fn.transform.basic (transform.ts): the image of a point under shifts, stretches and
 *   reflections, the parameters read from a term, c or d found from a point and its image.
 * - fn.poly.zeros.basic (zeros.ts): zeros from the factored form, by factoring out x, by
 *   substitution, multiplicity and sign change, degree and number of zeros.
 * - fn.poly.division.basic (division.ts): zero test, quotient by (x − a), guessing a zero, the
 *   whole chain, a missing power, the remainder and a leading coefficient other than 1.
 */
import { fnPolyDivisionGenerator } from './division.ts'
import { fnPowerGenerator } from './power.ts'
import { fnTransformGenerator } from './transform.ts'
import { fnPolyZerosGenerator } from './zeros.ts'

export { fnPolyDivisionGenerator, fnPolyZerosGenerator, fnPowerGenerator, fnTransformGenerator }

export const generators = [
  fnPowerGenerator,
  fnTransformGenerator,
  fnPolyZerosGenerator,
  fnPolyDivisionGenerator,
]
