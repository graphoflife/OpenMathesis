/**
 * comb.mixed (theory.md sections 4 and 6, an extended skill): counting in steps. Level 1: a group
 * from each of two parts, multiplied. 2: "at least one" by the complement. 3: a role and a group
 * (a president and a committee). 4: a Laplace probability from counts (fraction). 5 (extended):
 * which formula fits a situation (choice among n^k, n!/(n − k)!, C(n, k), C(n + k − 1, k)), and
 * choices with repetition and without order (ice-cream scoops).
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  fractionValue,
} from '@openmathesis/pack-sdk'
import { binom, binomSaid, binomTex, factTex, fallingTex, numTex } from './count.ts'
import { BINOMIAL_ORDERED, PERM_TAG } from './permutation.ts'

export const MIXED_TAG = {
  addedCases: 'comb.mixed.added-cases',
  atLeastOneFixed: 'comb.mixed.at-least-one-fixed',
  complementOnly: 'comb.mixed.complement-only',
} as const

/** The four urn models: ordered or not, with or without repetition. */
export const MODELS = ['or', 'on', 'un', 'ur'] as const
export type Model = (typeof MODELS)[number]

export type MixedForm = 'groups' | 'at-least' | 'role' | 'prob' | 'model' | 'multiset'
export type MixedCtx =
  | 'people'
  | 'books'
  | 'lamps'
  | 'council'
  | 'team'
  | 'urn'
  | 'lots'
  | 'pin'
  | 'dice'
  | 'podium'
  | 'offices'
  | 'squad'
  | 'lotto'
  | 'scoops'
  | 'sweets'

export interface MixedData {
  readonly stage: 1 | 2 | 3 | 4 | 5
  readonly form: MixedForm
  readonly ctx: MixedCtx
  /** groups: i of a and j of b. prob: k drawn from a and b, exactly i from a. */
  readonly a?: number
  readonly i?: number
  readonly b?: number
  readonly j?: number
  /** at-least, role, model, multiset: k of n; at-least: w special. */
  readonly n?: number
  readonly k?: number
  readonly w?: number
  /** model: the options in the order shown. */
  readonly order?: readonly Model[]
}

interface MixedLevel extends LevelDef {
  readonly stage: MixedData['stage']
}

const LEVELS: readonly MixedLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Aus zwei Gruppen',
      'Dans deux groupes',
      'Da due gruppi',
      'From two groups',
      'Ord duas gruppas',
    ),
  },
  {
    b: -0.5,
    stage: 2,
    names: localized('Mindestens eine', 'Au moins un', 'Almeno uno', 'At least one', 'Almain in'),
  },
  {
    b: 0.1,
    stage: 3,
    names: localized(
      'Ein Amt und eine Gruppe',
      'Une fonction et un groupe',
      'Una carica e un gruppo',
      'A role and a group',
      'In uffizi ed ina gruppa',
    ),
  },
  {
    b: 0.7,
    stage: 4,
    names: localized(
      'Wahrscheinlichkeit mit Anzahlen',
      'Probabilité par dénombrement',
      'Probabilità contando',
      'Probability from counts',
      'Probabilitad cun dumbrar',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    extended: true,
    names: localized(
      'Welches Modell passt?',
      'Quel modèle convient ?',
      'Quale modello va bene?',
      'Which model fits?',
      'Tge model va?',
    ),
  },
]

/** Situations of the model choice, with their model and number ranges [nMin, nMax, kMin, kMax]. */
const SITUATIONS: Record<Model, readonly (readonly [MixedCtx, number, number, number, number])[]> =
  {
    or: [
      ['pin', 10, 10, 3, 6],
      ['dice', 6, 6, 2, 5],
    ],
    on: [
      ['podium', 6, 12, 3, 3],
      ['offices', 6, 15, 2, 3],
    ],
    un: [
      ['squad', 6, 15, 2, 5],
      ['lotto', 20, 45, 6, 6],
    ],
    ur: [
      ['scoops', 4, 8, 2, 4],
      ['sweets', 4, 6, 3, 5],
    ],
  }

