/** The tiles of the village: drawn by the app's renderer from design tokens (no picture files). */
import type { TileDef } from '@openmathesis/world'

export const TILES: readonly TileDef[] = [
  { id: 'grass', walkable: true, look: 'grass' },
  { id: 'path', walkable: true, look: 'path' },
  { id: 'water', walkable: false, look: 'water' },
  { id: 'sand', walkable: true, look: 'sand' },
  { id: 'floor-wood', walkable: true, look: 'floor-wood' },
  { id: 'floor-tile', walkable: true, look: 'floor-tile' },
  { id: 'wall', walkable: false, look: 'wall' },
  { id: 'roof-red', walkable: false, look: 'roof-red' },
  { id: 'roof-blue', walkable: false, look: 'roof-blue' },
  { id: 'roof-green', walkable: false, look: 'roof-green' },
  { id: 'tree', walkable: false, look: 'tree' },
  { id: 'hedge', walkable: false, look: 'hedge' },
  { id: 'flowers', walkable: true, look: 'flowers' },
  { id: 'fence', walkable: false, look: 'fence' },
  { id: 'field', walkable: true, look: 'field' },
  { id: 'counter', walkable: false, look: 'counter' },
  { id: 'door', walkable: true, look: 'door' },
  { id: 'rug', walkable: true, look: 'rug' },
]
