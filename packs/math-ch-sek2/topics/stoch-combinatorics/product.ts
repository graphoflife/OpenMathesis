/**
 * comb.product (theory.md sections 4 and 6): the product rule. Level 1: two steps with 2–6
 * options (outfits, menu, routes). 2: three or four steps with 2–8 options. 3: codes with
 * repetition, n^k (digits, 0/1 strings, letters). 4: one restricted place (k-digit numbers without
 * a leading 0, even numbers, codes with different digits). 5: the sum rule for codes of two
 * lengths, and "at least one 7" by the complement.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { falling, numTex, powSaid } from './count.ts'

export const PRODUCT_TAG = {
  added: 'comb.product.added',
  powerSwapped: 'comb.product.power-swapped',
  restrictionIgnored: 'comb.product.restriction-ignored',
} as const

/** comb.mixed's tag: the "none" count of a complement. */
export const COMPLEMENT_ONLY = 'comb.mixed.complement-only'

export type ProductForm =
  'steps' | 'code' | 'leading' | 'even' | 'distinct' | 'lengths' | 'at-least'

/** Contexts: steps (outfit, menu, route), codes (lock, pin, binary, letters). */
export type ProductCtx =
  'outfit' | 'menu' | 'route' | 'lock' | 'pin' | 'binary' | 'letters' | 'dice'

export interface ProductData {
  readonly stage: 1 | 2 | 3 | 4 | 5
  readonly form: ProductForm
  readonly ctx: ProductCtx
  /** steps: the options per step. */
  readonly counts?: readonly number[]
  /** Codes: n symbols, k places (lengths: k − 1 or k). */
  readonly n?: number
  readonly k?: number
  /** at-least: the digit that must appear. */
  readonly digit?: number
}

interface ProductLevel extends LevelDef {
  readonly stage: ProductData['stage']
}

const LEVELS: readonly ProductLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized('Zwei Schritte', 'Deux étapes', 'Due passi', 'Two steps', 'Dus pass'),
  },
  {
    b: -0.6,
    stage: 2,
    names: localized(
      'Drei oder vier Schritte',
      'Trois ou quatre étapes',
      'Tre o quattro passi',
      'Three or four steps',
      'Trais u quatter pass',
    ),
  },
  {
    b: 0,
    stage: 3,
    names: localized(
      'Codes mit Wiederholung',
      'Codes avec répétition',
      'Codici con ripetizione',
      'Codes with repetition',
      'Codes cun repetiziun',
    ),
  },
  {
    b: 0.6,
    stage: 4,
    names: localized(
      'Mit einer Bedingung',
      'Avec une condition',
      'Con una condizione',
      'With a condition',
      'Cun ina cundiziun',
    ),
  },
  {
    b: 1.2,
    stage: 5,
    names: localized(
      'Fälle und Gegenteil',
      'Cas et contraire',
      'Casi e contrario',
      'Cases and complement',
      'Cas e cuntrari',
    ),
  },
]

const CODE_RANGE: Record<'lock' | 'pin' | 'binary' | 'letters' | 'dice', [number, number, number]> =
  {
    dice: [6, 2, 6],
    // [n, kMin, kMax]
    lock: [10, 3, 4],
    pin: [10, 4, 5],
    binary: [2, 5, 8],
    letters: [26, 2, 4],
  }

function bodyOf(stage: ProductData['stage'], rng: Rng): ProductData {
  switch (stage) {
    case 1: {
      const ctx = rng.pick(['outfit', 'menu', 'route'] as const)
      return { stage, form: 'steps', ctx, counts: [rng.int(2, 6), rng.int(2, 6)] }
    }
    case 2: {
      const ctx = rng.pick(['outfit', 'menu', 'menu', 'route'] as const)
      const steps = ctx === 'menu' ? rng.int(3, 4) : 3
      return {
        stage,
        form: 'steps',
        ctx,
        counts: Array.from({ length: steps }, () => rng.int(2, 8)),
      }
    }
    case 3: {
      const ctx = rng.pick(['lock', 'pin', 'binary', 'letters', 'dice'] as const)
      const [n, lo, hi] = CODE_RANGE[ctx]
      return { stage, form: 'code', ctx, n, k: rng.int(lo, hi) }
    }
    case 4: {
      const form = rng.pick(['leading', 'even', 'distinct'] as const)
      if (form === 'distinct')
        return rng.chance(0.6)
          ? { stage, form, ctx: 'pin', n: 10, k: rng.int(3, 5) }
          : { stage, form, ctx: 'letters', n: 26, k: rng.int(3, 4) }
      return { stage, form, ctx: 'pin', n: 10, k: rng.int(3, form === 'even' ? 5 : 6) }
    }
    case 5: {
      if (rng.chance(0.5)) {
        const ctx = rng.pick(['pin', 'binary'] as const)
        const k = ctx === 'pin' ? rng.int(3, 5) : rng.int(4, 8)
        return { stage, form: 'lengths', ctx, n: ctx === 'pin' ? 10 : 2, k }
      }
      return { stage, form: 'at-least', ctx: 'pin', n: 10, k: rng.int(2, 4), digit: rng.int(0, 9) }
    }
  }
}

