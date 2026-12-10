/**
 * A fraction of an amount (`frac.of-quantity`, theory.md section 3): L1 a unit fraction of a
 * number; L2 a fraction of a number or an amount; L3 with units (3/4 h in minutes); L4 word
 * problems; L5 from the part to the whole (extended).
 */
import { E, gcd, rat, toRappen, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  pickPerson,
  type FractionBarsScene,
  type LevelDef,
  type Person,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, fracExpr, numberValue } from '../../src/lib.ts'
import { coprime, factStep } from './common.ts'

export type OfKind = 'bare' | 'convert' | 'pocket' | 'class' | 'hike' | 'cake' | 'marbles' | 'whole'

/**
 * a/b of an amount. `whole` is the whole in the asked unit (60 for "3/4 h in
 * minutes"); `kind` 'whole' gives the part and asks for the whole (extended).
 * `unit`: 'none' or 'chf' for bare items and the whole, the conversion for
 * 'convert' ('h', 'km', 'm', 'l-dl', 'l-ml', 'kg'), the story's unit otherwise.
 */
export interface OfQuantityData {
  readonly kind: OfKind
  readonly unit: string
  readonly a: number
  readonly b: number
  readonly whole: number
  readonly person: Person | null
}

type OfStage = 'unit' | 'amount' | 'convert' | 'story' | 'whole'

interface OfLevel extends LevelDef {
  readonly stage: OfStage
}

const OF_LEVELS: readonly OfLevel[] = [
  {
    b: -1,
    stage: 'unit',
    names: localized(
      'Stammbruch einer Zahl',
      'Fraction unitaire d’un nombre',
      'Frazione unitaria di un numero',
      'Unit fraction of a number',
      'Fracziun unitara d’in dumber',
    ),
  },
  {
    b: -0.4,
    stage: 'amount',
    names: localized(
      'Bruchteil einer Zahl oder eines Betrags',
      'Fraction d’un nombre ou d’un montant',
      'Frazione di un numero o di un importo',
      'Fraction of a number or an amount',
      'Fracziun d’in dumber u d’ina summa',
    ),
  },
  {
    b: 0.3,
    stage: 'convert',
    names: localized(
      'Mit Masseinheiten: 3/4 h in Minuten',
      'Avec des unités : 3/4 h en minutes',
      'Con le unità di misura: 3/4 h in minuti',
      'With units: 3/4 h in minutes',
      'Cun unitads da mesira: 3/4 h en minutas',
    ),
  },
  {
    b: 0.9,
    stage: 'story',
    names: localized('Textaufgaben', 'Problèmes', 'Problemi', 'Word problems', 'Problems cun text'),
  },
  {
    b: 1.5,
    stage: 'whole',
    extended: true,
    names: localized(
      'Vom Teil zum Ganzen',
      'De la partie au tout',
      'Dalla parte all’intero',
      'From the part to the whole',
      'Da la part a l’entir',
    ),
  },
]

const CONVERSIONS: Readonly<
  Record<
    string,
    {
      readonly whole: number
      readonly from: string
      readonly to: string
      readonly dens: readonly number[]
    }
  >
> = {
  h: { whole: 60, from: 'h', to: 'min', dens: [2, 3, 4, 5, 6, 10] },
  km: { whole: 1000, from: 'km', to: 'm', dens: [2, 4, 5, 8, 10] },
  m: { whole: 100, from: 'm', to: 'cm', dens: [2, 4, 5, 10] },
  'l-dl': { whole: 10, from: 'l', to: 'dl', dens: [2, 5] },
  'l-ml': { whole: 1000, from: 'l', to: 'ml', dens: [2, 4, 5, 8, 10] },
  kg: { whole: 1000, from: 'kg', to: 'g', dens: [2, 4, 5, 8, 10] },
}

const STORIES: Readonly<
  Record<string, { readonly unit: string; readonly wholes: readonly number[] }>
