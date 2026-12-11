/**
 * Helpers of geo.angles: degrees as text, calculation chains with degrees, the
 * answer box with "°", and the geometry of the figures (rays, triangles and
 * polygons from their angles). Everything is a pure function of its input.
 */
import { R, type AnswerValue, type Rng } from '@openmathesis/core'
import { numberValue } from '@openmathesis/pack-sdk'
import type { FigureItem, InputSpec, Point, Said, Toolkit } from '@openmathesis/pack-sdk'

/** "35°", read "35 Grad". */
export const deg = (t: Toolkit, n: number): Said => t.say('geo.angles.deg', { n })

/** A figure label for a given angle: "35°". */
export const degLabel = (t: Toolkit, n: number): string => `${t.num(n)}°`

/** The number box with the unit "°". */
export const degInput = (t: Toolkit): InputSpec => ({
  kind: 'number',
  unit: { text: t.msg('geo.angles.unit.degree') },
})

/** A number answer value that may be a decimal (a bug answer such as 77.5°). */
export const value = (x: number): AnswerValue => numberValue(R.fromNumber(x))

/** "180° − 50° − 60° = 70°" (display) and "180 Grad minus 50 Grad … ist 70 Grad" (spoken). */
export function chain(
  t: Toolkit,
  first: number,
  rest: readonly (readonly ['+' | '-', number])[],
  result: number,
): Said {
  const plus = t.say('geo.angles.word.plus')
  const minus = t.say('geo.angles.word.minus')
  const equals = t.say('geo.angles.word.equals')
  const f = deg(t, first)
  const r = deg(t, result)
  let text = f.text
  let spoken = f.spoken
  for (const [op, v] of rest) {
    const d = deg(t, v)
    text += ` ${op === '+' ? '+' : '−'} ${d.text}`
    spoken += ` ${op === '+' ? plus.spoken : minus.spoken} ${d.spoken}`
  }
  return { text: `${text} = ${r.text}`, spoken: `${spoken} ${equals.spoken} ${r.spoken}` }
}

/** total − a − b − … = result. */
export const minusChain = (t: Toolkit, total: number, parts: readonly number[]): Said =>
  chain(
    t,
    total,
    parts.map((p) => ['-', p] as const),
    total - parts.reduce((s, p) => s + p, 0),
  )

/** a + b + … = sum. */
export const plusChain = (t: Toolkit, parts: readonly number[]): Said =>
  chain(
    t,
    parts[0]!,
    parts.slice(1).map((p) => ['+', p] as const),
    parts.reduce((s, p) => s + p, 0),
  )

// Geometry ------------------------------------------------------------------------------

const RAD = Math.PI / 180
/** Two decimals, so scenes stay small and stable. */
const r2 = (v: number) => {
  const x = Math.round(v * 100) / 100
  return x === 0 ? 0 : x
}

/** The point at distance `len` from `from` in direction `angle` (degrees, counterclockwise from →). */
export const along = (angle: number, len: number, from: Point = [0, 0]): Point => [
  r2(from[0] + len * Math.cos(angle * RAD)),
  r2(from[1] + len * Math.sin(angle * RAD)),
]

/** An angle item from direction `a` counterclockwise to direction `b` at `vertex`. */
export function angleItem(
  vertex: Point,
  a: number,
  b: number,
  len: number,
  label?: string,
  lenB = len,
): FigureItem {
  return {
    kind: 'angle',
    vertex,
    from: along(a, len, vertex),
    to: along(b, lenB, vertex),
    ...(label === undefined ? {} : { label }),
  }
}

/** Interior angles (degrees, unrounded) of a convex polygon. */
export function interiorAngles(points: readonly Point[]): number[] {
  const n = points.length
  return points.map((p, i) => {
    const a = points[(i + n - 1) % n]!
    const b = points[(i + 1) % n]!
    const u = [a[0] - p[0], a[1] - p[1]]
    const v = [b[0] - p[0], b[1] - p[1]]
    const cos =
      (u[0]! * v[0]! + u[1]! * v[1]!) / (Math.hypot(u[0]!, u[1]!) * Math.hypot(v[0]!, v[1]!))
    return Math.acos(Math.max(-1, Math.min(1, cos))) / RAD
  })
}

/** Shift to the first quadrant and scale so the larger extent is `size` units. */
export function fit(points: readonly Point[], size = 10): Point[] {
  const xs = points.map((p) => p[0])
  const ys = points.map((p) => p[1])
  const minX = Math.min(...xs)
  const minY = Math.min(...ys)
  const k = size / Math.max(Math.max(...xs) - minX, Math.max(...ys) - minY, 1e-9)
  return points.map((p) => [r2((p[0] - minX) * k), r2((p[1] - minY) * k)] as const)
}

/** Triangle ABC with the angles [α, β, γ] at A, B, C, base AB horizontal, to scale. */
export function trianglePoints(angles: readonly [number, number, number]): Point[] {
  const [a, b, c] = angles
  const base = 8
  const ac = (base * Math.sin(b * RAD)) / Math.sin(c * RAD)
  return fit(
    [
      [0, 0],
      [base, 0],
      [ac * Math.cos(a * RAD), ac * Math.sin(a * RAD)],
    ],
    8,
  )
}

/** A regular n-gon with one side horizontal at the bottom. */
export function regularPoints(n: number): Point[] {
  const start = -90 - 180 / n
  return fit(
    Array.from({ length: n }, (_, i) => along(start + (360 * i) / n, 5)),
    8,
  )
}

/**
 * A convex polygon with the given interior angles (in corner order), side
 * lengths chosen with the RNG; undefined when no good shape turns up.
 */
export function polygonPoints(rng: Rng, angles: readonly number[]): Point[] | undefined {
  const n = angles.length
  // Direction of side i (corner i to i + 1): turn by 180° − angle at each corner.
  const dirs: number[] = [0]
  for (let i = 1; i < n; i++) dirs.push(dirs[i - 1]! + 180 - angles[i]!)
  const u = dirs.map((d) => [Math.cos(d * RAD), Math.sin(d * RAD)] as const)
  for (let attempt = 0; attempt < 60; attempt++) {
    const lens = Array.from({ length: n - 2 }, () => rng.int(30, 60) / 10)
    let sx = 0
    let sy = 0
    lens.forEach((l, i) => {
      sx += l * u[i]![0]
      sy += l * u[i]![1]
    })
    // Solve x·u[n−2] + y·u[n−1] = −S.
    const [p, q] = u[n - 2]!
    const [r, s] = u[n - 1]!
    const det = p * s - q * r
    if (Math.abs(det) < 1e-9) return undefined
    const x = (-sx * s + sy * r) / det
    const y = (-p * sy + q * sx) / det
    if (x < 2.5 || y < 2.5 || x > 8 || y > 8) continue
    const all = [...lens, x, y]
    const pts: Point[] = [[0, 0]]
    for (let i = 0; i < n - 1; i++) {
      const prev = pts[i]!
      pts.push([prev[0] + all[i]! * u[i]![0], prev[1] + all[i]! * u[i]![1]])
    }
    return fit(pts, 9)
  }
  return undefined
}

/** Multiples of `step` in [lo, hi], without those within 5° of 90° (except 90 when `right`). */
export function sizes(lo: number, hi: number, step = 5, right = false): number[] {
  const out: number[] = []
  for (let v = lo; v <= hi; v += step) {
    if (Math.abs(v - 90) <= 5 && !(right && v === 90)) continue
    out.push(v)
  }
  return out
}

/** Not a right angle and not within 5° of one. */
export const clearOf90 = (v: number) => Math.abs(v - 90) > 5
