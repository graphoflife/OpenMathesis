/**
 * Measuring a model: on fresh synthetic data (a sanity check, not the
 * target) and on collected sample files (the acceptance targets of PLAN.md 9:
 * Ink A 97 % per symbol and 92 % per answer, Ink B 85 % per expression).
 */
import { createRng } from '@openmathesis/core'
import {
  estimateReference,
  readExpression,
  readNumber,
  synthesize,
  synthesizeLine,
  SHAPES,
  type Classifier,
  type LineItem,
  type NumberType,
  type SampleFile,
  type Shape,
} from '@openmathesis/ink'

export const TARGETS = { symbol: 0.97, answer: 0.92, expression: 0.85 } as const

export interface SymbolReport {
  readonly total: number
  readonly accuracy: number
  readonly byShape: Partial<Record<Shape, number>>
  /** Most frequent confusions: [true shape, read as, count]. */
  readonly confusions: readonly (readonly [Shape, Shape, number])[]
}

const top = (probs: Float64Array) => {
  let best = 0
  for (let i = 1; i < probs.length; i++) if (probs[i] > probs[best]) best = i
  return SHAPES[best]
}

function report(pairs: readonly (readonly [Shape, Shape])[]): SymbolReport {
  const hits = new Map<Shape, [number, number]>()
  const confusions = new Map<string, number>()
  let right = 0
  for (const [truth, read] of pairs) {
    const h = hits.get(truth) ?? [0, 0]
    h[1]++
    if (truth === read) {
      h[0]++
      right++
    } else {
      const key = `${truth}\u0000${read}`
      confusions.set(key, (confusions.get(key) ?? 0) + 1)
    }
    hits.set(truth, h)
  }
  return {
    total: pairs.length,
    accuracy: pairs.length ? right / pairs.length : 0,
    byShape: Object.fromEntries([...hits].map(([s, [r, n]]) => [s, r / n])),
    confusions: [...confusions]
      .map(([k, n]) => {
        const [a, b] = k.split('\u0000') as [Shape, Shape]
        return [a, b, n] as const
      })
      .sort((a, b) => b[2] - a[2])
      .slice(0, 12),
  }
}

export function evalSyntheticSymbols(
  classify: Classifier,
  seed: string,
  perShape: number,
): SymbolReport {
  const rng = createRng(`eval-symbols\u001f${seed}`)
  const pairs: [Shape, Shape][] = []
  for (const shape of SHAPES) {
    for (let i = 0; i < perShape; i++) {
      const g = synthesize(shape, rng)
      pairs.push([shape, top(classify(g.ink, g.ref).probs)])
    }
  }
  return report(pairs)
}

const guidesOf = (ref: { height: number; mid: number }) => ({
  top: ref.mid - ref.height / 2,
  baseline: ref.mid + ref.height / 2,
})

/** Share of synthetic numbers read exactly (lines of 1–5 symbols of each number type). */
export function evalSyntheticNumbers(classify: Classifier, seed: string, count: number): number {
  const rng = createRng(`eval-numbers\u001f${seed}`)
  const digits = SHAPES.slice(0, 10)
  let right = 0
  for (let i = 0; i < count; i++) {
    const type: NumberType = rng.pick(['digits', 'decimal', 'signed'] as const)
    const items: Shape[] = []
    if (type === 'signed' && rng.chance(0.6)) items.push('-')
    const n = rng.int(1, 4)
    for (let k = 0; k < n; k++) items.push(rng.pick(digits))
    if (type === 'decimal' && rng.chance(0.7)) {
      items.push(rng.pick(['dot', 'comma'] as const))
      items.push(rng.pick(digits))
    }
    const line = synthesizeLine(
      items.map((shape) => ({ shape })),
      rng,
      rng.int(40, 90),
    )
    // Decimal points of the synthesizer may sit at mid height; on the baseline is what we read.
    const reading = readNumber(line.ink, guidesOf(line.ref), type, classify)
    const expected = items
      .map((s) => (s === '-' ? '−' : s === 'dot' ? '.' : s === 'comma' ? ',' : s))
      .join('')
    if (reading.text === expected) right++
  }
  return right / count
}

