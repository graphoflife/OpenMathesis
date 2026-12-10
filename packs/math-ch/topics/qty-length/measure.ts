/**
 * Measuring (`qty.length.measure`): a strip on a ruler from 0 in whole cm; not from 0 (end −
 * start); cm and mm (answer in mm or as cm and mm); the same not from 0; estimating a real length
 * (choice) or comparing two strips on two rulers.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type RulerScene,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import { type Len, len, sayEq, sayLen, sayMixed, split, unitText } from './length.ts'
import { compoundValue } from './common.ts'

export const THINGS = {
  velo: { mm: 2000, options: [len(2, 'cm'), len(2, 'm'), len(20, 'm')] },
  pencil: { mm: 170, options: [len(17, 'mm'), len(17, 'cm'), len(17, 'm')] },
  door: { mm: 2000, options: [len(20, 'cm'), len(2, 'm'), len(20, 'm')] },
  classroom: { mm: 8000, options: [len(8, 'cm'), len(80, 'cm'), len(8, 'm')] },
  eraser: { mm: 40, options: [len(4, 'mm'), len(4, 'cm'), len(4, 'm')] },
  bus: { mm: 12000, options: [len(12, 'cm'), len(1, 'm'), len(12, 'm')] },
  desk: { mm: 750, options: [len(75, 'mm'), len(75, 'cm'), len(75, 'm')] },
  ant: { mm: 5, options: [len(5, 'mm'), len(5, 'cm'), len(5, 'm')] },
} as const
export type Thing = keyof typeof THINGS

export type MeasureData =
  | {
      readonly form: 'ruler'
      /** Start and end of the strip in mm. */
      readonly from: number
      readonly to: number
      /** Ticks of the ruler. */
      readonly ticks: 'cm' | 'mm'
      /** The answer in cm, in mm or as cm and mm. */
      readonly ask: 'cm' | 'mm' | 'cm-mm'
    }
  | {
      readonly form: 'estimate'
      readonly thing: Thing
      /** The options in the order shown, lengths in mm with their unit. */
      readonly options: readonly Len[]
    }
  | {
      readonly form: 'compare'
      /** Lengths of strips A (longer) and B in whole cm, both from 0. */
      readonly a: number
      readonly b: number
    }

type MeasureStage = 'zero' | 'start' | 'mm-zero' | 'mm-start' | 'estimate'

interface MeasureLevel extends LevelDef {
  readonly stage: MeasureStage
}

const MEASURE_LEVELS: readonly MeasureLevel[] = [
  {
    b: -1.2,
    stage: 'zero',
    names: localized(
      'Ab 0 messen, ganze cm',
      'Mesurer depuis 0, cm entiers',
      'Misurare da 0, cm interi',
      'Measuring from 0, whole cm',
      'Mesirar naven 0, cm entirs',
    ),
  },
  {
    b: -0.6,
    stage: 'start',
    names: localized(
      'Nicht ab 0 messen',
      'Mesurer sans partir de 0',
      'Misurare non da 0',
      'Not starting at 0',
      'Mesirar betg naven 0',
    ),
  },
  {
    b: 0,
    stage: 'mm-zero',
    names: localized(
      'Zentimeter und Millimeter',
      'Centimètres et millimètres',
      'Centimetri e millimetri',
      'Centimetres and millimetres',
      'Centimeters e millimeters',
    ),
  },
  {
    b: 0.6,
    stage: 'mm-start',
    names: localized(
      'Millimeter, nicht ab 0',
      'Millimètres, sans partir de 0',
      'Millimetri, non da 0',
      'Millimetres, not starting at 0',
      'Millimeters, betg naven 0',
    ),
  },
  {
    b: 1.2,
    stage: 'estimate',
    names: localized(
      'Schätzen und vergleichen',
      'Estimer et comparer',
      'Stimare e confrontare',
      'Estimating and comparing',
      'Stimar e cumparegliar',
    ),
  },
]

/** Ruler length in cm for a strip ending at `to` mm: a little longer than the strip. */
const rulerLength = (to: number) => Math.min(30, Math.max(10, Math.ceil(to / 10) + 2))

