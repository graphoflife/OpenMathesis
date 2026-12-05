/**
 * Maps: the Tiled JSON subset of docs/specs/world-pack.md, written as text
 * with `asciiMap`, and what the world needs from them: walkable cells,
 * objects, path finding (4 directions, breadth first) and reachability.
 */
import type {
  ObjectType,
  TileDef,
  TiledMap,
  TiledObject,
  TiledObjectLayer,
  TiledTileLayer,
} from './types.ts'

export const TILE_SIZE = 32
export const TILESET = 'omp-tiles'

export interface Cell {
  readonly x: number
  readonly y: number
}

/** A marker on an ASCII map: an object at that cell, drawn on the ground tile `under`. */
export interface AsciiMarker {
  readonly type: ObjectType
  readonly name?: string
  /** `place`, `station` or `npc` id, as the object's property. */
  readonly ref?: string
  readonly under: string
}

/**
 * A Tiled map from rows of characters. `ground` maps a character to a tile
 * id; `things` (optional) to a tile drawn above the ground, on `under`;
 * `markers` to an object. Every row must have the same length.
 */
export function asciiMap(
  rows: readonly string[],
  tiles: readonly TileDef[],
  legend: {
    readonly ground: Readonly<Record<string, string>>
    readonly things?: Readonly<Record<string, { readonly tile: string; readonly under: string }>>
    readonly markers?: Readonly<Record<string, AsciiMarker>>
  },
): TiledMap {
  const height = rows.length
  const width = rows[0]?.length ?? 0
  const gid = (id: string) => {
    const i = tiles.findIndex((t) => t.id === id)
    if (i < 0) throw new Error(`asciiMap: unknown tile ${id}`)
    return i + 1
  }
  const ground: number[] = []
  const things: number[] = []
  const objects: TiledObject[] = []
  rows.forEach((row, y) => {
    if (row.length !== width)
      throw new Error(`asciiMap: row ${y} has ${row.length} cells, not ${width}`)
    ;[...row].forEach((ch, x) => {
      const marker = legend.markers?.[ch]
      const thing = legend.things?.[ch]
      const tile = marker?.under ?? thing?.under ?? legend.ground[ch]
      if (!tile) throw new Error(`asciiMap: no tile for "${ch}" at ${x},${y}`)
      ground.push(gid(tile))
      things.push(thing ? gid(thing.tile) : 0)
      if (marker) {
        const key = marker.type === 'door' ? 'place' : marker.type
        objects.push({
          id: objects.length + 1,
          name: marker.name ?? marker.ref ?? marker.type,
          type: marker.type,
          x: x * TILE_SIZE,
          y: y * TILE_SIZE,
          width: TILE_SIZE,
          height: TILE_SIZE,
          ...(marker.ref ? { properties: [{ name: key, type: 'string', value: marker.ref }] } : {}),
        })
      }
    })
  })
  const layers: (TiledTileLayer | TiledObjectLayer)[] = [
    { type: 'tilelayer', name: 'ground', width, height, data: ground },
  ]
  if (things.some((g) => g > 0))
    layers.push({ type: 'tilelayer', name: 'things', width, height, data: things })
  layers.push({ type: 'objectgroup', name: 'objects', objects })
  return {
    type: 'map',
    orientation: 'orthogonal',
    infinite: false,
    width,
    height,
    tilewidth: TILE_SIZE,
    tileheight: TILE_SIZE,
    tilesets: [{ firstgid: 1, name: TILESET }],
    layers,
  }
}

export const tileLayers = (map: TiledMap): TiledTileLayer[] =>
  map.layers.filter((l): l is TiledTileLayer => l.type === 'tilelayer')

export const mapObjects = (map: TiledMap): TiledObject[] =>
  map.layers.flatMap((l) => (l.type === 'objectgroup' ? l.objects : []))

