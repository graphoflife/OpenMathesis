/**
 * Area units (`qty.area.units`): neighbouring units and the 10 × 10 grid; two steps; mixed amounts
 * (3 m² 5 dm²) into one unit; decimals and "which is larger?"; km² and mm².
 */
import { E, R, rat, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  type AreaUnit,
  convert,
  convertSteps,
  factorOf,
  gridScene,
  isDown,
  lengthFactor,
  mixedSay,
  placesOf,
  pow10,
  qtySay,
  reasonSteps,
  scale,
  T,
  type Unit,
  unitSay,
  unitTable,
  unitText,
} from './units.ts'
import {
  convertPrompt,
  decimal,
  directionHint,
  fromAnswer,
  hasPair,
  oriented,
  type Pair,
  plainSteps,
} from './common.ts'

export interface AreaConvert {
  readonly form: 'convert'
  readonly v: Rational
  readonly from: AreaUnit
  readonly to: AreaUnit
}

/** n squares of 1 `big` on squared paper of `small` squares. */
export interface AreaGrid {
  readonly form: 'grid'
  readonly n: number
  readonly big: AreaUnit
  readonly small: AreaUnit
}

/** a big b small into one unit. */
export interface AreaMixed {
  readonly form: 'mixed'
  readonly a: number
  readonly b: number
  readonly big: AreaUnit
  readonly small: AreaUnit
  readonly to: 'big' | 'small'
}

/** Which is larger: v big or w small? `first` is the option shown first (0: v big). */
export interface AreaCompare {
  readonly form: 'compare'
  readonly v: Rational
  readonly big: AreaUnit
  readonly w: number
  readonly small: AreaUnit
  readonly first: 0 | 1
}

export type AreaData = AreaConvert | AreaGrid | AreaMixed | AreaCompare

interface AreaLevel extends LevelDef {
  readonly stage: 0 | 1 | 2 | 3 | 4
}

const NEIGHBOURS: readonly Pair<AreaUnit>[] = [
  ['m2', 'dm2'],
  ['dm2', 'cm2'],
]
const AREA_PAIRS: Readonly<Record<AreaLevel['stage'], readonly Pair<AreaUnit>[]>> = {
  0: NEIGHBOURS,
  1: [...NEIGHBOURS, ['m2', 'cm2']],
  2: NEIGHBOURS,
  3: [...NEIGHBOURS, ['m2', 'cm2']],
  4: [
    ['km2', 'm2'],
    ['cm2', 'mm2'],
    ['dm2', 'mm2'],
    ['m2', 'mm2'],
  ],
}

const AREA_LEVELS: readonly AreaLevel[] = [
  {
    b: -1.2,
    stage: 0,
    names: localized(
      'Nachbareinheiten, ganze Zahlen',
      'Unités voisines, nombres entiers',
      'Unità vicine, numeri interi',
      'Neighbouring units, whole numbers',
      'Unitads vischinas, dumbers entirs',
    ),
  },
  {
    b: -0.5,
    stage: 1,
    names: localized(
      'Zwei Schritte: m² und cm²',
      'Deux pas : m² et cm²',
      'Due passi: m² e cm²',
      'Two steps: m² and cm²',
      'Dus pass: m² e cm²',
    ),
  },
  {
    b: 0.2,
    stage: 2,
    names: localized(
      'Gemischte Angaben: 3 m² 5 dm²',
      'Grandeurs composées : 3 m² 5 dm²',
      'Grandezze composte: 3 m² 5 dm²',
      'Mixed amounts: 3 m² 5 dm²',
      'Indicaziuns maschadas: 3 m² 5 dm²',
    ),
  },
  {
    b: 0.8,
    stage: 3,
    names: localized(
      'Dezimalzahlen und vergleichen',
      'Nombres décimaux et comparer',
      'Numeri decimali e confrontare',
      'Decimals and comparing',
      'Dumbers decimals e cumparegliar',
    ),
  },
  {
    b: 1.3,
    stage: 4,
    names: localized(
      'Mit km² und mm²',
      'Avec km² et mm²',
      'Con km² e mm²',
      'With km² and mm²',
      'Cun km² e mm²',
    ),
  },
]

