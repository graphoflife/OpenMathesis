/**
 * Shapes of geo.symmetry.axis (theory.md sections 1 and 4): each with its mirror axes, the number of
 * axes that are upright in the drawing, and for the line items the lines drawn across it (axes and
 * decoys, a decoy through the centre that halves the area marked `halves`).
 */
import type { FigureItem, FigureScene, Point } from '@openmathesis/pack-sdk'

export interface ShapeLine {
  readonly from: Point
  readonly to: Point
  readonly axis: boolean
  /** A decoy through the centre that cuts the shape into two equal parts (equal-halves). */
  readonly halves?: boolean
}

export interface ShapeDef {
  readonly points: readonly Point[]
  /** The mirror axes, as lines across the shape. */
  readonly axes: readonly (readonly [Point, Point])[]
  /** Lines for the "is it an axis?" and "which line?" items; absent: count items only. */
  readonly lines?: readonly ShapeLine[]
  /** Corners on grid points, so the shape can be drawn on squared paper. */
  readonly onGrid: boolean
}

const V = (x: number, y0: number, y1: number): [Point, Point] => [
  [x, y0],
  [x, y1],
]
const H = (y: number, x0: number, x1: number): [Point, Point] => [
  [x0, y],
  [x1, y],
]
const L = (from: Point, to: Point, axis: boolean, halves?: boolean): ShapeLine =>
  halves ? { from, to, axis, halves } : { from, to, axis }
const line = ([from, to]: [Point, Point], axis: boolean, halves?: boolean) =>
  L(from, to, axis, halves)

const r3 = (v: number) => Math.round(v * 1000) / 1000

/** A regular n-gon around (r, r) with a corner at angle `start` (degrees), and its n axes. */
function regular(n: number, r: number, start: number): Pick<ShapeDef, 'points' | 'axes'> {
  const at = (deg: number, rad: number): Point => [
    r3(r + rad * Math.cos((deg * Math.PI) / 180)),
    r3(r + rad * Math.sin((deg * Math.PI) / 180)),
  ]
  const points = Array.from({ length: n }, (_, i) => at(start + (360 / n) * i, r))
  const axes = Array.from({ length: n }, (_, i): [Point, Point] => {
    const deg = start + (180 / n) * i
    return [at(deg, r + 0.8), at(deg + 180, r + 0.8)]
  })
  return { points, axes }
}