/** n and k in their ranges with k < n (no 0! among the options). */
function sized(rng: Rng, nMin: number, nMax: number, kMin: number, kMax: number) {
  const n = rng.int(Math.max(nMin, kMin + 1), nMax)
  return { n, k: rng.int(kMin, Math.min(kMax, n - 1)) }
}

function bodyOf(stage: MixedData['stage'], rng: Rng): MixedData {
  switch (stage) {
    case 1: {
      const a = rng.int(4, 8)
      const b = rng.int(4, 8)
      return {
        stage,
        form: 'groups',
        ctx: rng.pick(['people', 'books'] as const),
        a,
        i: rng.int(1, Math.min(3, a - 1)),
        b,
        j: rng.int(1, Math.min(3, b - 1)),
      }
    }
    case 2: {
      const n = rng.int(8, 12)
      const k = rng.int(3, 4)
      const w = rng.int(2, Math.min(5, n - k))
      return { stage, form: 'at-least', ctx: rng.pick(['people', 'lamps'] as const), n, k, w }
    }
    case 3:
      return {
        stage,
        form: 'role',
        ctx: rng.pick(['council', 'team'] as const),
        n: rng.int(6, 12),
        k: rng.int(2, 4),
      }
    case 4: {
      const a = rng.int(3, 6)
      const b = rng.int(3, 6)
      const k = rng.int(2, 4)
      const i = rng.int(Math.max(1, k - b), Math.min(a, k - 1))
      return { stage, form: 'prob', ctx: rng.pick(['urn', 'lots'] as const), a, b, i, j: k - i }
    }
    case 5: {
      if (rng.chance(0.3)) {
        const [ctx, nMin, nMax, kMin, kMax] = rng.pick(SITUATIONS.ur)
        return { stage, form: 'multiset', ctx, ...sized(rng, nMin, nMax, kMin, kMax) }
      }
      const model = rng.pick(MODELS)
      const [ctx, nMin, nMax, kMin, kMax] = rng.pick(SITUATIONS[model])
      return {
        stage,
        form: 'model',
        ctx,
        ...sized(rng, nMin, nMax, kMin, kMax),
        order: rng.shuffle(MODELS),
      }
    }
  }
}

const modelOf = (ctx: MixedCtx): Model =>
  MODELS.find((m) => SITUATIONS[m].some((s) => s[0] === ctx)) ?? 'un'

/** The count for one model. */
export function modelCount(model: Model, n: number, k: number): number {
  switch (model) {
    case 'or':
      return n ** k
    case 'on':
      return binom(n, k) * Array.from({ length: k }, (_, i) => i + 1).reduce((a, b) => a * b, 1)
    case 'un':
      return binom(n, k)
    case 'ur':
      return binom(n + k - 1, k)
  }
}

/** The count, or for prob the favourable count over all. */
function counts(d: MixedData): { value: number; all?: number } {
  const n = d.n ?? 0
  const k = d.k ?? 0
  switch (d.form) {
    case 'groups':
      return { value: binom(d.a!, d.i!) * binom(d.b!, d.j!) }
    case 'at-least':
      return { value: binom(n, k) - binom(n - d.w!, k) }
    case 'role':
      return { value: n * binom(n - 1, k) }
    case 'prob':
      return {
        value: binom(d.a!, d.i!) * binom(d.b!, d.j!),
        all: binom(d.a! + d.b!, d.i! + d.j!),
      }
    case 'model':
    case 'multiset':
      return { value: modelCount(modelOf(d.ctx), n, k) }
  }
}

