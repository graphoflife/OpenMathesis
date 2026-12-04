/**
 * What the classifier sees of a symbol: a small grey image of its strokes and
 * a few numbers about its size and place (docs/specs/ink.md, "Input").
 *
 * The image keeps the aspect ratio and never blows a small mark up to full
 * size: the scale is chosen so that the larger of width, height and 0.4 times
 * the reference height fills the inner box. A dot stays a small blob, a minus
 * a thin bar, a 1 a tall line. Lines are drawn with a fixed width, so the
 * pen's thickness and pressure do not matter.
 */
import { segmentDistance, unionAll, strokeBounds } from './geometry.ts'
import type { Ink, Reference } from './types.ts'

/** Side of the square image, in pixels. */
export const RASTER = 28
/** Side of the box the symbol is fitted into, centred in the image. */
export const INNER = 20
/** Half the drawn line width, in image pixels. */
export const LINE_RADIUS = 1
/** Number of extra inputs beside the image (see `features`). */
export const FEATURES = 4
/** Small marks are not enlarged beyond this fraction of the reference height. */
export const MIN_EXTENT = 0.4

/**
 * Draws the strokes into a RASTER × RASTER image, values in [0, 1], row by
 * row. Pass `out` to reuse a buffer.
 */
export function rasterize(
  ink: Ink,
  ref: Reference,
  out: Float32Array = new Float32Array(RASTER * RASTER),
): Float32Array {
  out.fill(0)
  if (ink.length === 0) return out
  const b = unionAll(ink.map(strokeBounds))
  const w = b.x1 - b.x0
  const h = b.y1 - b.y0
  const extent = Math.max(w, h, MIN_EXTENT * ref.height, 1e-6)
  const scale = INNER / extent
  const ox = RASTER / 2 - ((b.x0 + b.x1) / 2) * scale
  const oy = RASTER / 2 - ((b.y0 + b.y1) / 2) * scale
  for (const stroke of ink) {
    if (stroke.length === 0) continue
    let ax = stroke[0]![0] * scale + ox
    let ay = stroke[0]![1] * scale + oy
    if (stroke.length === 1) {
      plot(out, ax, ay, ax, ay, LINE_RADIUS + 0.5)
      continue
    }
    for (let i = 1; i < stroke.length; i++) {
      const bx = stroke[i]![0] * scale + ox
      const by = stroke[i]![1] * scale + oy
      plot(out, ax, ay, bx, by, LINE_RADIUS)
      ax = bx
      ay = by
    }
  }
  return out
}

/** Max-combines an anti-aliased thick segment into the image. */
function plot(out: Float32Array, ax: number, ay: number, bx: number, by: number, r: number) {
  const reach = r + 1
  const px0 = Math.max(0, Math.floor(Math.min(ax, bx) - reach))
  const px1 = Math.min(RASTER - 1, Math.ceil(Math.max(ax, bx) + reach))
  const py0 = Math.max(0, Math.floor(Math.min(ay, by) - reach))
  const py1 = Math.min(RASTER - 1, Math.ceil(Math.max(ay, by) + reach))
  for (let py = py0; py <= py1; py++) {
    for (let px = px0; px <= px1; px++) {
      const d = segmentDistance(px + 0.5, py + 0.5, ax, ay, bx, by)
      const v = r + 0.5 - d
      if (v <= 0) continue
      const i = py * RASTER + px
      const c = v >= 1 ? 1 : v
      if (c > out[i]!) out[i] = c
    }
  }
}

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v)

/**
 * The numbers beside the image, each roughly in [-1, 1]:
 * 0. log2 of the width relative to the reference height, divided by 3;
 * 1. log2 of the height relative to the reference height, divided by 3;
 * 2. the vertical centre relative to the reference middle, in reference heights;
 * 3. the number of strokes (at most 4), divided by 4.
 */
export function features(
  ink: Ink,
  ref: Reference,
  out: Float32Array = new Float32Array(FEATURES),
): Float32Array {
  const b = unionAll(ink.map(strokeBounds))
  const floor = 0.02 * ref.height
  out[0] = clamp(Math.log2(Math.max(b.x1 - b.x0, floor) / ref.height), -5, 2) / 3
  out[1] = clamp(Math.log2(Math.max(b.y1 - b.y0, floor) / ref.height), -5, 2) / 3
  out[2] = clamp(((b.y0 + b.y1) / 2 - ref.mid) / ref.height, -1.5, 1.5)
  out[3] = Math.min(ink.length, 4) / 4
  return out
}