export const SHAPES = {
  rectangle: {
    points: [
      [0, 0],
      [6, 0],
      [6, 4],
      [0, 4],
    ],
    axes: [V(3, -1, 5), H(2, -1, 7)],
    lines: [
      line(V(3, -1, 5), true),
      line(H(2, -1, 7), true),
      L([-1.5, -1], [7.5, 5], false, true),
      L([-1.5, 5], [7.5, -1], false, true),
      line(V(2, -1, 5), false),
      line(H(1, -1, 7), false),
    ],
    onGrid: true,
  },
  square: {
    points: [
      [0, 0],
      [4, 0],
      [4, 4],
      [0, 4],
    ],
    axes: [
      V(2, -1, 5),
      H(2, -1, 5),
      [
        [-1, -1],
        [5, 5],
      ],
      [
        [-1, 5],
        [5, -1],
      ],
    ],
    lines: [
      line(V(2, -1, 5), true),
      line(H(2, -1, 5), true),
      L([-1, -1], [5, 5], true),
      L([-1, 5], [5, -1], true),
      line(V(1, -1, 5), false),
      line(H(3, -1, 5), false),
      L([-1, 0.5], [5, 3.5], false, true),
    ],
    onGrid: true,
  },
  diamond: {
    points: [
      [2, 0],
      [4, 2],
      [2, 4],
      [0, 2],
    ],
    axes: [
      V(2, -1, 5),
      H(2, -1, 5),
      [
        [-0.5, -0.5],
        [4.5, 4.5],
      ],
      [
        [-0.5, 4.5],
        [4.5, -0.5],
      ],
    ],
    onGrid: true,
  },
  rhombus: {
    points: [
      [3, 0],
      [6, 2],
      [3, 4],
      [0, 2],
    ],
    axes: [V(3, -1, 5), H(2, -1, 7)],
    lines: [
      line(V(3, -1, 5), true),
      line(H(2, -1, 7), true),
      L([0, 0], [6, 4], false, true),
      L([0, 4], [6, 0], false, true),
      line(V(2, -1, 5), false),
    ],
    onGrid: true,
  },
  isosceles: {
    points: [
      [0, 0],
      [8, 0],
      [4, 4],
    ],
    axes: [V(4, -1, 5)],
    lines: [
      line(V(4, -1, 5), true),
      L([0, 0], [7.5, 2.5], false, true),
      L([8, 0], [0.5, 2.5], false, true),
      line(H(2, -1, 9), false),
      line(V(3, -1, 5), false),
    ],
    onGrid: true,
  },
  kite: {
    points: [
      [2, 0],
      [4, 4],
      [2, 6],
      [0, 4],
    ],
    axes: [V(2, -1, 7)],
    lines: [
      line(V(2, -1, 7), true),
      line(H(4, -1, 5), false),
      line(V(1, -1, 7), false),
      line(H(3, -1, 5), false),
    ],
    onGrid: true,
  },
  house: {
    points: [
      [0, 0],
      [4, 0],
      [4, 3],
      [2, 5],
      [0, 3],
    ],
    axes: [V(2, -1, 6)],
    lines: [
      line(V(2, -1, 6), true),
      line(H(2, -1, 5), false),
      line(V(3, -1, 6), false),
      L([-1, -1], [5, 5], false),
    ],
    onGrid: true,
  },
  arrow: {
    points: [
      [0, 1],
      [3, 1],
      [3, 0],
      [5, 2],
      [3, 4],
      [3, 3],
      [0, 3],
    ],
    axes: [H(2, -1, 6)],
    lines: [
      line(H(2, -1, 6), true),
      line(V(3, -1, 5), false),
      line(V(2, -1, 5), false),
      L([-1, -1], [5, 5], false),
    ],
    onGrid: true,
  },
  cross: {
    points: [
      [2, 0],
      [4, 0],
      [4, 2],
      [6, 2],
      [6, 4],
      [4, 4],
      [4, 6],
      [2, 6],
      [2, 4],
      [0, 4],
      [0, 2],
      [2, 2],
    ],
    axes: [
      V(3, -1, 7),
      H(3, -1, 7),
      [
        [-1, -1],
        [7, 7],
      ],
      [
        [-1, 7],
        [7, -1],
      ],
    ],
    lines: [
      line(V(3, -1, 7), true),
      line(H(3, -1, 7), true),
      L([-1, -1], [7, 7], true),
      L([-1, 7], [7, -1], true),
      line(V(2, -1, 7), false),
      line(H(4, -1, 7), false),
      line(V(4, -1, 7), false),
    ],
    onGrid: true,
  },
  parallelogram: {
    points: [
      [0, 0],
      [4, 0],
      [6, 3],
      [2, 3],
    ],
    axes: [],
    lines: [
      L([0, 0], [6, 3], false, true),
      L([4, 0], [2, 3], false, true),
      line(V(3, -1, 4), false, true),
      line(H(1.5, -1, 7), false, true),
    ],
    onGrid: true,
  },
  ell: {
    points: [
      [0, 0],
      [4, 0],
      [4, 1],
      [1, 1],
      [1, 3],
      [0, 3],
    ],
    axes: [],
    lines: [L([-1, -1], [4, 4], false), line(V(2, -1, 4), false), line(H(1, -1, 5), false)],
    onGrid: true,
  },
  letterH: {
    points: [
      [0, 0],
      [1, 0],
      [1, 2],
      [3, 2],
      [3, 0],
      [4, 0],
      [4, 5],
      [3, 5],
      [3, 3],
      [1, 3],
      [1, 5],
      [0, 5],
    ],
    axes: [V(2, -1, 6), H(2.5, -1, 5)],
    onGrid: true,
  },
  letterE: {
    points: [
      [0, 0],
      [4, 0],
      [4, 1],
      [1, 1],
      [1, 2],
      [3, 2],
      [3, 3],
      [1, 3],
      [1, 4],
      [4, 4],
      [4, 5],
      [0, 5],
    ],
    axes: [H(2.5, -1, 5)],
    onGrid: true,
  },
  letterT: {
    points: [
      [0, 5],
      [0, 4],
      [2, 4],
      [2, 0],
      [3, 0],
      [3, 4],
      [5, 4],
      [5, 5],
    ],
    axes: [V(2.5, -1, 6)],
    onGrid: true,
  },
  letterN: {
    points: [
      [0, 0],
      [1, 0],
      [1, 3],
      [3, 0],
      [4, 0],
      [4, 5],
      [3, 5],
      [3, 2],
      [1, 5],
      [0, 5],
    ],
    axes: [],
    onGrid: true,
  },
  equilateral: {
    points: [
      [0, 0],
      [6, 0],
      [3, r3(3 * Math.sqrt(3))],
    ],
    axes: [
      [
        [3, -1],
        [3, 6.2],
      ],
      [
        [-0.9, -0.52],
        [5.4, 3.12],
      ],
      [
        [6.9, -0.52],
        [0.6, 3.12],
      ],
    ],
    onGrid: false,
  },
  hexagon: { ...regular(6, 3, 0), onGrid: false },
} satisfies Record<string, ShapeDef>

