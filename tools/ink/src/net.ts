/**
 * The trainable network: the same layers as `forward` in packages/ink, with
 * caches and a backward pass, and AdamW. Parameters live in one flat
 * Float32Array (shared with the training workers); `slices` names its parts.
 *
 * Architecture: conv 3×3 (1→c1), ReLU, pool, conv 3×3 (c1→c2), ReLU, pool,
 * flatten, append the features, dense (→d), ReLU, dense (→classes).
 */
import type { Rng } from '@openmathesis/core'
import {
  conv,
  encodeF32,
  encodeI8,
  FEATURES,
  MODEL_FORMAT,
  RASTER,
  SHAPES,
  type LayerFile,
  type ModelFile,
} from '@openmathesis/ink'

export interface Arch {
  readonly c1: number
  readonly c2: number
  readonly d: number
}

export const DEFAULT_ARCH: Arch = { c1: 12, c2: 24, d: 64 }

const K = 3
const CLASSES = SHAPES.length
const S1 = RASTER // after conv1
const S2 = RASTER / 2 // after pool 1
const S3 = RASTER / 4 // after pool 2

export function flatSize(arch: Arch) {
  return arch.c2 * S3 * S3 + FEATURES
}

export interface Slices {
  readonly w1: [number, number]
  readonly b1: [number, number]
  readonly w2: [number, number]
  readonly b2: [number, number]
  readonly w3: [number, number]
  readonly b3: [number, number]
  readonly w4: [number, number]
  readonly b4: [number, number]
  readonly total: number
}

export function slicesOf(arch: Arch): Slices {
  const sizes = [
    arch.c1 * 1 * K * K,
    arch.c1,
    arch.c2 * arch.c1 * K * K,
    arch.c2,
    arch.d * flatSize(arch),
    arch.d,
    CLASSES * arch.d,
    CLASSES,
  ]
  const names = ['w1', 'b1', 'w2', 'b2', 'w3', 'b3', 'w4', 'b4'] as const
  let at = 0
  const out: Record<string, [number, number]> = {}
  sizes.forEach((size, i) => {
    out[names[i]] = [at, at + size]
    at += size
  })
  return { ...(out as unknown as Omit<Slices, 'total'>), total: at }
}

export function view(params: Float32Array, slice: [number, number]): Float32Array {
  return params.subarray(slice[0], slice[1])
}

/** He initialization with a seeded RNG. */
export function initParams(arch: Arch, rng: Rng): Float32Array {
  const s = slicesOf(arch)
  const p = new Float32Array(s.total)
  const gauss = () =>
    Math.sqrt(-2 * Math.log(Math.max(1e-12, rng.next()))) * Math.cos(2 * Math.PI * rng.next())
  const fill = (slice: [number, number], fanIn: number) => {
    const std = Math.sqrt(2 / fanIn)
    for (let i = slice[0]; i < slice[1]; i++) p[i] = gauss() * std
  }
  fill(s.w1, K * K)
  fill(s.w2, arch.c1 * K * K)
  fill(s.w3, flatSize(arch))
  fill(s.w4, arch.d)
  return p
}

interface Cache {
  x: Float32Array
  a1: Float32Array
  p1: Float32Array
  i1: Int32Array
  a2: Float32Array
  i2: Int32Array
  h0: Float32Array
  a3: Float32Array
  logits: Float32Array
}

function poolArg(x: Float32Array, c: number, size: number): { out: Float32Array; arg: Int32Array } {
  const half = size / 2
  const out = new Float32Array(c * half * half)
  const arg = new Int32Array(out.length)
  for (let ch = 0; ch < c; ch++) {
    for (let y = 0; y < half; y++) {
      for (let xx = 0; xx < half; xx++) {
        const i = ch * size * size + 2 * y * size + 2 * xx
        let best = i
        if (x[i + 1] > x[best]) best = i + 1
        if (x[i + size] > x[best]) best = i + size
        if (x[i + size + 1] > x[best]) best = i + size + 1
        const o = (ch * half + y) * half + xx
        out[o] = x[best]
        arg[o] = best
      }
    }
  }
  return { out, arg }
}

function reluInPlace(x: Float32Array): Float32Array {
  for (let i = 0; i < x.length; i++) if (x[i] < 0) x[i] = 0
  return x
}