export const cellOf = (o: TiledObject): Cell => ({
  x: Math.floor(o.x / TILE_SIZE),
  y: Math.floor(o.y / TILE_SIZE),
})

export function propertyOf(o: TiledObject, name: string): string | undefined {
  return o.properties?.find((p) => p.name === name)?.value
}

/** The objects of a type, optionally with a property value (`door` with `place` = id …). */
export function objectsOf(map: TiledMap, type: ObjectType, ref?: string): TiledObject[] {
  const key = type === 'door' ? 'place' : type
  return mapObjects(map).filter(
    (o) => o.type === type && (ref === undefined || propertyOf(o, key) === ref),
  )
}

/** The tile ids on a cell, ground first (empty layers left out). */
export function tilesAt(map: TiledMap, tiles: readonly TileDef[], c: Cell): TileDef[] {
  if (c.x < 0 || c.y < 0 || c.x >= map.width || c.y >= map.height) return []
  const first = map.tilesets[0]?.firstgid ?? 1
  return tileLayers(map).flatMap((l) => {
    const g = l.data[c.y * map.width + c.x] ?? 0
    const tile = g ? tiles[g - first] : undefined
    return tile ? [tile] : []
  })
}

/** Walkable: inside the map and every tile on the cell is walkable. */
export function isWalkable(map: TiledMap, tiles: readonly TileDef[], c: Cell): boolean {
  const here = tilesAt(map, tiles, c)
  return here.length > 0 && here.every((t) => t.walkable)
}

/**
 * Cells where a person can stand next to a target (stations and people stand
 * on counters or tables, which may not be walkable): the target itself if
 * walkable, else its walkable neighbours.
 */
export function approachCells(map: TiledMap, tiles: readonly TileDef[], target: Cell): Cell[] {
  if (isWalkable(map, tiles, target)) return [target]
  return neighbours(target).filter((c) => isWalkable(map, tiles, c))
}

const DIRS: readonly Cell[] = [
  { x: 0, y: -1 },
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: -1, y: 0 },
]
const neighbours = (c: Cell): Cell[] => DIRS.map((d) => ({ x: c.x + d.x, y: c.y + d.y }))
const keyOf = (c: Cell) => `${c.x},${c.y}`

/**
 * The shortest walk from `from` to any of `to` (both ends included), or
 * undefined. Breadth first, 4 directions, neighbours in a fixed order, so the
 * same map always gives the same path.
 */
export function findPath(
  map: TiledMap,
  tiles: readonly TileDef[],
  from: Cell,
  to: readonly Cell[],
): Cell[] | undefined {
  const goals = new Set(to.map(keyOf))
  if (!isWalkable(map, tiles, from)) return undefined
  const prev = new Map<string, Cell | null>([[keyOf(from), null]])
  const queue: Cell[] = [from]
  for (let i = 0; i < queue.length; i++) {
    const c = queue[i]!
    if (goals.has(keyOf(c))) {
      const path: Cell[] = []
      for (let p: Cell | null | undefined = c; p; p = prev.get(keyOf(p))) path.unshift(p)
      return path
    }
    for (const n of neighbours(c)) {
      if (prev.has(keyOf(n)) || !isWalkable(map, tiles, n)) continue
      prev.set(keyOf(n), c)
      queue.push(n)
    }
  }
  return undefined
}

/** Every cell reachable on foot from `from`. */
export function reachable(map: TiledMap, tiles: readonly TileDef[], from: Cell): Set<string> {
  const seen = new Set<string>()
  if (!isWalkable(map, tiles, from)) return seen
  const queue: Cell[] = [from]
  seen.add(keyOf(from))
  for (let i = 0; i < queue.length; i++) {
    for (const n of neighbours(queue[i]!)) {
      if (seen.has(keyOf(n)) || !isWalkable(map, tiles, n)) continue
      seen.add(keyOf(n))
      queue.push(n)
    }
  }
  return seen
}

export const cellKey = keyOf
