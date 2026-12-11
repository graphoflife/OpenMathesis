/**
 * qty.speed.calc (theory.md sections 3–7): distance, speed and time of a trip at constant (average)
 * speed. Level 0 asks the distance after whole hours, level 1 the distance or speed with quarter and
 * half hours (double number line, km over h), level 2 the speed from a time in h and min (table),
 * level 3 the time in h, in min or in h and min, level 4 who is faster (two trips, a choice).
 */
import { E, R, rat, type AnswerValue, type Rational } from '@openmathesis/core'
import {
  defineGenerator,
  type DoubleLineScene,
  type BugDef,
  type LevelDef,
  type Step,
  type TableScene,
  type Toolkit,
  localized,
  distinctBugs,
  NNBSP,
  numberValue,
} from '@openmathesis/pack-sdk'
import { hours, K, qty, time, unitText, upTo } from './common.ts'

const S = `${K}.calc`

export type Ctx = 'hike' | 'bike' | 'car' | 'train'
export type Ask = 'distance' | 'speed' | 'time' | 'compare'
/** How a time answer is given: decimal hours, minutes, or hours and minutes (compound). */
export type TimeForm = 'h' | 'min' | 'hmin'

/** Realistic average speeds in km/h (theory.md section 5). */
const SPEEDS: Readonly<Record<Ctx, readonly number[]>> = {
  hike: [3, 4, 5, 6],
  bike: [12, 14, 15, 16, 18, 20, 24],
  car: [40, 50, 60, 70, 80, 90, 100, 120],
  train: [60, 72, 80, 90, 100, 120, 150],
}
const CTXS: readonly Ctx[] = ['hike', 'bike', 'car', 'train']
/** Longest sensible trip per context, in minutes. */
const MAX_T: Readonly<Record<Ctx, number>> = { hike: 300, bike: 300, car: 360, train: 360 }

export interface Trip {
  /** Speed in km/h. */
  readonly v: number
  /** Time in minutes. */
  readonly T: number
}

export interface CalcData extends Trip {
  readonly ask: Ask
  readonly ctx: Ctx
  /** Answer form of a time item. */
  readonly form?: TimeForm
  /** The second trip of a comparison (B); the first is v, T (A). */
  readonly other?: Trip
}

interface CalcLevel extends LevelDef {
  readonly asks: readonly Ask[]
  /** Times in minutes (per answer form for time items). */
  readonly times: readonly number[]
  readonly forms?: Readonly<Partial<Record<TimeForm, readonly number[]>>>
}

const LEVELS: readonly CalcLevel[] = [
  {
    b: -1.2,
    asks: ['distance'],
    times: [120, 180, 240, 300],
    names: localized(
      'Strecke nach ganzen Stunden',
      'Distance après des heures entières',
      'Distanza dopo ore intere',
      'Distance after whole hours',
      'Distanza suenter uras entiras',
    ),
  },
  {
    b: -0.6,
    asks: ['distance', 'speed'],
    times: [15, 30, 45, 75, 90, 105, 120, 135, 150, 165, 180, 240],
    names: localized(
      'Mit Viertel- und halben Stunden',
      'Avec des quarts d’heure et des demi-heures',
      'Con quarti d’ora e mezze ore',
      'With quarter and half hours',
      'Cun quarts d’ura e mesas uras',
    ),
  },
  {
    b: 0,
    asks: ['speed'],
    times: [70, 75, 80, 90, 100, 105, 110, 130, 135, 140, 150, 160, 170, 190, 200, 225],
    names: localized(
      'Geschwindigkeit aus Stunden und Minuten',
      'Vitesse à partir d’heures et de minutes',
      'Velocità da ore e minuti',
      'Speed from hours and minutes',
      'Sveltezza ord uras e minutas',
    ),
  },
  {
    b: 0.7,
    asks: ['time'],
    times: [],
    forms: {
      h: [30, 45, 90, 105, 135, 150, 165, 195, 210, 270],
      min: [10, 15, 20, 25, 30, 35, 40, 45, 50],
      hmin: [70, 75, 80, 90, 100, 105, 110, 130, 135, 140, 150, 160, 165, 200],
    },
    names: localized(
      'Zeit aus Strecke und Geschwindigkeit',
      'Durée à partir de la distance et de la vitesse',
      'Durata da distanza e velocità',
      'Time from distance and speed',
      'Durada ord distanza e sveltezza',
    ),
  },
  {
    b: 1.3,
    asks: ['compare'],
    times: [60, 75, 80, 90, 100, 105, 120, 135, 140, 150, 160, 180],
    names: localized(
      'Wer ist schneller?',
      `Qui est plus rapide${NNBSP}?`,
      'Chi è più veloce?',
      'Who is faster?',
      'Tgi è pli svelt?',
    ),
  },
]