> = {
  pocket: { unit: 'chf', wholes: [12, 20, 24, 30, 40, 60] },
  class: { unit: 'children', wholes: [20, 24] },
  hike: { unit: 'km', wholes: [6, 8, 9, 10, 12, 15] },
  cake: { unit: 'pieces', wholes: [8, 12, 16, 24] },
  marbles: { unit: 'marbles', wholes: [12, 18, 20, 24, 30, 36, 40] },
}

const OF_DENS = [2, 3, 4, 5, 6, 8, 10]

/** SI symbols after the answer box; money and counts come from the messages. */
const SYMBOL: Readonly<Record<string, string>> = {
  min: 'min',
  m: 'm',
  cm: 'cm',
  dl: 'dl',
  ml: 'ml',
  g: 'g',
  km: 'km',
}

/** The asked unit of the answer (what the part is measured in). */
function answerUnit(d: OfQuantityData): string {
  if (d.kind === 'convert') return CONVERSIONS[d.unit]!.to
  return STORIES[d.kind]?.unit ?? d.unit
}

const shareOf = (d: OfQuantityData) => d.whole / d.b
const partOf = (d: OfQuantityData) => shareOf(d) * d.a

/** An amount with its unit, e.g. "20 Franken", "45 min". */
const amount = (t: Toolkit, v: number, u: string): Said =>
  u === 'chf' ? t.money(toRappen(v)) : t.say('frac.of-quantity.q', { u, v })

/** A numerator for a/b: proper, without a common divisor with b. */
function numeratorFor(rng: Rng, b: number, atLeastTwo: boolean): number {
  const options = coprime(b).filter((a) => !atLeastTwo || a >= 2)
  return rng.pick(options.length > 0 ? options : coprime(b))
}

function ofItem(rng: Rng, stage: OfStage): OfQuantityData {
  if (stage === 'unit' || stage === 'amount' || stage === 'whole') {
    const b = rng.pick(stage === 'unit' ? OF_DENS : OF_DENS.filter((x) => x > 2))
    const share =
      stage === 'amount' && [2, 4, 5, 10].includes(b) && rng.chance(0.2) ? 100 / b : rng.int(2, 10)
    const a = stage === 'unit' ? 1 : numeratorFor(rng, b, true)
    const unit = rng.chance(0.5) ? 'chf' : 'none'
    return {
      kind: stage === 'whole' ? 'whole' : 'bare',
      unit,
      a,
      b,
      whole: b * share,
      person: null,
    }
  }
  if (stage === 'convert') {
    const unit = rng.pick(Object.keys(CONVERSIONS))
    const c = CONVERSIONS[unit]!
    const b = rng.pick(c.dens)
    return {
      kind: 'convert',
      unit,
      a: numeratorFor(rng, b, false),
      b,
      whole: c.whole,
      person: null,
    }
  }
  const kind = rng.pick(Object.keys(STORIES)) as OfKind
  const story = STORIES[kind]!
  const whole = rng.pick(story.wholes)
  const b = rng.pick(OF_DENS.filter((x) => whole % x === 0 && whole / x >= 2))
  return {
    kind,
    unit: story.unit,
    a: numeratorFor(rng, b, true),
    b,
    whole,
    person: pickPerson(rng),
  }
}

const STAGE_OF_KIND: Readonly<Record<OfKind, OfStage>> = {
  bare: 'amount',
  convert: 'convert',
  pocket: 'story',
  class: 'story',
  hike: 'story',
  cake: 'story',
  marbles: 'story',
  whole: 'whole',
}

/** The bar of the Streckenmodell: b parts, a shaded, the whole as label. */
function amountBar(t: Toolkit, d: OfQuantityData, label: string): FractionBarsScene {
  return { type: 'fraction-bars', bars: [{ parts: d.b, shaded: d.a, label }] }
}

const wholeLabel = (t: Toolkit, d: OfQuantityData) =>
  d.unit === 'chf' ? t.money(toRappen(d.whole)).text : t.num(d.whole)

