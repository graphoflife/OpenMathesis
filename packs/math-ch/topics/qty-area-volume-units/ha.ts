/**
 * Are, hectare, square kilometre (`qty.area.ha`): a and ha with m² (and the grid of 10 m squares),
 * the fitting unit; ha with m²; km² with ha; a field from its sides in ha.
 */
import { E, R, rat, type Rational } from '@openmathesis/core'
import {
  defineGenerator,
  type FigureScene,
  type LevelDef,
  type Said,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  type AreaUnit,
  convert,
  convertSteps,
  gridScene,
  placesOf,
  qtySay,
  reasonSteps,
  T,
  type Unit,
  unitSay,
  unitText,
} from './units.ts'
import {
  convertPrompt,
  decimal,
  directionHint,
  hasPair,
  oriented,
  type Pair,
  placed,
  plainSteps,
} from './common.ts'

export interface HaConvert {
  readonly form: 'convert'
  readonly v: Rational
  readonly from: AreaUnit
  readonly to: AreaUnit
}

/** n ares as squares of 10 × 10 square metres. */
export interface HaGrid {
  readonly form: 'grid'
  readonly n: number
}

/** Which unit fits "a garden of about 2 …"? `start` is the first unit of the four options. */
export interface HaFit {
  readonly form: 'fit'
  readonly item: number
  readonly start: number
}

/** A rectangular field of L m by W m, asked in hectares. */
export interface HaField {
  readonly form: 'field'
  readonly L: number
  readonly W: number
}

export type HaData = HaConvert | HaGrid | HaFit | HaField

interface HaLevel extends LevelDef {
  readonly stage: 0 | 1 | 2 | 3
}

/** Units of the fitting-unit choice, smallest first. */
const FIT_UNITS: readonly AreaUnit[] = ['cm2', 'dm2', 'm2', 'a', 'ha', 'km2']

/** Things with their size (theory.md sections 5 and 7); `id` names the message. */
export const FIT_ITEMS: readonly { id: string; v: number; unit: AreaUnit }[] = [
  { id: 'stamp', v: 6, unit: 'cm2' },
  { id: 'sheet', v: 6, unit: 'dm2' },
  { id: 'classroom', v: 70, unit: 'm2' },
  { id: 'flat', v: 85, unit: 'm2' },
  { id: 'garden', v: 2, unit: 'a' },
  { id: 'plot', v: 8, unit: 'a' },
  { id: 'pitch', v: 0.7, unit: 'ha' },
  { id: 'farm', v: 20, unit: 'ha' },
  { id: 'canton', v: 240, unit: 'km2' },
  { id: 'switzerland', v: 41000, unit: 'km2' },
]

const fitOptions = (d: HaFit): readonly AreaUnit[] => FIT_UNITS.slice(d.start, d.start + 4)
const fitCorrect = (d: HaFit): number => fitOptions(d).indexOf(FIT_ITEMS[d.item]!.unit)

const HA_PAIRS: Readonly<Record<HaLevel['stage'], readonly Pair<AreaUnit>[]>> = {
  0: [
    ['a', 'm2'],
    ['ha', 'a'],
  ],
  1: [
    ['ha', 'm2'],
    ['a', 'm2'],
  ],
  2: [
    ['km2', 'ha'],
    ['ha', 'a'],
    ['km2', 'a'],
  ],
  3: [['ha', 'm2']],
}

const HA_LEVELS: readonly HaLevel[] = [
  {
    b: -1,
    stage: 0,
    names: localized(
      'Aren und Hektaren, ganze Zahlen',
      'Ares et hectares, nombres entiers',
      'Are ed ettari, numeri interi',
      'Ares and hectares, whole numbers',
      'Aras e hectaras, dumbers entirs',
    ),
  },
  {
    b: -0.3,
    stage: 1,
    names: localized(
      'Hektaren und m²',
      'Hectares et m²',
      'Ettari e m²',
      'Hectares and m²',
      'Hectaras e m²',
    ),
  },
  {
    b: 0.4,
    stage: 2,
    names: localized(
      'Quadratkilometer und Hektaren',
      'Kilomètres carrés et hectares',
      'Chilometri quadrati ed ettari',
      'Square kilometres and hectares',
      'Kilometers quadrats e hectaras',
    ),
  },
  {
    b: 1.1,
    stage: 3,
    names: localized(
      'Ein Feld in Hektaren',
      'Un champ en hectares',
      'Un campo in ettari',
      'A field in hectares',
      'In champ en hectaras',
    ),
  },
]

