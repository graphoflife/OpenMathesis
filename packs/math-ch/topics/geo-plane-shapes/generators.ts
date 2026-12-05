/**
 * Generators of geo.plane-shapes (theory.md), in teaching order:
 * - geo.shapes.name.basic (name.ts): tap the shape among four, turned shapes, name one shape,
 *   count one kind in a Legebild.
 * - geo.shapes.count.basic (count.ts): corners and sides of triangles to non-convex polygons,
 *   "Welche Form bin ich?", corners of several shapes together.
 * - geo.shapes.properties.basic (properties.ts): right angles, parallel sides, choosing and
 *   naming quadrilaterals, the nesting of their names.
 */
import { geoShapesCountGenerator } from './count.ts'
import { geoShapesNameGenerator } from './name.ts'
import { geoShapesPropertiesGenerator } from './properties.ts'

export { geoShapesCountGenerator, geoShapesNameGenerator, geoShapesPropertiesGenerator }

export const generators = [
  geoShapesNameGenerator,
  geoShapesCountGenerator,
  geoShapesPropertiesGenerator,
]
