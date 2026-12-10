/**
 * Pictures and number helpers of geo.similarity: lengths with one decimal as
 * exact rationals, labels with units, and triangles drawn from their sides.
 */
import { R, rat, type Rational } from '@openmathesis/core'
import type { FigureItem, FigureScene, Toolkit } from '@openmathesis/pack-sdk'

type Point = readonly [number, number]

/** A factor k = n/d. */
export interface Factor {
  readonly n: number
  readonly d: number
}

export const factorOf = (f: Factor): Rational => rat(f.n, f.d)

/** A length with at most one decimal as an exact rational. */
export const len = (x: number): Rational => R.fromNumber(x)

/** x · k as a plain number (exact for the friendly numbers used here). */
export const times = (x: number, f: Factor): number => R.toNumber(R.mul(len(x), factorOf(f)))

/** At most one decimal, positive. */
export const oneDecimal = (x: number): boolean =>
  x > 0 && Math.abs(Math.round(x * 10) - x * 10) < 1e-9

/** A rational a student can type: a terminating decimal. */
export const typable = (x: Rational): boolean => R.decimalPlaces(x) !== undefined

export type Unit = 'cm' | 'm' | 'cm2' | 'deg'

/** The unit text of the locale. */
export const unitText = (t: Toolkit, unit: Unit): string =>
  unit === 'deg' ? t.msg('geo.similarity.unit.deg') : t.unit(unit).text

/** "4.5 cm" in the locale notation, for scene labels. */
export const label = (t: Toolkit, x: number, unit: Unit): string =>
  unit === 'deg' ? `${t.num(x)}${unitText(t, unit)}` : `${t.num(x)} ${unitText(t, unit)}`

const round2 = (x: number) => Math.round(x * 100) / 100

/**
 * Corners A, B, C of a triangle with the sides a = BC, b = CA, c = AB: A at
 * the origin, B on the x-axis, C above.
 */
export function triangleCorners(a: number, b: number, c: number): [Point, Point, Point] {
  const x = (b * b + c * c - a * a) / (2 * c)
  const y = Math.sqrt(Math.max(b * b - x * x, 0))
  return [
    [0, 0],
    [c, 0],
    [x, y],
  ]
}

/** Shift and scale points so that the smallest x and y become `at`. */
export function place(points: readonly Point[], scale: number, at: Point): Point[] {
  const minX = Math.min(...points.map((p) => p[0]))
  const minY = Math.min(...points.map((p) => p[1]))
  return points.map(([x, y]) => [
    round2(at[0] + (x - minX) * scale),
    round2(at[1] + (y - minY) * scale),
  ])
}

export const width = (points: readonly Point[]): number =>
  Math.max(...points.map((p) => p[0])) - Math.min(...points.map((p) => p[0]))

export const height = (points: readonly Point[]): number =>
  Math.max(...points.map((p) => p[1])) - Math.min(...points.map((p) => p[1]))

/** Mirror at a vertical line, or turn by 180°. */
export function transform(points: readonly Point[], how: 'mirror' | 'turn'): Point[] {
  return how === 'mirror' ? points.map(([x, y]) => [-x, y]) : points.map(([x, y]) => [-x, -y])
}

/** Two figures side by side without a grid, scaled to fit 28 units. */
export function sideBySide(
  first: readonly Point[],
  second: readonly Point[],
  make: (p: Point[], q: Point[]) => FigureItem[],
): FigureScene {
  const span = width(first) + width(second)
  const tall = Math.max(height(first), height(second))
  const scale = Math.min(26 / span, 14 / tall, 2)
  const gap = 2
  const p = place(first, scale, [0, 0])
  const q = place(second, scale, [round2(width(first) * scale + gap), 0])
  return { type: 'figure', items: make(p, q) }
}

/** The corners of a w × h rectangle at (x, y), counter-clockwise from bottom left. */
export const rectangle = (x: number, y: number, w: number, h: number): Point[] => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
]
