/**
 * Generators of fn.concept (theory.md section 4):
 * - fn.notation.basic: function values f(a) of linear, quadratic, fraction and root rules, f(a + c),
 *   f(kx) and f(−x) as terms, solving f(x) = c (notation.ts).
 * - fn.domain.basic: excluded values, domain boundaries, the domain as a choice, the smallest or
 *   largest value and the range (domain.ts).
 * - fn.inverse.basic: inverse functions of linear rules, values f⁻¹(c), inverses of √(x − a) and
 *   x² + a, invertibility and reflected points (inverse.ts).
 * - fn.compose.basic: values and terms of f(g(x)), inner and outer function (compose.ts).
 */
import { fnComposeGenerator } from './compose.ts'
import { fnDomainGenerator } from './domain.ts'
import { fnInverseGenerator } from './inverse.ts'
import { fnNotationGenerator } from './notation.ts'

export { fnComposeGenerator, fnDomainGenerator, fnInverseGenerator, fnNotationGenerator }

export const generators = [
  fnNotationGenerator,
  fnDomainGenerator,
  fnInverseGenerator,
  fnComposeGenerator,
]
