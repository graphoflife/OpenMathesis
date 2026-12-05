/**
 * Helpers of geo.solids (theory.md sections 1, 6 and 7): the solids and their counts, which cubes of
 * a building the isometric drawing shows, the hexominoes with their cube-net test, and opposite faces.
 */
import type { FigureItem, Rich, SolidKind, Toolkit } from '@openmathesis/pack-sdk'

// Solids -------------------------------------------------------------------------------

export const SOLIDS = ['cube', 'cuboid', 'prism', 'pyramid', 'cylinder', 'cone', 'sphere'] as const
export type Solid = (typeof SOLIDS)[number]
export const FLATS = ['square', 'rectangle', 'circle', 'triangle'] as const
export type Flat = (typeof FLATS)[number]
export type ShapeName = Solid | Flat

export const ROUND: readonly Solid[] = ['sphere', 'cylinder', 'cone']
export const POLYHEDRA: readonly Solid[] = ['cube', 'cuboid', 'prism', 'pyramid']

/** The scene kind of a solid. */
export const SCENE_KIND: Readonly<Record<Solid, SolidKind>> = {
  cube: 'cube',
  cuboid: 'cuboid',
  prism: 'prism-triangle',
  pyramid: 'pyramid-square',
  cylinder: 'cylinder',
  cone: 'cone',
  sphere: 'sphere',
}

/** The flat shape a child sees in front (geo.solids.name.flat-name). */
export const FLAT_NAME: Readonly<Record<Solid, Flat>> = {
  cube: 'square',
  cuboid: 'rectangle',
  prism: 'triangle',
  pyramid: 'triangle',
  cylinder: 'circle',
  cone: 'circle',
  sphere: 'circle',
}

/** The name a child swaps in (cube-cuboid, cone-pyramid). */
export const SWAPPED: Readonly<Partial<Record<Solid, Solid>>> = {
  cube: 'cuboid',
  cuboid: 'cube',
  cone: 'pyramid',
  pyramid: 'cone',
}

/** The tag of a swapped name. */
export const swapTag = (s: Solid): string =>
  s === 'cube' || s === 'cuboid' ? 'geo.solids.name.cube-cuboid' : 'geo.solids.name.cone-pyramid'

/** A shape's name for a choice option. */
export const shapeWord = (t: Toolkit, s: ShapeName): Rich => t.msg(`geo.solids.word.${s}`)

export type Count = 'faces' | 'edges' | 'vertices'

/** Faces, edges and vertices of the polyhedra (theory.md section 1). */
export const COUNTS: Readonly<
  Record<'cube' | 'cuboid' | 'prism' | 'pyramid', Record<Count, number>>
> = {
  cube: { faces: 6, edges: 12, vertices: 8 },
  cuboid: { faces: 6, edges: 12, vertices: 8 },
  prism: { faces: 5, edges: 9, vertices: 6 },
  pyramid: { faces: 5, edges: 8, vertices: 5 },
}

/**
 * What the drawing shows with solid lines (geo.solids.count.visible-only), from the `solid` scene's
 * view: cube and cuboid show 3 faces, 9 edges and 7 vertices; the prism (triangle in front) 6 edges
 * and 5 vertices, but its faces and those of the pyramid are not used.
 */
export const VISIBLE: Readonly<
  Partial<Record<'cube' | 'cuboid' | 'prism' | 'pyramid', Partial<Record<Count, number>>>>
> = {
  cube: { faces: 3, edges: 9, vertices: 7 },
  cuboid: { faces: 3, edges: 9, vertices: 7 },
  prism: { edges: 6, vertices: 5 },
}

/** The sum of the sides of all faces (geo.solids.count.edge-per-face). */
export const SIDES_OF_FACES = { cube: 24, cuboid: 24, prism: 18, pyramid: 16 } as const

// Cube buildings ---------------------------------------------------------------------------

export type Heights = readonly (readonly number[])[]

export const total = (h: Heights): number => h.flat().reduce((s, v) => s + v, 0)

/** Cubes in layer y (from 0 at the bottom). */
export const layer = (h: Heights, y: number): number => h.flat().filter((v) => v > y).length

export const columns = (h: Heights): number => h.flat().filter((v) => v > 0).length

const has = (h: Heights, r: number, k: number, y: number) =>
  y >= 0 && (h[r]?.[k] ?? 0) > y && k >= 0 && r >= 0

/**
 * Whether a point on a cube face is covered by another cube in the isometric view of the `cubes`
 * scene. The viewer looks along (−1, −1, −1) in (column, height, row) with rows towards the front:
 * a point is hidden when the ray towards the viewer passes through a cube.
 */
function covered(h: Heights, p: readonly [number, number, number]): boolean {
  for (let r = 0; r < h.length; r++)
    for (let k = 0; k < (h[r]?.length ?? 0); k++)
      for (let y = 0; y < (h[r]?.[k] ?? 0); y++) {
        const lo = Math.max(k - p[0], y - p[1], r - p[2])
        const hi = Math.min(k + 1 - p[0], y + 1 - p[1], r + 1 - p[2])
        if (hi > 0 && lo < hi) return true
      }
  return false
}