/** Distance in km. */
export const dist = (trip: Trip): Rational => R.mul(rat(trip.v), hours(trip.T))

/** A whole distance from 1 to 600 km, within the context's longest trip. */
function fits(ctx: Ctx, v: number, T: number): boolean {
  const s = dist({ v, T })
  return R.isInteger(s) && s.n >= 1 && s.n <= 600 && T <= MAX_T[ctx]
}

/** Speed and time pairs of a context that fit (no retries: the pool is listed). */
function pool(ctx: Ctx, times: readonly number[], extra: (v: number, T: number) => boolean) {
  return SPEEDS[ctx].flatMap((v) =>
    times.filter((T) => fits(ctx, v, T) && extra(v, T)).map((T) => ({ v, T })),
  )
}

/** With a time of whole quarter or half hours or not: the minute route needs friendly steps. */
const friendly = (v: number, T: number) => {
  if (upTo(hours(T), 2)) return true
  const g = gcd60(T)
  return upTo(rat(v * g, 60), 1)
}
const gcd60 = (T: number) => {
  let a = T
  let b = 60
  while (b) [a, b] = [b, a % b]
  return a
}

/** Choice index: 0 A faster, 1 B faster, 2 the same. */
function faster(a: Rational, b: Rational): number {
  const c = R.compare(a, b)
  return c > 0 ? 0 : c < 0 ? 1 : 2
}

/** The time as h + m : 100, what a student reads into "1 h 30 min" as 1.30 h. */
const clockDecimal = (T: number): Rational => rat(Math.floor(T / 60) * 100 + (T % 60), 100)

/**
 * The decimal places of T minutes in hours read as minutes (0.75 h → 75, 1.5 h → 50), when the hours
 * are a decimal with at most two places.
 */
function decimalMinutes(T: number): number | undefined {
  const t = hours(T)
  if (!upTo(t, 2)) return undefined
  return R.toNumber(R.mul(R.sub(t, rat(Math.floor(T / 60))), rat(100)))
}

