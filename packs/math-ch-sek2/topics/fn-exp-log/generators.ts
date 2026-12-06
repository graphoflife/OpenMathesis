/**
 * Generators of fn.exp-log (theory.md), one per skill:
 * - fn.exp.growth.basic (growth.ts): percent and factor, value after n steps, the term a·bˣ from a
 *   rate or two values, months and base e, linear or exponential from a table.
 * - fn.exp.halflife.basic (halflife.ts): whole half-lives and doublings, T from p or b, the amount
 *   at any time, the rate per unit from T, the time until a share is left.
 * - fn.log.graph.basic (loggraph.ts): points and properties of bˣ and log_b x, the inverse of
 *   bˣ + k, shifted logs (asymptote, domain, zero), the term from a description of the graph.
 */
import { fnExpGrowthGenerator } from './growth.ts'
import { fnExpHalflifeGenerator } from './halflife.ts'
import { fnLogGraphGenerator } from './loggraph.ts'

export { fnExpGrowthGenerator, fnExpHalflifeGenerator, fnLogGraphGenerator }

export const generators = [fnExpGrowthGenerator, fnExpHalflifeGenerator, fnLogGraphGenerator]
