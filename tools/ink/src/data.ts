/**
 * Training examples: synthetic glyphs, and labelled groups cut from collected
 * sample files. A number prompt is cut into symbols by horizontal clusters;
 * it is used only when the cluster count matches the digits asked for.
 */
import { readFileSync } from 'node:fs'
import { createRng, type Rng } from '@openmathesis/core'
import {
  checkSampleFile,
  estimateReference,
  features,
  inkBounds,
  overlap,
  rasterize,
  shapeIndex,
  shapesOfText,
  strokeBounds,
  synthesize,
  SHAPES,
  FEATURES,
  RASTER,
  type Ink,
  type Reference,
  type SampleFile,
  type Shape,
} from '@openmathesis/ink'

export interface Example {
  readonly image: Float32Array
  readonly feats: Float32Array
  readonly label: number
}

export interface LabelledInk {
  readonly shape: Shape
  readonly ink: Ink
  readonly ref: Reference
}

export function encode(ink: Ink, ref: Reference, shape: Shape): Example {
  return {
    image: rasterize(ink, ref, new Float32Array(RASTER * RASTER)),
    feats: features(ink, ref, new Float32Array(FEATURES)),
    label: shapeIndex(shape),
  }
}

export function syntheticExample(rng: Rng): Example {
  const shape = rng.pick(SHAPES)
  const glyph = synthesize(shape, rng)
  return encode(glyph.ink, glyph.ref, shape)
}

export function loadSampleFiles(paths: readonly string[]): SampleFile[] {
  return paths.map((path) => {
    const checked = checkSampleFile(JSON.parse(readFileSync(path, 'utf8')))
    if (!checked.ok) throw new Error(`${path}: ${checked.error}`)
    return checked.file
  })
}

/** Groups strokes whose horizontal ranges overlap (by a third of the narrower one), left to right. */
export function clusters(ink: Ink, ref: Reference): number[][] {
  const bounds = ink.map(strokeBounds)
  const order = ink.map((_, i) => i).sort((a, b) => bounds[a].x0 - bounds[b].x0)
  const out: { strokes: number[]; x0: number; x1: number }[] = []
  for (const i of order) {
    const b = bounds[i]
    const last = out[out.length - 1]
    const narrower = Math.max(
      0.05 * ref.height,
      Math.min(b.x1 - b.x0, last ? last.x1 - last.x0 : 0),
    )
    if (last && overlap(last.x0, last.x1, b.x0, b.x1) >= narrower / 3) {
      last.strokes.push(i)
      last.x1 = Math.max(last.x1, b.x1)
    } else out.push({ strokes: [i], x0: b.x0, x1: b.x1 })
  }
  return out.map((c) => c.strokes)
}

/** Labelled symbols from sample files: symbol prompts whole, number prompts cut into clusters. */
export function labelledSymbols(files: readonly SampleFile[]): LabelledInk[] {
  const out: LabelledInk[] = []
  for (const file of files) {
    for (const sample of file.samples) {
      if (sample.ink.length === 0) continue
      const ref = estimateReference(sample.ink, sample.guides)
      if (sample.prompt.kind === 'symbol') {
        out.push({ shape: sample.prompt.shape, ink: sample.ink, ref })
      } else if (sample.prompt.kind === 'number') {
        const shapes = shapesOfText(sample.prompt.text)
        const groups = clusters(sample.ink, ref)
        if (!shapes || groups.length !== shapes.length) continue
        groups.forEach((g, i) =>
          out.push({ shape: shapes[i], ink: g.map((s) => sample.ink[s]), ref }),
        )
      }
    }
  }
  return out
}

/** A collected symbol with a small random slant, stretch and rotation. */
export function augment(item: LabelledInk, rng: Rng): Example {
  const b = inkBounds(item.ink)
  const cx = (b.x0 + b.x1) / 2
  const cy = (b.y0 + b.y1) / 2
  const slant = (rng.next() - 0.5) * 0.2
  const stretch = Math.exp((rng.next() - 0.5) * 0.2)
  const angle = (rng.next() - 0.5) * 0.1
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  const ink: Ink = item.ink.map((stroke) =>
    stroke.map(([x, y, t, p]) => {
      const dx = (x - cx) * stretch + slant * (cy - y)
      const dy = y - cy
      return [cx + dx * cos - dy * sin, cy + dx * sin + dy * cos, t, p] as const
    }),
  )
  const ref = { height: item.ref.height * Math.exp((rng.next() - 0.5) * 0.2), mid: item.ref.mid }
  return encode(ink, ref, item.shape)
}

export function exampleRng(seed: string, step: number, worker: number): Rng {
  return createRng(`${seed}\u001f${step}\u001f${worker}`)
}