export const calcGenerator = defineGenerator({
  id: 'qty.speed.calc.basic',
  skill: 'qty.speed.calc',
  levels: LEVELS,
  generate(level, rng): CalcData {
    const ask = rng.pick(level.asks)
    if (ask === 'compare') {
      const ctx = rng.pick(CTXS.filter((c) => pool(c, level.times, friendly).length > 1))
      const trips = pool(ctx, level.times, friendly)
      const a = rng.pick(trips)
      const same = rng.chance(0.2)
      const others = trips.filter(
        (b) => b.T !== a.T && !R.eq(dist(a), dist(b)) && (same ? b.v === a.v : b.v !== a.v),
      )
      const b = others.length > 0 ? rng.pick(others) : rng.pick(trips.filter((x) => x.T !== a.T))
      return { ask, ctx, v: a.v, T: a.T, other: b }
    }
    if (ask === 'time') {
      const forms = level.forms ?? {}
      const form = rng.pick(['h', 'min', 'hmin'] as const)
      const ctxs = CTXS.filter((c) => pool(c, forms[form] ?? [], () => true).length > 0)
      const ctx = rng.pick(ctxs)
      const { v, T } = rng.pick(pool(ctx, forms[form] ?? [], () => true))
      return { ask, ctx, v, T, form }
    }
    const ctx = rng.pick(CTXS.filter((c) => pool(c, level.times, friendly).length > 0))
    const { v, T } = rng.pick(pool(ctx, level.times, friendly))
    return { ask, ctx, v, T }
  },
  check(d, level) {
    const problems: string[] = []
    if (!level.asks.includes(d.ask)) problems.push('item form not in the level')
    const times = d.ask === 'time' ? (level.forms?.[d.form ?? 'h'] ?? []) : level.times
    if (!times.includes(d.T)) problems.push('time not in the level')
    if (!SPEEDS[d.ctx].includes(d.v)) problems.push('speed not realistic for the context')
    if (!fits(d.ctx, d.v, d.T)) problems.push('distance must be whole, 1 to 600 km')
    if (d.ask === 'time' && !d.form) problems.push('time item needs an answer form')
    if (d.ask === 'compare') {
      if (!d.other) problems.push('comparison needs two trips')
      else if (d.other.T === d.T) problems.push('the two times must differ')
    }
    return problems
  },
  answer(d) {
    switch (d.ask) {
      case 'distance':
        return { kind: 'number', value: dist(d) }
      case 'speed':
        return { kind: 'number', value: rat(d.v) }
      case 'time':
        if (d.form === 'h') return { kind: 'number', value: hours(d.T) }
        if (d.form === 'min') return { kind: 'number', value: rat(d.T) }
        return {
          kind: 'compound',
          parts: [
            { value: Math.floor(d.T / 60), unit: 'h' },
            { value: d.T % 60, unit: 'min' },
          ],
        }
      case 'compare':
        return { kind: 'choice', count: 3, correct: faster(rat(d.v), rat(d.other!.v)) }
    }
  },
  bugs(d) {
    const s = dist(d)
    const t = hours(d.T)
    const h = Math.floor(d.T / 60)
    const m = d.T % 60
    const onlyMinutes = d.T < 60
    /** A bug with a number answer, if a student could type it (at most two decimals). */
    const bug = (name: string, r: Rational, when = true): BugDef | undefined =>
      when && upTo(r, 2) ? { tag: `${S}.${name}`, answer: numberValue(r) } : undefined
    switch (d.ask) {
      case 'distance':
        return distinctBugs(numberValue(s), [
          bug('minutes-as-decimal', R.mul(rat(d.v), clockDecimal(d.T)), m !== 0),
          bug('minutes-as-hours', rat(d.v * d.T), onlyMinutes),
          bug('minutes-as-hours', rat(d.v, d.T), onlyMinutes),
        ])
      case 'speed':
        return distinctBugs(numberValue(d.v), [
          bug('minutes-as-decimal', R.div(s, clockDecimal(d.T)), m !== 0),
          bug('minutes-as-hours', R.div(s, rat(d.T)), onlyMinutes),
          bug('minutes-as-hours', R.mul(s, rat(d.T)), onlyMinutes),
          bug('multiplied', R.mul(s, t)),
          bug('divided-wrong-way', R.div(t, s)),
        ])
      case 'time': {
        if (d.form === 'h') {
          return distinctBugs(numberValue(t), [
            bug('time-as-decimal-answer', clockDecimal(d.T), m !== 0),
            bug('divided-wrong-way', R.div(rat(d.v), s)),
          ])
        }
        // The decimal hours read as minutes: 0.75 h → 75 min, 1.5 h → 1 h 50 min.
        const read = decimalMinutes(d.T)
        if (read === undefined) return []
        if (d.form === 'min')
          return distinctBugs(numberValue(d.T), [bug('time-as-decimal-answer', rat(read))])
        const wrong: AnswerValue = { kind: 'compound', values: [h, read] }
        return distinctBugs({ kind: 'compound', values: [h, m] }, [
          { tag: `${S}.time-as-decimal-answer`, answer: wrong },
        ])
      }
      case 'compare': {
        const b = d.other!
        const correct = faster(rat(d.v), rat(b.v))
        const wrong = faster(R.div(s, clockDecimal(d.T)), R.div(dist(b), clockDecimal(b.T)))
        return (d.T % 60 !== 0 || b.T % 60 !== 0) && wrong !== correct
          ? [{ tag: `${S}.minutes-as-decimal`, answer: { kind: 'choice', index: wrong } }]
          : []
      }
    }
  },
  render(d, t) {
    const s = dist(d)
    const args = { ctx: d.ctx, t: time(t, d.T), v: qty(t, 'kmh', d.v), s: qty(t, 'km', s) }
    switch (d.ask) {
      case 'distance':
        return {
          ...t.say(`${S}.prompt.distance`, args),
          scenes: [doubleLine(d, t)],
          input: { kind: 'number', keypad: 'decimal', unit: { text: unitText(t, 'km') } },
        }
      case 'speed':
        return {
          ...t.say(`${S}.prompt.speed`, args),
          scenes: [d.T % 15 === 0 ? doubleLine(d, t) : table(d, t)],
          input: { kind: 'number', keypad: 'decimal', unit: { text: unitText(t, 'kmh') } },
        }
      case 'time': {
        const said = t.say(`${S}.prompt.time`, { ...args, form: d.form! })
        const scenes = [table(d, t)]
        if (d.form === 'hmin')
          return {
            ...said,
            scenes,
            input: { kind: 'compound', units: [unitText(t, 'h'), unitText(t, 'min')] },
          }
        return {
          ...said,
          scenes,
          input: {
            kind: 'number',
            keypad: 'decimal',
            unit: { text: unitText(t, d.form === 'h' ? 'h' : 'min') },
          },
        }
      }
      case 'compare': {
        const b = d.other!
        return {
          ...t.say(`${S}.prompt.compare`, {
            ctx: d.ctx,
            sa: qty(t, 'km', s),
            ta: time(t, d.T),
            sb: qty(t, 'km', dist(b)),
            tb: time(t, b.T),
          }),
          scenes: [compareTable(d, t)],
          input: {
            kind: 'choice',
            options: [t.msg(`${S}.option.a`), t.msg(`${S}.option.b`), t.msg(`${S}.option.same`)],
          },
        }
      }
    }
  },
  explain(d, t) {
    switch (d.ask) {
      case 'distance':
        return explainDistance(d, t)
      case 'speed':
        return explainSpeed(d, t)
      case 'time':
        return explainTime(d, t)
      case 'compare':
        return explainCompare(d, t)
    }
  },
  hints(d, t) {
    const s = dist(d)
    switch (d.ask) {
      case 'distance':
        return [
          t.say(`${S}.hint.per-hour`, { v: qty(t, 'kmh', d.v), km: qty(t, 'km', d.v) }),
          d.T % 60 === 0
            ? t.say(`${S}.hint.whole-hours`, { t: time(t, d.T) })
            : t.say(`${S}.hint.hours`, { t: time(t, d.T), th: qty(t, 'h', hours(d.T)) }),
        ]
      case 'speed':
        return [
          t.say(`${S}.hint.speed`),
          upTo(hours(d.T), 2)
            ? t.say(`${S}.hint.hours`, { t: time(t, d.T), th: qty(t, 'h', hours(d.T)) })
            : t.say(`${S}.hint.minutes`, {
                t: time(t, d.T),
                T: qty(t, 'min', d.T),
                g: qty(t, 'min', gcd60(d.T)),
              }),
        ]
      case 'time':
        return [
          t.say(`${S}.hint.time`),
          t.say(`${S}.hint.time-estimate`, { v: qty(t, 'km', d.v), s: qty(t, 'km', s) }),
        ]
      case 'compare':
        return [
          t.say(`${S}.hint.compare`),
          t.say(`${S}.hint.compare-minutes`, { ta: d.T, tb: d.other!.T }),
        ]
    }
  },
  feedback(tag, d, t) {
    const name = tag.slice(S.length + 1)
    const T = d.T
    switch (name) {
      case 'minutes-as-decimal':
        return d.ask === 'compare'
          ? t.say(`${S}.feedback.minutes-as-decimal-compare`)
          : t.say(`${S}.feedback.minutes-as-decimal`, {
              t: time(t, T),
              wrong: qty(t, 'h', clockDecimal(T)),
            })
      case 'minutes-as-hours':
        return upTo(hours(T), 2)
          ? t.say(`${S}.feedback.minutes-as-hours`, {
              t: time(t, T),
              th: qty(t, 'h', hours(T)),
            })
          : undefined
      case 'multiplied':
        return t.say(`${S}.feedback.multiplied`)
      case 'divided-wrong-way':
        return t.say(
          d.ask === 'time'
            ? `${S}.feedback.divided-wrong-way-time`
            : `${S}.feedback.divided-wrong-way`,
          { v: qty(t, 'km', d.v), s: qty(t, 'km', dist(d)) },
        )
      case 'time-as-decimal-answer': {
        const th = qty(t, 'h', hours(T))
        if (d.form === 'h')
          return t.say(`${S}.feedback.time-as-decimal-h`, {
            t: time(t, T),
            th,
            wrong: t.num(clockDecimal(T)),
          })
        const read = decimalMinutes(T) ?? 0
        return t.say(`${S}.feedback.time-as-decimal-min`, {
          th,
          wrong:
            d.form === 'min'
              ? qty(t, 'min', read)
              : t.say(`${K}.time.hmin`, { h: Math.floor(T / 60), m: read }),
          t: time(t, T),
        })
      }
      default:
        return undefined
    }
  },
})

