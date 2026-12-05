/**
 * Generators of geo.volume (theory.md section 3, "Item families"):
 * - geo.cuboid.volume.basic: count a cube building; V = a · b · c in cm³; a missing edge; litres from
 *   dm edges; extended: an edge in dm among cm edges, or litres from cm edges.
 * - geo.cuboid.surface.basic: S from a net; from a drawing; cube (S from a, a from S); open box;
 *   extended: the paint area of a room.
 * - geo.prism.volume.basic: right-angled triangle base; any triangle with its height and a slanted
 *   side; base area given (V or the length asked); extended: an L-shaped base.
 * - geo.cylinder.basic (π = 3.14): V from r; V from d; Mantel; surface; litres; extended: h from V.
 */
import { cuboidSurfaceGenerator, cuboidVolumeGenerator } from './cuboid.ts'
import { cylinderGenerator } from './cylinder.ts'
import { prismVolumeGenerator } from './prism.ts'

export type { CuboidSurfaceData, CuboidVolumeData } from './cuboid.ts'
export type { CylinderData } from './cylinder.ts'
export type { PrismData } from './prism.ts'
export { cuboidSurfaceGenerator, cuboidVolumeGenerator, cylinderGenerator, prismVolumeGenerator }

export const generators = [
  cuboidVolumeGenerator,
  cuboidSurfaceGenerator,
  prismVolumeGenerator,
  cylinderGenerator,
]
