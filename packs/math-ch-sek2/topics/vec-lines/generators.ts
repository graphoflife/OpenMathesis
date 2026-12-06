/**
 * Generators of vec.lines (theory.md section 7), one per skill; each file says what it asks
 * level by level:
 * - vec.line.basic (line.ts): a point for a given t, point on the line, the line through two
 *   points, the intersection with a coordinate plane, which t.
 * - vec.line.position.basic (position.ts): parallel directions, identical or parallel, the
 *   intersection point, the four cases, intersection with the third equation.
 * - vec.plane.basic (plane.ts): d from point and normal, point in the plane, intercepts, the
 *   normal from three points, d from three points.
 * - vec.plane.intersect.basic (intersect.ts): t and point of line and plane, distance
 *   point–plane (whole and rounded), angle line–plane.
 */
import { vecPlaneIntersectGenerator } from './intersect.ts'
import { vecLineGenerator } from './line.ts'
import { vecPlaneGenerator } from './plane.ts'
import { vecLinePositionGenerator } from './position.ts'

export { vecLineGenerator, vecLinePositionGenerator, vecPlaneGenerator, vecPlaneIntersectGenerator }

export const generators = [
  vecLineGenerator,
  vecLinePositionGenerator,
  vecPlaneGenerator,
  vecPlaneIntersectGenerator,
]
