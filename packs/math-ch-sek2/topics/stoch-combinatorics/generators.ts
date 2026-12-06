/**
 * Generators of stoch.combinatorics (theory.md): the product rule (product.ts), factorials and
 * ordered choices (permutation.ts), the binomial coefficient (binomial.ts) and counting in steps
 * (mixed.ts). Shared counting helpers are in count.ts.
 */
import { binomialGenerator } from './binomial.ts'
import { mixedGenerator } from './mixed.ts'
import { permutationGenerator } from './permutation.ts'
import { productGenerator } from './product.ts'

export const generators = [
  productGenerator,
  permutationGenerator,
  binomialGenerator,
  mixedGenerator,
]
