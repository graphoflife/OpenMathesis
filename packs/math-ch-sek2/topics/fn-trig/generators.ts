/**
 * Generators of fn.trig (theory.md section 7), one per skill:
 * - fn.trig.radian.basic (radian.ts): special angles to radians and back, any angle with the
 *   calculator, the arc length, degrees or radians (choice).
 * - fn.trig.graph.basic (graph.ts): values and range, amplitude and extremes, the period, the phase
 *   shift, a, d and p from a high and a low point, the shift with an inner factor.
 * - fn.trig.equation.basic (equation.ts): smallest positive solution for c ≥ 0 and c < 0, number of
 *   solutions or solution set, 2 sin x − 1 = 0, degrees and tan x = c, sin(2x) = c.
 */
import { fnTrigEquationGenerator } from './equation.ts'
import { fnTrigGraphGenerator } from './graph.ts'
import { fnTrigRadianGenerator } from './radian.ts'

export { fnTrigEquationGenerator, fnTrigGraphGenerator, fnTrigRadianGenerator }

export const generators = [fnTrigRadianGenerator, fnTrigGraphGenerator, fnTrigEquationGenerator]