export function forwardTrain(
  arch: Arch,
  params: Float32Array,
  x: Float32Array,
  feats: Float32Array,
): Cache {
  const s = slicesOf(arch)
  const a1 = reluInPlace(
    conv(x, 1, S1, S1, { cout: arch.c1, k: K, w: view(params, s.w1), b: view(params, s.b1) }),
  )
  const { out: p1, arg: i1 } = poolArg(a1, arch.c1, S1)
  const a2 = reluInPlace(
    conv(p1, arch.c1, S2, S2, {
      cout: arch.c2,
      k: K,
      w: view(params, s.w2),
      b: view(params, s.b2),
    }),
  )
  const { out: p2, arg: i2 } = poolArg(a2, arch.c2, S2)
  const h0 = new Float32Array(flatSize(arch))
  h0.set(p2)
  h0.set(feats, p2.length)
  const a3 = reluInPlace(denseRaw(h0, view(params, s.w3), view(params, s.b3), arch.d))
  const logits = denseRaw(a3, view(params, s.w4), view(params, s.b4), CLASSES)
  return { x, a1, p1, i1, a2, i2, h0, a3, logits }
}

function denseRaw(x: Float32Array, w: Float32Array, b: Float32Array, nout: number): Float32Array {
  const nin = x.length
  const out = new Float32Array(nout)
  for (let o = 0; o < nout; o++) {
    let sum = b[o]
    const row = o * nin
    for (let i = 0; i < nin; i++) sum += w[row + i] * x[i]
    out[o] = sum
  }
  return out
}

/**
 * Softmax cross-entropy with label smoothing; adds the gradient of this one
 * sample to `grads`. Returns the loss and whether the top class was right.
 */
export function backward(
  arch: Arch,
  params: Float32Array,
  cache: Cache,
  label: number,
  grads: Float32Array,
  smoothing = 0.05,
): { loss: number; correct: boolean } {
  const s = slicesOf(arch)
  const { logits } = cache
  let max = -Infinity
  let top = 0
  for (let i = 0; i < CLASSES; i++) {
    if (logits[i] > max) {
      max = logits[i]
      top = i
    }
  }
  let sum = 0
  const prob = new Float32Array(CLASSES)
  for (let i = 0; i < CLASSES; i++) {
    prob[i] = Math.exp(logits[i] - max)
    sum += prob[i]
  }
  let loss = 0
  const dz4 = new Float32Array(CLASSES)
  for (let i = 0; i < CLASSES; i++) {
    prob[i] = prob[i] / sum
    const target = (i === label ? 1 - smoothing : 0) + smoothing / CLASSES
    loss -= target * Math.log(prob[i] + 1e-12)
    dz4[i] = prob[i] - target
  }

  // Dense 2.
  const da3 = denseBack(cache.a3, dz4, view(params, s.w4), view(grads, s.w4), view(grads, s.b4))
  for (let i = 0; i < da3.length; i++) if (cache.a3[i] <= 0) da3[i] = 0
  // Dense 1 (the feature part of its input gets no further gradient).
  const dh0 = denseBack(cache.h0, da3, view(params, s.w3), view(grads, s.w3), view(grads, s.b3))
  // Pool 2 → ReLU 2.
  const da2 = new Float32Array(cache.a2.length)
  for (let i = 0; i < cache.i2.length; i++) da2[cache.i2[i]] += dh0[i]
  for (let i = 0; i < da2.length; i++) if (cache.a2[i] <= 0) da2[i] = 0
  // Conv 2.
  const dp1 = convBack(
    cache.p1,
    arch.c1,
    S2,
    da2,
    arch.c2,
    view(params, s.w2),
    view(grads, s.w2),
    view(grads, s.b2),
    true,
  ) as Float32Array
  // Pool 1 → ReLU 1.
  const da1 = new Float32Array(cache.a1.length)
  for (let i = 0; i < cache.i1.length; i++) da1[cache.i1[i]] += dp1[i]
  for (let i = 0; i < da1.length; i++) if (cache.a1[i] <= 0) da1[i] = 0
  // Conv 1 (no gradient for the image).
  convBack(
    cache.x,
    1,
    S1,
    da1,
    arch.c1,
    view(params, s.w1),
    view(grads, s.w1),
    view(grads, s.b1),
    false,
  )
  return { loss, correct: top === label }
}

function denseBack(
  x: Float32Array,
  dz: Float32Array,
  w: Float32Array,
  dw: Float32Array,
  db: Float32Array,
): Float32Array {
  const nin = x.length
  const dx = new Float32Array(nin)
  for (let o = 0; o < dz.length; o++) {
    const g = dz[o]
    if (g === 0) continue
    db[o] += g
    const row = o * nin
    for (let i = 0; i < nin; i++) {
      dw[row + i] += g * x[i]
      dx[i] += g * w[row + i]
    }
  }
  return dx
}

