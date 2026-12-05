/**
 * Generators of fn.linear (theory.md section 3):
 * - fn.table.basic: complete a Wertetabelle from a rule, find x for a y, continue a table (table.ts).
 * - fn.graph.read.basic: read y or x off a line, grid steps 1, 2, 5; rising or falling; which line
 *   fits a table (graph.ts).
 * - fn.slope.basic: m from a slope triangle, q from a graph, m from a table or two points, m or q
 *   from an equation in another form (slope.ts).
 * - fn.equation.basic: y = mx + q from a graph, a table, slope and point, two points, a story
 *   (equation.ts).
 */
import { fnEquationGenerator } from './equation.ts'
import { fnGraphReadGenerator } from './graph.ts'
import { fnSlopeGenerator } from './slope.ts'
import { fnTableGenerator } from './table.ts'

export { fnEquationGenerator, fnGraphReadGenerator, fnSlopeGenerator, fnTableGenerator }

export const generators = [
  fnTableGenerator,
  fnGraphReadGenerator,
  fnSlopeGenerator,
  fnEquationGenerator,
]