function fits(d: MixedData, level: MixedLevel): string[] {
  const problems: string[] = []
  if (d.stage !== level.stage) problems.push(`stage ${level.stage}`)
  const n = d.n ?? 0
  const k = d.k ?? 0
  switch (level.stage) {
    case 1:
      if (d.form !== 'groups' || d.i! >= d.a! || d.j! >= d.b! || d.i! > 3 || d.j! > 3)
        problems.push('1–3 from each of two groups')
      break
    case 2:
      if (d.form !== 'at-least' || !d.w || n - d.w < k)
        problems.push('a group without the special ones exists')
      break
    case 3:
      if (d.form !== 'role' || k >= n - 1) problems.push('a role and a smaller group')
      break
    case 4:
      if (d.form !== 'prob' || d.i! < 1 || d.j! < 1 || d.i! > d.a! || d.j! > d.b!)
        problems.push('exactly i of the first kind, at least one of each')
      break
    case 5:
      if (d.form === 'model' && (d.order ?? []).length !== 4) problems.push('four models')
      if (d.form !== 'model' && d.form !== 'multiset') problems.push('model choice or scoops')
      if (k >= n) problems.push('k < n')
      break
  }
  return problems
}

function mixedAnswer(d: MixedData) {
  if (d.form === 'model')
    return { kind: 'choice' as const, count: 4, correct: (d.order ?? []).indexOf(modelOf(d.ctx)) }
  const c = counts(d)
  if (d.form === 'prob') return { kind: 'fraction' as const, value: rat(c.value, c.all) }
  return { kind: 'number' as const, value: rat(c.value) }
}

function mixedBugs(d: MixedData): BugDef[] {
  const n = d.n ?? 0
  const k = d.k ?? 0
  const c = counts(d)
  switch (d.form) {
    case 'groups':
      return distinctBugs(numberValue(c.value), [
        { tag: MIXED_TAG.addedCases, answer: numberValue(binom(d.a!, d.i!) + binom(d.b!, d.j!)) },
      ])
    case 'at-least':
      return distinctBugs(numberValue(c.value), [
        { tag: MIXED_TAG.atLeastOneFixed, answer: numberValue(d.w! * binom(n - 1, k - 1)) },
        { tag: MIXED_TAG.complementOnly, answer: numberValue(binom(n - d.w!, k)) },
      ])
    case 'role':
      return distinctBugs(numberValue(c.value), [
        { tag: MIXED_TAG.addedCases, answer: numberValue(n + binom(n - 1, k)) },
      ])
    case 'prob':
      return distinctBugs(fractionValue(c.value, c.all!), [
        {
          tag: MIXED_TAG.addedCases,
          answer: fractionValue(binom(d.a!, d.i!) + binom(d.b!, d.j!), c.all!),
        },
      ])
    case 'model': {
      const order = d.order ?? []
      const right = modelOf(d.ctx)
      const pick = (m: Model) => ({ kind: 'choice' as const, index: order.indexOf(m) })
      return distinctBugs(pick(right), [
        right === 'un' ? { tag: BINOMIAL_ORDERED, answer: pick('on') } : undefined,
        right === 'on' ? { tag: PERM_TAG.withRepetition, answer: pick('or') } : undefined,
      ])
    }
    case 'multiset':
      return []
  }
}

/** The formula of a model with the item's numbers, as LaTeX. */
function modelTex(model: Model, n: number, k: number): string {
  switch (model) {
    case 'or':
      return `${n}^{${k}}`
    case 'on':
      return `\\frac{${factTex(n)}}{${factTex(n - k)}}`
    case 'un':
      return binomTex(n, k)
    case 'ur':
      return binomTex(n + k - 1, k)
  }
}

function mixedPrompt(d: MixedData, t: Toolkit): Said {
  const n = d.n ?? 0
  const k = d.k ?? 0
  switch (d.form) {
    case 'groups':
      return t.say('comb.mixed.prompt.groups', { ctx: d.ctx, a: d.a!, i: d.i!, b: d.b!, j: d.j! })
    case 'at-least':
      return t.say('comb.mixed.prompt.at-least', { ctx: d.ctx, n, k, w: d.w! })
    case 'role':
      return t.say('comb.mixed.prompt.role', { ctx: d.ctx, n, k })
    case 'prob':
      return t.say('comb.mixed.prompt.prob', {
        ctx: d.ctx,
        a: d.a!,
        b: d.b!,
        k: d.i! + d.j!,
        i: d.i!,
      })
    case 'model':
      return t.say('comb.mixed.prompt.model', {
        situation: t.say(`comb.mixed.situation.${d.ctx}`, { n, k }),
      })
    case 'multiset':
      return t.say('comb.mixed.prompt.multiset', {
        situation: t.say(`comb.mixed.situation.${d.ctx}`, { n, k }),
      })
  }
}

