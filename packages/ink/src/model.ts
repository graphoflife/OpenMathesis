/**
 * The symbol classifier: a small convolutional network with its own forward
 * pass in TypeScript (docs/specs/ink.md, "Classifier"; decision log
 * 2026-12-04: no onnxruntime-web). The model file is JSON; weights are int8
 * with one scale per output channel, or float32, base64-encoded.
 *
 * Layout of weights: convolutions [out][in][ky][kx], dense layers [out][in].
 * Images are channels × rows × columns, row by row.
 */
import { decodeBase64, encodeBase64 } from './base64.ts'
import { FEATURES, RASTER } from './raster.ts'
import { SHAPES, type Shape } from './shapes.ts'

export const MODEL_FORMAT = 'openmathesis-ink-model'

export type EncodedWeights =
  | { readonly dtype: 'f32'; readonly data: string }
  | { readonly dtype: 'i8'; readonly data: string; readonly scales: readonly number[] }

export type LayerFile =
  | {
      readonly type: 'conv'
      readonly in: number
      readonly out: number
      readonly k: number
      readonly w: EncodedWeights
      readonly b: EncodedWeights
    }
  | { readonly type: 'relu' }
  | { readonly type: 'pool' }
  | { readonly type: 'flatten' }
  /** Appends the feature vector (see `features` in raster.ts) to the flattened image. */
  | { readonly type: 'concat' }
  | {
      readonly type: 'dense'
      readonly in: number
      readonly out: number
      readonly w: EncodedWeights
      readonly b: EncodedWeights
    }

export interface ModelFile {
  readonly format: typeof MODEL_FORMAT
  readonly version: 1
  readonly shapes: readonly string[]
  readonly raster: number
  readonly features: number
  readonly layers: readonly LayerFile[]
  /** How the model was made, for the docs and the eval report. */
  readonly trained: {
    readonly date: string
    readonly steps: number
    readonly synthetic: number
    readonly real: number
    readonly seed: string
  }
  /** Accuracy on held-out data at training time, by name (e.g. `synthetic.symbol`). */
  readonly accuracy?: Readonly<Record<string, number>>
}

export type Layer =
  | {
      readonly kind: 'conv'
      readonly cin: number
      readonly cout: number
      readonly k: number
      readonly w: Float32Array
      readonly b: Float32Array
    }
  | { readonly kind: 'relu' }
  | { readonly kind: 'pool' }
  | { readonly kind: 'flatten' }
  | { readonly kind: 'concat' }
  | {
      readonly kind: 'dense'
      readonly nin: number
      readonly nout: number
      readonly w: Float32Array
      readonly b: Float32Array
    }

export interface Model {
  readonly shapes: readonly Shape[]
  readonly layers: readonly Layer[]
}

// --- Encoding ---------------------------------------------------------------

export function decodeWeights(enc: EncodedWeights, length: number): Float32Array {
  const bytes = decodeBase64(enc.data)
  if (enc.dtype === 'f32') {
    if (bytes.length !== length * 4) throw new Error(`expected ${length} float32 weights`)
    const out = new Float32Array(length)
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
    for (let i = 0; i < length; i++) out[i] = view.getFloat32(i * 4, true)
    return out
  }
  if (bytes.length !== length) throw new Error(`expected ${length} int8 weights`)
  const rows = enc.scales.length
  if (rows === 0 || length % rows !== 0) throw new Error('scales do not divide the weights')
  const per = length / rows
  const out = new Float32Array(length)
  for (let i = 0; i < length; i++) {
    const byte = bytes[i]!
    const q = byte > 127 ? byte - 256 : byte
    out[i] = q * enc.scales[Math.floor(i / per)]!
  }
  return out
}

/** float32, little-endian. Used for biases. */
export function encodeF32(values: Float32Array): EncodedWeights {
  const bytes = new Uint8Array(values.length * 4)
  const view = new DataView(bytes.buffer)
  for (let i = 0; i < values.length; i++) view.setFloat32(i * 4, values[i]!, true)
  return { dtype: 'f32', data: encodeBase64(bytes) }
}

/** Symmetric int8 with one scale per row (output channel). Used for weights. */
export function encodeI8(values: Float32Array, rows: number): EncodedWeights {
  const per = values.length / rows
  const bytes = new Uint8Array(values.length)
  const scales: number[] = []
  for (let r = 0; r < rows; r++) {
    let max = 0
    for (let i = r * per; i < (r + 1) * per; i++) max = Math.max(max, Math.abs(values[i]!))
    const scale = max > 0 ? max / 127 : 1
    // Rounded so the JSON stays short; decoding uses exactly the stored value.
    const stored = Number(scale.toPrecision(7))
    scales.push(stored)
    for (let i = r * per; i < (r + 1) * per; i++) {
      const q = Math.max(-127, Math.min(127, Math.round(values[i]! / stored)))
      bytes[i] = q < 0 ? q + 256 : q
    }
  }
  return { dtype: 'i8', data: encodeBase64(bytes), scales }
}