function measureItem(stage: MeasureStage, rng: Rng): MeasureData {
  switch (stage) {
    case 'zero':
      return { form: 'ruler', from: 0, to: 10 * rng.int(1, 20), ticks: 'cm', ask: 'cm' }
    case 'start': {
      const from = 10 * rng.int(1, 5)
      return { form: 'ruler', from, to: from + 10 * rng.int(2, 12), ticks: 'cm', ask: 'cm' }
    }
    case 'mm-zero':
    case 'mm-start': {
      const from = stage === 'mm-zero' ? 0 : 10 * rng.int(1, 5)
      const length = 10 * rng.int(1, 14) + rng.int(1, 9)
      return {
        form: 'ruler',
        from,
        to: from + length,
        ticks: 'mm',
        ask: rng.chance(0.5) ? 'mm' : 'cm-mm',
      }
    }
    case 'estimate': {
      if (rng.chance(0.5)) {
        const b = rng.int(2, 12)
        return { form: 'compare', a: b + rng.int(1, 6), b }
      }
      const thing = rng.pick(Object.keys(THINGS) as Thing[])
      const shift = rng.int(0, 2)
      const options = THINGS[thing].options.map((_, i, all) => all[(i + shift) % all.length]!)
      return { form: 'estimate', thing, options }
    }
  }
}

const rulerScene = (from: number, to: number, ticks: 'cm' | 'mm', label = '?'): RulerScene => ({
  type: 'ruler',
  length: rulerLength(to),
  unit: ticks,
  object: { from, to, label },
})

/** A ruler reading in mm as written: "7 cm" or "7 cm 4 mm". */
function reading(t: Toolkit, mm: number): Said {
  if (mm % 10 === 0) return sayLen(t, { mm, u: 'cm' })
  return sayMixed(t, split(mm, 'cm', 'mm'))
}

