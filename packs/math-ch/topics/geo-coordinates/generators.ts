/**
 * Generators of geo.coordinates (theory.md).
 *
 * - geo.coord.read1.basic: first quadrant. Read a marked point (point answer); pick the labelled point
 *   with given coordinates (choice); points on an axis with the swapped pair as a distractor; extended:
 *   axes with step 2 (0–20) or step 5 (0–40).
 * - geo.coord.read4.basic: four quadrants, axes −6 to 6. Read a point; pick the labelled point; name
 *   the quadrant of a point without a picture (−10 to 10); reflect a point at an axis.
 * - geo.coord.shapes.basic: fourth corner of a rectangle (first quadrant); length of a side parallel to
 *   an axis, also across zero; fourth corner of a parallelogram or square in four quadrants; area of an
 *   axis-parallel rectangle from its corners.
 */
import { geoCoordRead1Generator } from './read1.ts'
import { geoCoordRead4Generator } from './read4.ts'
import { geoCoordShapesGenerator } from './shapes.ts'

export { geoCoordRead1Generator, geoCoordRead4Generator, geoCoordShapesGenerator }

export const generators = [geoCoordRead1Generator, geoCoordRead4Generator, geoCoordShapesGenerator]
