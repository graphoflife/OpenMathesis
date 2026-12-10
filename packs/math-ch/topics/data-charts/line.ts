/**
 * Line graphs (`data.line.read`, theory.md sections 3–6): L1 the value at a given time; L2 the time of
 * a value, the warmest or coldest time; L3 the change between two times; L4 values halfway between
 * grid lines. Temperatures over a day (every 2 hours) or a sunflower's height per week. The note's L5
 * (temperatures below 0 °C) is left out: the chart scene draws no negative values.
 */
import { rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type ChartScene,
  type InputSpec,
  type LevelDef,
  localized,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import { diffEq } from './common.ts'

export interface LineData {
  readonly form: 'value' | 'time' | 'max' | 'min' | 'change'
  /** temp: °C at 6, 8, …, 20 h (axis step 2); sunflower: cm in weeks 1–8 (axis step 10). */
  readonly context: 'temp' | 'sunflower'
  readonly values: readonly number[]
  /** The asked point (value, time) or the earlier one (change). */
  readonly i: number
  /** The later point (change). */
  readonly j?: number
}

interface LineLevel extends LevelDef {
  readonly stage: 'value' | 'time' | 'change' | 'between'
}

const LEVELS: readonly LineLevel[] = [
  {
    b: -1.2,
    stage: 'value',
    names: localized(
      'Wert zu einer Zeit ablesen',
      'Lire la valeur à un moment',
      'Leggere il valore a un’ora',
      'Value at a given time',
      'Leger la valur ad in temp',
    ),
  },
  {
    b: -0.4,
    stage: 'time',
    names: localized(
      'Zeitpunkt, höchster und tiefster Punkt',
      'Moment, point le plus haut et le plus bas',
      'Momento, punto più alto e più basso',
      'Time of a value, highest and lowest point',
      'Mument, punct il pli aut ed il pli bass',
    ),
  },
  {
    b: 0.4,
    stage: 'change',
    names: localized(
      'Zunahme zwischen zwei Zeiten',
      'Augmentation entre deux moments',
      'Aumento tra due momenti',
      'Change between two times',
      'Creschientscha tranter dus muments',
    ),
  },
  {
    b: 1.2,
    stage: 'between',
    names: localized(
      'Werte zwischen den Linien',
      'Valeurs entre les lignes',
      'Valori tra le linee',
      'Values between grid lines',
      'Valurs tranter las lingias',
    ),
  },
]

const POINTS = 8
const STEP = { temp: 2, sunflower: 10 } as const
/** The x label: the hour (6, 8, …, 20) or the week (1–8). */
const xOf = (d: Pick<LineData, 'context'>, k: number) => (d.context === 'temp' ? 6 + 2 * k : 1 + k)

/** A day: strictly warmer up to 14 or 16 h, then cooler, ending warmer than the morning. */
function day(rng: Rng, odd: boolean): number[] {
  const peak = rng.int(4, 5)
  const values = [2 * rng.int(1, 5) + (odd ? 1 : 0)]
  for (let k = 1; k <= peak; k++) values.push(values[k - 1]! + rng.pick([2, 4]))
  for (let k = peak + 1; k < POINTS; k++) {
    const fall = rng.pick([2, 4])
    values.push(values[k - 1]! - fall > values[0]! ? values[k - 1]! - fall : values[k - 1]! - 2)
  }
  return values
}

/** A sunflower: 10–30 cm in week 1 (15–25 when halfway), then 10 or 20 cm more each week. */
function sunflower(rng: Rng, half: boolean): number[] {
  const values = [half ? rng.pick([15, 25]) : 10 * rng.int(1, 3)]
  for (let k = 1; k < POINTS; k++) values.push(values[k - 1]! + rng.pick([10, 20]))
  return values
}

function generate(level: LineLevel, rng: Rng): LineData {
  const context = rng.pick(['temp', 'sunflower'] as const)
  const half = level.stage === 'between'
  const values = context === 'temp' ? day(rng, half) : sunflower(rng, half)
  switch (level.stage) {
    case 'value':
    case 'between':
      return { form: 'value', context, values, i: rng.int(0, POINTS - 1) }
    case 'time':
      if (context === 'temp' && rng.chance(0.4))
        return { form: rng.chance(0.6) ? 'max' : 'min', context, values, i: 0 }
      return {
        form: 'time',
        context,
        values,
        i: rng.pick(
          values.flatMap((v, k) => (values.indexOf(v) === values.lastIndexOf(v) ? [k] : [])),
        ),
      }
    case 'change': {
      // A rise: before the warmest time, or any two weeks of the sunflower.
      const top = context === 'temp' ? values.indexOf(Math.max(...values)) : POINTS - 1
      const i = rng.int(0, top - 1)
      return { form: 'change', context, values, i, j: rng.int(i + 1, top) }
    }
  }
}

function check(d: LineData, level: LineLevel): string[] {
  const problems: string[] = []
  const g = STEP[d.context]
  if (d.values.length !== POINTS) problems.push('8 points')
  if (!d.values.every((v) => Number.isInteger(v) && v > 0 && v / g < 19)) problems.push('values')
  const half = d.values.every((v) => v % g === g / 2)
  const grid = d.values.every((v) => v % g === 0)
  if (level.stage === 'between' ? !half : !grid) problems.push('on or between grid lines')
  if (d.i < 0 || d.i >= POINTS) problems.push('i is a point')
  if (
    d.form === 'time' &&
    d.values.indexOf(d.values[d.i]!) !== d.values.lastIndexOf(d.values[d.i]!)
  )
    problems.push('the asked value occurs once')
  const stage = { value: 'value', time: 'time', max: 'time', min: 'time', change: 'change' }[d.form]
  if (stage !== level.stage && !(level.stage === 'between' && d.form === 'value'))
    problems.push(`form ${d.form} belongs to ${stage}`)
  if (d.form === 'change') {
    const j = d.j ?? -1
    if (!(j > d.i && j < POINTS && d.values[j]! > d.values[d.i]!))
      problems.push('a rise from i to j')
  }
  return problems
}

const extremeAt = (d: LineData, most: boolean) =>
  d.values.indexOf(most ? Math.max(...d.values) : Math.min(...d.values))

function answerOf(d: LineData): number {
  switch (d.form) {
    case 'value':
      return d.values[d.i]!
    case 'time':
      return xOf(d, d.i)
    case 'max':
    case 'min':
      return xOf(d, extremeAt(d, d.form === 'max'))
    case 'change':
      return d.values[d.j ?? 0]! - d.values[d.i]!
  }
}

function bugsOf(d: LineData): BugDef[] {
  const x = answerOf(d)
  const g = STEP[d.context]
  switch (d.form) {
    case 'value': {
      // Reading from the wrong axis: the time at which the value equals the asked time.
      const asked = xOf(d, d.i)
      const at = d.values.flatMap((v, k) => (v === asked ? [k] : []))
      return distinctBugs(numberValue(x), [
        at.length === 1
          ? { tag: 'data.line.read.axes-swapped', answer: numberValue(xOf(d, at[0]!)) }
          : undefined,
        x % g === g / 2
          ? { tag: 'data.bar.read.between-lines-lower', answer: numberValue(x - g / 2) }
          : undefined,
      ])
    }
    case 'time': {
      // The other way round: the value at the time that has the asked value as its label.
      const k = Array.from({ length: POINTS }, (_, m) => m).find((m) => xOf(d, m) === d.values[d.i])
      return distinctBugs(numberValue(x), [
        k === undefined
          ? undefined
          : { tag: 'data.line.read.axes-swapped', answer: numberValue(d.values[k]!) },
      ])
    }
    case 'max':
    case 'min':
      return distinctBugs(numberValue(x), [
        {
          tag: 'data.tally.least-for-most',
          answer: numberValue(xOf(d, extremeAt(d, d.form !== 'max'))),
        },
      ])
    case 'change':
      return distinctBugs(numberValue(x), [
        { tag: 'data.line.read.value-for-change', answer: numberValue(d.values[d.j ?? 0]!) },
      ])
  }
}

const unit = (t: Toolkit, d: LineData) =>
  d.context === 'temp' ? t.msg('data.charts.unit.celsius') : t.unit('cm').text
const when = (t: Toolkit, d: LineData, k: number) =>
  t.say(`data.line.read.x.${d.context}`, { x: xOf(d, k) })

function chart(t: Toolkit, d: LineData): ChartScene {
  const g = STEP[d.context]
  return {
    type: 'chart',
    kind: 'line',
    categories: d.values.map((_, k) => t.msg(`data.line.read.x.${d.context}`, { x: xOf(d, k) })),
    values: d.values,
    step: g,
    max: (Math.floor(Math.max(...d.values) / g) + 1) * g,
    unit: unit(t, d),
    conceal: true,
  }
}

function inputOf(t: Toolkit, d: LineData): InputSpec {
  if (d.form === 'value' || d.form === 'change')
    return { kind: 'number', unit: { text: unit(t, d) } }
  return d.context === 'temp'
    ? { kind: 'number', unit: { text: t.msg('data.charts.unit.hour') } }
    : { kind: 'number', unit: { text: t.msg('data.charts.unit.week'), before: true } }
}

export const lineGenerator = defineGenerator({
  id: 'data.line.read.basic',
  skill: 'data.line.read',
  levels: LEVELS,
  generate,
  check,
  answer: (d: LineData) => ({ kind: 'number', value: rat(answerOf(d)) }),
  bugs: bugsOf,
  render(d, t) {
    const lead = t.say(`data.line.read.lead.${d.context}`)
    const scenes = [chart(t, d)]
    const input = inputOf(t, d)
    switch (d.form) {
      case 'value':
        return {
          ...t.say(`data.line.read.prompt.value.${d.context}`, { lead, x: when(t, d, d.i) }),
          scenes,
          input,
        }
      case 'time':
        return {
          ...t.say(`data.line.read.prompt.time.${d.context}`, { lead, v: d.values[d.i]! }),
          scenes,
          input,
        }
      case 'max':
      case 'min':
        return { ...t.say(`data.line.read.prompt.${d.form}`, { lead }), scenes, input }
      case 'change':
        return {
          ...t.say(`data.line.read.prompt.change.${d.context}`, {
            lead,
            x1: when(t, d, d.i),
            x2: when(t, d, d.j ?? 0),
          }),
          scenes,
          input,
        }
    }
  },
  explain(d, t) {
    const g = STEP[d.context]
    const u = unit(t, d)
    const valueAt = (k: number) => {
      const v = d.values[k]!
      return v % g === 0
        ? t.say('data.line.read.step.across', { v, u })
        : t.say('data.line.read.step.half', { lo: v - g / 2, hi: v + g / 2, v, u })
    }
    switch (d.form) {
      case 'value':
        return [t.say('data.line.read.step.up', { x: when(t, d, d.i) }), valueAt(d.i)]
      case 'time':
        return [
          t.say('data.line.read.step.find-value', { v: d.values[d.i]!, u }),
          t.say('data.line.read.step.down', { x: when(t, d, d.i) }),
        ]
      case 'max':
      case 'min': {
        const k = extremeAt(d, d.form === 'max')
        return [t.say(`data.line.read.step.${d.form}`, { x: when(t, d, k), v: d.values[k]!, u })]
      }
      case 'change': {
        const j = d.j ?? 0
        return [
          t.say('data.line.read.step.both', {
            x1: when(t, d, d.i),
            v1: d.values[d.i]!,
            x2: when(t, d, j),
            v2: d.values[j]!,
            u,
          }),
          t.say('data.line.read.step.change', { eq: diffEq(d.values[j]!, d.values[d.i]!), u }),
        ]
      }
    }
  },
  hints(d, t): Said[] {
    switch (d.form) {
      case 'value':
        return [
          t.say('data.line.read.hint.bottom', { x: when(t, d, d.i) }),
          d.values[d.i]! % STEP[d.context] === 0
            ? t.say('data.line.read.hint.across')
            : t.say('data.line.read.hint.half', { g: STEP[d.context] }),
        ]
      case 'time':
        return [
          t.say('data.line.read.hint.side', { v: d.values[d.i]!, u: unit(t, d) }),
          t.say('data.line.read.hint.down'),
        ]
      case 'max':
      case 'min':
        return [t.say(`data.line.read.hint.${d.form}`), t.say('data.line.read.hint.down')]
      case 'change':
        return [t.say('data.line.read.hint.both'), t.say('data.line.read.hint.subtract')]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'data.line.read.axes-swapped':
        return t.say('data.line.read.feedback.axes-swapped')
      case 'data.line.read.value-for-change':
        return t.say('data.line.read.feedback.value-for-change', {
          x1: when(t, d, d.i),
          v1: d.values[d.i]!,
          u: unit(t, d),
        })
      case 'data.bar.read.between-lines-lower':
        return t.say('data.line.read.feedback.between-lines-lower')
      case 'data.tally.least-for-most':
        return t.say('data.line.read.feedback.least-for-most', { asked: d.form })
      default:
        return undefined
    }
  },
})
