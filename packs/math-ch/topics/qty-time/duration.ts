/**
 * qty.time.duration (theory.md sections 3–8, year 3): durations between two
 * clock times, always by jumping to the full hour. Level 0 stays within one
 * hour, level 1 crosses one full hour, level 2 spans several hours (answer in
 * min), level 3 answers in h and min (compound), level 4 finds the end or the
 * start time (choice), level 5 reads a timetable (table scene).
 */
import { E, rat, type AnswerValue, type Expr } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type NumberLineScene,
  type Step,
  type TableScene,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  arrange,
  choiceBugs,
  choiceValue,
  clock,
  keyTime,
  timeAt,
  tkey,
  type Option,
} from './common.ts'

const K = 'qty.time.duration'
const BASE = `${K}.base-hundred`
const SMALLER = `${K}.smaller-from-larger`
const LOST = `${K}.full-hour-lost`

/**
 * `span`: start and end given, duration asked (number, or compound for `compound`);
 * `end` / `start`: the other time from one time and the duration (choice);
 * `which` / `how-long`: a timetable of three trains.
 */
type Form = 'span' | 'compound' | 'end' | 'start' | 'which' | 'how-long'

const SHORT_CONTEXTS = ['swim', 'bus', 'gym', 'piano'] as const
const LONG_CONTEXTS = ['film', 'trip', 'hike', 'match'] as const
type Context = (typeof SHORT_CONTEXTS)[number] | (typeof LONG_CONTEXTS)[number]

export interface DurationData {
  readonly form: Form
  readonly context: Context
  /** Start in minutes after midnight. */
  readonly start: number
  /** Duration in minutes. */
  readonly d: number
  readonly shift: number
  /** Timetable: [start, duration] of three trains, by departure. */
  readonly trains?: readonly (readonly [number, number])[]
  /** Timetable `how-long`: which train (index). */
  readonly ask?: number
}

interface DurationLevel extends LevelDef {
  readonly stage: 'within' | 'across' | 'hours' | 'compound' | 'end' | 'timetable'
}

const LEVELS: readonly DurationLevel[] = [
  {
    b: -1.2,
    stage: 'within',
    names: localized(
      'Innerhalb einer Stunde',
      'Dans la même heure',
      'Nella stessa ora',
      'Within one hour',
      'Entaifer ina ura',
    ),
  },
  {
    b: -0.5,
    stage: 'across',
    names: localized(
      'Über die volle Stunde',
      'Au-delà de l’heure pleine',
      'Oltre l’ora intera',
      'Across the full hour',
      'Sur l’ura entira',
    ),
  },
  {
    b: 0.1,
    stage: 'hours',
    names: localized(
      'Über mehrere Stunden',
      'Sur plusieurs heures',
      'Su più ore',
      'Over several hours',
      'Sur pliras uras',
    ),
  },
  {
    b: 0.6,
    stage: 'compound',
    names: localized(
      'In Stunden und Minuten',
      'En heures et minutes',
      'In ore e minuti',
      'In hours and minutes',
      'En uras e minutas',
    ),
  },
  {
    b: 1.0,
    stage: 'end',
    names: localized(
      'Anfang oder Ende finden',
      'Trouver le début ou la fin',
      'Trovare l’inizio o la fine',
      'Finding the start or the end',
      'Chattar il cumenzament u la fin',
    ),
  },
  {
    b: 1.3,
    stage: 'timetable',
    names: localized('Fahrplan', 'Horaire', 'Orario', 'Timetable', 'Urari'),
  },
]

// Times --------------------------------------------------------------------------------

/** Hours and minutes of a start and a duration, on the same day. */
function parts(start: number, d: number) {
  const end = start + d
  const h1 = Math.floor(start / 60)
  const m1 = start % 60
  const h2 = Math.floor(end / 60)
  const m2 = end % 60
  return { end, h1, m1, h2, m2, k: h2 - h1 }
}

/** The wrong durations of section 6 for a start and a duration, in minutes. */
function wrongDurations(start: number, d: number) {
  const { h1, m1, h2, m2, k } = parts(start, d)
  return {
    base: k > 0 ? d + 40 * k : undefined,
    smaller: m1 > m2 ? 60 * (h2 - h1) + (m1 - m2) : undefined,
    lost: h2 - h1 >= 2 && m1 > m2 ? d - 60 : undefined,
  }
}

const hm = (minutes: number): AnswerValue => ({
  kind: 'compound',
  values: [Math.floor(minutes / 60), minutes % 60],
})

