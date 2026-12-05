/**
 * Generators of prob.chance (theory.md section 3, item families per skill):
 * prob.likely (likely.ts), prob.count (count.ts), prob.laplace (laplace.ts)
 * and prob.tree (tree.ts).
 */
import { countGenerator } from './count.ts'
import { laplaceGenerator } from './laplace.ts'
import { likelyGenerator } from './likely.ts'
import { treeGenerator } from './tree.ts'

export { countGenerator, laplaceGenerator, likelyGenerator, treeGenerator }

export const generators = [likelyGenerator, countGenerator, laplaceGenerator, treeGenerator]
