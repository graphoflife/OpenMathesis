/**
 * Generators of geo.trig-right (theory.md). Sides are named from the marked angle: Gegenkathete
 * (opp), Ankathete (adj), Hypotenuse (hyp).
 *
 * - trig.ratios.basic: which side is the Gegen-/Ankathete/Hypotenuse (α and β); sin, cos, tan as a
 *   fraction from a triple; turned triangles with other letters and "x/h is … of α"; exact values at
 *   30°, 45°, 60°; cos and tan from a given sin (or sin and tan from cos).
 * - trig.solve-right.basic: a leg from the hypotenuse with the ratio values given; then with the own
 *   calculator (unknown in the numerator); unknown in the denominator; an angle from two sides; mixed
 *   items, also text only with α or β; exact results at 30°, 45°, 60°.
 * - trig.apply.basic: slope in percent and degrees; ladder and Höhenwinkel; Tiefenwinkel and the eye
 *   height; isosceles triangles (roof, compasses) and rafters; two Höhenwinkel (two steps).
 */
import { ratiosGenerator } from './ratios.ts'
import { solveGenerator } from './solve.ts'
import { applyGenerator } from './apply.ts'

export { applyGenerator, ratiosGenerator, solveGenerator }

export const generators = [ratiosGenerator, solveGenerator, applyGenerator]
