/**
 * Generators of vec.basics (theory.md section 7), one per skill:
 * - vec.coords.basic (coords.ts): AB from two points, sums and multiples in the plane and in space,
 *   the midpoint, the fourth vertex of a parallelogram, collinearity.
 * - vec.length.basic (length.ts): lengths in the plane and in space, distances, a vector of given
 *   length or the unit vector, exact roots.
 * - vec.dot.basic (dot.ts): the dot product, the angle, orthogonal or not, a parameter for
 *   orthogonality, an angle in a triangle.
 * - vec.cross.basic (cross.ts): the area in the plane (2D determinant), the cross product, the area
 *   of a parallelogram and a triangle in space, a normal vector.
 */
import { vecCoordsGenerator } from './coords.ts'
import { vecCrossGenerator } from './cross.ts'
import { vecDotGenerator } from './dot.ts'
import { vecLengthGenerator } from './length.ts'

export { vecCoordsGenerator, vecCrossGenerator, vecDotGenerator, vecLengthGenerator }

export const generators = [
  vecCoordsGenerator,
  vecLengthGenerator,
  vecDotGenerator,
  vecCrossGenerator,
]