/** Sample points of the top face of cube (r, k, y): the centres of its two triangles on screen. */
const topPoints = (r: number, k: number, y: number): [number, number, number][] => [
  [k + 2 / 3, y + 1, r + 1 / 3],
  [k + 1 / 3, y + 1, r + 2 / 3],
]

/** Whether some face of cube (r, k, y) shows in the isometric view. */
function cubeShows(h: Heights, r: number, k: number, y: number): boolean {
  const points: [number, number, number][] = [
    ...topPoints(r, k, y),
    [k + 1, y + 2 / 3, r + 1 / 3],
    [k + 1, y + 1 / 3, r + 2 / 3],
    [k + 2 / 3, y + 1 / 3, r + 1],
    [k + 1 / 3, y + 2 / 3, r + 1],
  ]
  return points.some((p) => !covered(h, p))
}

/** Cubes with at least one visible face in the isometric view (geo.cubes.count.visible-only). */
export function visibleCubes(h: Heights): number {
  let n = 0
  h.forEach((row, r) =>
    row.forEach((v, k) => {
      for (let y = 0; y < v; y++) if (cubeShows(h, r, k, y)) n++
    }),
  )
  return n
}

/** Every column shows its top face, so its height can be read: no column is hidden. */
export function topsShow(h: Heights): boolean {
  return h.every((row, r) =>
    row.every((v, k) => v === 0 || topPoints(r, k, v - 1).some((p) => !covered(h, p))),
  )
}

/** Whether every cell with cubes touches another one (one building, not two). */
export function connected(h: Heights): boolean {
  const cells: [number, number][] = []
  h.forEach((row, r) => row.forEach((v, k) => v > 0 && cells.push([r, k])))
  if (cells.length === 0) return false
  const seen = new Set<string>([cells[0]!.join(',')])
  const stack = [cells[0]!]
  while (stack.length > 0) {
    const [r, k] = stack.pop()!
    for (const [dr, dk] of DIRS) {
      const key = `${r + dr},${k + dk}`
      if (!seen.has(key) && has(h, r + dr, k + dk, 0)) {
        seen.add(key)
        stack.push([r + dr, k + dk])
      }
    }
  }
  return seen.size === cells.length
}

const DIRS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
] as const

// Hexominoes and nets ----------------------------------------------------------------------

/** A square of a net: [x, y], y up. */
export type Cell = readonly [number, number]

const sortCells = (cells: Cell[]): Cell[] =>
  cells.sort((a, b) => b[1] - a[1] || a[0] - b[0]) /* reading order: top row first */

/** Moves the cells to x, y ≥ 0 touching both axes, in reading order. */
export function normalize(cells: readonly Cell[]): Cell[] {
  const mx = Math.min(...cells.map((c) => c[0]))
  const my = Math.min(...cells.map((c) => c[1]))
  return sortCells(cells.map(([x, y]) => [x - mx, y - my] as const))
}

const keyOf = (cells: readonly Cell[]) => cells.map((c) => c.join(',')).join(';')

/** The 8 turns and reflections of the grid. */
export const SYMMETRIES: readonly ((c: Cell) => Cell)[] = [
  ([x, y]) => [x, y],
  ([x, y]) => [-y, x],
  ([x, y]) => [-x, -y],
  ([x, y]) => [y, -x],
  ([x, y]) => [-x, y],
  ([x, y]) => [y, x],
  ([x, y]) => [x, -y],
  ([x, y]) => [-y, -x],
]

const canonical = (cells: readonly Cell[]) =>
  SYMMETRIES.map((s) => keyOf(normalize(cells.map(s)))).sort()[0]!

/** All 35 free hexominoes, generated by growing squares one at a time. */
function hexominoes(): Cell[][] {
  let shapes: Cell[][] = [[[0, 0]]]
  for (let size = 2; size <= 6; size++) {
    const next = new Map<string, Cell[]>()
    for (const shape of shapes)
      for (const [x, y] of shape)
        for (const [dx, dy] of DIRS) {
          const c: Cell = [x + dx, y + dy]
          if (shape.some((s) => s[0] === c[0] && s[1] === c[1])) continue
          const grown = normalize([...shape, c])
          const key = canonical(grown)
          if (!next.has(key)) next.set(key, grown)
        }
    shapes = [...next.values()]
  }
  return shapes
}

/** Directions on the cube: 0 down, 1 up, 2 north (+y), 3 south, 4 east (+x), 5 west. Opposite: f ^ 1. */
type CubeState = readonly [number, number, number, number, number, number]

function roll(s: CubeState, dx: number, dy: number): CubeState {
  const [d, u, n, so, e, w] = s
  if (dx === 1) return [e, w, n, so, u, d]
  if (dx === -1) return [w, e, n, so, d, u]
  if (dy === 1) return [n, so, u, d, e, w]
  return [so, n, d, u, e, w]
}

