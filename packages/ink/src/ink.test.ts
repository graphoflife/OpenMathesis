import { describe, expect, it } from 'vitest'
import { createRng } from '@openmathesis/core'
import { decodeBase64, encodeBase64 } from './base64.ts'
import { cachingClassifier, type Classifier } from './classify.ts'
import {
  decodeWeights,
  encodeF32,
  encodeI8,
  forward,
  loadModel,
  type Model,
  type ModelFile,
} from './model.ts'
import { personalize, remember, NO_PERSONAL, PER_SHAPE } from './personal.ts'
import { features, rasterize, RASTER } from './raster.ts'
import { readExpression, inkVariables } from './read-expression.ts'
import { readNumber, shapesFor, numberText } from './read-number.ts'
import { checkSampleFile, collectionRound, shapesOfText, SAMPLE_FORMAT } from './samples.ts'
import { keyOf } from './segment.ts'
import { SHAPES, type Shape } from './shapes.ts'
import { synthesize, synthesizeLine } from './synth.ts'
import { build, line, oracle } from './oracle.test-util.ts'

const GUIDES = { top: 30, baseline: 90 }
const REF = { height: 60, mid: 60 }

describe('base64 and weights', () => {
  it('round-trips bytes of every length', () => {
    for (let n = 0; n < 10; n++) {
      const bytes = Uint8Array.from({ length: n }, (_, i) => (i * 37 + n) & 255)
      expect(decodeBase64(encodeBase64(bytes))).toEqual(bytes)
    }
  })

  it('stores float32 exactly and int8 within one step per row', () => {
    const values = Float32Array.from([0.5, -1.25, 3, 0, -0.001, 2.5])
    expect(decodeWeights(encodeF32(values), 6)).toEqual(values)
    const back = decodeWeights(encodeI8(values, 2), 6)
    for (let i = 0; i < 6; i++)
      expect(Math.abs(back[i]! - values[i]!)).toBeLessThanOrEqual(3 / 127 + 1e-6)
  })

  it('refuses a model with other shapes', () => {
    const file = {
      format: 'openmathesis-ink-model',
      version: 1,
      shapes: ['0'],
      raster: 28,
      features: 4,
      layers: [],
    }
    expect(() => loadModel(file as unknown as ModelFile)).toThrow(/shapes/)
  })

  it('runs conv, pool, concat and dense in the documented layout', () => {
    // conv 1→1 with a centre weight of 1, pool, then a dense layer summing all inputs.
    const w = new Float32Array(9)
    w[4] = 1
    const flat = 14 * 14 + 4
    const model: Model = {
      shapes: SHAPES,
      layers: [
        { kind: 'conv', cin: 1, cout: 1, k: 3, w, b: new Float32Array(1) },
        { kind: 'pool' },
        { kind: 'flatten' },
        { kind: 'concat' },
        {
          kind: 'dense',
          nin: flat,
          nout: 1,
          w: new Float32Array(flat).fill(1),
          b: new Float32Array(1),
        },
      ],
    }
    const image = new Float32Array(RASTER * RASTER)
    image[0] = 1
    image[RASTER * 27 + 27] = 2
    const out = forward(model, image, Float32Array.from([1, 1, 1, 1]))
    expect(out.logits[0]).toBeCloseTo(3 + 4)
    expect(out.embedding.length).toBe(flat)
  })
})

describe('raster', () => {
  it('draws a tall line in the middle column and keeps a dot small', () => {
    const one = rasterize([line([50, 30], [50, 90])], REF)
    expect(one[14 * RASTER + 14]! + one[14 * RASTER + 13]!).toBeGreaterThan(0.9)
    expect(one[14 * RASTER + 2]).toBe(0)
    const dot = rasterize([line([50, 88])], REF)
    const lit = dot.filter((v) => v > 0.1).length
    expect(lit).toBeGreaterThan(0)
    expect(lit).toBeLessThan(16)
  })

  it('describes size and place relative to the reference', () => {
    const f = features([line([0, 30], [30, 30]), line([0, 90], [30, 90])], REF)
    expect(f[1]).toBeCloseTo(0) // as tall as a digit
    expect(f[2]).toBeCloseTo(0) // centred on the middle
    expect(f[3]).toBe(0.5) // two strokes
    const low = features([line([0, 89], [1, 90])], REF)
    expect(low[1]).toBeLessThan(-1)
    expect(low[2]).toBeGreaterThan(0.4)
  })
})

