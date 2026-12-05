/**
 * Generators of geo.similarity (theory.md): enlarge.ts (geo.enlarge) and
 * similar.ts (geo.similar); the level stages are described there.
 */
import { enlargeGenerator } from './enlarge.ts'
import { similarGenerator } from './similar.ts'

export { enlargeGenerator, similarGenerator }
export type { EnlargeData } from './enlarge.ts'
export type { SimilarData } from './similar.ts'

export const generators = [enlargeGenerator, similarGenerator]