/**
 * The cube face (0–5) each square lands on when the net is folded around the first square
 * (rolling a cube over the net). Opposite faces are f and f ^ 1.
 */
export function foldFaces(cells: readonly Cell[]): number[] {
  const faces: (number | undefined)[] = cells.map(() => undefined)
  const states: (CubeState | undefined)[] = cells.map(() => undefined)
  faces[0] = 0
  states[0] = [0, 1, 2, 3, 4, 5]
  const queue = [0]
  while (queue.length > 0) {
    const i = queue.shift()!
    const [x, y] = cells[i]!
    for (const [dx, dy] of DIRS) {
      const j = cells.findIndex((c) => c[0] === x + dx && c[1] === y + dy)
      if (j < 0 || states[j]) continue
      states[j] = roll(states[i]!, dx, dy)
      faces[j] = states[j][0]
      queue.push(j)
    }
  }
  return faces.map((f) => f ?? -1)
}

export const isCubeNet = (cells: readonly Cell[]): boolean =>
  new Set(foldFaces(cells)).size === 6 && cells.length === 6

const occupied = (cells: readonly Cell[], x: number, y: number) =>
  cells.some((c) => c[0] === x && c[1] === y)

const hasBlock = (cells: readonly Cell[]) =>
  cells.some(
    ([x, y]) =>
      occupied(cells, x + 1, y) && occupied(cells, x, y + 1) && occupied(cells, x + 1, y + 1),
  )

/** The longest straight row of squares. */
function longestRow(cells: readonly Cell[]): number {
  let best = 0
  for (const [x, y] of cells) {
    let a = 1
    while (occupied(cells, x + a, y)) a++
    let b = 1
    while (occupied(cells, x, y + b)) b++
    best = Math.max(best, a, b)
  }
  return best
}

/** A row of exactly 4 with both other squares on the same side of it. */
function fourSameSide(cells: readonly Cell[]): boolean {
  return [cells, cells.map(([x, y]) => [y, x] as Cell)].some((cs) =>
    cs.some(([x, y]) => {
      if (![1, 2, 3].every((i) => occupied(cs, x + i, y)) || occupied(cs, x + 4, y)) return false
      if (occupied(cs, x - 1, y)) return false
      const rest = cs.filter((c) => c[1] !== y)
      return rest.length === 2 && (rest.every((c) => c[1] > y) || rest.every((c) => c[1] < y))
    }),
  )
}

const ALL_HEXOMINOES = hexominoes()

/** The 11 cube nets. */
export const CUBE_NETS: readonly (readonly Cell[])[] = ALL_HEXOMINOES.filter(isCubeNet)

/**
 * The non-nets of theory.md section 7: a 2 × 2 block (also the 2 × 3 block), 5 or 6 in a row, or a
 * row of 4 with both other squares on the same side.
 */
export const NON_NETS: readonly (readonly Cell[])[] = ALL_HEXOMINOES.filter(
  (c) => !isCubeNet(c) && (hasBlock(c) || longestRow(c) >= 5 || fourSameSide(c)),
)

/** Why a shape is no net, for the explanation. */
export function nonNetReason(cells: readonly Cell[]): 'block' | 'row' | 'side' {
  if (hasBlock(cells)) return 'block'
  if (longestRow(cells) >= 5) return 'row'
  return 'side'
}

/** Squares that share an edge with square i, in reading order. */
export function neighbours(cells: readonly Cell[], i: number): number[] {
  const [x, y] = cells[i]!
  return cells
    .map((c, j) => (Math.abs(c[0] - x) + Math.abs(c[1] - y) === 1 ? j : -1))
    .filter((j) => j >= 0)
}

/** The square opposite to square i once the net is folded. */
export function oppositeOf(cells: readonly Cell[], i: number): number {
  const faces = foldFaces(cells)
  return faces.indexOf(faces[i]! ^ 1)
}

/** Width and height of the box around the cells. */
export const sizeOf = (cells: readonly Cell[]): [number, number] => [
  Math.max(...cells.map((c) => c[0])) + 1,
  Math.max(...cells.map((c) => c[1])) + 1,
]

/** The squares as filled polygons at offset (ox, oy). */
export const squares = (cells: readonly Cell[], ox: number, oy: number): FigureItem[] =>
  cells.map(([x, y]) => ({
    kind: 'polygon',
    points: [
      [ox + x, oy + y],
      [ox + x + 1, oy + y],
      [ox + x + 1, oy + y + 1],
      [ox + x, oy + y + 1],
    ],
    fill: true,
  }))

/** Labels at the centres of the squares. */
export const centreLabels = (
  cells: readonly Cell[],
  labels: readonly string[],
  ox: number,
  oy: number,
): FigureItem[] =>
  cells.map(([x, y], i) => ({ kind: 'point', at: [ox + x + 0.5, oy + y + 0.5], label: labels[i]! }))
