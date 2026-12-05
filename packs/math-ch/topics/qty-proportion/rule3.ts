/**
 * qty.prop.rule3: the Dreisatz through the unit. L1 price per piece in whole francs, L2 prices in
 * 5-Rappen steps, L3 unit prices with two decimals (whole Rappen), L4 recipes for x people scaled
 * to y people, with the known pair sometimes named second. A double line shows L1–L2 and every
 * worked solution. Theory note sections 3, 5 and 6.
 */
import { rat, type AnswerValue, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type DoubleLineScene,
  type LevelDef,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { money, moneyAnswer, moneyInput, moneyLabel, moneyValue, unitInput } from './shared.ts'

export type Rule3Ctx = 'notebooks' | 'apples' | 'cherries' | 'fabric' | 'flour' | 'pasta' | 'milk'
type Stage = 'whole' | 'five' | 'cents' | 'recipe'

const MONEY_CTX: readonly Rule3Ctx[] = ['notebooks', 'apples', 'cherries', 'fabric']
const isMoney = (ctx: Rule3Ctx) => MONEY_CTX.includes(ctx)

/** Amount per person in a recipe (g or ml). */
const PER_PERSON: Readonly<Record<'flour' | 'pasta' | 'milk', readonly number[]>> = {
  flour: [40, 50, 60, 70, 75, 80, 90, 100, 120, 125],
  pasta: [80, 90, 100, 110, 120, 125, 130, 140, 150],
  milk: [50, 75, 100, 120, 125, 150, 200, 250],
}

export interface Rule3Data {
  readonly ctx: Rule3Ctx
  /** Known pair: x1 pieces (kg, m, people) for y1 (Rappen, g or ml). */
  readonly x1: number
  readonly y1: number
  /** Asked amount. */
  readonly x2: number
  /** Recipes: the sentence names the asked amount first. */
  readonly askedFirst: boolean
}

interface Rule3Level extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly Rule3Level[] = [
  {
    b: -1.2,
    stage: 'whole',
    names: localized(
      'Preis für 1 in ganzen Franken',
      'Prix pour 1 en francs entiers',
      'Prezzo per 1 in franchi interi',
      'Price of one in whole francs',
      'Pretsch per 1 en francs entirs',
    ),
  },
  {
    b: -0.4,
    stage: 'five',
    names: localized(
      'Geldbeträge in 5 Rappen',
      'Montants en 5 centimes',
      'Importi in 5 centesimi',
      'Amounts in 5 centimes',
      'Summas en 5 raps',
    ),
  },
  {
    b: 0.4,
    stage: 'cents',
    names: localized(
      'Wert für 1 mit zwei Dezimalen',
      'Valeur pour 1 avec deux décimales',
      'Valore per 1 con due decimali',
      'Value of one with two decimals',
      'Valur per 1 cun duas decimalas',
    ),
  },
  {
    b: 1.2,
    stage: 'recipe',
    names: localized(
      'Rezepte umrechnen',
      'Adapter des recettes',
      'Adattare ricette',
      'Scaling recipes',
      'Adattar recepts',
    ),
  },
]

/** Unit price in Rappen for the stage. */
function unitPrice(stage: Stage, rng: Rng): number {
  if (stage === 'whole') return 100 * rng.int(1, 9)
  if (stage === 'five') {
    for (;;) {
      const k = 5 * rng.int(7, 99)
      if (k % 100 !== 0) return k
    }
  }
  for (;;) {
    const k = rng.int(101, 499)
    if (k % 5 !== 0) return k
  }
}

function generate(stage: Stage, rng: Rng): Rule3Data {
  if (stage === 'recipe') {
    const ctx = rng.pick(['flour', 'pasta', 'milk'] as const)
    const p = rng.pick(PER_PERSON[ctx])
    const x1 = rng.pick([2, 3, 4, 5, 6, 8])
    let x2 = rng.int(2, 12)
    if (x2 === x1) x2 = x1 + 1
    return { ctx, x1, y1: p * x1, x2, askedFirst: rng.chance(0.5) }
  }
  const ctx = rng.pick(MONEY_CTX)
  const k = unitPrice(stage, rng)
  const x1 = stage === 'whole' ? rng.int(2, 6) : stage === 'five' ? rng.int(2, 8) : rng.int(3, 9)
  let x2 = rng.int(2, stage === 'whole' ? 10 : 12)
  if (x2 === x1) x2 = x1 + 1
  return { ctx, x1, y1: k * x1, x2, askedFirst: false }
}

const unitValue = (d: Rule3Data) => d.y1 / d.x1
const answerOf = (d: Rule3Data) => unitValue(d) * d.x2
/** A value in the context's display unit (Rappen become francs). */
const valueOf = (d: Rule3Data, v: number): AnswerValue =>
  isMoney(d.ctx) ? moneyValue(v) : numberValue(v)

function stageOf(d: Rule3Data): Stage {
  if (!isMoney(d.ctx)) return 'recipe'
  const k = unitValue(d)
  return k % 100 === 0 ? 'whole' : k % 5 === 0 ? 'five' : 'cents'
}

/** "3 kg Äpfel", "4 Hefte", "6 Personen". */
const amount = (t: Toolkit, d: Rule3Data, n: number): Said =>
  t.say(`qty.prop.rule3.amount.${isMoney(d.ctx) ? d.ctx : 'people'}`, { n })

/** "Fr. 7.20" or "300 g". */
function quantity(t: Toolkit, d: Rule3Data, v: number): Said {
  if (isMoney(d.ctx)) return money(t, v)
  return t.say(d.ctx === 'milk' ? 'qty.prop.rule3.qty.ml' : 'qty.prop.rule3.qty.g', { v })
}

/** Units at the ends of the double line. */
function lineUnits(t: Toolkit, d: Rule3Data): { topUnit: string; bottomUnit: string } {
  const top = t.msg(`qty.prop.rule3.unit.${isMoney(d.ctx) ? d.ctx : 'people'}`)
  const bottom = isMoney(d.ctx)
    ? t.msg('qty.prop.unit.fr')
    : t.msg(d.ctx === 'milk' ? 'qty.prop.unit.ml' : 'qty.prop.unit.g')
  return { topUnit: top, bottomUnit: bottom }
}

/** The double line: 0, 1, the known pair and the asked one ("?" unless `filled`). */
function doubleLine(t: Toolkit, d: Rule3Data, filled: boolean): DoubleLineScene {
  const max = Math.max(d.x1, d.x2)
  const label = (v: number) => (isMoney(d.ctx) ? moneyLabel(t, v) : t.num(v))
  const marks = [
    { at: 0, top: '0', bottom: '0' },
    { at: 1 / max, top: '1', bottom: filled ? label(unitValue(d)) : null },
    { at: d.x1 / max, top: t.num(d.x1), bottom: label(d.y1) },
    {
      at: d.x2 / max,
      top: t.num(d.x2),
      bottom: filled ? label(answerOf(d)) : '?',
      tone: 'a' as const,
    },
  ].sort((a, b) => a.at - b.at)
  return { type: 'double-line', marks, ...lineUnits(t, d) }
}

export const rule3Generator = defineGenerator({
  id: 'qty.prop.rule3.basic',
  skill: 'qty.prop.rule3',
  levels: LEVELS,
  generate: (level, rng): Rule3Data => generate(level.stage, rng),
  check(d, level) {
    const problems: string[] = []
    if (stageOf(d) !== level.stage) problems.push(`item is not of the stage ${level.stage}`)
    if (d.x1 === d.x2) problems.push('the asked amount must differ')
    if (d.x1 < 2 || d.x2 < 2 || d.x1 > 12 || d.x2 > 13) problems.push('amounts 2 to 12')
    if (!Number.isInteger(unitValue(d))) problems.push('the value for 1 must be whole (Rappen, g)')
    if (isMoney(d.ctx) && d.askedFirst) problems.push('only recipes name the asked amount first')
    return problems
  },
  answer: (d) =>
    isMoney(d.ctx) ? moneyAnswer(answerOf(d)) : { kind: 'number', value: rat(answerOf(d)) },
  bugs(d) {
    const step = isMoney(d.ctx) ? 100 : 1
    const inverted = d.y1 * d.x1
    const invertedOk = isMoney(d.ctx) ? inverted % d.x2 === 0 : (inverted * 100) % d.x2 === 0
    return distinctBugs(valueOf(d, answerOf(d)), [
      { tag: 'qty.prop.rule3.unit-only', answer: valueOf(d, unitValue(d)) },
      invertedOk
        ? {
            tag: 'qty.prop.rule3.inverted',
            answer: isMoney(d.ctx) ? moneyValue(inverted / d.x2) : numberValue(rat(inverted, d.x2)),
          }
        : undefined,
      { tag: 'qty.prop.rule3.additive', answer: valueOf(d, d.y1 + step * (d.x2 - d.x1)) },
    ])
  },
  render(d, t) {
    const scenes =
      stageOf(d) === 'whole' || stageOf(d) === 'five' ? [doubleLine(t, d, false)] : undefined
    if (isMoney(d.ctx)) {
      return {
        ...t.say('qty.prop.rule3.prompt.money', {
          a: amount(t, d, d.x1),
          p: money(t, d.y1),
          b: amount(t, d, d.x2),
        }),
        ...(scenes ? { scenes } : {}),
        input: moneyInput(t),
      }
    }
    const args = {
      a: amount(t, d, d.x1),
      y: quantity(t, d, d.y1),
      what: t.say(`qty.prop.rule3.what.${d.ctx}`),
      b: amount(t, d, d.x2),
    }
    return {
      ...t.say(
        d.askedFirst ? 'qty.prop.rule3.prompt.asked-first' : 'qty.prop.rule3.prompt.recipe',
        {
          ...args,
        },
      ),
      input: unitInput(t.msg(d.ctx === 'milk' ? 'qty.prop.unit.ml' : 'qty.prop.unit.g')),
    }
  },
  explain(d, t) {
    const kind = isMoney(d.ctx) ? 'money' : 'recipe'
    const k = unitValue(d)
    return [
      t.say(`qty.prop.rule3.step.given.${kind}`, {
        a: amount(t, d, d.x1),
        p: quantity(t, d, d.y1),
      }),
      t.say(`qty.prop.rule3.step.one.${kind}`, {
        one: amount(t, d, 1),
        p: quantity(t, d, d.y1),
        x1: d.x1,
        k: quantity(t, d, k),
      }),
      {
        ...t.say(`qty.prop.rule3.step.result.${kind}`, {
          b: amount(t, d, d.x2),
          x2: d.x2,
          k: quantity(t, d, k),
          p: quantity(t, d, answerOf(d)),
        }),
        scene: doubleLine(t, d, true),
      },
    ]
  },
  hints(d, t) {
    const kind = isMoney(d.ctx) ? 'money' : 'recipe'
    return [
      t.say(`qty.prop.rule3.hint.one.${kind}`, { one: amount(t, d, 1) }),
      t.say(`qty.prop.rule3.hint.k.${kind}`, {
        one: amount(t, d, 1),
        k: quantity(t, d, unitValue(d)),
        x2: d.x2,
      }),
    ]
  },
  feedback(tag, d, t) {
    if (tag === 'qty.prop.rule3.unit-only')
      return t.say('qty.prop.rule3.feedback.unit-only', { x2: d.x2 })
    if (tag === 'qty.prop.rule3.inverted') {
      return t.say('qty.prop.rule3.feedback.inverted', {
        dir: d.x2 > d.x1 ? 'more' : 'less',
        a: amount(t, d, d.x1),
        b: amount(t, d, d.x2),
        x1: d.x1,
        x2: d.x2,
      })
    }
    if (tag === 'qty.prop.rule3.additive')
      return t.say('qty.prop.rule3.feedback.additive', { x1: d.x1, x2: d.x2 })
    return undefined
  },
})
