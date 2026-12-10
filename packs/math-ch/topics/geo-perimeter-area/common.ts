/**
 * Helpers shared by the generators of geo.perimeter-area: units, labels, rectangle scenes and
 * shapes on squared paper (columns of squares standing on one line).
 */
import { E, rat, type Rational, type Rng } from '@openmathesis/core'
import type {
  FigureItem,
  FigureScene,
  InputSpec,
  Point,
  Said,
  Toolkit,
} from '@openmathesis/pack-sdk'

export type Unit = 'cm' | 'm'
type AnyUnit = Unit | 'cm2' | 'm2'
export const squared = (u: Unit): AnyUnit => (u === 'cm' ? 'cm2' : 'm2')
export const K = 'geo.perimeter-area'
export const n = (v: number | Rational) => E.num(v)
export const half = (v: number) => rat(v, 2)

/** "7 cm" as text and spoken ("7 Zentimeter"). */
export const qty = (t: Toolkit, v: number | Rational, unit: AnyUnit): Said =>
  t.say(`${K}.qty`, { v, unit })

/** A side label in a figure. */
export const lab = (t: Toolkit, v: number | Rational, unit: AnyUnit): string =>
  t.msg(`${K}.qty`, { v, unit })

/** A number box with the unit after it. */
export const box = (t: Toolkit, unit: AnyUnit, decimal = false): InputSpec => ({
  kind: 'number',
  ...(decimal ? { keypad: 'decimal' as const } : {}),
  unit: { text: t.msg(`${K}.unit`, { unit }) },
})

/** Side lengths of a polygon whose sides are horizontal or vertical. */
export function sidesOf(points: readonly Point[]): number[] {
  return points.map((p, i) => {
    const q = points[(i + 1) % points.length]!
    return Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1])
  })
}

export const sum = (xs: readonly number[]) => xs.reduce((s, x) => s + x, 0)

/** A rectangle drawn with its longer side 12 units, so large measures still fit (not to scale). */
function drawn(a: number, b: number): [number, number] {
  const k = 12 / Math.max(a, b)
  const r = (x: number) => Math.max(3, Math.round(x * k * 2) / 2)
  return [r(a), r(b)]
}

export function rectScene(
  w: number,
  h: number,
  bottom: string | null,
  right: string | null,
): FigureScene {
  const [W, H] = drawn(w, h)
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [
          [0, 0],
          [W, 0],
          [W, H],
          [0, H],
        ],
        fill: true,
        sideLabels: [bottom, right, null, null],
        rightAngles: [0, 1, 2, 3],
      },
    ],
  }
}

// Shapes on squared paper: columns of squares standing on one line -----------------------

/** Heights of the columns, left to right. */
export type Columns = readonly number[]

/** Corners of the outline, starting bottom left, counter-clockwise. */
export function columnPoints(cols: Columns, ox: number, oy: number): Point[] {
  const w = cols.length
  const pts: Point[] = [
    [ox, oy],
    [ox + w, oy],
    [ox + w, oy + cols[w - 1]!],
  ]
  for (let i = w - 1; i >= 1; i--) {
    if (cols[i] !== cols[i - 1]) {
      pts.push([ox + i, oy + cols[i]!])
      pts.push([ox + i, oy + cols[i - 1]!])
    }
  }
  pts.push([ox, oy + cols[0]!])
  return pts
}

export const changes = (cols: Columns) => cols.filter((c, i) => i > 0 && c !== cols[i - 1]).length
export const colArea = (cols: Columns) => sum(cols)
export const colPerimeter = (cols: Columns) => sum(sidesOf(columnPoints(cols, 0, 0)))
export const isRect = (cols: Columns) => changes(cols) === 0

/** Squares with at least one side on the outline (what border-squares counts). */
export function borderSquares(cols: Columns): number {
  let count = 0
  cols.forEach((h, i) => {
    const left = i > 0 ? cols[i - 1]! : 0
    const right = i < cols.length - 1 ? cols[i + 1]! : 0
    for (let j = 0; j < h; j++) {
      if (j === 0 || j === h - 1 || j >= left || j >= right) count++
    }
  })
  return count
}

/** A middle column group lower than its neighbours on both sides. */
export function hasNotch(cols: Columns): boolean {
  for (let i = 1; i < cols.length - 1; i++) {
    const h = cols[i]!
    if (cols.slice(0, i).some((c) => c > h) && cols.slice(i + 1).some((c) => c > h)) return true
  }
  return false
}

/** Segments of columns: `segs` widths 1–`maxSeg`, neighbouring heights different. */
export function randomColumns(
  rng: Rng,
  segs: number,
  maxWidth: number,
  maxH: number,
  maxSeg = 3,
): number[] {
  for (let tries = 0; tries < 100; tries++) {
    const cols: number[] = []
    let prev = 0
    for (let s = 0; s < segs; s++) {
      let h = rng.int(1, maxH)
      while (h === prev) h = rng.int(1, maxH)
      prev = h
      const w = rng.int(1, maxSeg)
      for (let i = 0; i < w; i++) cols.push(h)
    }
    if (cols.length >= 2 && cols.length <= maxWidth) return cols
  }
  return [2, 2, 1]
}

export function gridOf(shapes: readonly Columns[]): { scene: FigureScene; points: Point[][] } {
  let x = 1
  const points: Point[][] = []
  for (const cols of shapes) {
    points.push(columnPoints(cols, x, 1))
    x += cols.length + 2
  }
  const height = Math.max(...shapes.flatMap((c) => c)) + 2
  return {
    scene: {
      type: 'figure',
      grid: { width: x - 1, height },
      items: points.map((pts) => ({ kind: 'polygon', points: pts, fill: true })),
    },
    points,
  }
}

export const LETTERS = ['A', 'B', 'C'] as const
const TONES = ['a', 'b', 'c'] as const

/** Three shapes side by side, named A, B, C at their first corner. */
export function choiceScene(shapes: readonly Columns[]): FigureScene {
  const { scene, points } = gridOf(shapes)
  return {
    ...scene,
    items: points.map((pts, i): FigureItem => ({
      kind: 'polygon',
      points: pts,
      fill: true,
      tone: TONES[i],
      vertexLabels: [LETTERS[i]!],
    })),
  }
}

/** Index of the largest value, or undefined when it is not unique. */
export function uniqueMax(values: readonly number[]): number | undefined {
  const max = Math.max(...values)
  const at = values.flatMap((v, i) => (v === max ? [i] : []))
  return at.length === 1 ? at[0] : undefined
}

/** The same shape with every side labelled with its length (for the worked solution). */
export function labelledGrid(t: Toolkit, cols: Columns, unit: AnyUnit): FigureScene {
  const { scene, points } = gridOf([cols])
  const pts = points[0]!
  return {
    ...scene,
    items: [
      {
        kind: 'polygon',
        points: pts,
        fill: true,
        sideLabels: sidesOf(pts).map((s) => lab(t, s, unit)),
      },
    ],
  }
}

export function distinctPair(rng: Rng, lo: number, hi: number, step = 1): [number, number] {
  const a = rng.int(lo / step, hi / step) * step
  let b = rng.int(lo / step, hi / step) * step
  while (b === a) b = rng.int(lo / step, hi / step) * step
  return a > b ? [a, b] : [b, a]
}