function areaConvert(rng: Rng, stage: AreaLevel['stage']): AreaConvert {
  const pairs = AREA_PAIRS[stage]
  switch (stage) {
    case 0:
    case 1: {
      const two = stage === 1 && rng.chance(0.6)
      const { from, to } = two ? oriented(rng, [['m2', 'cm2'] as const]) : oriented(rng, NEIGHBOURS)
      const n = two ? rng.int(1, 30) : stage === 0 ? rng.int(1, 50) : rng.int(11, 300)
      const down = isDown(from, to)
      return { form: 'convert', from, to, v: down ? rat(n) : fromAnswer(rat(n), from, to) }
    }
    case 3: {
      const { from, to } = oriented(rng, pairs)
      const p = rng.int(1, 2)
      const d = rng.chance(0.25) ? decimal(rng, 0, p) : decimal(rng, 19, p, 1)
      return { form: 'convert', from, to, v: isDown(from, to) ? d : fromAnswer(d, from, to) }
    }
    default: {
      const { from, to } = oriented(rng, pairs)
      const n = rng.chance(0.6) ? rat(rng.int(1, 20)) : decimal(rng, 9, 1)
      return { form: 'convert', from, to, v: isDown(from, to) ? n : fromAnswer(n, from, to) }
    }
  }
}

function areaCompare(rng: Rng): AreaCompare {
  const [big, small] = rng.pick(NEIGHBOURS)
  let m = rng.int(11, 99)
  if (m % 10 === 0) m += 1
  const v = rat(m, 10)
  const exact = m * 10
  const roll = rng.next()
  // Between the length-factor value and the true value: the length factor picks the wrong one.
  const w =
    roll < 0.5 ? rng.int(m + 1, exact - 1) : roll < 0.85 ? exact + 10 * rng.int(1, 20) : exact
  return { form: 'compare', v, big, w, small, first: rng.chance(0.5) ? 0 : 1 }
}

/** Index of the correct option: the larger amount, or 2 for "the same". */
function compareCorrect(d: AreaCompare): number {
  const c = R.compare(convert(d.v, d.big, d.small), rat(d.w))
  if (c === 0) return 2
  const bigIndex = d.first === 0 ? 0 : 1
  return c > 0 ? bigIndex : 1 - bigIndex
}

/** The choice of someone who converts with the length factor 10. */
function compareLengthFactor(d: AreaCompare): number {
  const c = R.compare(R.mul(d.v, rat(10)), rat(d.w))
  if (c === 0) return 2
  const bigIndex = d.first === 0 ? 0 : 1
  return c > 0 ? bigIndex : 1 - bigIndex
}

const mixedTotal = (d: AreaMixed): number => d.a * factorOf(d.big, d.small) + d.b
const mixedAnswer = (d: AreaMixed): Rational =>
  d.to === 'small' ? rat(mixedTotal(d)) : convert(rat(mixedTotal(d)), d.small, d.big)

function areaAnswer(d: AreaData): Rational {
  switch (d.form) {
    case 'convert':
      return convert(d.v, d.from, d.to)
    case 'grid':
      return rat(d.n * factorOf(d.big, d.small))
    case 'mixed':
      return mixedAnswer(d)
    case 'compare':
      return rat(compareCorrect(d))
  }
}

/** Bugs of a conversion v from → to (theory.md section 6, area rules). */
function areaConvertBugs(v: Rational, from: Unit, to: Unit, prefix: string) {
  const F = factorOf(from, to)
  const down = isDown(from, to)
  const p = placesOf(v)
  const zeros = Math.log10(F)
  const whole = R.floor(v)
  const digits = R.toNumber(R.mul(R.sub(v, rat(whole)), rat(pow10(p))))
  return [
    { tag: `${prefix}.length-factor`, answer: numberValue(scale(v, lengthFactor(from, to), down)) },
    { tag: `${prefix}.wrong-direction`, answer: numberValue(scale(v, F, !down)) },
    down && p > 0 && p < zeros
      ? { tag: `${prefix}.digits-as-unit`, answer: numberValue(whole * F + digits) }
      : undefined,
  ]
}

function mixedSteps(t: Toolkit, d: AreaMixed): Step[] {
  const F = factorOf(d.big, d.small)
  const total = mixedTotal(d)
  const shown = mixedSay(t, d.a, d.big, d.b, d.small)
  const scene = unitTable(t, d.big, d.small, total)
  const steps: Step[] = [...reasonSteps(t, d.big, d.small)]
  if (d.to === 'small') {
    steps.push({
      ...t.say(`${T}.step.mixed-big`, {
        q: qtySay(t, d.a, d.big),
        to: unitSay(t, d.small),
        eq: E.eq(E.mul(E.num(d.a), E.num(F)), E.num(d.a * F)),
      }),
      ...(scene ? { scene } : {}),
    })
    steps.push(
      t.say(`${T}.step.mixed-add`, {
        q: qtySay(t, d.b, d.small),
        eq: E.eq(E.add(E.num(d.a * F), E.num(d.b)), E.num(total)),
      }),
    )
  } else {
    const part = rat(d.b, F)
    steps.push({
      ...t.say(`${T}.step.mixed-small`, {
        q: qtySay(t, d.b, d.small),
        r: qtySay(t, part, d.big),
        eq: E.eq(E.divide(E.num(d.b), E.num(F)), E.num(part)),
      }),
      ...(scene ? { scene } : {}),
    })
    steps.push(
      t.say(`${T}.step.mixed-add`, {
        q: qtySay(t, d.a, d.big),
        eq: E.eq(E.add(E.num(d.a), E.num(part)), E.num(mixedAnswer(d))),
      }),
    )
  }
  const to = d.to === 'small' ? d.small : d.big
  steps.push(t.say(`${T}.result`, { q: shown, r: qtySay(t, mixedAnswer(d), to) }))
  return steps
}