function haAnswer(d: HaData): Rational {
  switch (d.form) {
    case 'convert':
      return convert(d.v, d.from, d.to)
    case 'grid':
      return rat(100 * d.n)
    case 'fit':
      return rat(fitCorrect(d))
    case 'field':
      return rat(d.L * d.W, 10000)
  }
}

function fieldScene(t: Toolkit, d: HaField): FigureScene {
  const w = d.L / 10
  const h = d.W / 10
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [
          [0, 0],
          [w, 0],
          [w, h],
          [0, h],
        ],
        fill: true,
        sideLabels: [
          t.msg(`${T}.qty`, { v: d.L, u: t.msg(`${T}.len.m`) }),
          t.msg(`${T}.qty`, { v: d.W, u: t.msg(`${T}.len.m`) }),
          null,
          null,
        ],
        rightAngles: [0, 1, 2, 3],
      },
    ],
  }
}

const metres = (t: Toolkit, v: number): Said =>
  t.say(`${T}.qty`, { v, u: t.say(`${T}.len.m`, { n: v }) })

export const qtyAreaHaGenerator = defineGenerator<HaData, HaLevel>({
  id: 'qty.area.ha.basic',
  skill: 'qty.area.ha',
  levels: HA_LEVELS,
  generate(level, rng): HaData {
    const fit = (): HaFit => {
      const item = rng.int(0, FIT_ITEMS.length - 1)
      const idx = FIT_UNITS.indexOf(FIT_ITEMS[item]!.unit)
      return { form: 'fit', item, start: rng.int(Math.max(0, idx - 3), Math.min(idx, 2)) }
    }
    switch (level.stage) {
      case 0: {
        const roll = rng.next()
        if (roll < 0.15) return { form: 'grid', n: rng.int(1, 3) }
        if (roll < 0.35) return fit()
        const { from, to } = oriented(rng, HA_PAIRS[0])
        return { form: 'convert', from, to, v: placed(rat(rng.int(1, 40)), from, to) }
      }
      case 1: {
        if (rng.chance(0.2)) return fit()
        const { from, to } = oriented(rng, HA_PAIRS[1])
        const n = rng.chance(0.5) ? rat(rng.int(1, 30)) : decimal(rng, 9, rng.int(1, 2))
        return { form: 'convert', from, to, v: placed(n, from, to) }
      }
      case 2: {
        const { from, to } = oriented(rng, HA_PAIRS[2])
        const n = rng.chance(0.5) ? rat(rng.int(1, 30)) : decimal(rng, 9, rng.int(1, 2))
        return { form: 'convert', from, to, v: placed(n, from, to) }
      }
      case 3: {
        if (rng.chance(0.25)) {
          const { from, to } = oriented(rng, HA_PAIRS[3])
          return { form: 'convert', from, to, v: placed(decimal(rng, 19, 2), from, to) }
        }
        const L = 10 * rng.int(10, 30)
        return { form: 'field', L, W: 10 * rng.int(5, Math.min(25, L / 10)) }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    switch (d.form) {
      case 'grid':
        if (level.stage !== 0 || d.n < 1 || d.n > 3) problems.push('one to three ares, first level')
        break
      case 'fit':
        if (level.stage > 1) problems.push('the fitting unit only on the first two levels')
        if (fitCorrect(d) < 0) problems.push('the fitting unit must be an option')
        break
      case 'field':
        if (level.stage !== 3) problems.push('the field only on the last level')
        if (d.L % 10 !== 0 || d.W % 10 !== 0) problems.push('sides in tens of metres')
        if (d.L > 300 || d.W > d.L || d.W < 50) problems.push('sides out of range')
        break
      case 'convert': {
        const answer = haAnswer(d)
        if (!hasPair(HA_PAIRS[level.stage], d.from, d.to))
          problems.push('unit pair not in the level')
        if (level.stage === 0 && !(R.isInteger(d.v) && R.isInteger(answer)))
          problems.push('whole numbers only')
        if (placesOf(d.v) > 4 || placesOf(answer) > 4) problems.push('too many places')
        if (R.sign(answer) <= 0) problems.push('the answer must be positive')
        break
      }
    }
    return problems
  },
  answer(d) {
    if (d.form === 'fit') return { kind: 'choice', count: 4, correct: fitCorrect(d) }
    return { kind: 'number', value: haAnswer(d) }
  },
  bugs(d) {
    const P = 'qty.area.ha'
    switch (d.form) {
      case 'convert': {
        const { v, from, to } = d
        const is = (a: Unit, b: Unit) => from === a && to === b
        return distinctBugs(numberValue(haAnswer(d)), [
          is('ha', 'm2')
            ? { tag: `${P}.hecto-hundred`, answer: numberValue(R.mul(v, rat(100))) }
            : undefined,
          is('m2', 'ha')
            ? { tag: `${P}.hecto-hundred`, answer: numberValue(R.div(v, rat(100))) }
            : undefined,
          is('a', 'm2')
            ? { tag: `${P}.are-ten`, answer: numberValue(R.mul(v, rat(10))) }
            : undefined,
          is('m2', 'a')
            ? { tag: `${P}.are-ten`, answer: numberValue(R.div(v, rat(10))) }
            : undefined,
          is('km2', 'ha')
            ? { tag: `${P}.kilo-thousand`, answer: numberValue(R.mul(v, rat(1000))) }
            : undefined,
          is('ha', 'km2')
            ? { tag: `${P}.kilo-thousand`, answer: numberValue(R.div(v, rat(1000))) }
            : undefined,
        ])
      }
      case 'grid':
        return distinctBugs(numberValue(haAnswer(d)), [
          { tag: `${P}.are-ten`, answer: numberValue(10 * d.n) },
        ])
      case 'field':
        return distinctBugs(numberValue(haAnswer(d)), [
          { tag: `${P}.hecto-hundred`, answer: numberValue(rat(d.L * d.W, 100)) },
        ])
      case 'fit':
        return []
    }
  },
  render(d, t) {
    const P = 'qty.area.ha'
    switch (d.form) {
      case 'convert':
        return convertPrompt(t, `${T}.prompt`, qtySay(t, d.v, d.from), d.to)
      case 'grid':
        return {
          ...t.say(`${T}.prompt.grid`, {
            q: qtySay(t, d.n, 'a'),
            to: unitSay(t, 'm2'),
            big: unitSay(t, 'a', 1),
            small: unitSay(t, 'm2', 1),
          }),
          scenes: [gridScene(t, d.n, 'm2')],
          input: { kind: 'number', unit: { text: unitText(t, 'm2') } },
        }
      case 'fit': {
        const item = FIT_ITEMS[d.item]!
        return {
          ...t.say(`${P}.prompt.fit`, { s: t.say(`${P}.fit.${item.id}`, { v: item.v }) }),
          input: { kind: 'choice', options: fitOptions(d).map((u) => unitText(t, u)) },
        }
      }
      case 'field':
        return {
          ...t.say(`${P}.prompt.field`, { L: metres(t, d.L), W: metres(t, d.W) }),
          scenes: [fieldScene(t, d)],
          input: { kind: 'number', unit: { text: unitText(t, 'ha') } },
        }
    }
  },
  explain(d, t) {
    const P = 'qty.area.ha'
    switch (d.form) {
      case 'convert':
        return plainSteps(t, d.v, d.from, d.to)
      case 'grid':
        return [...reasonSteps(t, 'a', 'm2'), ...convertSteps(t, rat(d.n), 'a', 'm2')]
      case 'fit': {
        const item = FIT_ITEMS[d.item]!
        return [
          t.say(`${P}.step.fit-${item.unit}`),
          t.say(`${P}.step.fit`, {
            s: t.say(`${P}.fit.${item.id}`, { v: item.v }),
            u: unitSay(t, item.unit, item.v),
          }),
        ]
      }
      case 'field': {
        const area = d.L * d.W
        return [
          t.say(`${P}.step.area`, {
            eq: E.eq(E.mul(E.num(d.L), E.num(d.W)), E.num(area)),
            q: qtySay(t, area, 'm2'),
          }),
          ...reasonSteps(t, 'ha', 'm2'),
          ...convertSteps(t, rat(area), 'm2', 'ha'),
        ]
      }
    }
  },
  hints(d, t) {
    const P = 'qty.area.ha'
    switch (d.form) {
      case 'convert':
        return [t.say(`${P}.hint.table`), directionHint(t, d.from, d.to)]
      case 'grid':
        return [
          t.say(`${P}.hint.table`),
          t.say(`${T}.hint.grid`, { big: unitSay(t, 'a', 1), small: unitSay(t, 'm2') }),
        ]
      case 'fit':
        return [t.say(`${P}.hint.fit`), t.say(`${P}.hint.fit-squares`)]
      case 'field':
        return [t.say(`${P}.hint.field`), t.say(`${P}.hint.table`)]
    }
  },
  feedback(tag, _d, t) {
    const P = 'qty.area.ha'
    if (tag === `${P}.hecto-hundred` || tag === `${P}.are-ten` || tag === `${P}.kilo-thousand`)
      return t.say(`${P}.feedback.${tag.slice(P.length + 1)}`)
    return undefined
  },
})