export const measureGenerator = defineGenerator({
  id: 'qty.length.measure.basic',
  skill: 'qty.length.measure',
  levels: MEASURE_LEVELS,
  generate: (level, rng): MeasureData => measureItem(level.stage, rng),
  check(d, level) {
    const problems: string[] = []
    const ruler = level.stage !== 'estimate'
    if (ruler !== (d.form === 'ruler')) problems.push('form does not fit the level')
    if (d.form === 'ruler') {
      const length = d.to - d.from
      if (d.from < 0 || length <= 0 || d.to > 300) problems.push('strip off the ruler')
      if (d.from % 10 !== 0) problems.push('strip must start at a whole cm')
      const fromZero = level.stage === 'zero' || level.stage === 'mm-zero'
      if (fromZero !== (d.from === 0)) problems.push('start does not fit the level')
      const whole = level.stage === 'zero' || level.stage === 'start'
      if (whole !== (length % 10 === 0)) problems.push('whole cm only on the first levels')
      if (whole && (d.ask !== 'cm' || d.ticks !== 'cm')) problems.push('whole cm asks in cm')
      if (!whole && d.ask === 'cm') problems.push('mm lengths ask in mm')
      if (length > (whole ? 200 : 150)) problems.push('strip too long')
    }
    if (d.form === 'compare' && (d.a <= d.b || d.b < 1 || d.a > 20))
      problems.push('A must be longer than B, at most 20 cm')
    if (d.form === 'estimate') {
      const correct = d.options.filter((o) => o.mm === THINGS[d.thing].mm).length
      if (d.options.length !== 3 || correct !== 1) problems.push('three options, one right')
    }
    return problems
  },
  answer(d) {
    if (d.form === 'estimate')
      return {
        kind: 'choice',
        count: d.options.length,
        correct: d.options.findIndex((o) => o.mm === THINGS[d.thing].mm),
      }
    if (d.form === 'compare') return { kind: 'number', value: rat(d.a - d.b) }
    const length = d.to - d.from
    if (d.ask === 'cm-mm')
      return {
        kind: 'compound',
        parts: [
          { value: Math.floor(length / 10), unit: 'cm' },
          { value: length % 10, unit: 'mm' },
        ],
      }
    return { kind: 'number', value: rat(d.ask === 'cm' ? length / 10 : length) }
  },
  bugs(d) {
    if (d.form !== 'ruler') return []
    const length = d.to - d.from
    if (d.ask === 'cm-mm') {
      return distinctBugs(compoundValue([Math.floor(length / 10), length % 10]), [
        d.from > 0
          ? {
              tag: 'qty.length.measure.end-read',
              answer: compoundValue([Math.floor(d.to / 10), d.to % 10]),
            }
          : undefined,
      ])
    }
    const unit = d.ask === 'cm' ? 10 : 1
    return distinctBugs(numberValue(length / unit), [
      d.from > 0
        ? { tag: 'qty.length.measure.end-read', answer: numberValue(d.to / unit) }
        : undefined,
      { tag: 'qty.length.measure.ticks-counted', answer: numberValue(length / unit + 1) },
    ])
  },
  render(d, t) {
    if (d.form === 'estimate')
      return {
        ...t.say(`qty.length.measure.estimate.${d.thing}`),
        input: { kind: 'choice', options: d.options.map((o) => sayLen(t, o).text) },
      }
    if (d.form === 'compare')
      return {
        ...t.say('qty.length.measure.prompt.compare'),
        scenes: [
          rulerScene(0, 10 * d.a, 'cm', 'A'),
          { ...rulerScene(0, 10 * d.b, 'cm', 'B'), length: rulerLength(10 * d.a) },
        ],
        input: { kind: 'number', unit: { text: unitText(t, 'cm') } },
      }
    const scenes = [{ ...rulerScene(d.from, d.to, d.ticks), conceal: true }]
    if (d.ask === 'cm-mm')
      return {
        ...t.say('qty.length.measure.prompt.cm-mm'),
        scenes,
        input: { kind: 'compound', units: [unitText(t, 'cm'), unitText(t, 'mm')] },
      }
    return {
      ...t.say(d.ask === 'mm' ? 'qty.length.measure.prompt.mm' : 'qty.length.measure.prompt'),
      scenes,
      input: { kind: 'number', unit: { text: unitText(t, d.ask) } },
    }
  },
  explain(d, t) {
    if (d.form === 'estimate') {
      const right = d.options.find((o) => o.mm === THINGS[d.thing].mm)!
      return [
        t.say('qty.length.measure.step.benchmark'),
        t.say(`qty.length.measure.estimate.${d.thing}.answer`, { q: sayLen(t, right) }),
      ]
    }
    if (d.form === 'compare') {
      return [
        {
          ...t.say('qty.length.measure.step.both', {
            a: sayLen(t, len(d.a, 'cm')),
            b: sayLen(t, len(d.b, 'cm')),
          }),
          scene: rulerScene(0, 10 * d.a, 'cm', 'A'),
        },
        t.say('qty.length.measure.step.longer', {
          eq: E.eq(E.sub(E.num(d.a), E.num(d.b)), E.num(d.a - d.b)),
          d: sayLen(t, len(d.a - d.b, 'cm')),
        }),
      ]
    }
    const length = d.to - d.from
    const steps: Step[] = [
      {
        ...(d.from === 0
          ? t.say('qty.length.measure.step.from-zero', { to: reading(t, d.to) })
          : t.say('qty.length.measure.step.ends', {
              from: reading(t, d.from),
              to: reading(t, d.to),
            })),
        scene: rulerScene(d.from, d.to, d.ticks, ''),
      },
    ]
    if (d.ask === 'cm') {
      if (d.from > 0)
        steps.push(
          t.say('qty.length.measure.step.take-away', {
            eq: E.eq(E.sub(E.num(d.to / 10), E.num(d.from / 10)), E.num(length / 10)),
          }),
        )
      steps.push(t.say('qty.length.measure.step.length', { l: sayLen(t, len(length / 10, 'cm')) }))
      return steps
    }
    if (d.ask === 'mm') {
      for (const mm of d.from > 0 ? [d.from, d.to] : [d.to])
        steps.push(
          t.say('qty.length.measure.step.in-mm', {
            eq: sayEq(t, reading(t, mm), sayLen(t, { mm, u: 'mm' })),
          }),
        )
      if (d.from > 0)
        steps.push(
          t.say('qty.length.measure.step.take-away', {
            eq: E.eq(E.sub(E.num(d.to), E.num(d.from)), E.num(length)),
          }),
        )
      steps.push(t.say('qty.length.measure.step.length', { l: sayLen(t, { mm: length, u: 'mm' }) }))
      return steps
    }
    if (d.from > 0)
      steps.push(
        t.say('qty.length.measure.step.take-away-cm', {
          from: sayLen(t, { mm: d.from, u: 'cm' }),
          l: reading(t, length),
        }),
      )
    steps.push(t.say('qty.length.measure.step.length', { l: reading(t, length) }))
    return steps
  },
  hints(d, t) {
    if (d.form === 'estimate')
      return [t.say('qty.length.measure.hint.imagine'), t.say('qty.length.measure.hint.benchmark')]
    if (d.form === 'compare')
      return [t.say('qty.length.measure.hint.both'), t.say('qty.length.measure.hint.longer')]
    const second =
      d.ticks === 'mm'
        ? t.say('qty.length.measure.hint.mm')
        : t.say('qty.length.measure.hint.count')
    return [t.say('qty.length.measure.hint.start'), second]
  },
  feedback(tag, d, t) {
    if (d.form !== 'ruler') return undefined
    if (tag === 'qty.length.measure.end-read')
      return t.say('qty.length.measure.feedback.end-read', { from: reading(t, d.from) })
    if (tag === 'qty.length.measure.ticks-counted')
      return t.say('qty.length.measure.feedback.ticks-counted')
    return undefined
  },
})