function compareOptions(t: Toolkit, d: AreaCompare): string[] {
  const x = qtySay(t, d.v, d.big).text
  const y = qtySay(t, d.w, d.small).text
  return [...(d.first === 0 ? [x, y] : [y, x]), t.msg(`${T}.option.same`)]
}

export const qtyAreaUnitsGenerator = defineGenerator<AreaData, AreaLevel>({
  id: 'qty.area.units.basic',
  skill: 'qty.area.units',
  levels: AREA_LEVELS,
  generate(level, rng): AreaData {
    switch (level.stage) {
      case 0: {
        if (rng.chance(0.2)) {
          const [big, small] = rng.pick(NEIGHBOURS)
          return { form: 'grid', n: rng.int(1, 3), big, small }
        }
        return areaConvert(rng, 0)
      }
      case 2: {
        const [big, small] = rng.pick(NEIGHBOURS)
        const b = rng.chance(0.4) ? rng.int(1, 9) : rng.int(11, 99)
        return {
          form: 'mixed',
          a: rng.int(1, 20),
          b: b % 10 === 0 ? b + 1 : b,
          big,
          small,
          to: rng.chance(0.7) ? 'small' : 'big',
        }
      }
      case 3:
        return rng.chance(0.25) ? areaCompare(rng) : areaConvert(rng, 3)
      default:
        return areaConvert(rng, level.stage)
    }
  },
  check(d, level) {
    const problems: string[] = []
    const answer = areaAnswer(d)
    switch (d.form) {
      case 'grid':
        if (level.stage !== 0) problems.push('the grid only on the first level')
        if (d.n < 1 || d.n > 3) problems.push('one to three squares')
        if (!hasPair(NEIGHBOURS, d.big, d.small)) problems.push('neighbouring units only')
        break
      case 'mixed':
        if (level.stage !== 2) problems.push('mixed amounts only on the third level')
        if (d.b < 1 || d.b > 99 || d.b % 10 === 0) problems.push('second part 1 to 99, not a ten')
        if (!hasPair(NEIGHBOURS, d.big, d.small)) problems.push('neighbouring units only')
        break
      case 'compare':
        if (level.stage !== 3) problems.push('comparing only on the fourth level')
        if (!hasPair(NEIGHBOURS, d.big, d.small)) problems.push('neighbouring units only')
        break
      case 'convert':
        if (!hasPair(AREA_PAIRS[level.stage], d.from, d.to))
          problems.push('unit pair not in the level')
        if (level.stage <= 1 && !(R.isInteger(d.v) && R.isInteger(answer)))
          problems.push('whole numbers only')
        if (level.stage === 3 && placesOf(d.v) === 0 && placesOf(answer) === 0)
          problems.push('a decimal is expected')
        if (placesOf(d.v) > 6 || placesOf(answer) > 6) problems.push('too many places')
        break
    }
    if (d.form !== 'compare' && R.sign(answer) <= 0) problems.push('the answer must be positive')
    return problems
  },
  answer(d) {
    if (d.form === 'compare') return { kind: 'choice', count: 3, correct: compareCorrect(d) }
    return { kind: 'number', value: areaAnswer(d) }
  },
  bugs(d) {
    const P = 'qty.area.units'
    switch (d.form) {
      case 'convert':
        return distinctBugs(numberValue(areaAnswer(d)), areaConvertBugs(d.v, d.from, d.to, P))
      case 'grid':
        return distinctBugs(numberValue(areaAnswer(d)), [
          { tag: `${P}.length-factor`, answer: numberValue(d.n * 10) },
        ])
      case 'mixed': {
        const correct = numberValue(mixedAnswer(d))
        if (d.to === 'small') {
          return distinctBugs(correct, [
            { tag: `${P}.mixed-joined`, answer: numberValue(Number(`${d.a}${d.b}`)) },
            { tag: `${P}.length-factor`, answer: numberValue(d.a * 10 + d.b) },
          ])
        }
        return distinctBugs(correct, [
          d.b < 10
            ? { tag: `${P}.zero-dropped`, answer: numberValue(R.add(rat(d.a), rat(d.b, 10))) }
            : undefined,
        ])
      }
      case 'compare': {
        const wrong = compareLengthFactor(d)
        return wrong === compareCorrect(d)
          ? []
          : [{ tag: `${P}.length-factor`, answer: { kind: 'choice', index: wrong } }]
      }
    }
  },
  render(d, t) {
    const P = 'qty.area.units'
    switch (d.form) {
      case 'convert':
        return convertPrompt(t, `${T}.prompt`, qtySay(t, d.v, d.from), d.to)
      case 'grid':
        return {
          ...t.say(`${T}.prompt.grid`, {
            q: qtySay(t, d.n, d.big),
            to: unitSay(t, d.small),
            big: unitSay(t, d.big, 1),
            small: unitSay(t, d.small, 1),
          }),
          scenes: [gridScene(t, d.n, d.small)],
          input: { kind: 'number', unit: { text: unitText(t, d.small) } },
        }
      case 'mixed':
        return convertPrompt(
          t,
          `${T}.prompt`,
          mixedSay(t, d.a, d.big, d.b, d.small),
          d.to === 'small' ? d.small : d.big,
        )
      case 'compare':
        return {
          ...t.say(`${P}.prompt.compare`),
          input: { kind: 'choice', options: compareOptions(t, d) },
        }
    }
  },
  explain(d, t) {
    switch (d.form) {
      case 'convert':
        return plainSteps(t, d.v, d.from, d.to)
      case 'grid':
        return [...reasonSteps(t, d.big, d.small), ...convertSteps(t, rat(d.n), d.big, d.small)]
      case 'mixed':
        return mixedSteps(t, d)
      case 'compare': {
        const inSmall = convert(d.v, d.big, d.small)
        const c = R.compare(inSmall, rat(d.w))
        return [
          ...reasonSteps(t, d.big, d.small),
          t.say(`${T}.step.both-in`, {
            to: unitSay(t, d.small),
            q: qtySay(t, d.v, d.big),
            r: qtySay(t, inSmall, d.small),
          }),
          c === 0
            ? t.say(`${T}.step.same`)
            : t.say(`${T}.step.larger`, {
                q: c > 0 ? qtySay(t, d.v, d.big) : qtySay(t, d.w, d.small),
                a: qtySay(t, c > 0 ? inSmall : rat(d.w), d.small),
                b: qtySay(t, c > 0 ? rat(d.w) : inSmall, d.small),
              }),
        ]
      }
    }
  },
  hints(d, t) {
    const first = t.say('qty.area.units.hint.factor')
    switch (d.form) {
      case 'convert':
        return [first, directionHint(t, d.from, d.to)]
      case 'grid':
        return [
          first,
          t.say(`${T}.hint.grid`, { big: unitSay(t, d.big, 1), small: unitSay(t, d.small) }),
        ]
      case 'mixed':
        return [
          first,
          d.to === 'small'
            ? t.say(`${T}.hint.mixed-small`, {
                q: qtySay(t, d.a, d.big),
                to: unitSay(t, d.small),
              })
            : t.say(`${T}.hint.mixed-big`, {
                big: unitSay(t, d.big, 1),
                F: factorOf(d.big, d.small),
                small: unitSay(t, d.small),
              }),
        ]
      case 'compare':
        return [first, t.say(`${T}.hint.both-in`, { to: unitSay(t, d.small) })]
    }
  },
  feedback(tag, d, t) {
    const P = 'qty.area.units'
    switch (tag) {
      case `${P}.length-factor`:
        return t.say(`${P}.feedback.length-factor`)
      case `${P}.wrong-direction`:
        return t.say(`${T}.feedback.wrong-direction`)
      case `${P}.digits-as-unit`:
        return t.say(`${P}.feedback.digits-as-unit`)
      case `${P}.mixed-joined`:
        return d.form === 'mixed'
          ? t.say(`${P}.feedback.mixed-joined`, {
              q: qtySay(t, d.a, d.big),
              r: qtySay(t, d.b, d.small),
              to: unitSay(t, d.small),
            })
          : undefined
      case `${P}.zero-dropped`:
        return d.form === 'mixed'
          ? t.say(`${P}.feedback.zero-dropped`, {
              q: qtySay(t, d.b, d.small),
              r: qtySay(t, rat(d.b, factorOf(d.big, d.small)), d.big),
            })
          : undefined
      default:
        return undefined
    }
  },
})