// Scenes -------------------------------------------------------------------------------

/** Double number line, km over time: 0, 1 h, the whole hours, the trip; "?" at the asked value. */
export function doubleLine(d: CalcData, t: Toolkit, solved = false): DoubleLineScene {
  const end = Math.max(d.T, 60)
  const s = dist(d)
  const asked = (value: Rational | number, isAsked: boolean) =>
    isAsked && !solved ? '?' : t.num(value)
  const marks: DoubleLineScene['marks'][number][] = [{ at: 0, top: '0', bottom: '0' }]
  for (let k = 60; k < end + 1; k += 60) {
    if (k === d.T) continue
    marks.push(
      k === 60
        ? { at: k / end, top: asked(d.v, d.ask === 'speed'), bottom: time(t, k).text, tone: 'b' }
        : { at: k / end, bottom: time(t, k).text },
    )
  }
  marks.push({
    at: d.T / end,
    top: asked(s, d.ask === 'distance'),
    bottom: time(t, d.T).text,
    tone: 'a',
  })
  marks.sort((x, y) => x.at - y.at)
  return { type: 'double-line', marks, topUnit: unitText(t, 'km') }
}

/** Table distance / time: the trip and one hour, "?" in the asked cell. */
export function table(d: CalcData, t: Toolkit, solved = false): TableScene {
  const s = dist(d)
  const km = (v: Rational | number) => qty(t, 'km', v).text
  const ask = (text: string, isAsked: boolean) => (isAsked && !solved ? '?' : text)
  return {
    type: 'table',
    firstColumnHeader: true,
    rows: [
      [t.msg(`${S}.word.distance`), km(s), ask(km(d.v), d.ask === 'speed')],
      [t.msg(`${S}.word.time`), ask(time(t, d.T).text, d.ask === 'time'), time(t, 60).text],
    ],
  }
}

