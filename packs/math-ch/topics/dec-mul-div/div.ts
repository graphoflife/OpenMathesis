/**
 * Dividing by a decimal (theory.md sections 3–8): first "how often does 0.5
 * fit into 3?" on the number line, then multiply both numbers by 10 or 100
 * until the divisor is whole (4.8 : 0.6 = 48 : 6), with whole and with
 * decimal results, then word problems (extended).
 */
import { E, R, rat, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type NumberLineScene,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import { decValue, money, ten, type Dec } from '../dec-add-sub/numbers.ts'
import type { DivWholeData } from './div-whole.ts'
import {
  decOf,
  divided,
  hasTrailingZero,
  isDec,
  moneyInput,
  moneyPlaces,
  n,
  numberInput,
  numOf,
  qty,
  terminates,
  times,
  wholeQuotient,
} from './shared.ts'

/** 'fit': how often b fits into a (b = 0.1, 0.5, 0.25). 'bare': 4.8 : 0.6. 'story': a word problem. */
export type DecDivForm = 'fit' | 'bare' | 'story'

/** Word problems of theory.md sections 7 and 11. */
export type DivStory = 'cups' | 'ribbon' | 'price'

export interface DecDivData {
  readonly form: DecDivForm
  /** The dividend. */
  readonly a: Dec
  /** The divisor, a decimal with one or two places. */
  readonly b: Dec
  /** 'story': the situation; otherwise null. */
  readonly story: DivStory | null
}

type DecDivStage = 'fit' | 'whole' | 'decimal' | 'story'

interface DecDivLevel extends LevelDef {
  readonly stage: DecDivStage
}

const LEVELS: readonly DecDivLevel[] = [
  {
    b: -1.1,
    stage: 'fit',
    names: localized(
      'Durch 0.5, 0.25 und 0.1: Wie oft passt es?',
      'Divisé par 0,5, 0,25 et 0,1 : combien de fois ça entre ?',
      'Diviso 0,5, 0,25 e 0,1: quante volte ci sta?',
      'Divided by 0.5, 0.25 and 0.1: how often does it fit?',
      'Tras 0.5, 0.25 e 0.1: quantas giadas ha quai plaz?',
    ),
  },
  {
    b: -0.4,
    stage: 'whole',
    names: localized(
      'Ganze Ergebnisse: 4.8 : 0.6',
      'Résultats entiers : 4,8 : 0,6',
      'Risultati interi: 4,8 : 0,6',
      'Whole results: 4.8 ÷ 0.6',
      'Resultats entirs: 4.8 : 0.6',
    ),
  },
  {
    b: 0.3,
    stage: 'decimal',
    names: localized(
      'Dezimale Ergebnisse: 0.36 : 0.8',
      'Résultats décimaux : 0,36 : 0,8',
      'Risultati decimali: 0,36 : 0,8',
      'Decimal results: 0.36 ÷ 0.8',
      'Resultats decimals: 0.36 : 0.8',
    ),
  },
  {
    b: 0.9,
    stage: 'story',
    extended: true,
    names: localized(
      'Sachaufgaben: Becher, Bänder, Preis pro 100 g',
      'Problèmes : gobelets, rubans, prix pour 100 g',
      'Problemi: bicchieri, nastri, prezzo per 100 g',
      'Word problems: cups, ribbons, price per 100 g',
      'Problems: bitgers, bindels, pretsch per 100 g',
    ),
  },
]

// Numbers --------------------------------------------------------------------------------

export const decDivResult = (d: DecDivData): Rational => R.div(decValue(d.a), decValue(d.b))
/** The factor that makes the divisor whole: 10 or 100. */
const factorOf = (d: DecDivData) => ten(d.b.p)
const expandedA = (d: DecDivData): Dec => decOf(R.mul(decValue(d.a), rat(factorOf(d))))
const FIT_DIVISORS: readonly Dec[] = [
  { m: 5, p: 1 },
  { m: 25, p: 2 },
  { m: 2, p: 1 },
  { m: 1, p: 1 },
]
const isFitDivisor = (b: Dec) => FIT_DIVISORS.some((f) => f.m === b.m && f.p === b.p)

/** Units of the stories: what a and b are measured in. */
const STORY_UNITS: Readonly<Record<DivStory, 'l' | 'm' | 'chf'>> = {
  cups: 'l',
  ribbon: 'm',
  price: 'chf',
}

function problems(d: DecDivData, level: DecDivLevel): string[] {
  const out: string[] = []
  if (!isDec(d.a, 3) || !isDec(d.b, 2) || d.b.p < 1)
    return ['a positive dividend and a divisor with one or two places']
  if (hasTrailingZero(d.b) || (hasTrailingZero(d.a) && d.story !== 'price'))
    out.push('a trailing zero')
  const q = decDivResult(d)
  if (!terminates(q) || decOf(q).p > 2) out.push('the quotient must end after two places')
  if (R.compare(q, rat(100)) >= 0) out.push('the quotient is too large')
  if ((d.form === 'story') !== (d.story !== null)) out.push('stories have a situation')
  switch (level.stage) {
    case 'fit':
      if (d.form !== 'fit' || !isFitDivisor(d.b)) out.push('divided by 0.5, 0.25 or 0.1')
      if (!R.isInteger(q) || R.compare(q, rat(2)) < 0 || R.compare(q, rat(12)) > 0)
        out.push('a whole number of fits, 2–12')
      break
    case 'whole':
      if (d.form !== 'bare' || !R.isInteger(q) || R.compare(q, rat(2)) < 0)
        out.push('a whole result from 2 on')
      break
    case 'decimal':
      if (d.form !== 'bare' || R.isInteger(q) || R.compare(q, rat(1, 10)) < 0)
        out.push('a decimal result from 0.1 on')
      if (d.a.p > 3 || expandedA(d).p > 2) out.push('the expanded dividend has up to two places')
      break
    case 'story':
      if (d.form !== 'story') out.push('word problems only')
      if (d.story !== 'price' && !R.isInteger(q)) out.push('a whole number of pieces')
      if (d.story === 'price' && (d.a.p !== 2 || d.a.m % 5 !== 0)) out.push('a price in 5 Rp.')
      break
  }
  return out
}

/** A decimal with exactly p places (the last not 0) from `lo` to below `hi`. */
function randomDec(rng: Rng, p: number, lo: number, hi: number): Dec {
  for (;;) {
    const m = rng.int(lo * ten(p), hi * ten(p) - 1)
    if (p === 0 || m % 10 !== 0) return { m, p }
  }
}

/** a = q · b, trimmed. */
const dividendOf = (q: Rational, b: Dec): Dec => decOf(R.mul(q, decValue(b)))

function candidate(level: DecDivLevel, rng: Rng): DecDivData {
  switch (level.stage) {
    case 'fit': {
      const b = rng.pick(FIT_DIVISORS)
      const q = rat(rng.int(2, 12))
      return { form: 'fit', a: dividendOf(q, b), b, story: null }
    }
    case 'whole': {
      const b = rng.chance(0.6)
        ? { m: rng.int(2, 9), p: 1 }
        : rng.pick([
            { m: rng.int(2, 9), p: 2 },
            { m: rng.int(11, 25), p: 1 },
            { m: rng.pick([12, 15, 25, 75]), p: 2 },
          ])
      return { form: 'bare', a: dividendOf(rat(rng.int(2, 12)), b), b, story: null }
    }
    case 'decimal': {
      const b = rng.chance(0.7) ? { m: rng.int(2, 9), p: 1 } : { m: rng.int(2, 9), p: 2 }
      const q = randomDec(rng, rng.int(1, 2), 0, 10)
      return { form: 'bare', a: dividendOf(decValue(q), b), b, story: null }
    }
    case 'story': {
      const story = rng.pick(['cups', 'ribbon', 'price'] as const)
      if (story === 'cups') {
        const b = rng.pick([
          { m: 2, p: 1 },
          { m: 25, p: 2 },
          { m: 3, p: 1 },
          { m: 5, p: 1 },
        ])
        return { form: 'story', a: dividendOf(rat(rng.int(4, 20)), b), b, story }
      }
      if (story === 'ribbon') {
        const b = randomDec(rng, 1, 0, 2)
        return { form: 'story', a: dividendOf(rat(rng.int(3, 12)), b), b, story }
      }
      const b = rng.pick([
        { m: 5, p: 1 },
        { m: 15, p: 1 },
        { m: 25, p: 1 },
        { m: 75, p: 1 },
      ])
      // Fr. 1.50 to Fr. 5.00 per 100 g in steps of 10 Rp., so the price is in 5 Rp.
      const q = rat(rng.int(15, 50), 10)
      const a = dividendOf(q, b)
      return { form: 'story', a: { m: a.m * ten(2 - a.p), p: 2 }, b, story }
    }
  }
}

const FALLBACK: Readonly<Record<DecDivStage, DecDivData>> = {
  fit: { form: 'fit', a: { m: 3, p: 0 }, b: { m: 5, p: 1 }, story: null },
  whole: { form: 'bare', a: { m: 48, p: 1 }, b: { m: 6, p: 1 }, story: null },
  decimal: { form: 'bare', a: { m: 36, p: 2 }, b: { m: 8, p: 1 }, story: null },
  story: { form: 'story', a: { m: 48, p: 1 }, b: { m: 6, p: 1 }, story: 'ribbon' },
}

// Mistakes ---------------------------------------------------------------------------------

function bugsOf(d: DecDivData): BugDef[] {
  const a = decValue(d.a)
  const oneSide = R.div(a, rat(d.b.m))
  const asMul = R.div(rat(d.a.m, d.b.m), rat(ten(d.a.p + d.b.p)))
  return distinctBugs(numberValue(decDivResult(d)), [
    terminates(oneSide)
      ? { tag: 'dec.div.one-side-expanded', answer: numberValue(oneSide) }
      : undefined,
    { tag: 'dec.div.makes-smaller', answer: numberValue(R.mul(a, decValue(d.b))) },
    terminates(asMul) ? { tag: 'dec.div.places-as-mul', answer: numberValue(asMul) } : undefined,
  ])
}

// Texts -------------------------------------------------------------------------------------

const quotientExpr = (d: DecDivData) => divided(numOf(d.a), numOf(d.b))

/** Jumps of b from 0 to a: how often b fits (3 : 0.5 = 6). */
export function fitLine(d: DecDivData): NumberLineScene {
  const a = R.toNumber(decValue(d.a))
  const b = R.toNumber(decValue(d.b))
  const count = Math.round(a / b)
  return {
    type: 'number-line',
    min: 0,
    max: Math.max(1, Math.ceil(a)),
    tick: b,
    labelEvery: Math.round(1 / b),
    marks: [{ at: a, tone: 'a' }],
    jumps: Array.from({ length: count }, (_, i) => ({
      from: Number((i * b).toFixed(2)),
      to: Number(((i + 1) * b).toFixed(2)),
    })),
  }
}

/** The amount of a story in its unit. */
function amount(t: Toolkit, d: DecDivData, v: Rational): Said {
  const u = d.story ? STORY_UNITS[d.story] : undefined
  if (u === 'chf') return money(t, v)
  if (u) return qty(t, v, u)
  return { text: t.math(E.num(v)), spoken: t.speak(v) }
}

/** The step a : b = a' : B with the inner division opened into dec.div.whole or num.div1.semi. */
function innerStep(t: Toolkit, d: DecDivData): Step {
  const a2 = expandedA(d)
  const q = decDivResult(d)
  const said = t.say('dec.div.step.inner', { eq: E.eq(divided(numOf(a2), n(d.b.m)), E.num(q)) })
  if (a2.p === 0) return wholeQuotient(said, a2.m, d.b.m)
  if (d.b.m >= 2 && d.b.m <= 25) {
    const data: DivWholeData = { form: 'bare', a: a2, n: d.b.m }
    return {
      ...said,
      uses: 'dec.div.whole',
      sub: { skill: 'dec.div.whole', generator: 'dec.div.whole.basic', data },
    }
  }
  return said
}

/** "250 g" for the price story: b hundreds of grams. */
const grams = (d: DecDivData) => R.toNumber(R.mul(decValue(d.b), rat(100)))

export const decDivGenerator = defineGenerator({
  id: 'dec.div.basic',
  skill: 'dec.div',
  levels: LEVELS,
  generate(level, rng): DecDivData {
    for (let i = 0; i < 200; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length === 0) return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer(d) {
    const value = decDivResult(d)
    return { kind: 'number', value, ...(d.story === 'price' ? moneyPlaces(value) : {}) }
  },
  bugs: bugsOf,
  render(d, t) {
    switch (d.form) {
      case 'fit':
        return {
          ...t.say('dec.div.prompt.fit', { expr: quotientExpr(d), a: numOf(d.a), b: numOf(d.b) }),
          input: numberInput(),
        }
      case 'bare':
        return { ...t.say('common.calculate', { expr: quotientExpr(d) }), input: numberInput() }
      case 'story': {
        const story = d.story ?? 'ribbon'
        if (story === 'price') {
          return {
            ...t.say('dec.div.prompt.price', { g: grams(d), price: money(t, decValue(d.a)) }),
            input: moneyInput(t),
          }
        }
        return {
          ...t.say('dec.div.prompt.story', {
            story,
            a: amount(t, d, decValue(d.a)),
            b: amount(t, d, decValue(d.b)),
          }),
          input: numberInput(),
        }
      }
    }
  },
  explain(d, t) {
    const steps: Step[] = []
    const q = decDivResult(d)
    if (d.form === 'fit') {
      const k = Math.round(1 / R.toNumber(decValue(d.b)))
      steps.push({
        ...t.say('dec.div.step.fit', { expr: quotientExpr(d), a: numOf(d.a), b: numOf(d.b) }),
        scene: fitLine(d),
      })
      steps.push(
        t.say('dec.div.step.per-one', {
          b: numOf(d.b),
          k,
          a: numOf(d.a),
          eq: E.eq(times(numOf(d.a), n(k)), E.num(q)),
        }),
      )
      steps.push(t.say('common.result', { result: E.eq(quotientExpr(d), E.num(q)) }))
      return steps
    }
    if (d.story === 'price') {
      steps.push(t.say('dec.div.step.price', { g: grams(d), b: numOf(d.b), expr: quotientExpr(d) }))
    } else if (d.form === 'story') {
      steps.push(
        t.say('dec.div.step.story', {
          a: amount(t, d, decValue(d.a)),
          b: amount(t, d, decValue(d.b)),
          expr: quotientExpr(d),
        }),
      )
    }
    steps.push(
      t.say('dec.div.step.expand', {
        f: factorOf(d),
        eq: E.eq(quotientExpr(d), divided(numOf(expandedA(d)), n(d.b.m))),
      }),
    )
    steps.push(innerStep(t, d))
    steps.push(t.say('dec.div.step.check', { eq: E.eq(times(E.num(q), numOf(d.b)), numOf(d.a)) }))
    if (d.form === 'story') {
      steps.push(
        d.story === 'price'
          ? t.say('dec.div.step.price-result', { price: money(t, q) })
          : t.say('dec.div.step.story-result', { story: d.story ?? 'ribbon', q: E.num(q) }),
      )
    } else {
      steps.push(t.say('common.result', { result: E.eq(quotientExpr(d), E.num(q)) }))
    }
    return steps
  },
  hints(d, t) {
    switch (d.form) {
      case 'fit':
        return [
          t.say('dec.div.hint.fit', { a: numOf(d.a), b: numOf(d.b) }),
          t.say('dec.div.hint.more'),
        ]
      case 'story':
        return [
          d.story === 'price'
            ? t.say('dec.div.hint.price', { g: grams(d), b: numOf(d.b) })
            : t.say('dec.div.hint.story'),
          t.say('dec.div.hint.expand'),
        ]
      default:
        return [
          t.say('dec.div.hint.expand'),
          t.say('dec.div.hint.check', { a: numOf(d.a), b: numOf(d.b) }),
        ]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'dec.div.one-side-expanded':
        return t.say('dec.div.feedback.one-side-expanded', {
          f: factorOf(d),
          a: numOf(d.a),
          eq: E.eq(quotientExpr(d), divided(numOf(expandedA(d)), n(d.b.m))),
        })
      case 'dec.div.makes-smaller':
        return t.say(
          R.compare(decValue(d.b), rat(1)) < 0
            ? 'dec.div.feedback.makes-smaller'
            : 'dec.div.feedback.multiplied',
          { expr: quotientExpr(d), a: numOf(d.a), b: numOf(d.b) },
        )
      case 'dec.div.places-as-mul': {
        const wrong = R.div(rat(d.a.m, d.b.m), rat(ten(d.a.p + d.b.p)))
        return t.say('dec.div.feedback.places-as-mul', {
          check: E.eq(times(E.num(wrong), numOf(d.b)), E.num(R.mul(wrong, decValue(d.b)))),
          a: numOf(d.a),
        })
      }
      default:
        return undefined
    }
  },
})