/** The correct count. */
export function productCount(d: ProductData): number {
  const n = d.n ?? 10
  const k = d.k ?? 1
  switch (d.form) {
    case 'steps':
      return (d.counts ?? []).reduce((a, b) => a * b, 1)
    case 'code':
      return n ** k
    case 'leading':
      return 9 * 10 ** (k - 1)
    case 'even':
      return 9 * 10 ** (k - 2) * 5
    case 'distinct':
      return falling(n, k)
    case 'lengths':
      return n ** (k - 1) + n ** k
    case 'at-least':
      return 10 ** k - 9 ** k
  }
}

function fits(d: ProductData, level: ProductLevel): string[] {
  const problems: string[] = []
  if (d.stage !== level.stage) problems.push(`stage ${level.stage}`)
  const counts = d.counts ?? []
  const k = d.k ?? 0
  switch (level.stage) {
    case 1:
      if (d.form !== 'steps' || counts.length !== 2 || counts.some((c) => c < 2 || c > 6))
        problems.push('two steps with 2–6 options')
      break
    case 2:
      if (
        d.form !== 'steps' ||
        counts.length < 3 ||
        counts.length > 4 ||
        counts.some((c) => c < 2 || c > 8)
      )
        problems.push('three or four steps with 2–8 options')
      break
    case 3:
      if (d.form !== 'code' || ![2, 6, 10, 26].includes(d.n ?? 0) || k < 2 || k > 8)
        problems.push('n^k with n in 2, 10, 26')
      break
    case 4:
      if (!['leading', 'even', 'distinct'].includes(d.form) || k < 3 || k > 6)
        problems.push('one restricted place, 3 to 6 digits')
      break
    case 5:
      if (!['lengths', 'at-least'].includes(d.form)) problems.push('sum rule or complement')
      break
  }
  if (level.stage <= 3 && productCount(d) >= 1_000_000) problems.push('below 10^6')
  return problems
}

function productBugs(d: ProductData) {
  const n = d.n ?? 10
  const k = d.k ?? 1
  const right = numberValue(productCount(d))
  switch (d.form) {
    case 'steps':
      return distinctBugs(right, [
        { tag: PRODUCT_TAG.added, answer: numberValue((d.counts ?? []).reduce((a, b) => a + b)) },
      ])
    case 'code':
      return distinctBugs(right, [
        k !== n && k ** n <= 1e12
          ? { tag: PRODUCT_TAG.powerSwapped, answer: numberValue(k ** n) }
          : undefined,
        { tag: PRODUCT_TAG.added, answer: numberValue(n * k) },
      ])
    case 'leading':
    case 'distinct':
      return distinctBugs(right, [
        { tag: PRODUCT_TAG.restrictionIgnored, answer: numberValue(n ** k) },
      ])
    case 'even':
      return distinctBugs(right, [
        { tag: PRODUCT_TAG.restrictionIgnored, answer: numberValue(10 ** (k - 1) * 5) },
      ])
    case 'lengths':
      return []
    case 'at-least':
      return distinctBugs(right, [
        { tag: PRODUCT_TAG.restrictionIgnored, answer: numberValue(10 ** k) },
        { tag: COMPLEMENT_ONLY, answer: numberValue(9 ** k) },
      ])
  }
}

/** The options per place (3 · 4 · 2, 9 · 10 · 10, 10 · 9 · 8). */
function slotList(d: ProductData): number[] {
  const k = d.k ?? 1
  const n = d.n ?? 10
  const rep = (v: number, times: number) => Array.from({ length: times }, () => v)
  switch (d.form) {
    case 'steps':
      return [...(d.counts ?? [])]
    case 'code':
      return rep(n, k)
    case 'leading':
      return [9, ...rep(10, k - 1)]
    case 'even':
      return [9, ...rep(10, k - 2), 5]
    case 'distinct':
      return Array.from({ length: k }, (_, i) => n - i)
    default:
      return []
  }
}

const slotExpr = (d: ProductData) => E.mul(...slotList(d).map((v) => E.num(v)))
const slotFactors = (d: ProductData, t: Toolkit) => t.latex(slotExpr(d))

const promptKey = (d: ProductData) =>
  d.form === 'steps' ? `comb.product.prompt.${d.ctx}` : `comb.product.prompt.${d.form}`