function compareTable(d: CalcData, t: Toolkit): TableScene {
  const b = d.other!
  return {
    type: 'table',
    header: [t.msg(`${S}.word.who`), t.msg(`${S}.word.distance`), t.msg(`${S}.word.time`)],
    firstColumnHeader: true,
    rows: [
      ['A', qty(t, 'km', dist(d)).text, time(t, d.T).text],
      ['B', qty(t, 'km', dist(b)).text, time(t, b.T).text],
    ],
  }
}

// Explanations -------------------------------------------------------------------------

/** "2 h 15 min = 2.25 h", with the time-units sub-solution for h and min. */
function toHours(d: Trip, t: Toolkit): Step {
  const h = Math.floor(d.T / 60)
  const m = d.T % 60
  const step = t.say(`${S}.step.to-hours`, { t: time(t, d.T), th: qty(t, 'h', hours(d.T)) })
  return h > 0 && m > 0 ? { ...step, uses: 'qty.time.units' } : step
}

/** "1 h 20 min = 80 min", opening into qty.time.units. */
function toMinutes(d: Trip, t: Toolkit): Step {
  const h = Math.floor(d.T / 60)
  const m = d.T % 60
  const step = t.say(`${S}.step.to-minutes`, { t: time(t, d.T), T: qty(t, 'min', d.T) })
  return {
    ...step,
    uses: 'qty.time.units',
    sub: {
      skill: 'qty.time.units',
      generator: 'qty.time.units.basic',
      data: { form: 'hm-min', a: h, b: m },
    },
  }
}

function explainDistance(d: CalcData, t: Toolkit): Step[] {
  const s = dist(d)
  const steps: Step[] = [
    t.say(`${S}.step.per-hour`, { v: qty(t, 'kmh', d.v), km: qty(t, 'km', d.v) }),
  ]
  if (d.T % 60 !== 0) steps.push(toHours(d, t))
  steps.push({
    ...t.say(`${S}.step.multiply`, {
      eq: E.eq(E.mul(E.num(d.v), E.num(hours(d.T))), E.num(s)),
      s: qty(t, 'km', s),
    }),
    scene: doubleLine(d, t, true),
  })
  steps.push(t.say(`${S}.step.result-distance`, { s: qty(t, 'km', s), t: time(t, d.T) }))
  return steps
}