export function loadModel(file: ModelFile): Model {
  if (file.format !== MODEL_FORMAT || file.version !== 1) throw new Error('not an ink model file')
  if (file.raster !== RASTER || file.features !== FEATURES)
    throw new Error('model input size differs')
  if (file.shapes.length !== SHAPES.length || file.shapes.some((s, i) => s !== SHAPES[i])) {
    throw new Error('model shapes differ from SHAPES')
  }
  const layers = file.layers.map((l): Layer => {
    switch (l.type) {
      case 'conv':
        return {
          kind: 'conv',
          cin: l.in,
          cout: l.out,
          k: l.k,
          w: decodeWeights(l.w, l.out * l.in * l.k * l.k),
          b: decodeWeights(l.b, l.out),
        }
      case 'dense':
        return {
          kind: 'dense',
          nin: l.in,
          nout: l.out,
          w: decodeWeights(l.w, l.out * l.in),
          b: decodeWeights(l.b, l.out),
        }
      default:
        return { kind: l.type }
    }
  })
  return { shapes: SHAPES, layers }
}

// --- Forward pass -------------------------------------------------------------

export interface Output {
  /** One score per shape, before softmax. */
  readonly logits: Float32Array
  /** The input of the last dense layer: the vector personal prototypes compare. */
  readonly embedding: Float32Array
}

export function forward(model: Model, image: Float32Array, feats: Float32Array): Output {
  let x = image
  let c = 1
  let h = RASTER
  let w = RASTER
  let embedding = x
  const last = model.layers.length - 1
  for (let li = 0; li <= last; li++) {
    const layer = model.layers[li]!
    switch (layer.kind) {
      case 'conv':
        x = conv(x, c, h, w, layer)
        c = layer.cout
        break
      case 'relu':
        x = relu(x)
        break
      case 'pool':
        x = pool(x, c, h, w)
        h = Math.floor(h / 2)
        w = Math.floor(w / 2)
        break
      case 'flatten':
        break
      case 'concat': {
        const joined = new Float32Array(x.length + feats.length)
        joined.set(x)
        joined.set(feats, x.length)
        x = joined
        break
      }
      case 'dense':
        // The last dense layer's input remains in `embedding`.
        embedding = x
        x = dense(x, layer)
        break
    }
  }
  return { logits: x, embedding }
}

export function conv(
  x: Float32Array,
  cin: number,
  h: number,
  w: number,
  layer: { cout: number; k: number; w: Float32Array; b: Float32Array },
): Float32Array {
  const { cout, k } = layer
  const pad = (k - 1) >> 1
  const hw = h * w
  const out = new Float32Array(cout * hw)
  for (let o = 0; o < cout; o++) {
    const base = o * hw
    out.fill(layer.b[o]!, base, base + hw)
    for (let i = 0; i < cin; i++) {
      const src = i * hw
      for (let ky = 0; ky < k; ky++) {
        const dy = ky - pad
        const y0 = Math.max(0, -dy)
        const y1 = Math.min(h, h - dy)
        for (let kx = 0; kx < k; kx++) {
          const wv = layer.w[((o * cin + i) * k + ky) * k + kx]!
          if (wv === 0) continue
          const dx = kx - pad
          const x0 = Math.max(0, -dx)
          const x1 = Math.min(w, w - dx)
          for (let y = y0; y < y1; y++) {
            const orow = base + y * w
            const irow = src + (y + dy) * w + dx
            for (let xx = x0; xx < x1; xx++) out[orow + xx]! += wv * x[irow + xx]!
          }
        }
      }
    }
  }
  return out
}

export function relu(x: Float32Array): Float32Array {
  const out = new Float32Array(x.length)
  for (let i = 0; i < x.length; i++) out[i] = Math.max(0, x[i]!)
  return out
}

export function pool(x: Float32Array, c: number, h: number, w: number): Float32Array {
  const h2 = Math.floor(h / 2)
  const w2 = Math.floor(w / 2)
  const out = new Float32Array(c * h2 * w2)
  for (let ch = 0; ch < c; ch++) {
    for (let y = 0; y < h2; y++) {
      for (let xx = 0; xx < w2; xx++) {
        const i = ch * h * w + 2 * y * w + 2 * xx
        out[(ch * h2 + y) * w2 + xx] = Math.max(x[i]!, x[i + 1]!, x[i + w]!, x[i + w + 1]!)
      }
    }
  }
  return out
}

export function dense(
  x: Float32Array,
  layer: { nin: number; nout: number; w: Float32Array; b: Float32Array },
): Float32Array {
  const out = new Float32Array(layer.nout)
  for (let o = 0; o < layer.nout; o++) {
    let sum = layer.b[o]!
    const row = o * layer.nin
    for (let i = 0; i < layer.nin; i++) sum += layer.w[row + i]! * x[i]!
    out[o] = sum
  }
  return out
}

export function softmax(logits: Float32Array): Float64Array {
  let max = -Infinity
  for (const v of logits) if (v > max) max = v
  const out = new Float64Array(logits.length)
  let sum = 0
  for (let i = 0; i < logits.length; i++) {
    out[i] = Math.exp(logits[i]! - max)
    sum += out[i]!
  }
  for (let i = 0; i < out.length; i++) out[i]! /= sum
  return out
}