export type ShapeId = keyof typeof SHAPES

export const shape = (id: ShapeId): ShapeDef => SHAPES[id]

/** Mirror axes of the shape that are vertical or horizontal in the drawing. */
export function uprightAxes(id: ShapeId): number {
  return shape(id).axes.filter(([p, q]) => p[0] === q[0] || p[1] === q[1]).length
}

export const isUpright = (l: { from: Point; to: Point }) =>
  l.from[0] === l.to[0] || l.from[1] === l.to[1]

/** Moved by (dx, dy). */
export const shift = (p: Point, dx: number, dy: number): Point => [p[0] + dx, p[1] + dy]

/** The items' bounding box, widened to whole grid units. */
function bounds(points: readonly Point[]) {
  const xs = points.map((p) => p[0])
  const ys = points.map((p) => p[1])
  return {
    x0: Math.floor(Math.min(...xs)),
    y0: Math.floor(Math.min(...ys)),
    x1: Math.ceil(Math.max(...xs)),
    y1: Math.ceil(Math.max(...ys)),
  }
}

/** Points of a figure item, for the bounding box. */
function itemPoints(item: FigureItem): Point[] {
  switch (item.kind) {
    case 'polygon':
      return [...item.points]
    case 'segment':
    case 'axis':
      return [item.from, item.to]
    case 'point':
      return [item.at]
    case 'circle':
      return [item.center]
    case 'angle':
      return [item.vertex, item.from, item.to]
  }
}

function moveItem(item: FigureItem, dx: number, dy: number): FigureItem {
  const m = (p: Point) => shift(p, dx, dy)
  switch (item.kind) {
    case 'polygon':
      return { ...item, points: item.points.map(m) }
    case 'segment':
    case 'axis':
      return { ...item, from: m(item.from), to: m(item.to) }
    case 'point':
      return { ...item, at: m(item.at) }
    case 'circle':
      return { ...item, center: m(item.center) }
    case 'angle':
      return { ...item, vertex: m(item.vertex), from: m(item.from), to: m(item.to) }
  }
}

/** A figure of the items, moved onto a grid that just holds them (or without a grid). */
export function fitScene(
  items: readonly FigureItem[],
  grid: boolean,
  conceal = false,
): FigureScene {
  const b = bounds(items.flatMap(itemPoints))
  const moved = items.map((item) => moveItem(item, -b.x0, -b.y0))
  return {
    type: 'figure',
    ...(grid ? { grid: { width: b.x1 - b.x0, height: b.y1 - b.y0 } } : {}),
    items: moved,
    ...(conceal ? { conceal: true } : {}),
  }
}

export const shapePolygon = (id: ShapeId): FigureItem => ({
  kind: 'polygon',
  points: shape(id).points,
  fill: true,
})

/** The shape with all its mirror axes drawn. */
export function axesScene(id: ShapeId): FigureScene {
  const s = shape(id)
  return fitScene(
    [shapePolygon(id), ...s.axes.map(([from, to]): FigureItem => ({ kind: 'axis', from, to }))],
    s.onGrid,
  )
}
