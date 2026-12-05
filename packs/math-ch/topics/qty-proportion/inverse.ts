/**
 * qty.prop.inverse: decide direct, inverse or neither from a situation or a table (L1); the product
 * rule with whole numbers, asking y (L2) or x (L3); mixed direct and inverse word problems (L4).
 * Theory note sections 3, 5 and 6.
 */
import { lcm, rat, type AnswerValue, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type InputSpec,
  type LevelDef,
  type Said,
  type Step,
  type TableScene,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { NNBSP } from '../../src/lib.ts'
import { money, moneyAnswer, moneyInput, moneyValue, unitInput } from './shared.ts'

export type InverseCtx = 'fence' | 'bus' | 'hay'
export type DirectCtx = 'hike' | 'printer'
type Ctx = InverseCtx | DirectCtx
type Kind = 'direct' | 'inverse' | 'neither'
type Stage = 'decide' | 'find-y' | 'find-x' | 'mixed'

/** Situations for deciding, with their kind. */
const SITUATIONS: Readonly<Record<string, Kind>> = {
  apples: 'direct',
  tap: 'direct',
  walk: 'direct',
  fence: 'inverse',
  bus: 'inverse',
  speed: 'inverse',
  hay: 'inverse',
  age: 'neither',
  taxi: 'neither',
}
const KINDS: readonly Kind[] = ['direct', 'inverse', 'neither']

export interface InverseData {
  readonly form: 'situation' | 'table' | 'find-y' | 'find-x'
  readonly kind: Kind
  /** situation: a key of SITUATIONS; find: the context. */
  readonly ctx: string
  /** table: the two rows; find: the pairs (x1, y1) known, (x2, y2) with one asked. */
  readonly xs: readonly number[]
  readonly ys: readonly number[]
}

interface InverseLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly InverseLevel[] = [
  {
    b: -1.2,
    stage: 'decide',
    names: localized(
      'Direkt, umgekehrt oder weder noch?',
      `Direct, inverse ou ni l’un ni l’autre${NNBSP}?`,
      'Diretta, inversa o nessuna delle due?',
      'Direct, inverse or neither?',
      'Direct, invers u nagin dals dus?',
    ),
  },
  {
    b: -0.4,
    stage: 'find-y',
    names: localized(
      'Produktregel',
      'Règle du produit',
      'Regola del prodotto',
      'Product rule',
      'Regla dal product',
    ),
  },
  {
    b: 0.4,
    stage: 'find-x',
    names: localized(
      'Gesucht ist die Anzahl',
      'On cherche le nombre',
      'Si cerca il numero',
      'Finding the number',
      'Tschertgà è il dumber',
    ),
  },
  {
    b: 1.1,
    stage: 'mixed',
    names: localized(
      'Direkt und umgekehrt gemischt',
      'Direct et inverse mélangés',
      'Diretta e inversa mischiate',
      'Direct and inverse mixed',
      'Direct ed invers maschadà',
    ),
  },
]

/** Ranges of x and y per context (bus: y in whole francs). */
const RANGES: Readonly<Record<Ctx, { x: [number, number]; y: [number, number] }>> = {
  fence: { x: [2, 8], y: [2, 24] },
  bus: { x: [10, 30], y: [10, 60] },
  hay: { x: [4, 20], y: [6, 60] },
  hike: { x: [2, 6], y: [6, 30] },
  printer: { x: [2, 10], y: [6, 90] },
}
const isInverseCtx = (ctx: string): ctx is InverseCtx => ['fence', 'bus', 'hay'].includes(ctx)

function decideItem(rng: Rng): InverseData {
  if (rng.chance(0.5)) {
    const ctx = rng.pick(Object.keys(SITUATIONS))
    return { form: 'situation', kind: SITUATIONS[ctx]!, ctx, xs: [], ys: [] }
  }
  const kind = rng.pick(KINDS)
  if (kind === 'inverse') {
    const p = rng.pick([12, 24, 36, 48, 60, 72, 120])
    const divisors = Array.from({ length: 12 }, (_, i) => i + 1).filter((x) => p % x === 0)
    const xs = rng.sample(divisors, 4).sort((a, b) => a - b)
    return { form: 'table', kind, ctx: 'table', xs, ys: xs.map((x) => p / x) }
  }
  const s = rng.int(1, 3)
  const d = rng.int(1, 3)
  const xs = [0, 1, 2, 3].map((i) => s + i * d)
  if (kind === 'direct') {
    const k = rng.int(2, 9)
    return { form: 'table', kind, ctx: 'table', xs, ys: xs.map((x) => k * x) }
  }
  if (rng.chance(0.5)) {
    const c = rng.int(1, 9)
    return { form: 'table', kind, ctx: 'table', xs, ys: xs.map((x) => x + c) }
  }
  const c = xs[3]! + rng.int(4, 20)
  return { form: 'table', kind, ctx: 'table-down', xs, ys: xs.map((x) => c - x) }
}

/** Two pairs of an inverse (product rule) or direct context, all whole. */
function pairsOf(ctx: Ctx, rng: Rng): { xs: number[]; ys: number[] } {
  const { x, y } = RANGES[ctx]
  for (let i = 0; i < 300; i++) {
    const x1 = rng.int(x[0], x[1])
    const x2 = rng.int(x[0], x[1])
    if (x1 === x2) continue
    if (isInverseCtx(ctx)) {
      const l = lcm(x1, x2)
      const ms: number[] = []
      for (let m = 1; l * m <= x[1] * y[1]; m++) {
        const p = l * m
        if (
          [p / x1, p / x2].every((v) => v >= y[0] && v <= y[1]) &&
          (ctx !== 'bus' || p % 50 === 0)
        )
          ms.push(m)
      }
      if (ms.length === 0) continue
      const p = l * rng.pick(ms)
      // No swapped pairs (25 · 13 = 13 · 25) and round totals for the coach.
      if (p / x1 === x2 || (ctx === 'bus' && p % 50 !== 0)) continue
      return { xs: [x1, x2], ys: [p / x1, p / x2] }
    }
    const lo = Math.max(ctx === 'hike' ? 3 : 2, Math.ceil(y[0] / Math.min(x1, x2)))
    // Hikers walk 3 to 5 km per hour.
    const hi = Math.min(ctx === 'hike' ? 5 : 99, Math.floor(y[1] / Math.max(x1, x2)))
    if (lo > hi) continue
    const k = rng.int(lo, hi)
    return { xs: [x1, x2], ys: [k * x1, k * x2] }
  }
  return isInverseCtx(ctx) ? { xs: [4, 3], ys: [6, 8] } : { xs: [2, 3], ys: [8, 12] }
}

function findItem(stage: Stage, rng: Rng): InverseData {
  const ctx: Ctx =
    stage === 'mixed'
      ? rng.pick<Ctx>(['fence', 'bus', 'hay', 'hike', 'printer'])
      : rng.pick<Ctx>(['fence', 'bus', 'hay'])
  const { xs, ys } = pairsOf(ctx, rng)
  return {
    form: stage === 'find-x' ? 'find-x' : 'find-y',
    kind: isInverseCtx(ctx) ? 'inverse' : 'direct',
    ctx,
    xs,
    ys,
  }
}

function stageOf(d: InverseData): Stage {
  if (d.form === 'situation' || d.form === 'table') return 'decide'
  if (d.form === 'find-x') return 'find-x'
  return d.kind === 'direct' ? 'mixed' : 'find-y'
}

const isMoney = (d: InverseData) => d.ctx === 'bus'

/** The asked value of a find item. */
const asked = (d: InverseData) => (d.form === 'find-x' ? d.xs[1]! : d.ys[1]!)

/** A value of the asked kind as an answer value (bus: francs). */
const valueOf = (d: InverseData, v: number): AnswerValue =>
  isMoney(d) && d.form === 'find-y' ? moneyValue(Math.round(v * 100)) : numberValue(v)

/** num / den when it has at most two decimals. */
function upTo2(d: InverseData, num: number, den: number): AnswerValue | undefined {
  if ((num * 100) % den !== 0) return undefined
  return isMoney(d) && d.form === 'find-y'
    ? moneyValue((num * 100) / den)
    : numberValue(rat(num, den))
}

/** "3 Freunde", "24 Kinder". */
const xAmount = (t: Toolkit, d: InverseData, n: number): Said =>
  t.say(`qty.prop.inverse.x.${d.ctx}`, { n })
/** "8 Stunden", "Fr. 25.–". */
const yAmount = (t: Toolkit, d: InverseData, n: number): Said =>
  isMoney(d) ? money(t, 100 * n) : t.say(`qty.prop.inverse.y.${d.ctx}`, { n })

function decideTable(d: InverseData): TableScene {
  return {
    type: 'table',
    rows: [
      ['x', ...d.xs],
      ['y', ...d.ys],
    ],
    firstColumnHeader: true,
  }
}

function inputOf(t: Toolkit, d: InverseData): InputSpec {
  if (d.form === 'find-x') return unitInput(t.msg(`qty.prop.inverse.unit.x.${d.ctx}`))
  if (isMoney(d)) return moneyInput(t)
  return unitInput(t.msg(`qty.prop.inverse.unit.y.${d.ctx}`))
}

export const inverseGenerator = defineGenerator({
  id: 'qty.prop.inverse.basic',
  skill: 'qty.prop.inverse',
  levels: LEVELS,
  generate: (level, rng): InverseData =>
    level.stage === 'decide' ? decideItem(rng) : findItem(level.stage, rng),
  check(d, level) {
    const problems: string[] = []
    if (stageOf(d) !== level.stage && !(level.stage === 'mixed' && d.form === 'find-y'))
      problems.push(`item is not of the stage ${level.stage}`)
    if (d.form === 'situation') {
      if (SITUATIONS[d.ctx] !== d.kind) problems.push('unknown situation')
      return problems
    }
    const [x1, x2] = d.xs as [number, number]
    const [y1, y2] = d.ys as [number, number]
    if (d.form === 'table') {
      const product = d.xs.every((x, i) => x * d.ys[i]! === x1 * y1)
      const quotient = d.xs.every((x, i) => d.ys[i]! * x1 === y1 * x)
      const kind = product ? 'inverse' : quotient ? 'direct' : 'neither'
      if (kind !== d.kind) problems.push('the table does not match its kind')
      return problems
    }
    if (x1 === x2) problems.push('x must change')
    if (d.kind === 'inverse' ? x1 * y1 !== x2 * y2 : x1 * y2 !== x2 * y1)
      problems.push('the pairs do not fit the kind')
    const range = RANGES[d.ctx as Ctx]
    if (!range) problems.push('unknown context')
    else if (
      d.xs.some((x) => x < range.x[0] || x > range.x[1]) ||
      d.ys.some((y) => y < range.y[0] || y > range.y[1] || !Number.isInteger(y))
    )
      problems.push('numbers out of the context range')
    return problems
  },
  answer(d) {
    if (d.form === 'situation' || d.form === 'table')
      return { kind: 'choice', count: 3, correct: KINDS.indexOf(d.kind) }
    const v = asked(d)
    return isMoney(d) && d.form === 'find-y'
      ? moneyAnswer(100 * v)
      : { kind: 'number', value: rat(v) }
  },
  bugs(d) {
    if (d.form === 'situation' || d.form === 'table') {
      if (d.kind === 'inverse')
        return [{ tag: 'qty.prop.inverse.treated-direct', answer: { kind: 'choice', index: 0 } }]
      if (d.kind === 'neither' && (d.ctx === 'table' || d.ctx === 'taxi'))
        return [{ tag: 'qty.prop.table.constant-difference', answer: { kind: 'choice', index: 0 } }]
      return []
    }
    const [x1, x2] = d.xs as [number, number]
    const [y1, y2] = d.ys as [number, number]
    const correct = valueOf(d, asked(d))
    const bug = (tag: string, answer: AnswerValue | undefined) =>
      answer ? { tag, answer } : undefined
    if (d.kind === 'direct') {
      return distinctBugs(correct, [
        bug('qty.prop.rule3.inverted', upTo2(d, y1 * x1, x2)),
        bug('qty.prop.rule3.additive', valueOf(d, y1 + (x2 - x1))),
      ])
    }
    if (d.form === 'find-x') {
      return distinctBugs(correct, [
        bug('qty.prop.inverse.treated-direct', upTo2(d, x1 * y2, y1)),
        bug('qty.prop.inverse.additive', valueOf(d, x1 + (y1 - y2))),
      ])
    }
    return distinctBugs(correct, [
      bug('qty.prop.inverse.treated-direct', upTo2(d, y1 * x2, x1)),
      bug('qty.prop.inverse.additive', valueOf(d, y1 + (x1 - x2))),
    ])
  },
  render(d, t) {
    if (d.form === 'situation' || d.form === 'table') {
      const options = KINDS.map((k) => t.msg(`qty.prop.inverse.option.${k}`))
      if (d.form === 'situation') {
        return {
          ...t.say('qty.prop.inverse.prompt.situation', {
            sit: t.say(`qty.prop.inverse.sit.${d.ctx}`),
          }),
          input: { kind: 'choice', options },
        }
      }
      return {
        ...t.say('qty.prop.inverse.prompt.table'),
        scenes: [decideTable(d)],
        input: { kind: 'choice', options },
      }
    }
    const [x1, x2] = d.xs as [number, number]
    const [y1, y2] = d.ys as [number, number]
    return {
      ...t.say(`qty.prop.inverse.prompt.${d.form}.${d.ctx}`, {
        x1: xAmount(t, d, x1),
        y1: yAmount(t, d, y1),
        x2: xAmount(t, d, x2),
        y2: yAmount(t, d, y2),
      }),
      input: inputOf(t, d),
    }
  },
  explain(d, t) {
    if (d.form === 'situation') {
      return [
        t.say(`qty.prop.inverse.why.${d.ctx}`),
        t.say('qty.prop.inverse.step.kind', { kind: d.kind }),
      ]
    }
    const [x1, x2] = d.xs as [number, number]
    const [y1, y2] = d.ys as [number, number]
    if (d.form === 'table') {
      const check =
        d.kind === 'inverse'
          ? t.say('qty.prop.inverse.step.table-product', { p: x1 * y1 })
          : d.kind === 'direct'
            ? t.say('qty.prop.inverse.step.table-quotient', { k: y1 / x1 })
            : t.say('qty.prop.inverse.step.table-neither', {
                p1: x1 * y1,
                p2: x2 * y2,
                q1: rat(y1, x1),
                q2: rat(y2, x2),
              })
      return [
        { ...check, scene: decideTable(d) },
        t.say('qty.prop.inverse.step.kind', { kind: d.kind }),
      ]
    }
    const result = t.say(`qty.prop.inverse.result.${d.ctx}`, {
      x: xAmount(t, d, x2),
      y: yAmount(t, d, y2),
    })
    const steps: Step[] = [t.say(`qty.prop.inverse.which.${d.ctx}`)]
    if (d.kind === 'direct') {
      const k = y1 / x1
      steps.push(
        t.say('qty.prop.inverse.step.unit', { one: xAmount(t, d, 1), y1, x1, k }),
        t.say('qty.prop.inverse.step.times', { x2, k, y2 }),
      )
    } else {
      const p = x1 * y1
      steps.push(t.say('qty.prop.inverse.step.product', { x1, y1, p }))
      steps.push(
        d.form === 'find-x'
          ? t.say('qty.prop.inverse.step.divide', { p, by: y2, v: x2 })
          : t.say('qty.prop.inverse.step.divide', { p, by: x2, v: y2 }),
      )
    }
    steps.push(result)
    return steps
  },
  hints(d, t) {
    if (d.form === 'situation' || d.form === 'table') {
      return [
        t.say('qty.prop.inverse.hint.decide'),
        t.say(d.form === 'table' ? 'qty.prop.inverse.hint.table' : 'qty.prop.inverse.hint.double'),
      ]
    }
    const [x1] = d.xs as [number, number]
    const [y1] = d.ys as [number, number]
    return [
      t.say('qty.prop.inverse.hint.more-or-less'),
      d.kind === 'direct'
        ? t.say('qty.prop.inverse.hint.unit', { y1, x1, k: y1 / x1 })
        : t.say('qty.prop.inverse.hint.product', { x1, y1, p: x1 * y1 }),
    ]
  },
  feedback(tag, d, t) {
    if (d.form === 'situation' || d.form === 'table') {
      if (tag === 'qty.prop.inverse.treated-direct')
        return t.say('qty.prop.inverse.feedback.decide-direct')
      if (tag === 'qty.prop.table.constant-difference')
        return t.say('qty.prop.inverse.feedback.even')
      return undefined
    }
    const [x1, x2] = d.xs as [number, number]
    const [y1] = d.ys as [number, number]
    if (tag === 'qty.prop.inverse.treated-direct')
      return t.say('qty.prop.inverse.feedback.treated-direct', {
        which: t.say(`qty.prop.inverse.which.${d.ctx}`),
        x1,
        y1,
        p: x1 * y1,
      })
    if (tag === 'qty.prop.inverse.additive')
      return t.say('qty.prop.inverse.feedback.additive', { x1, y1, p: x1 * y1 })
    if (tag === 'qty.prop.rule3.inverted')
      return t.say('qty.prop.inverse.feedback.direct-inverted', {
        which: t.say(`qty.prop.inverse.which.${d.ctx}`),
      })
    if (tag === 'qty.prop.rule3.additive')
      return t.say('qty.prop.rule3.feedback.additive', { x1, x2 })
    return undefined
  },
})
