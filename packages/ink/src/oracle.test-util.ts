/**
 * Test helpers: an "oracle" classifier that knows which symbol every stroke
 * belongs to, so the readers' grouping, grammar and layout can be tested
 * without a trained model. A group that is exactly one symbol's strokes gets
 * 0.95 for that shape; anything else gets a flat, low distribution.
 */
import type { Classifier } from './classify.ts'
import { SHAPES, shapeIndex, type Shape } from './shapes.ts'
import type { Ink, Point, Stroke } from './types.ts'

export interface Labelled {
  readonly ink: Ink
  readonly owner: readonly number[]
  readonly shapes: readonly Shape[]
}

export function oracle(item: Labelled, embedding = new Float32Array(4)): Classifier {
  return (strokes) => {
    const owners = new Set(strokes.map((s) => item.owner[item.ink.indexOf(s)]))
    const probs = new Float64Array(SHAPES.length).fill(0.05 / SHAPES.length)
    const [only] = owners
    const complete =
      owners.size === 1 &&
      only !== undefined &&
      strokes.length === item.owner.filter((o) => o === only).length
    if (complete) probs[shapeIndex(item.shapes[only]!)]! += 0.95
    else probs.fill(1 / SHAPES.length)
    return { probs, embedding }
  }
}

/** A stroke through the given points (time 10 ms apart). */
export function line(...pts: [number, number][]): Stroke {
  return pts.map(([x, y], i): Point => [x, y, i * 10, 0.5])
}

/** Builds labelled ink from symbols given as stroke lists. */
export function build(symbols: readonly (readonly [Shape, readonly Stroke[]])[]): Labelled {
  const ink: Stroke[] = []
  const owner: number[] = []
  symbols.forEach(([, strokes], i) => {
    for (const s of strokes) {
      ink.push(s)
      owner.push(i)
    }
  })
  return { ink, owner, shapes: symbols.map(([shape]) => shape) }
}