const EXPRESSIONS: readonly { items: LineItem[]; latex: string; variables: string[] }[] = [
  {
    items: [{ shape: '2' }, { shape: 'x' }, { shape: '+' }, { shape: '3' }],
    latex: '2x+3',
    variables: ['x'],
  },
  { items: [{ shape: 'x' }, { shape: '2', raised: true }], latex: 'x^2', variables: ['x'] },
  { items: [{ shape: 'a' }, { shape: '-' }, { shape: 'b' }], latex: 'a-b', variables: ['a', 'b'] },
  {
    items: [
      { shape: 'y' },
      { shape: '=' },
      { shape: '4' },
      { shape: 'x' },
      { shape: '-' },
      { shape: '1' },
    ],
    latex: 'y=4x-1',
    variables: ['x', 'y'],
  },
  {
    items: [
      { shape: '(' },
      { shape: 'a' },
      { shape: '+' },
      { shape: 'b' },
      { shape: ')' },
      { shape: '3', raised: true },
    ],
    latex: '(a+b)^3',
    variables: ['a', 'b'],
  },
  {
    items: [{ shape: '1' }, { shape: '2' }, { shape: ':' }, { shape: '4' }],
    latex: '12:4',
    variables: [],
  },
  {
    items: [{ shape: '5' }, { shape: 'b' }, { shape: '-' }, { shape: '7' }],
    latex: '5b-7',
    variables: ['b'],
  },
]

/** LaTeX compared loosely: no spaces, no braces around a one-symbol exponent. */
export function normalizeLatex(latex: string): string {
  return latex
    .replace(/\s+/g, '')
    .replace(/\^\{(\w)\}/g, '^$1')
    .replace(/\{,\}/g, ',')
}

export function evalSyntheticExpressions(
  classify: Classifier,
  seed: string,
  count: number,
): number {
  const rng = createRng(`eval-expressions\u001f${seed}`)
  let right = 0
  for (let i = 0; i < count; i++) {
    const e = rng.pick(EXPRESSIONS)
    const line = synthesizeLine(e.items, rng, rng.int(40, 90))
    const reading = readExpression(line.ink, guidesOf(line.ref), classify, {
      variables: e.variables,
    })
    if (normalizeLatex(reading.latex) === normalizeLatex(e.latex)) right++
  }
  return right / count
}

export interface SampleReport {
  readonly symbols: SymbolReport
  readonly answers: { readonly total: number; readonly accuracy: number }
  readonly expressions: { readonly total: number; readonly accuracy: number }
}

export function evalSamples(classify: Classifier, files: readonly SampleFile[]): SampleReport {
  const pairs: [Shape, Shape][] = []
  let answers = 0
  let answersRight = 0
  let expressions = 0
  let expressionsRight = 0
  for (const file of files) {
    for (const sample of file.samples) {
      const { prompt } = sample
      if (sample.ink.length === 0) continue
      if (prompt.kind === 'symbol') {
        const ref = estimateReference(sample.ink, sample.guides)
        pairs.push([prompt.shape, top(classify(sample.ink, ref).probs)])
      } else if (prompt.kind === 'number') {
        answers++
        const text = readNumber(sample.ink, sample.guides, prompt.type, classify).text
        if (text.replace(/-/g, '−') === prompt.text.replace(/-/g, '−')) answersRight++
      } else {
        expressions++
        const latex = readExpression(sample.ink, sample.guides, classify, {
          variables: prompt.variables,
        }).latex
        if (normalizeLatex(latex.replace(/\\cdot/g, '\\cdot ')) === normalizeLatex(prompt.latex)) {
          expressionsRight++
        }
      }
    }
  }
  return {
    symbols: report(pairs),
    answers: { total: answers, accuracy: answers ? answersRight / answers : 0 },
    expressions: { total: expressions, accuracy: expressions ? expressionsRight / expressions : 0 },
  }
}