function convBack(
  x: Float32Array,
  cin: number,
  size: number,
  dz: Float32Array,
  cout: number,
  w: Float32Array,
  dw: Float32Array,
  db: Float32Array,
  wantDx: boolean,
): Float32Array | undefined {
  const hw = size * size
  const pad = (K - 1) >> 1
  const dx = wantDx ? new Float32Array(cin * hw) : undefined
  for (let o = 0; o < cout; o++) {
    const base = o * hw
    let bsum = 0
    for (let j = 0; j < hw; j++) bsum += dz[base + j]
    db[o] += bsum
    for (let i = 0; i < cin; i++) {
      const src = i * hw
      for (let ky = 0; ky < K; ky++) {
        const dy = ky - pad
        const y0 = Math.max(0, -dy)
        const y1 = Math.min(size, size - dy)
        for (let kx = 0; kx < K; kx++) {
          const dxo = kx - pad
          const x0 = Math.max(0, -dxo)
          const x1 = Math.min(size, size - dxo)
          const wi = ((o * cin + i) * K + ky) * K + kx
          const wv = w[wi]
          let acc = 0
          for (let y = y0; y < y1; y++) {
            const orow = base + y * size
            const irow = src + (y + dy) * size + dxo
            for (let xx = x0; xx < x1; xx++) {
              const g = dz[orow + xx]
              acc += g * x[irow + xx]
              if (dx) dx[irow + xx] += g * wv
            }
          }
          dw[wi] += acc
        }
      }
    }
  }
  return dx
}

export interface Adam {
  m: Float32Array
  v: Float32Array
  t: number
}

export function newAdam(size: number): Adam {
  return { m: new Float32Array(size), v: new Float32Array(size), t: 0 }
}

/** One AdamW step on `params` with the mean gradient `grads`. */
export function adamStep(
  adam: Adam,
  params: Float32Array,
  grads: Float32Array,
  lr: number,
  decay = 1e-4,
  b1 = 0.9,
  b2 = 0.999,
): void {
  adam.t++
  const c1 = 1 - b1 ** adam.t
  const c2 = 1 - b2 ** adam.t
  for (let i = 0; i < params.length; i++) {
    const g = grads[i]
    adam.m[i] = b1 * adam.m[i] + (1 - b1) * g
    adam.v[i] = b2 * adam.v[i] + (1 - b2) * g * g
    const mh = adam.m[i] / c1
    const vh = adam.v[i] / c2
    params[i] = params[i] - lr * (mh / (Math.sqrt(vh) + 1e-8) + decay * params[i])
  }
}

/** The model file of a trained network (weights int8 per output channel, biases float32). */
export function toModelFile(
  arch: Arch,
  params: Float32Array,
  trained: ModelFile['trained'],
  accuracy?: Record<string, number>,
): ModelFile {
  const s = slicesOf(arch)
  const copy = (slice: [number, number]) => Float32Array.from(view(params, slice))
  const layers: LayerFile[] = [
    {
      type: 'conv',
      in: 1,
      out: arch.c1,
      k: K,
      w: encodeI8(copy(s.w1), arch.c1),
      b: encodeF32(copy(s.b1)),
    },
    { type: 'relu' },
    { type: 'pool' },
    {
      type: 'conv',
      in: arch.c1,
      out: arch.c2,
      k: K,
      w: encodeI8(copy(s.w2), arch.c2),
      b: encodeF32(copy(s.b2)),
    },
    { type: 'relu' },
    { type: 'pool' },
    { type: 'flatten' },
    { type: 'concat' },
    {
      type: 'dense',
      in: flatSize(arch),
      out: arch.d,
      w: encodeI8(copy(s.w3), arch.d),
      b: encodeF32(copy(s.b3)),
    },
    { type: 'relu' },
    {
      type: 'dense',
      in: arch.d,
      out: CLASSES,
      w: encodeI8(copy(s.w4), CLASSES),
      b: encodeF32(copy(s.b4)),
    },
  ]
  return {
    format: MODEL_FORMAT,
    version: 1,
    shapes: [...SHAPES],
    raster: RASTER,
    features: FEATURES,
    layers,
    trained,
    ...(accuracy ? { accuracy } : {}),
  }
}
