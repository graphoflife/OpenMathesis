/**
 * Generators of geo.solids (theory.md section 3, item families):
 * - geo.solids.name.basic: name a drawn solid (four, then seven), an everyday object, a property.
 * - geo.cubes.count.basic: cube buildings in one layer, in layers, from a Bauplan, with hidden cubes,
 *   and the cubes missing to a cuboid.
 * - geo.solids.count.basic: faces, edges, vertices of cube and cuboid, flat faces of round solids,
 *   prism and pyramid, faces of one shape and edges of one length.
 * - geo.nets.basic: cube net yes or no, which of A–D, the opposite face, dice nets, cuboid nets.
 */
import { cubesGenerator } from './cubes.ts'
import { countGenerator } from './count.ts'
import { nameGenerator } from './name.ts'
import { netsGenerator } from './nets.ts'

export const generators = [nameGenerator, cubesGenerator, countGenerator, netsGenerator]
