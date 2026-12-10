/**
 * Generators of geo.perimeter-area (theory.md).
 *
 * - geo.perimeter.grid: perimeter on squared paper; rectangles, step shapes, "which figure has the
 *   largest perimeter?" (choice), shapes with a notch.
 * - geo.area.grid: area on squared paper; counting squares, rows times squares per row, half squares,
 *   "which figure has the largest area?" (choice).
 * - geo.rect.perimeter: rectangle with labelled sides; squares and metres; missing side from the
 *   perimeter; word problems (fence, gate, frame, running round a hall).
 * - geo.rect.area: rectangle up to 10 × 10; tens; missing side or the side of a square; word problems.
 * - geo.area.composite: L-shape all labelled; L-shape with two sides to work out; rectangle minus a
 *   rectangle; perimeter of an L- or U-shape with missing sides.
 * - geo.triangle.area: right triangle on the grid; triangle with base and height; slanted side labelled
 *   or parallelogram; obtuse triangle with the height outside; missing height or base (extended).
 *
 * Every figure is a `figure` scene. Lengths are whole numbers; the answer box carries the unit.
 */
import { perimeterGridGenerator } from './perimeter-grid.ts'
import { areaGridGenerator } from './area-grid.ts'
import { rectPerimeterGenerator } from './rect-perimeter.ts'
import { rectAreaGenerator } from './rect-area.ts'
import { compositeGenerator } from './composite.ts'
import { triangleGenerator } from './triangle.ts'

export {
  areaGridGenerator,
  compositeGenerator,
  perimeterGridGenerator,
  rectAreaGenerator,
  rectPerimeterGenerator,
  triangleGenerator,
}

export const generators = [
  perimeterGridGenerator,
  areaGridGenerator,
  rectPerimeterGenerator,
  rectAreaGenerator,
  compositeGenerator,
  triangleGenerator,
]