export const ofQuantityGenerator = defineGenerator({
  id: 'frac.of-quantity.basic',
  skill: 'frac.of-quantity',
  levels: OF_LEVELS,
  generate: (level, rng): OfQuantityData => ofItem(rng, level.stage),
  check(d, level) {
    const problems: string[] = []
    const stage = d.kind === 'bare' && d.a === 1 ? 'unit' : STAGE_OF_KIND[d.kind]
    if (stage !== level.stage)
      problems.push(`a ${d.kind} item with a = ${d.a} is not stage ${level.stage}`)
    if (d.whole % d.b !== 0 || d.whole / d.b < 2) problems.push('the whole must be a multiple of b')
    if (d.a < 1 || d.a >= d.b || gcd(d.a, d.b) !== 1)
      problems.push('a/b must be proper and reduced')
    if (d.kind === 'convert') {
      const c = CONVERSIONS[d.unit]
      if (!c || c.whole !== d.whole || !c.dens.includes(d.b)) problems.push('unknown conversion')
    }
    const story = STORIES[d.kind]
    if (story && !story.wholes.includes(d.whole)) problems.push('whole not in the story')
    if ((story !== undefined) !== (d.person !== null)) problems.push('stories have a person')
    return problems
  },
  answer: (d) => ({ kind: 'number', value: rat(d.kind === 'whole' ? d.whole : partOf(d)) }),
  bugs(d) {
    const share = shareOf(d)
    if (d.kind === 'whole') {
      return distinctBugs(numberValue(d.whole), [
        d.a >= 2 ? { tag: 'frac.of-quantity.divide-only', answer: numberValue(share) } : undefined,
      ])
    }
    const hour = d.kind === 'convert' && d.unit === 'h' && (100 * d.a) % d.b === 0
    return distinctBugs(numberValue(partOf(d)), [
      d.a >= 2 ? { tag: 'frac.of-quantity.divide-only', answer: numberValue(share) } : undefined,
      d.a >= 2 && d.whole % d.a === 0
        ? { tag: 'frac.of-quantity.roles-swapped', answer: numberValue((d.whole / d.a) * d.b) }
        : undefined,
      hour
        ? { tag: 'frac.of-quantity.hour-as-100', answer: numberValue((100 * d.a) / d.b) }
        : undefined,
    ])
  },
  render(d, t) {
    const f = fracExpr(d.a, d.b)
    const u = answerUnit(d)
    const after =
      u === 'chf'
        ? { unit: { text: t.unit('fr').text, before: true } }
        : SYMBOL[u]
          ? { after: SYMBOL[u] }
          : {}
    if (d.kind === 'convert') {
      const c = CONVERSIONS[d.unit]!
      return {
        ...t.say('frac.of-quantity.prompt.convert', {
          qf: t.say('frac.of-quantity.qf', { u: c.from, f }),
          to: c.to,
        }),
        input: { kind: 'number', ...after },
      }
    }
    if (d.kind === 'whole') {
      return {
        ...t.say(
          d.unit === 'chf'
            ? 'frac.of-quantity.prompt.whole-chf'
            : 'frac.of-quantity.prompt.whole-none',
          {
            f,
            part: amount(t, partOf(d), d.unit),
          },
        ),
        scenes: [amountBar(t, d, '?')],
        input: { kind: 'number', ...after },
      }
    }
    if (d.kind === 'bare') {
      return {
        ...t.say('frac.of-quantity.prompt.bare', { f, whole: amount(t, d.whole, d.unit) }),
        scenes: [amountBar(t, d, wholeLabel(t, d))],
        input: { kind: 'number', ...after },
      }
    }
    return {
      ...t.say(`frac.of-quantity.prompt.${d.kind}`, {
        name: d.person!.name,
        gender: d.person!.gender,
        f,
        whole: amount(t, d.whole, d.unit),
      }),
      input: { kind: 'number', ...after },
    }
  },
  explain(d, t) {
    const f = fracExpr(d.a, d.b)
    const share = shareOf(d)
    const part = partOf(d)
    const u = answerUnit(d)
    const steps: Step[] = []
    if (d.kind === 'whole') {
      steps.push(
        {
          ...factStep(
            t.say('frac.of-quantity.step.part-share', {
              f,
              a: d.a,
              eq: E.eq(E.divide(E.num(part), E.num(d.a)), E.num(share)),
            }),
            'num.div.facts',
            { a: share, b: d.a, missing: 'a' },
          ),
          scene: amountBar(t, d, '?'),
        },
        factStep(
          t.say('frac.of-quantity.step.whole-times', {
            b: d.b,
            eq: E.eq(E.mul(E.num(d.b), E.num(share)), E.num(d.whole)),
          }),
          'num.mul.facts',
          { a: d.b, b: share, missing: 'none' },
        ),
        t.say('frac.of-quantity.step.whole-result', { whole: amount(t, d.whole, d.unit) }),
      )
      return steps
    }
    const whole = amount(t, d.whole, u)
    if (d.kind === 'convert') {
      const c = CONVERSIONS[d.unit]!
      steps.push(t.say('frac.of-quantity.step.unit', { one: amount(t, 1, c.from), whole }))
    }
    const shareStep = factStep(
      t.say('frac.of-quantity.step.share', {
        whole,
        b: d.b,
        u: fracExpr(1, d.b),
        eq: E.eq(E.divide(E.num(d.whole), E.num(d.b)), E.num(share)),
      }),
      'num.div.facts',
      { a: share, b: d.b, missing: 'a' },
    )
    const label = d.kind === 'convert' ? amount(t, d.whole, u).text : wholeLabel(t, d)
    steps.push(
      d.kind === 'bare' || d.kind === 'convert'
        ? { ...shareStep, scene: amountBar(t, d, label) }
        : shareStep,
    )
    if (d.a >= 2) {
      steps.push(
        factStep(
          t.say('frac.of-quantity.step.times', {
            f,
            a: d.a,
            eq: E.eq(E.mul(E.num(d.a), E.num(share)), E.num(part)),
          }),
          'num.mul.facts',
          { a: d.a, b: share, missing: 'none' },
        ),
      )
    }
    if (d.kind === 'convert') {
      const c = CONVERSIONS[d.unit]!
      steps.push(
        t.say('frac.of-quantity.step.convert', {
          lhs: t.say('frac.of-quantity.qf', { u: c.from, f }),
          rhs: amount(t, part, u),
        }),
      )
      return steps
    }
    steps.push(t.say('frac.of-quantity.step.result', { f, whole, part: amount(t, part, u) }))
    if (d.a >= 2)
      steps.push(t.say('frac.of-quantity.step.check', { whole, part: amount(t, part, u) }))
    return steps
  },
  hints(d, t) {
    const u = answerUnit(d)
    if (d.kind === 'whole')
      return [
        t.say('frac.of-quantity.hint.part-share', { f: fracExpr(d.a, d.b), a: d.a }),
        t.say('frac.of-quantity.hint.whole', { b: d.b }),
      ]
    const whole = amount(t, d.whole, u)
    const hints: Said[] = []
    if (d.kind === 'convert') {
      const c = CONVERSIONS[d.unit]!
      hints.push(t.say('frac.of-quantity.hint.unit', { one: amount(t, 1, c.from), whole }))
    }
    hints.push(t.say('frac.of-quantity.hint.share', { whole, b: d.b }))
    hints.push(
      d.a >= 2
        ? t.say('frac.of-quantity.hint.times', { share: amount(t, shareOf(d), u), a: d.a })
        : t.say('frac.of-quantity.hint.which', { expr: E.divide(E.num(d.whole), E.num(d.b)) }),
    )
    return hints
  },
  feedback(tag, d, t) {
    const u = fracExpr(1, d.b)
    if (tag === 'frac.of-quantity.divide-only')
      return d.kind === 'whole'
        ? t.say('frac.of-quantity.feedback.divide-only-whole', { u, b: d.b })
        : t.say('frac.of-quantity.feedback.divide-only', { u, a: d.a })
    if (tag === 'frac.of-quantity.roles-swapped')
      return t.say('frac.of-quantity.feedback.roles-swapped', {
        f: fracExpr(d.a, d.b),
        whole: amount(t, d.whole, answerUnit(d)),
      })
    if (tag === 'frac.of-quantity.hour-as-100')
      return t.say('frac.of-quantity.feedback.hour-as-100')
    return undefined
  },
})
