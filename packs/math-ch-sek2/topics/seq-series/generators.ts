/**
 * Generators of seq.series (theory.md section 4):
 * - seq.arith.basic: next term, a_n far ahead, the explicit formula, d and a₁ from two terms or a
 *   recursive rule, the place n of a value and word problems (arith.ts).
 * - seq.geom.basic: next term, a_n far ahead, the explicit formula, q from two terms, "arithmetic,
 *   geometric or neither?", growth in percent and the first term above a bound (geom.ts).
 * - seq.sum.basic: 1 + 2 + … + n, arithmetic sums, the sum sign, geometric sums, a savings plan and
 *   the number of terms from the sum (sum.ts).
 * - seq.geom.infinite.basic: infinite geometric series, convergent or divergent, repeating decimals,
 *   a bouncing ball, a₁ from the sum and nested figures (infinite.ts).
 */
import { seqArithGenerator } from './arith.ts'
import { seqGeomGenerator } from './geom.ts'
import { seqGeomInfiniteGenerator } from './infinite.ts'
import { seqSumGenerator } from './sum.ts'

export { seqArithGenerator, seqGeomGenerator, seqGeomInfiniteGenerator, seqSumGenerator }

export const generators = [
  seqArithGenerator,
  seqGeomGenerator,
  seqSumGenerator,
  seqGeomInfiniteGenerator,
]