describe('synthetic handwriting', () => {
  it('writes every shape with finite points, the same for the same seed', () => {
    for (const shape of SHAPES) {
      const a = synthesize(shape, createRng(`s-${shape}`))
      const b = synthesize(shape, createRng(`s-${shape}`))
      expect(a.ink.length).toBeGreaterThan(0)
      expect(a).toEqual(b)
      for (const stroke of a.ink) {
        expect(stroke.length).toBeGreaterThan(0)
        for (const p of stroke) expect(p.every(Number.isFinite)).toBe(true)
      }
    }
  })
})

describe('Ink A: readNumber', () => {
  it('groups strokes into symbols and follows the grammar', () => {
    const rng = createRng('ink-a')
    for (let i = 0; i < 150; i++) {
      const type = rng.pick(['digits', 'decimal', 'signed', 'signedDecimal'] as const)
      const shapes: Shape[] = []
      if (type === 'signed' || type === 'signedDecimal') shapes.push('-')
      for (let k = rng.int(1, 4); k > 0; k--) shapes.push(rng.pick(SHAPES.slice(0, 10)))
      if (type === 'decimal' || type === 'signedDecimal')
        shapes.push(rng.pick(['dot', 'comma'] as const), rng.pick(SHAPES.slice(0, 10)))
      const synth = synthesizeLine(
        shapes.map((shape) => ({ shape })),
        rng,
      )
      const item = { ink: synth.ink, owner: synth.owner, shapes }
      const reading = readNumber(synth.ink, GUIDES, type, oracle(item))
      expect(reading.text).toBe(shapes.map(numberText).join(''))
    }
  })

  it('only ever reads what the answer type allows', () => {
    // A plus sign in a digits box: the reader must not write "+".
    const plus = build([['+', [line([0, 60], [40, 60]), line([20, 40], [20, 80])]]])
    const reading = readNumber(plus.ink, GUIDES, 'digits', oracle(plus))
    expect(reading.text).toMatch(/^[0-9]+$/)
    for (const s of reading.symbols) expect(shapesFor('digits')).toContain(s.shape)
  })

  it('keeps a crossed 7 together and uses a correction', () => {
    const seven = build([['7', [line([0, 30], [40, 30], [15, 90]), line([10, 60], [35, 60])]]])
    const reading = readNumber(seven.ink, GUIDES, 'digits', oracle(seven))
    expect(reading.text).toBe('7')
    expect(reading.symbols[0]?.strokes).toEqual([0, 1])
    const corrected = readNumber(seven.ink, GUIDES, 'digits', oracle(seven), {
      [keyOf([0, 1])]: '1',
    })
    expect(corrected.text).toBe('1')
    expect(corrected.symbols[0]?.corrected).toBe(true)
  })

  it('reads nothing from no ink', () => {
    expect(readNumber([], GUIDES, 'digits', oracle({ ink: [], owner: [], shapes: [] })).text).toBe(
      '',
    )
  })
})