function mixedExplain(d: MixedData, t: Toolkit): Step[] {
  const n = d.n ?? 0
  const k = d.k ?? 0
  const c = counts(d)
  switch (d.form) {
    case 'groups': {
      const p = binom(d.a!, d.i!)
      const q = binom(d.b!, d.j!)
      return [
        {
          ...t.say('comb.mixed.step.part', { ctx: d.ctx, part: 'a' }),
          math: `${binomTex(d.a!, d.i!)} = ${numTex(t, p)}`,
        },
        {
          ...t.say('comb.mixed.step.part', { ctx: d.ctx, part: 'b' }),
          math: `${binomTex(d.b!, d.j!)} = ${numTex(t, q)}`,
        },
        {
          ...t.say('comb.mixed.step.combine'),
          math: `${numTex(t, p)} \\cdot ${numTex(t, q)} = ${numTex(t, c.value)}`,
        },
      ]
    }
    case 'at-least': {
      const all = binom(n, k)
      const none = binom(n - d.w!, k)
      return [
        t.say('comb.mixed.step.complement', { ctx: d.ctx }),
        { ...t.say('comb.mixed.step.all'), math: `${binomTex(n, k)} = ${numTex(t, all)}` },
        {
          ...t.say('comb.mixed.step.none', { ctx: d.ctx, rest: n - d.w! }),
          math: `${binomTex(n - d.w!, k)} = ${numTex(t, none)}`,
        },
        {
          ...t.say('comb.mixed.step.subtract'),
          math: `${numTex(t, all)} - ${numTex(t, none)} = ${numTex(t, c.value)}`,
        },
      ]
    }
    case 'role': {
      const g = binom(n - 1, k)
      return [
        t.say('comb.mixed.step.role-first', { ctx: d.ctx, n }),
        {
          ...t.say('comb.mixed.step.role-group', { ctx: d.ctx, rest: n - 1, k }),
          math: `${binomTex(n - 1, k)} = ${numTex(t, g)}`,
        },
        {
          ...t.say('comb.mixed.step.combine'),
          math: `${numTex(t, n)} \\cdot ${numTex(t, g)} = ${numTex(t, c.value)}`,
        },
      ]
    }
    case 'prob': {
      const p = binom(d.a!, d.i!)
      const q = binom(d.b!, d.j!)
      const all = c.all!
      const reduced = rat(c.value, all).d !== all
      return [
        {
          ...t.say('comb.mixed.step.possible', { k: d.i! + d.j! }),
          math: `${binomTex(d.a! + d.b!, d.i! + d.j!)} = ${numTex(t, all)}`,
        },
        {
          ...t.say('comb.mixed.step.favourable', { ctx: d.ctx, i: d.i!, j: d.j! }),
          math: `${binomTex(d.a!, d.i!)} \\cdot ${binomTex(d.b!, d.j!)} = ${numTex(t, p)} \\cdot ${numTex(t, q)} = ${numTex(t, c.value)}`,
        },
        reduced
          ? {
              ...t.say('comb.mixed.step.laplace', { reduced: 'yes' }),
              math: t.latex(E.eq(E.frac(c.value, all), E.fractionExpr(rat(c.value, all)))),
            }
          : {
              ...t.say('comb.mixed.step.laplace', { reduced: 'no' }),
              math: t.latex(E.frac(c.value, all)),
            },
      ]
    }
    case 'model': {
      const model = modelOf(d.ctx)
      return [
        t.say('comb.mixed.step.order', { why: t.say(`comb.mixed.why.order.${d.ctx}`) }),
        t.say('comb.mixed.step.repeat', { why: t.say(`comb.mixed.why.repeat.${d.ctx}`) }),
        {
          ...t.say('comb.mixed.step.model', { model }),
          math: `${modelTex(model, n, k)} = ${numTex(t, c.value)}`,
        },
      ]
    }
    case 'multiset':
      return [
        t.say('comb.mixed.step.stars', { k, bars: n - 1, len: n + k - 1 }),
        {
          ...t.say('comb.mixed.step.stars-count', { k, len: n + k - 1 }),
          math: `${binomTex(n + k - 1, k)} = \\frac{${fallingTex(n + k - 1, k)}}{${factTex(k)}} = ${numTex(t, c.value)}`,
        },
      ]
  }
}

