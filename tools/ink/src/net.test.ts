import { describe, expect, it } from 'vitest'
import { createRng } from '@openmathesis/core'
import { forward, loadModel, synthesize, type Model } from '@openmathesis/ink'
import { clusters, encode } from './data.ts'
import {
  backward,
  forwardTrain,
  initParams,
  slicesOf,
  toModelFile,
  view,
  type Arch,
} from './net.ts'

const ARCH: Arch = { c1: 2, c2: 3, d: 5 }

function example(seed: string) {
  const g = synthesize('7', createRng(seed))
  return encode(g.ink, g.ref, '7')
}

describe('training network', () => {
  it('computes the same logits as the shipped forward pass', () => {
    const params = initParams(ARCH, createRng('parity'))
    const ex = example('a')
    const train = forwardTrain(ARCH, params, ex.image, ex.feats)
    const s = slicesOf(ARCH)
    const model: Model = {
      ...loadModel(
        toModelFile(ARCH, params, {
          date: '2026-12-04',
          steps: 0,
          synthetic: 0,
          real: 0,
          seed: '',
        }),
      ),
    }
    // Replace the int8 weights by the exact float ones for the comparison.
    const exact: Model = {
      shapes: model.shapes,
      layers: model.layers.map((l, i) => {
        if (l.kind === 'conv')
          return {
            ...l,
            ...(i === 0
              ? { w: view(params, s.w1), b: view(params, s.b1) }
              : { w: view(params, s.w2), b: view(params, s.b2) }),
          }
        if (l.kind === 'dense')
          return {
            ...l,
            ...(l.nout === ARCH.d
              ? { w: view(params, s.w3), b: view(params, s.b3) }
              : { w: view(params, s.w4), b: view(params, s.b4) }),
          }
        return l
      }),
    }
    const shipped = forward(exact, ex.image, ex.feats).logits
    for (let i = 0; i < shipped.length; i++) expect(train.logits[i]).toBeCloseTo(shipped[i], 4)
    // The int8 model stays close.
    const quantized = forward(model, ex.image, ex.feats).logits
    for (let i = 0; i < shipped.length; i++)
      expect(Math.abs(quantized[i] - shipped[i])).toBeLessThan(0.1)
  })

  it('has gradients that match finite differences', () => {
    // A noise image: on blank areas max-pool has exact ties, where the
    // gradient of a bias is not defined (any routing is a valid subgradient).
    const params = initParams(ARCH, createRng('grad'))
    const noise = createRng('noise')
    const ex = {
      image: Float32Array.from({ length: 28 * 28 }, () => noise.next()),
      feats: Float32Array.from([0.1, -0.2, 0.3, 0.5]),
      label: 7,
    }
    const grads = new Float32Array(params.length)
    backward(ARCH, params, forwardTrain(ARCH, params, ex.image, ex.feats), ex.label, grads, 0)
    const loss = (p: Float32Array) => {
      const g = new Float32Array(p.length)
      return backward(ARCH, p, forwardTrain(ARCH, p, ex.image, ex.feats), ex.label, g, 0).loss
    }
    const rng = createRng('pick')
    const s = slicesOf(ARCH)
    let checked = 0
    for (const slice of [s.w1, s.b1, s.w2, s.b2, s.w3, s.b3, s.w4, s.b4]) {
      for (let k = 0; k < 6; k++) {
        const i = rng.int(slice[0], slice[1] - 1)
        if (Math.abs(grads[i]) < 1e-4) continue
        const eps = 1e-3
        const plus = Float32Array.from(params)
        plus[i] += eps
        const minus = Float32Array.from(params)
        minus[i] -= eps
        const numeric = (loss(plus) - loss(minus)) / (2 * eps)
        expect(Math.abs(numeric - grads[i])).toBeLessThan(0.1 * Math.abs(grads[i]) + 3e-3)
        checked++
      }
    }
    expect(checked).toBeGreaterThan(10)
  })
})

describe('cutting collected numbers', () => {
  it('clusters overlapping strokes and keeps separate digits apart', () => {
    const stroke = (x0: number, x1: number) =>
      [
        [x0, 30, 0, 0.5],
        [x1, 90, 10, 0.5],
      ] as const
    const ref = { height: 60, mid: 60 }
    // A crossed 7 (two overlapping strokes), then a 1 well apart.
    expect(clusters([stroke(0, 40), stroke(10, 35), stroke(80, 80)], ref)).toEqual([[0, 1], [2]])
  })
})
