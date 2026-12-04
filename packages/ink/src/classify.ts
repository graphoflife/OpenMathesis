import { forward, softmax, type Model } from './model.ts'
import { personalize, type Personal } from './personal.ts'
import { features, rasterize, FEATURES, RASTER } from './raster.ts'
import type { Ink, Reference } from './types.ts'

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