function spanBugs(start: number, d: number, compound: boolean) {
  const w = wrongDurations(start, d)
  const value = (x: number | undefined, hundred = false): AnswerValue | undefined => {
    if (x === undefined || x <= 0) return undefined
    if (!compound) return numberValue(x)
    // Subtracting the times as numbers (1010 − 850 = 160) reads as 1 h 60 min.
    return hundred ? { kind: 'compound', values: [Math.floor(x / 100), x % 100] } : hm(x)
  }
  const bug = (tag: string, x: number | undefined, hundred = false) => {
    const answer = value(x, hundred)
    return answer ? { tag, answer } : undefined
  }
  return distinctBugs(compound ? hm(d) : numberValue(d), [
    bug(BASE, w.base, true),
    bug(SMALLER, w.smaller),
    bug(LOST, w.lost),
  ])
}

/** The worked solution of a duration: jump to the full hour, the full hours, the rest. */
function jumpSteps(t: Toolkit, start: number, d: number): Step[] {
  const { end, h1, m1, h2, m2 } = parts(start, d)
  if (h2 === h1) {
    return [
      t.say(`${K}.step.same-hour`, { start: timeAt(t, start), end: timeAt(t, end) }),
      t.say(`${K}.step.minutes`, { eq: E.eq(E.sub(E.num(m2), E.num(m1)), E.num(d)) }),
    ]
  }
  const steps: Step[] = []
  const pieces: number[] = []
  const firstFull = m1 > 0 ? h1 + 1 : h1
  if (m1 > 0) {
    steps.push(
      t.say(`${K}.step.to-full`, {
        start: timeAt(t, start),
        full: timeAt(t, 60 * firstFull),
        a: 60 - m1,
      }),
    )
    pieces.push(60 - m1)
  }
  const f = h2 - firstFull
  if (f > 0) {
    steps.push(
      t.say(`${K}.step.full-hours`, {
        from: timeAt(t, 60 * firstFull),
        to: timeAt(t, 60 * h2),
        f,
        min: 60 * f,
      }),
    )
    pieces.push(60 * f)
  }
  if (m2 > 0) {
    steps.push(t.say(`${K}.step.rest`, { from: timeAt(t, 60 * h2), end: timeAt(t, end), b: m2 }))
    pieces.push(m2)
  }
  const line = timeLine(t, start, d)
  if (pieces.length > 1) {
    const sum = pieces.map((p) => E.num(p)).reduce((a: Expr, b) => E.add(a, b))
    steps.push({ ...t.say(`${K}.step.together`, { eq: E.eq(sum, E.num(d)) }), scene: line })
    return steps
  }
  // One jump only (from or to a full hour): its step already shows the duration.
  return [...steps.slice(0, -1), { ...steps.at(-1)!, scene: line }]
}

/** Time line (Rechenstrich) from start to end with the jumps to and between the full hours. */
export function timeLine(t: Toolkit, start: number, d: number): NumberLineScene {
  const { end, h1, m1, h2 } = parts(start, d)
  const stops = [start]
  if (m1 > 0 && h2 > h1) stops.push(60 * (h1 + 1))
  if (60 * h2 > stops.at(-1)! && 60 * h2 < end) stops.push(60 * h2)
  if (end > stops.at(-1)!) stops.push(end)
  return {
    type: 'number-line',
    min: start,
    max: end,
    tick: 5,
    labelEvery: 1,
    empty: true,
    marks: stops.map((at, i) => ({
      at,
      ...(i === 0 || i === stops.length - 1 ? { tone: 'a' as const } : {}),
      label: timeAt(t, at).text,
    })),
    jumps: stops.slice(1).map((to, i) => ({
      from: stops[i]!,
      to,
      label: t.msg(`${K}.jump`, { x: to - stops[i]! }),
    })),
  }
}

// Choice: end or start -------------------------------------------------------------------

function endOptions(d: DurationData): (Option | undefined)[] {
  const { end, m1 } = parts(d.start, d.d)
  const carry = m1 + (d.d % 60) >= 60
  const key = (x: number) => tkey(0, x)
  if (d.form === 'end') {
    return [
      { key: key(end) },
      { key: key(carry ? end - 60 : end + 60) },
      { key: key(d.start - d.d) },
      d.d >= 60 ? { key: key(d.start + (d.d % 60)) } : undefined,
      { key: key(carry ? end + 60 : end - 60) },
    ]
  }
  const borrow = end % 60 < d.d % 60
  return [
    { key: key(d.start) },
    { key: key(borrow ? d.start + 60 : d.start - 60) },
    { key: key(end + d.d) },
    d.d >= 60 ? { key: key(end - (d.d % 60)) } : undefined,
    { key: key(borrow ? d.start - 60 : d.start + 60) },
  ]
}

