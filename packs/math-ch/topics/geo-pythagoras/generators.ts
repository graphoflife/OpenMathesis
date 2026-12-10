/**
 * Generators of geo.pythagoras (theory.md). Every length comes from a Pythagorean triple (also
 * scaled, also decimal), so every root is exact.
 *
 * - geo.pyth.hyp.basic: c² from the squares on the legs (squared paper); the hypotenuse with small
 *   triples; "which side is the hypotenuse?" and hypotenuses of turned triangles with other letters;
 *   larger and decimal triples, also as bare text.
 * - geo.pyth.leg.basic: a leg with small triples; turned triangles with other letters; larger and
 *   decimal triples; bare text where the student finds the hypotenuse from the right angle.
 * - geo.pyth.apply.basic: diagonal of a rectangle; ladder and rectangle side; distance of two points
 *   and the converse; height of an isosceles triangle and distances across the axes; all mixed with
 *   larger numbers; extended: the space diagonal of a cuboid.
 */
import { hypGenerator } from './hyp.ts'
import { legGenerator } from './leg.ts'
import { applyGenerator } from './apply.ts'

export { applyGenerator, hypGenerator, legGenerator }

export const generators = [hypGenerator, legGenerator, applyGenerator]
