/**
 * The shipped model (model/symbols.json) on fresh synthetic handwriting. A
 * guard against shipping a broken or badly trained file; the real targets are
 * measured on collected samples with `pnpm ink eval --samples` (PLAN.md 9).
 */
import { describe, expect, it } from 'vitest'
import { createRng } from '@openmathesis/core'
import file from '../model/symbols.json' with { type: 'json' }
import { modelClassifier } from './classify.ts'
import { loadModel, type ModelFile } from './model.ts'
import { readNumber } from './read-number.ts'
import { SHAPES, type Shape } from './shapes.ts'
import { synthesize, synthesizeLine } from './synth.ts'

const classify = modelClassifier(loadModel(file as ModelFile))

const top = (probs: Float64Array): Shape => SHAPES[probs.indexOf(Math.max(...probs))]!

describe('shipped model', () => {
  it('records how it was trained', () => {
    expect(file.trained.steps).toBeGreaterThan(0)
    expect(file.accuracy?.['synthetic.symbol']).toBeGreaterThanOrEqual(0.97)
  })

  it('reads synthetic symbols', () => {
    const rng = createRng('model-test-symbols')
    let right = 0
    let total = 0
    for (const shape of SHAPES) {
      for (let i = 0; i < 20; i++) {
        const glyph = synthesize(shape, rng)
        if (top(classify(glyph.ink, glyph.ref).probs) === shape) right++
        total++
      }
    }
    expect(right / total).toBeGreaterThanOrEqual(0.95)
  })

  it('reads synthetic numbers', () => {
    const rng = createRng('model-test-numbers')
    let right = 0
    const count = 100
    for (let i = 0; i < count; i++) {
      const digits = Array.from({ length: rng.int(1, 4) }, () => String(rng.int(0, 9)))
      const line = synthesizeLine(
        digits.map((shape) => ({ shape: shape as Shape })),
        rng,
        rng.int(40, 90),
      )
      const guides = {
        top: line.ref.mid - line.ref.height / 2,
        baseline: line.ref.mid + line.ref.height / 2,
      }
      if (readNumber(line.ink, guides, 'digits', classify).text === digits.join('')) right++
    }
    expect(right / count).toBeGreaterThanOrEqual(0.95)
  })
})