describe('Ink B: readExpression', () => {
  const read = (symbols: Parameters<typeof build>[0], variables: string[] = ['x']) => {
    const item = build(symbols)
    return readExpression(item.ink, GUIDES, oracle(item), { variables }).latex
  }

  it('reads a fraction from a bar with something above and below', () => {
    expect(
      read([
        ['3', [line([30, 0], [30, 40])]],
        ['-', [line([10, 60], [60, 60])]],
        ['4', [line([30, 80], [30, 120])]],
      ]),
    ).toBe('\\frac{3}{4}')
  })

  it('reads exponents, implicit products and operators', () => {
    expect(
      read([
        ['2', [line([0, 30], [20, 30], [0, 90], [20, 90])]],
        ['x', [line([30, 60], [50, 90]), line([50, 60], [30, 90])]],
        ['2', [line([55, 20], [65, 20], [55, 45], [65, 45])]],
        ['+', [line([80, 60], [110, 60]), line([95, 45], [95, 75])]],
        ['1', [line([130, 30], [130, 90])]],
      ]),
    ).toBe('2x^{2}+1')
  })

  it('tells a decimal point from a times dot by its height', () => {
    const digit = (x: number) => line([x, 30], [x, 90])
    expect(
      read(
        [
          ['3', [digit(0)]],
          ['dot', [line([20, 89])]],
          ['5', [digit(40)]],
        ],
        [],
      ),
    ).toBe('3.5')
    expect(
      read(
        [
          ['3', [digit(0)]],
          ['dot', [line([20, 60])]],
          ['5', [digit(40)]],
        ],
        [],
      ),
    ).toBe('3\\cdot5')
  })

  it('reads a root with its radicand', () => {
    expect(
      read(
        [
          ['root', [line([0, 70], [10, 90], [25, 25], [100, 25])]],
          ['9', [line([50, 35], [50, 90])]],
        ],
        [],
      ),
    ).toBe('\\sqrt{9}')
  })

  it('reads the same with a caching classifier, after every stroke, with fewer classifications', () => {
    const rng = createRng('ink-cache')
    const shapes: Shape[] = ['2', 'x', '+', '3', 'x', '-', '5', '=', '1', '2']
    const synth = synthesizeLine(
      shapes.map((shape) => ({ shape })),
      rng,
    )
    const item = { ink: synth.ink, owner: synth.owner, shapes }
    let plainCalls = 0
    let cachedCalls = 0
    const base = oracle(item)
    const plain: Classifier = (ink, ref) => (plainCalls++, base(ink, ref))
    const cached = cachingClassifier((ink, ref) => (cachedCalls++, base(ink, ref)))
    for (let k = 1; k <= synth.ink.length; k++) {
      const ink = synth.ink.slice(0, k)
      const options = { variables: ['x'] }
      expect(readExpression(ink, GUIDES, cached, options)).toEqual(
        readExpression(ink, GUIDES, plain, options),
      )
      expect(readNumber(ink, GUIDES, 'signed', cached)).toEqual(
        readNumber(ink, GUIDES, 'signed', plain),
      )
    }
    expect(cachedCalls).toBeLessThan(plainCalls / 2)
  })

  it('writes only variables the answer has and the classifier knows', () => {
    expect(inkVariables(['x', 'y'])).toBe(true)
    expect(inkVariables(['n'])).toBe(false)
  })
})

describe('personal prototypes', () => {
  it('keeps at most PER_SHAPE per shape, the newest', () => {
    let personal = NO_PERSONAL
    for (let i = 0; i < PER_SHAPE + 3; i++) personal = remember(personal, '7', [i + 1, 1])
    expect(personal.prototypes.length).toBe(PER_SHAPE)
    expect(personal.prototypes.at(-1)?.v[0]).toBeCloseTo(
      (PER_SHAPE + 3) / Math.hypot(PER_SHAPE + 3, 1),
      2,
    )
  })

  it('leans towards a near prototype and ignores far ones', () => {
    const probs = new Float64Array(SHAPES.length).fill(0)
    probs[SHAPES.indexOf('1')] = 0.6
    probs[SHAPES.indexOf('7')] = 0.4
    const personal = remember(NO_PERSONAL, '7', [1, 0, 0])
    const near = personalize(probs, [1, 0.05, 0], personal)
    expect(near[SHAPES.indexOf('7')]).toBeGreaterThan(near[SHAPES.indexOf('1')]!)
    const far = personalize(probs, [0, 1, 0], personal)
    expect(far).toBe(probs)
  })
})

describe('sample files', () => {
  it('asks for every shape, eight numbers and four expressions', () => {
    const round = collectionRound(createRng('round'), ',')
    expect(round.filter((p) => p.kind === 'symbol').length).toBe(SHAPES.length)
    const numbers = round.filter((p) => p.kind === 'number')
    expect(numbers.length).toBe(8)
    for (const p of numbers) expect(shapesOfText(p.text)).toBeDefined()
    expect(round.filter((p) => p.kind === 'expression').length).toBe(4)
  })

  it('checks a file and refuses anything about the writer beyond age group and hand', () => {
    const file = {
      format: SAMPLE_FORMAT,
      version: 1,
      created: '2026-12-04',
      writer: { years: '3-4', hand: 'left' },
      device: { pointer: 'pen' },
      samples: [
        {
          prompt: { kind: 'number', text: '−17', type: 'signed' },
          ink: [[[1, 2, 0, 0.5]]],
          guides: { top: 10, baseline: 50 },
          box: { width: 200, height: 80 },
        },
      ],
    }
    expect(checkSampleFile(file).ok).toBe(true)
    expect(checkSampleFile({ ...file, writer: { name: 'Anna' } }).ok).toBe(false)
    expect(checkSampleFile({ ...file, samples: [{ ...file.samples[0], ink: [[]] }] }).ok).toBe(
      false,
    )
  })
})
