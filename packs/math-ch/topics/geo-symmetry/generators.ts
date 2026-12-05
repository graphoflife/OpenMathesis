/**
 * Generators of geo.symmetry (theory.md):
 * - geo.symmetry.axis.basic: is the line a mirror axis (upright lines), which line a–d is one, how
 *   many axes a shape has, then shapes with slanted axes and "which figure has exactly two".
 * - geo.symmetry.mirror.basic: the image of a point (vertical, then horizontal axis), the distance
 *   P to P', completing a symmetric figure, the image of a figure, a diagonal axis and figures that
 *   cross the axis.
 */
import { axisGenerator } from './axis.ts'
import { mirrorGenerator } from './mirror.ts'

export { axisGenerator, mirrorGenerator }

export const generators = [axisGenerator, mirrorGenerator]
