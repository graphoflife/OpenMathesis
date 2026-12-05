/**
 * Geometry helpers of geo.plane-shapes: corner lists, moves on the grid, and the
 * properties the items ask for (reflex corners, right angles, parallel sides),
 * computed exactly from integer coordinates.
 */
import type { Rng } from '@openmathesis/core'
import type { FigureItem, FigureScene, Point, Tone } from '@openmathesis/pack-sdk'

export type Pt = Point

/** A shape as drawn: a polygon by its corners or a circle. */
export type Drawn =
  | { readonly kind: 'circle'; readonly center: Pt; readonly r: number }
  | { readonly kind: PolyKind; readonly points: readonly Pt[] }

export type PolyKind =
  | 'triangle'
  | 'square'
  | 'rectangle'
  | 'trapezoid'
  | 'rhombus'
  | 'parallelogram'
  | 'kite'
  | 'quad'
  | 'pentagon'
  | 'hexagon'
  | 'other'

export const LETTERS = ['A', 'B', 'C', 'D'] as const

/** Shift so that the smallest x and y are 0. */
export function normalize(points: readonly Pt[]): Pt[] {
  const minX = Math.min(...points.map((p) => p[0]))
  const minY = Math.min(...points.map((p) => p[1]))
  return points.map(([x, y]) => [x - minX, y - minY] as const)
}

export function extent(points: readonly Pt[]): readonly [number, number] {
  const n = normalize(points)
  return [Math.max(...n.map((p) => p[0])), Math.max(...n.map((p) => p[1]))]
}

export const shift = (points: readonly Pt[], dx: number, dy: number): Pt[] =>
  points.map(([x, y]) => [x + dx, y + dy] as const)

/**
 * One of the eight symmetries of the square grid (k = 0–3: turn by k · 90°,
 * 4–7: mirror first), normalized. Right angles and parallel sides stay.
 */
export function turn(points: readonly Pt[], k: number): Pt[] {
  let ps = points.map(([x, y]) => (k >= 4 ? ([-x, y] as const) : ([x, y] as const)))
  for (let i = 0; i < k % 4; i++) ps = ps.map(([x, y]) => [-y, x] as const)
  return normalize(ps)
}

/** A random symmetry and a random place on a grid of w × h (the shape must fit). */
export function place(points: readonly Pt[], w: number, h: number, rng: Rng, turns = true): Pt[] {
  let ps = normalize(points)
  if (turns) {
    const fitting = [0, 1, 2, 3, 4, 5, 6, 7].filter((k) => {
      const [ew, eh] = extent(turn(ps, k))
      return ew <= w && eh <= h
    })
    ps = turn(ps, rng.pick(fitting.length ? fitting : [0]))
  }
  const [ew, eh] = extent(ps)
  return shift(ps, rng.int(0, Math.max(0, w - ew)), rng.int(0, Math.max(0, h - eh)))
}

/** Twice the signed area (positive: counter-clockwise). */
function area2(points: readonly Pt[]): number {
  let s = 0
  points.forEach(([x1, y1], i) => {
    const [x2, y2] = points[(i + 1) % points.length]!
    s += x1 * y2 - x2 * y1
  })
  return s
}

const side = (points: readonly Pt[], i: number): Pt => {
  const a = points[i]!
  const b = points[(i + 1) % points.length]!
  return [b[0] - a[0], b[1] - a[1]]
}

/** Corners whose inner angle is above 180° (the polygon "points inward" there). */
export function reflexCorners(points: readonly Pt[]): number[] {
  const n = points.length
  const orientation = Math.sign(area2(points))
  const out: number[] = []
  for (let i = 0; i < n; i++) {
    const [ax, ay] = side(points, (i + n - 1) % n)
    const [bx, by] = side(points, i)
    if (Math.sign(ax * by - ay * bx) === -orientation) out.push(i)
  }
  return out
}

/** Corners with a right inner angle (sides perpendicular, corner not reflex). */
export function rightCorners(points: readonly Pt[]): number[] {
  const n = points.length
  const reflex = new Set(reflexCorners(points))
  const out: number[] = []
  for (let i = 0; i < n; i++) {
    const [ax, ay] = side(points, (i + n - 1) % n)
    const [bx, by] = side(points, i)
    if (ax * bx + ay * by === 0 && !reflex.has(i)) out.push(i)
  }
  return out
}

/** Pairs of parallel sides (side i runs from corner i to corner i + 1). */
export function parallelPairs(points: readonly Pt[]): (readonly [number, number])[] {
  const n = points.length
  const out: (readonly [number, number])[] = []
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const [ax, ay] = side(points, i)
      const [bx, by] = side(points, j)
      if (ax * by - ay * bx === 0) out.push([i, j])
    }
  }
  return out
}