function mixedHints(d: MixedData, t: Toolkit): Said[] {
  const n = d.n ?? 0
  const k = d.k ?? 0
  switch (d.form) {
    case 'groups':
      return [t.say('comb.mixed.hint.groups'), t.say('comb.mixed.hint.groups-each', { ctx: d.ctx })]
    case 'at-least':
      return [
        t.say('comb.mixed.hint.complement'),
        t.say('comb.mixed.hint.none', { ctx: d.ctx, rest: n - d.w!, k }),
      ]
    case 'role':
      return [
        t.say('comb.mixed.hint.role', { ctx: d.ctx }),
        t.say('comb.mixed.hint.role-rest', { rest: n - 1, k }),
      ]
    case 'prob':
      return [
        t.say('comb.mixed.hint.laplace'),
        t.say('comb.mixed.hint.possible', { all: binomSaid(t, d.a! + d.b!, d.i! + d.j!) }),
      ]
    case 'model':
    case 'multiset':
      return [t.say('comb.mixed.hint.questions'), t.say('comb.mixed.hint.table')]
  }
}

function mixedFeedback(tag: string, d: MixedData, t: Toolkit): Said | undefined {
  const n = d.n ?? 0
  const k = d.k ?? 0
  switch (tag) {
    case MIXED_TAG.addedCases:
      return t.say('comb.mixed.feedback.added-cases', { form: d.form })
    case MIXED_TAG.atLeastOneFixed:
      return t.say('comb.mixed.feedback.at-least-one-fixed', { ctx: d.ctx })
    case MIXED_TAG.complementOnly:
      return t.say('comb.mixed.feedback.complement-only', {
        ctx: d.ctx,
        none: binom(n - (d.w ?? 0), k),
        all: binomSaid(t, n, k),
      })
    case BINOMIAL_ORDERED:
      return t.say('comb.mixed.feedback.ordered', { k })
    case PERM_TAG.withRepetition:
      return t.say('comb.mixed.feedback.with-repetition')
    default:
      return undefined
  }
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], MixedData>> = {
  1: { stage: 1, form: 'groups', ctx: 'books', a: 8, i: 2, b: 6, j: 2 },
  2: { stage: 2, form: 'at-least', ctx: 'lamps', n: 11, k: 3, w: 4 },
  3: { stage: 3, form: 'role', ctx: 'team', n: 10, k: 2 },
  4: { stage: 4, form: 'prob', ctx: 'urn', a: 3, b: 3, i: 1, j: 1 },
  5: { stage: 5, form: 'model', ctx: 'dice', n: 6, k: 2, order: ['on', 'ur', 'un', 'or'] },
}

export const mixedGenerator = defineGenerator({
  id: 'comb.mixed.basic',
  skill: 'comb.mixed',
  levels: LEVELS,
  candidate: (level, rng): MixedData => bodyOf(level.stage, rng),
  fallback: (level) => FALLBACK[level.stage],
  attempts: 50,
  check: (d, level) => fits(d, level),
  answer: mixedAnswer,
  bugs: mixedBugs,
  render(d, t) {
    const prompt = mixedPrompt(d, t)
    if (d.form === 'model')
      return {
        ...prompt,
        input: {
          kind: 'choice',
          options: (d.order ?? []).map((m) => `$${modelTex(m, d.n ?? 0, d.k ?? 0)}$`),
        },
      }
    if (d.form === 'prob') return { ...prompt, input: { kind: 'fraction' } }
    return { ...prompt, input: { kind: 'number' } }
  },
  explain: mixedExplain,
  hints: mixedHints,
  feedback: mixedFeedback,
})
