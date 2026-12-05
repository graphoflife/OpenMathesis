/**
 * Generators of geo.angles (theory.md):
 * - geo.angle.types.basic: spitz / recht / stumpf from a picture (upright, then turned), all six
 *   kinds from a size, which of two angles is larger, the angles of a quadrilateral.
 * - geo.angle.measure.basic: angles on squared paper, clock hands at whole hours, the minute hand
 *   turning, estimating, parts of a right or straight angle; extended: the moving hour hand.
 * - geo.angle.lines.basic: Nebenwinkel, Scheitelwinkel, round a point, parallels (Stufen-,
 *   Wechsel-, Nachbarwinkel), two steps.
 * - geo.angle.triangle.basic: third angle, right and isosceles triangles, an exterior angle, "is
 *   there such a triangle?".
 * - geo.angle.polygon.basic: quadrilateral, angle sum of an n-gon, missing angle in a pentagon or
 *   hexagon, regular polygons, corners from the angle sum.
 */
import { typesGenerator } from './kinds.ts'
import { linesGenerator } from './lines.ts'
import { measureGenerator } from './measure.ts'
import { polygonGenerator } from './polygon.ts'
import { triangleGenerator } from './triangle.ts'

export const generators = [
  typesGenerator,
  measureGenerator,
  linesGenerator,
  triangleGenerator,
  polygonGenerator,
]