function explainSpeed(d: CalcData, t: Toolkit): Step[] {
  const s = dist(d)
  const steps: Step[] = [t.say(`${S}.step.speed-rule`)]
  if (upTo(hours(d.T), 2)) {
    if (d.T % 60 !== 0) steps.push(toHours(d, t))
    steps.push({
      ...t.say(`${S}.step.divide`, { eq: E.eq(E.divide(E.num(s), E.num(hours(d.T))), E.num(d.v)) }),
      uses: 'dec.div',
    })
  } else {
    // Through minutes (theory.md section 5): scale to a friendly part of an hour, then to 60 min.
    const g = gcd60(d.T)
    const part = R.mul(rat(d.v * g), rat(1, 60))
    steps.push(toMinutes(d, t))
    steps.push(
      t.say(`${S}.step.minutes-down`, {
        g: qty(t, 'min', g),
        eq: E.eq(E.divide(E.num(s), E.num(d.T / g)), E.num(part)),
        km: qty(t, 'km', part),
      }),
    )
    steps.push(
      t.say(`${S}.step.minutes-up`, {
        eq: E.eq(E.mul(E.num(part), E.num(60 / g)), E.num(d.v)),
        km: qty(t, 'km', d.v),
      }),
    )
  }
  steps.push({
    ...t.say(`${S}.step.result-speed`, { v: qty(t, 'kmh', d.v) }),
    ...(d.T % 15 === 0 ? { scene: doubleLine(d, t, true) } : { scene: table(d, t, true) }),
  })
  return steps
}

function explainTime(d: CalcData, t: Toolkit): Step[] {
  const s = dist(d)
  const h = Math.floor(d.T / 60)
  const m = d.T % 60
  const steps: Step[] = [
    t.say(`${S}.step.time-rule`, { v: qty(t, 'kmh', d.v), km: qty(t, 'km', d.v) }),
  ]
  if (d.form === 'h') {
    steps.push({
      ...t.say(`${S}.step.divide-time`, {
        eq: E.eq(E.divide(E.num(s), E.num(d.v)), E.num(hours(d.T))),
      }),
      uses: 'dec.div',
    })
    steps.push({
      ...t.say(`${S}.step.result-time`, { t: qty(t, 'h', hours(d.T)) }),
      scene: table(d, t, true),
    })
    return steps
  }
  steps.push(
    t.say(`${S}.step.time-minutes`, {
      eq: E.eq(E.mul(E.frac(E.num(s), d.v), E.num(60)), E.num(d.T)),
      T: qty(t, 'min', d.T),
    }),
  )
  if (d.form === 'hmin')
    steps.push(t.say(`${S}.step.split`, { T: qty(t, 'min', d.T), h: qty(t, 'h', h), m }))
  steps.push({
    ...t.say(`${S}.step.result-time`, { t: time(t, d.T) }),
    scene: table(d, t, true),
  })
  return steps
}

/** One trip's speed through minutes: s : T · 60. */
function tripSpeed(trip: Trip, who: string, t: Toolkit): Step {
  const s = dist(trip)
  return t.say(`${S}.step.compare-trip`, {
    who,
    s: qty(t, 'km', s),
    T: qty(t, 'min', trip.T),
    eq: E.eq(E.mul(E.frac(E.num(s), trip.T), E.num(60)), E.num(trip.v)),
    v: qty(t, 'kmh', trip.v),
  })
}

function explainCompare(d: CalcData, t: Toolkit): Step[] {
  const b = d.other!
  const result = faster(rat(d.v), rat(b.v))
  return [
    t.say(`${S}.step.compare-rule`),
    tripSpeed(d, 'A', t),
    tripSpeed(b, 'B', t),
    t.say(`${S}.step.compare-${result === 0 ? 'a' : result === 1 ? 'b' : 'same'}`, {
      va: qty(t, 'kmh', d.v),
      vb: qty(t, 'kmh', b.v),
    }),
  ]
}