/** Parallel pairs whose sides are both horizontal or both vertical. */
export function uprightPairs(points: readonly Pt[]): number {
  return parallelPairs(points).filter(([i]) => {
    const [x, y] = side(points, i)
    return x === 0 || y === 0
  }).length
}

/** Side lengths squared. */
export const sideLengths2 = (points: readonly Pt[]): number[] =>
  points.map((_, i) => {
    const [x, y] = side(points, i)
    return x * x + y * y
  })

/** The steps of side i on the grid: [right, up] (negative: left, down). */
export const sideSteps = (points: readonly Pt[], i: number): Pt => side(points, i)

/** The corner where a letter sits best: the top one, then the leftmost. */
export function labelCorner(points: readonly Pt[]): number {
  let best = 0
  points.forEach(([x, y], i) => {
    const [bx, by] = points[best]!
    if (y > by || (y === by && x < bx)) best = i
  })
  return best
}

/** The name of a quadrilateral, most exact first (convex quadrilaterals on integer points). */
export function quadKind(points: readonly Pt[]): PolyKind {
  if (points.length !== 4) return 'other'
  const right = rightCorners(points).length === 4
  const lengths = sideLengths2(points)
  const equal = lengths.every((l) => l === lengths[0])
  const pairs = parallelPairs(points).length
  if (right && equal) return 'square'
  if (right) return 'rectangle'
  if (equal) return 'rhombus'
  if (pairs === 2) return 'parallelogram'
  if (pairs === 1) return 'trapezoid'
  const [a, b, c, d] = lengths as [number, number, number, number]
  if ((a === b && c === d) || (b === c && d === a)) return 'kite'
  return 'quad'
}

/** A drawn shape moved by (dx, dy). */
export function moved(shape: Drawn, dx: number, dy: number): Drawn {
  return shape.kind === 'circle'
    ? { kind: 'circle', center: [shape.center[0] + dx, shape.center[1] + dy], r: shape.r }
    : { kind: shape.kind, points: shift(shape.points, dx, dy) }
}

export interface ItemStyle {
  readonly label?: string
  readonly tone?: Tone
  readonly fill?: boolean
  /** Labels at every corner (corner numbers in a worked solution). */
  readonly cornerLabels?: readonly (string | null)[]
  readonly rightAngles?: readonly number[]
}

/** A figure item for a drawn shape; a label goes to the top corner (or beside a circle). */
export function item(shape: Drawn, style: ItemStyle = {}): FigureItem {
  const look = {
    ...(style.tone ? { tone: style.tone } : {}),
    ...(style.fill ? { fill: true } : {}),
  }
  if (shape.kind === 'circle') {
    return {
      kind: 'circle',
      center: shape.center,
      r: shape.r,
      ...look,
      ...(style.label ? { label: style.label } : {}),
    }
  }
  const top = labelCorner(shape.points)
  const labels =
    style.cornerLabels ??
    (style.label ? shape.points.map((_, i) => (i === top ? style.label! : null)) : undefined)
  return {
    kind: 'polygon',
    points: shape.points,
    ...look,
    ...(labels ? { vertexLabels: labels } : {}),
    ...(style.rightAngles?.length ? { rightAngles: style.rightAngles } : {}),
  }
}

/** Slots of four shapes A–D in two rows (A B above, C D below), each `size` wide. */
export function slots(size: number, gap: number): readonly Pt[] {
  const s = size + gap
  return [
    [0, s],
    [s, s],
    [0, 0],
    [s, 0],
  ]
}

/** Four shapes in slots, labelled A–D. */
export function fourShapes(
  shapes: readonly Drawn[],
  size: number,
  gap: number,
  grid?: 'squares' | 'dots',
): FigureScene {
  const at = slots(size, gap)
  const items = shapes.map((shape, i) =>
    item(moved(shape, at[i]![0], at[i]![1]), { label: LETTERS[i] }),
  )
  const total = 2 * size + gap
  // A concealed figure is read as its kinds in item order; sorted, the order tells nothing about A–D.
  const rank = (it: FigureItem) => (it.kind === 'polygon' ? it.points.length : 99)
  return {
    type: 'figure',
    ...(grid ? { grid: { width: total, height: total, kind: grid } } : {}),
    items: [...items].sort((a, b) => rank(a) - rank(b)),
    conceal: true,
  }
}

/** The scene shown openly, with the shape labelled `letter` filled in. */
export function highlight(scene: FigureScene, letter: string): FigureScene {
  const labelled = (it: FigureItem) =>
    it.kind === 'polygon'
      ? (it.vertexLabels ?? []).includes(letter)
      : 'label' in it && it.label === letter
  return {
    ...scene,
    conceal: false,
    items: scene.items.map((it) =>
      labelled(it) && (it.kind === 'polygon' || it.kind === 'circle') ? { ...it, fill: true } : it,
    ),
  }
}