// Timetable -----------------------------------------------------------------------------

const trainsOf = (d: DurationData) => d.trains ?? []

/** Index of the shortest journey, and of the shortest when times are subtracted as numbers. */
function shortest(d: DurationData) {
  const trains = trainsOf(d)
  const real = trains.map(([, x]) => x)
  const base = trains.map(([s, x]) => wrongDurations(s, x).base ?? x)
  const argmin = (xs: number[]) => xs.indexOf(Math.min(...xs))
  const unique = (xs: number[]) => xs.filter((x) => x === Math.min(...xs)).length === 1
  return { correct: argmin(real), base: unique(base) ? argmin(base) : -1 }
}

function timetable(t: Toolkit, d: DurationData): TableScene {
  return {
    type: 'table',
    header: [t.msg(`${K}.table.train`), t.msg(`${K}.table.dep`), t.msg(`${K}.table.arr`)],
    rows: trainsOf(d).map(([s, x], i) => [
      t.msg(`${K}.train`, { n: i + 1 }),
      timeAt(t, s).text,
      timeAt(t, s + x).text,
    ]),
  }
}

// Generator ------------------------------------------------------------------------------

export const durationGenerator = defineGenerator({
  id: 'qty.time.duration.basic',
  skill: 'qty.time.duration',
  levels: LEVELS,
  generate(level, rng): DurationData {
    const shift = rng.int(0, 3)
    const short = () => rng.pick(SHORT_CONTEXTS)
    const long = () => rng.pick(LONG_CONTEXTS)
    switch (level.stage) {
      case 'within': {
        const m1 = 5 * rng.int(0, 8)
        const d = 5 * rng.int(2, (55 - m1) / 5)
        return { form: 'span', context: short(), start: 60 * rng.int(7, 17) + m1, d, shift }
      }
      case 'across': {
        const m1 = 5 * rng.int(4, 11)
        const d = 5 * rng.int((65 - m1) / 5, 11)
        return { form: 'span', context: short(), start: 60 * rng.int(7, 17) + m1, d, shift }
      }
      case 'hours': {
        const m1 = 5 * rng.int(0, 11)
        const d = 5 * rng.int(13, 36)
        return { form: 'span', context: long(), start: 60 * rng.int(8, 15) + m1, d, shift }
      }
      case 'compound': {
        let d = rng.int(61, 300)
        if (d % 60 === 0) d += rng.int(1, 59)
        return {
          form: 'compound',
          context: rng.pick(['trip', 'hike'] as const),
          start: 60 * rng.int(7, 13) + rng.int(0, 59),
          d,
          shift,
        }
      }
      case 'end': {
        const d = rng.chance(0.5) ? 5 * rng.int(3, 11) : rng.int(15, 150)
        return {
          form: rng.chance(0.6) ? 'end' : 'start',
          context: d > 60 ? long() : short(),
          start: 60 * rng.int(8, 18) + rng.int(0, 59),
          d,
          shift,
        }
      }
      case 'timetable': {
        const durations = rng.sample(
          Array.from({ length: 71 }, (_, i) => 25 + i),
          3,
        )
        let s = 60 * rng.int(6, 18) + rng.int(10, 50)
        const trains = durations.map((x) => {
          const train = [s, x] as const
          s += rng.int(8, 35)
          return train
        })
        const form = rng.chance(0.5) ? 'which' : 'how-long'
        // `how-long` asks for a train that crosses a full hour.
        const crossing = trains.flatMap(([a, x], i) => (parts(a, x).k > 0 ? [i] : []))
        const ask = crossing.length > 0 ? rng.pick(crossing) : 0
        const [start, d] = trains[ask]!
        return { form, context: 'bus', start, d, shift, trains, ask }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    const { k } = parts(d.start, d.d)
    const fives = d.start % 5 === 0 && d.d % 5 === 0
    switch (level.stage) {
      case 'within':
        if (d.form !== 'span' || k !== 0 || !fives || d.d < 10) problems.push('within one hour')
        break
      case 'across':
        if (d.form !== 'span' || k !== 1 || !fives || d.d >= 60 || (d.start + d.d) % 60 === 0)
          problems.push('across one hour')
        break
      case 'hours':
        if (d.form !== 'span' || d.d <= 60 || d.d > 180 || !fives) problems.push('65–180 min')
        break
      case 'compound':
        if (d.form !== 'compound' || d.d <= 60 || d.d > 300 || d.d % 60 === 0)
          problems.push('61–300 min, not whole hours')
        break
      case 'end':
        if ((d.form !== 'end' && d.form !== 'start') || d.d < 15 || d.d > 150)
          problems.push('end or start, 15–150 min')
        if (arrange(endOptions(d), d.shift).list.length < 3) problems.push('3–4 options')
        break
      case 'timetable': {
        const trains = trainsOf(d)
        if ((d.form !== 'which' && d.form !== 'how-long') || trains.length !== 3)
          problems.push('three trains')
        if (new Set(trains.map(([, x]) => x)).size !== trains.length)
          problems.push('distinct journey times')
        break
      }
    }
    if (parts(d.start, d.d).h2 >= 24) problems.push('same day')
    return problems
  },
  answer(d) {
    switch (d.form) {
      case 'compound':
        return {
          kind: 'compound',
          parts: [
            { value: Math.floor(d.d / 60), unit: 'h' },
            { value: d.d % 60, unit: 'min' },
          ],
        }
      case 'end':
      case 'start': {
        const a = arrange(endOptions(d), d.shift)
        return { kind: 'choice', count: a.list.length, correct: a.correct }
      }
      case 'which':
        return { kind: 'choice', count: trainsOf(d).length, correct: shortest(d).correct }
      default:
        return { kind: 'number', value: rat(d.d) }
    }
  },
  bugs(d) {
    switch (d.form) {
      case 'compound':
        return spanBugs(d.start, d.d, true)
      case 'end':
      case 'start':
        return choiceBugs(arrange(endOptions(d), d.shift))
      case 'which': {
        const s = shortest(d)
        return distinctBugs(choiceValue(s.correct), [
          s.base >= 0 ? { tag: BASE, answer: choiceValue(s.base) } : undefined,
        ])
      }
      default:
        return spanBugs(d.start, d.d, false)
    }
  },
  render(d, t) {
    const what = t.say(`${K}.ctx.${d.context}`)
    const start = timeAt(t, d.start)
    const end = timeAt(t, d.start + d.d)
    const minUnit = { text: t.msg('qty.time.unit.min') }
    const { h1, h2 } = parts(d.start, d.d)
    const clocks = [
      clock(h1, d.start % 60, { digital: true }),
      clock(h2, (d.start + d.d) % 60, { digital: true }),
    ]
    switch (d.form) {
      case 'span':
        return {
          ...t.say(`${K}.prompt.span`, { what, start, end }),
          scenes: clocks,
          input: { kind: 'number', unit: minUnit },
        }
      case 'compound':
        return {
          ...t.say(`${K}.prompt.span-hm`, { what, start, end }),
          input: {
            kind: 'compound',
            units: [t.msg('qty.time.unit.h'), t.msg('qty.time.unit.min')],
          },
        }
      case 'end':
      case 'start': {
        const options = arrange(endOptions(d), d.shift).list.map((o) => keyTime(t, o.key).text)
        return {
          ...t.say(`${K}.prompt.${d.form}`, { what, start, end, d: d.d }),
          input: { kind: 'choice', options },
        }
      }
      case 'which':
        return {
          ...t.say(`${K}.prompt.which`),
          scenes: [timetable(t, d)],
          input: {
            kind: 'choice',
            options: trainsOf(d).map((_, i) => t.msg(`${K}.train`, { n: i + 1 })),
          },
        }
      case 'how-long':
        return {
          ...t.say(`${K}.prompt.how-long`, { n: (d.ask ?? 0) + 1 }),
          scenes: [timetable(t, d)],
          input: { kind: 'number', unit: minUnit },
        }
    }
  },
  explain(d, t) {
    switch (d.form) {
      case 'span':
        return jumpSteps(t, d.start, d.d)
      case 'compound':
        return [
          ...jumpSteps(t, d.start, d.d),
          t.say(`${K}.step.in-hours`, { d: d.d, h: Math.floor(d.d / 60), m: d.d % 60 }),
        ]
      case 'end':
        return endSteps(t, d)
      case 'start':
        return startSteps(t, d)
      case 'which': {
        const s = shortest(d)
        return [
          ...trainsOf(d).map(([start, x], i) =>
            t.say(`${K}.step.train`, {
              n: i + 1,
              start: timeAt(t, start),
              end: timeAt(t, start + x),
              d: x,
            }),
          ),
          t.say(`${K}.step.shortest`, { n: s.correct + 1 }),
        ]
      }
      case 'how-long':
        return [
          t.say(`${K}.step.read-train`, {
            n: (d.ask ?? 0) + 1,
            start: timeAt(t, d.start),
            end: timeAt(t, d.start + d.d),
          }),
          ...jumpSteps(t, d.start, d.d),
        ]
    }
  },
  hints(d, t) {
    const { h1, m1, k } = parts(d.start, d.d)
    const start = timeAt(t, d.start)
    switch (d.form) {
      case 'end':
        return [
          t.say(d.d >= 60 ? `${K}.hint.hours-first` : `${K}.hint.jump`),
          t.say(`${K}.hint.end-split`, { d: d.d, h: Math.floor(d.d / 60), m: d.d % 60 }),
        ]
      case 'start':
        return [t.say(`${K}.hint.back`), t.say(`${K}.hint.jump-back`)]
      case 'which':
        return [t.say(`${K}.hint.each`), t.say(`${K}.hint.jump`)]
      default:
        if (k === 0) {
          return [
            t.say(`${K}.hint.same-hour`),
            t.say(`${K}.hint.subtract`, {
              expr: E.sub(E.num((d.start + d.d) % 60), E.num(m1)),
            }),
          ]
        }
        return [
          t.say(`${K}.hint.jump`),
          m1 > 0
            ? t.say(`${K}.hint.to-full`, { start, full: timeAt(t, 60 * (h1 + 1)), a: 60 - m1 })
            : t.say(`${K}.hint.full-hours`),
        ]
    }
  },
  feedback(tag, d, t) {
    const { h1, m1, h2 } = parts(d.start, d.d)
    const full = timeAt(t, 60 * (m1 > 0 ? h1 + 1 : h1))
    switch (tag) {
      case BASE:
        return t.say(d.form === 'which' ? `${K}.feedback.base-which` : `${K}.feedback.base`, {
          start: timeAt(t, d.start),
          full,
        })
      case SMALLER:
        return t.say(`${K}.feedback.smaller`, { start: timeAt(t, d.start), full })
      case LOST:
        return t.say(`${K}.feedback.lost`, { from: full, to: timeAt(t, 60 * h2) })
      default:
        return undefined
    }
  },
})

function endSteps(t: Toolkit, d: DurationData): Step[] {
  const a = Math.floor(d.d / 60)
  const b = d.d % 60
  const steps: Step[] = []
  if (a > 0) {
    steps.push(t.say(`${K}.step.split`, { d: d.d, h: a, m: b }))
    steps.push(
      t.say(`${K}.step.plus-hours`, {
        start: timeAt(t, d.start),
        h: a,
        mid: timeAt(t, d.start + 60 * a),
      }),
    )
  }
  const mid = d.start + 60 * a
  const mm = mid % 60
  if (b > 0) {
    if (mm > 0 && mm + b > 60) {
      const x = 60 - mm
      steps.push(
        t.say(`${K}.step.plus-to-full`, {
          mid: timeAt(t, mid),
          x,
          full: timeAt(t, mid + x),
        }),
        t.say(`${K}.step.plus-rest`, { r: b - x, end: timeAt(t, mid + b) }),
      )
    } else {
      steps.push(t.say(`${K}.step.plus-min`, { mid: timeAt(t, mid), b, end: timeAt(t, mid + b) }))
    }
  }
  steps.push({
    ...t.say(`${K}.step.end`, { end: timeAt(t, d.start + d.d) }),
    scene: clock(Math.floor((d.start + d.d) / 60), (d.start + d.d) % 60, { digital: true }),
  })
  return steps
}

function startSteps(t: Toolkit, d: DurationData): Step[] {
  const end = d.start + d.d
  const a = Math.floor(d.d / 60)
  const b = d.d % 60
  const steps: Step[] = [t.say(`${K}.step.back`, { end: timeAt(t, end) })]
  if (a > 0) {
    steps.push(t.say(`${K}.step.split`, { d: d.d, h: a, m: b }))
    steps.push(
      t.say(`${K}.step.minus-hours`, { end: timeAt(t, end), h: a, mid: timeAt(t, end - 60 * a) }),
    )
  }
  const mid = end - 60 * a
  const mm = mid % 60
  if (b > 0) {
    if (mm > 0 && b > mm) {
      steps.push(
        t.say(`${K}.step.minus-to-full`, {
          mid: timeAt(t, mid),
          x: mm,
          full: timeAt(t, mid - mm),
        }),
        t.say(`${K}.step.minus-rest`, { r: b - mm, start: timeAt(t, mid - b) }),
      )
    } else {
      steps.push(
        t.say(`${K}.step.minus-min`, { mid: timeAt(t, mid), b, start: timeAt(t, mid - b) }),
      )
    }
  }
  steps.push({
    ...t.say(`${K}.step.start`, { start: timeAt(t, d.start) }),
    scene: clock(Math.floor(d.start / 60), d.start % 60, { digital: true }),
  })
  return steps
}
