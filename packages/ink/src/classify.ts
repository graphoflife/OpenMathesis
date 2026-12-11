import { forward, softmax, type Model } from './model.ts'
import { personalize, type Personal } from './personal.ts'
import { features, rasterize, FEATURES, RASTER } from './raster.ts'
import type { Ink, Reference, Stroke } from './types.ts'

export interface Classification {
  /** Probability per shape, in the order of SHAPES. */
  readonly probs: Float64Array
  /** What personal prototypes are made of (see personal.ts). */
  readonly embedding: Float32Array
}

/** Reads one symbol: the strokes of one group against a reference. */
export type Classifier = (ink: Ink, ref: Reference) => Classification

export function modelClassifier(model: Model, personal?: Personal): Classifier {
  const image = new Float32Array(RASTER * RASTER)
  const feats = new Float32Array(FEATURES)
  return (ink, ref) => {
    rasterize(ink, ref, image)
    features(ink, ref, feats)
    const out = forward(model, image, feats)
    const probs = softmax(out.logits)
    return {
      probs: personal ? personalize(probs, out.embedding, personal) : probs,
      embedding: out.embedding,
    }
  }
}

/**
 * A classifier that remembers what it read, for a writing box that is read
 * again after every stroke (docs/architecture/ink.md): a group keeps its
 * classification while the same stroke objects, in the same order, are read
 * against the same reference. Strokes are told apart by identity (the pen
 * canvas hands the earlier strokes over unchanged), so the entries of a group
 * go with its first stroke once that is undone or erased. The results are the
 * ones `classify` gives.
 */
export function cachingClassifier(classify: Classifier): Classifier {
  const ids = new WeakMap<Stroke, number>()
  let nextId = 0
  const idOf = (s: Stroke) => {
    let id = ids.get(s)
    if (id === undefined) {
      id = nextId++
      ids.set(s, id)
    }
    return id
  }
  /** Per first stroke of a group: "stroke ids|reference" → classification. */
  const cache = new WeakMap<Stroke, Map<string, Classification>>()
  return (ink, ref) => {
    const first = ink[0]
    if (!first) return classify(ink, ref)
    let entries = cache.get(first)
    if (!entries) {
      entries = new Map()
      cache.set(first, entries)
    }
    const key = `${ink.map(idOf).join(',')}|${ref.height}|${ref.mid}`
    let cls = entries.get(key)
    if (!cls) {
      cls = classify(ink, ref)
      entries.set(key, cls)
    }
    return cls
  }
}
