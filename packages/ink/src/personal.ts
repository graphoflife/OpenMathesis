/**
 * Personal adaptation (PLAN.md 9, stage 4). When a student corrects a misread
 * symbol, the classifier's embedding of what they wrote is kept as a
 * prototype of the shape they meant. Later readings that come very close to
 * one of their prototypes lean towards that shape. Prototypes stay on the
 * device and are never exported.
 */
import { shapeIndex, type Shape } from './shapes.ts'

export interface Prototype {
  readonly shape: Shape
  /** The embedding, L2-normalized, rounded to three decimals. */
  readonly v: readonly number[]
}

export interface Personal {
  readonly prototypes: readonly Prototype[]
}

export const NO_PERSONAL: Personal = { prototypes: [] }

/** At most this many prototypes per shape; the oldest goes first. */
export const PER_SHAPE = 12
/** Cosine similarity from which a prototype counts. */
export const NEAR = 0.9
/** How far personal votes may move the classifier at most. */
export const MAX_WEIGHT = 0.7

function normalize(v: ArrayLike<number>): number[] {
  let sum = 0
  for (let i = 0; i < v.length; i++) sum += v[i]! * v[i]!
  const norm = Math.sqrt(sum) || 1
  return Array.from({ length: v.length }, (_, i) => Math.round((v[i]! / norm) * 1000) / 1000)
}

export function remember(personal: Personal, shape: Shape, embedding: ArrayLike<number>): Personal {
  const same = personal.prototypes.filter((p) => p.shape === shape)
  const keep =
    same.length >= PER_SHAPE ? new Set(same.slice(0, same.length - PER_SHAPE + 1)) : new Set()
  return {
    prototypes: [
      ...personal.prototypes.filter((p) => !keep.has(p)),
      { shape, v: normalize(embedding) },
    ],
  }
}

/**
 * Blends the classifier's probabilities with votes of near prototypes:
 * each prototype with similarity s ≥ NEAR votes with weight (s − NEAR) / (1 − NEAR).
 */
export function personalize(
  probs: Float64Array,
  embedding: ArrayLike<number>,
  personal: Personal,
): Float64Array {
  if (personal.prototypes.length === 0) return probs
  const v = normalize(embedding)
  const votes = new Float64Array(probs.length)
  let total = 0
  for (const proto of personal.prototypes) {
    if (proto.v.length !== v.length) continue
    let s = 0
    for (let i = 0; i < v.length; i++) s += v[i]! * proto.v[i]!
    if (s < NEAR) continue
    const w = (s - NEAR) / (1 - NEAR)
    votes[shapeIndex(proto.shape)]! += w
    total += w
  }
  if (total === 0) return probs
  const lambda = Math.min(MAX_WEIGHT, total * 0.35)
  const out = new Float64Array(probs.length)
  for (let i = 0; i < probs.length; i++)
    out[i] = (1 - lambda) * probs[i]! + (lambda * votes[i]!) / total
  return out
}