function productPrompt(d: ProductData, t: Toolkit): Said {
  const c = d.counts ?? []
  const n = d.n ?? 10
  const k = d.k ?? 1
  switch (d.form) {
    case 'steps':
      return t.say(promptKey(d), {
        steps: String(c.length),
        a: c[0] ?? 0,
        b: c[1] ?? 0,
        c: c[2] ?? 0,
        d: c[3] ?? 0,
      })
    case 'code':
      return t.say('comb.product.prompt.code', { ctx: d.ctx, k })
    case 'lengths':
      return t.say('comb.product.prompt.lengths', { ctx: d.ctx, k1: k - 1, k2: k, n })
    case 'at-least':
      return t.say('comb.product.prompt.at-least', { k, digit: d.digit ?? 7 })
    default:
      return t.say(promptKey(d), { k, ctx: d.ctx })
  }
}

function productExplain(d: ProductData, t: Toolkit): Step[] {
  const n = d.n ?? 10
  const k = d.k ?? 1
  const total = productCount(d)
  switch (d.form) {
    case 'steps':
      return [
        t.say('comb.product.step.tree', { first: (d.counts ?? [])[0] ?? 0 }),
        {
          ...t.say('comb.product.step.multiply'),
          math: `${slotFactors(d, t)} = ${numTex(t, total)}`,
        },
      ]
    case 'code':
      return [
        t.say('comb.product.step.places', { k, n }),
        {
          ...t.say('comb.product.step.power', { k }),
          math: `${slotFactors(d, t)} = ${t.latex(E.pow(E.num(n), k))} = ${numTex(t, total)}`,
        },
      ]
    case 'leading':
    case 'even':
    case 'distinct':
      return [
        t.say(`comb.product.step.${d.form}`, { k, n, rest: k - 1, inner: k - 2, ctx: d.ctx }),
        {
          ...t.say('comb.product.step.multiply'),
          math: `${slotFactors(d, t)} = ${numTex(t, total)}`,
        },
      ]
    case 'lengths': {
      const a = n ** (k - 1)
      const b = n ** k
      return [
        t.say('comb.product.step.cases', { k1: k - 1, k2: k }),
        {
          ...t.say('comb.product.step.case-count', { k: k - 1 }),
          math: `${t.latex(E.pow(E.num(n), k - 1))} = ${numTex(t, a)}`,
        },
        {
          ...t.say('comb.product.step.case-count', { k }),
          math: `${t.latex(E.pow(E.num(n), k))} = ${numTex(t, b)}`,
        },
        {
          ...t.say('comb.product.step.add'),
          math: `${numTex(t, a)} + ${numTex(t, b)} = ${numTex(t, total)}`,
        },
      ]
    }
    case 'at-least': {
      const all = 10 ** k
      const none = 9 ** k
      return [
        t.say('comb.product.step.complement', { digit: d.digit ?? 7 }),
        {
          ...t.say('comb.product.step.all', { k }),
          math: `${t.latex(E.pow(E.num(10), k))} = ${numTex(t, all)}`,
        },
        {
          ...t.say('comb.product.step.none', { digit: d.digit ?? 7 }),
          math: `${t.latex(E.pow(E.num(9), k))} = ${numTex(t, none)}`,
        },
        {
          ...t.say('comb.product.step.subtract', { digit: d.digit ?? 7 }),
          math: `${numTex(t, all)} - ${numTex(t, none)} = ${numTex(t, total)}`,
        },
      ]
    }
  }
}

function productHints(d: ProductData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'lengths':
      return [
        t.say('comb.product.hint.cases'),
        t.say('comb.product.hint.lengths', { k1: (d.k ?? 1) - 1, k2: d.k ?? 1 }),
      ]
    case 'at-least':
      return [
        t.say('comb.product.hint.complement'),
        t.say('comb.product.hint.none', { digit: d.digit ?? 7 }),
      ]
    default:
      return [
        t.say('comb.product.hint.slots'),
        t.say('comb.product.hint.factors', {
          factors: slotExpr(d),
        }),
      ]
  }
}

export function productFeedback(tag: string, d: ProductData, t: Toolkit): Said | undefined {
  const n = d.n ?? 10
  const k = d.k ?? 1
  switch (tag) {
    case PRODUCT_TAG.added:
      return t.say('comb.product.feedback.added')
    case PRODUCT_TAG.powerSwapped:
      return t.say('comb.product.feedback.power-swapped', { k, n, pow: powSaid(t, n, k) })
    case PRODUCT_TAG.restrictionIgnored:
      return t.say('comb.product.feedback.restriction-ignored', {
        form: d.form,
        digit: d.digit ?? 7,
      })
    case COMPLEMENT_ONLY:
      return t.say('comb.product.feedback.complement-only', { digit: d.digit ?? 7 })
    default:
      return undefined
  }
}

export const productGenerator = defineGenerator({
  id: 'comb.product.basic',
  skill: 'comb.product',
  levels: LEVELS,
  generate(level, rng): ProductData {
    return bodyOf(level.stage, rng)
  },
  check: (d, level) => fits(d, level),
  answer: (d) => ({ kind: 'number', value: rat(productCount(d)) }),
  bugs: productBugs,
  render: (d, t) => ({ ...productPrompt(d, t), input: { kind: 'number' } }),
  explain: productExplain,
  hints: productHints,
  feedback: productFeedback,
})
