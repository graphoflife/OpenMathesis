import type { Bounds, Ink, Stroke } from './types.ts'

export const EMPTY_BOUNDS: Bounds = { x0: 0, y0: 0, x1: 0, y1: 0 }

export function strokeBounds(stroke: Stroke): Bounds {
  let x0 = Infinity
  let y0 = Infinity
  let x1 = -Infinity
  let y1 = -Infinity
  for (const [x, y] of stroke) {
    if (x < x0) x0 = x
    if (x > x1) x1 = x
    if (y < y0) y0 = y
    if (y > y1) y1 = y
  }
  return x0 === Infinity ? EMPTY_BOUNDS : { x0, y0, x1, y1 }
}

export function inkBounds(ink: Ink): Bounds {
  return unionAll(ink.map(strokeBounds))
}

export function union(a: Bounds, b: Bounds): Bounds {
  return {
    x0: Math.min(a.x0, b.x0),
    y0: Math.min(a.y0, b.y0),
    x1: Math.max(a.x1, b.x1),
    y1: Math.max(a.y1, b.y1),
  }
}

export function unionAll(all: readonly Bounds[]): Bounds {
  if (all.length === 0) return EMPTY_BOUNDS
  return all.reduce(union)
}

export const width = (b: Bounds) => b.x1 - b.x0
export const height = (b: Bounds) => b.y1 - b.y0
export const centerX = (b: Bounds) => (b.x0 + b.x1) / 2
export const centerY = (b: Bounds) => (b.y0 + b.y1) / 2

/** Length of the overlap of two intervals (0 when they are apart). */
export function overlap(a0: number, a1: number, b0: number, b1: number): number {
  return Math.max(0, Math.min(a1, b1) - Math.max(a0, b0))
}

export function strokeLength(stroke: Stroke): number {
  let length = 0
  for (let i = 1; i < stroke.length; i++) {
    length += Math.hypot(stroke[i]![0] - stroke[i - 1]![0], stroke[i]![1] - stroke[i - 1]![1])
  }
  return length
}

/** Shortest distance from (x, y) to any segment of the stroke. */
export function distanceToStroke(stroke: Stroke, x: number, y: number): number {
  if (stroke.length === 1) return Math.hypot(stroke[0]![0] - x, stroke[0]![1] - y)
  let best = Infinity
  for (let i = 1; i < stroke.length; i++) {
    const d = segmentDistance(
      x,
      y,
      stroke[i - 1]![0],
      stroke[i - 1]![1],
      stroke[i]![0],
      stroke[i]![1],
    )
    if (d < best) best = d
  }
  return best
}

export function segmentDistance(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
): number {
  const dx = bx - ax
  const dy = by - ay
  const len2 = dx * dx + dy * dy
  let t = len2 > 0 ? ((px - ax) * dx + (py - ay) * dy) / len2 : 0
  t = t < 0 ? 0 : t > 1 ? 1 : t
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy))
}
