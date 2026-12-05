/**
 * Generators of zeit.spannen (theory.md sections 3, 6 and 7): hours and
 * minutes to minutes (`zeit.hmin`), and the span between two clock times by
 * counting up to the full hour on a Zeitstrahl (`zeit.spanne`).
 */
import { rat, type Locale, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type LevelDef,
  type NumberLineScene,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'

// Hours and minutes to minutes ------------------------------------------------------

export interface HminData {
  readonly h: number
  readonly m: number
}

interface HminLevel extends LevelDef {
  readonly maxH: number
  /** Minutes: none, in fives, or any. */
  readonly minutes: 'none' | 'fives' | 'any'
}

const HMIN_LEVELS: readonly HminLevel[] = [
  {
    b: -1,
    maxH: 3,
    minutes: 'none',
    names: localized(
      'Ganze Stunden: 2 h',
      'Heures entières : 2 h',
      'Ore intere: 2 h',
      'Whole hours: 2 h',
      'Uras entiras: 2 h',
    ),
  },
  {
    b: 0,
    maxH: 3,
    minutes: 'fives',
    names: localized(
      'Stunden und Minuten in Fünfern: 1 h 25 min',
      'Heures et minutes par cinq : 1 h 25 min',
      'Ore e minuti a cinque a cinque: 1 h 25 min',
      'Hours and minutes in fives: 1 h 25 min',
      'Uras e minutas en tschintgs: 1 h 25 min',
    ),
  },
  {
    b: 0.8,
    maxH: 4,
    minutes: 'any',
    names: localized(
      'Beliebige Minuten: 3 h 47 min',
      'Minutes quelconques : 3 h 47 min',
      'Minuti qualsiasi: 3 h 47 min',
      'Any minutes: 3 h 47 min',
      'Minutas qualunas: 3 h 47 min',
    ),
  },
]

export const hminGenerator = defineGenerator<HminData, HminLevel>({
  id: 'zeit.hmin.basic',
  skill: 'zeit.hmin',
  levels: HMIN_LEVELS,
  generate(level, rng) {
    const h = rng.int(1, level.maxH)
    const m =
      level.minutes === 'none' ? 0 : level.minutes === 'fives' ? 5 * rng.int(1, 11) : rng.int(1, 59)
    return { h, m }
  },
  check(d, level) {
    const problems: string[] = []
    if (d.h < 1 || d.h > level.maxH) problems.push('hours out of range')
    if (level.minutes === 'none' && d.m !== 0) problems.push('whole hours only')
    if (level.minutes === 'fives' && (d.m % 5 !== 0 || d.m === 0)) problems.push('minutes in fives')
    if (d.m < 0 || d.m > 59) problems.push('minutes 0–59')
    return problems
  },
  answer: (d) => ({ kind: 'number', value: rat(d.h * 60 + d.m) }),
  bugs: (d) =>
    distinctBugs(numberValue(d.h * 60 + d.m), [
      { tag: 'zeit.hmin.hundred', answer: numberValue(d.h * 100 + d.m) },
      d.m > 0 ? { tag: 'zeit.hmin.add-numbers', answer: numberValue(d.h + d.m) } : undefined,
    ]),
  feedback: (tag, d, t) =>
    tag === 'zeit.hmin.hundred'
      ? t.say('zeit.hmin.fb.hundred', { h: d.h })
      : tag === 'zeit.hmin.add-numbers'
        ? t.say('zeit.hmin.fb.add-numbers', { h: d.h, m: d.m })
        : undefined,
  render: (d, t) => ({
    ...(d.m === 0 ? t.say('zeit.hmin.prompt.whole', { h: d.h }) : t.say('zeit.hmin.prompt', d)),
    input: { kind: 'number', after: 'min' },
  }),
  explain: (d, t) => [
    t.say('zeit.hmin.step.hours', { h: d.h, hm: d.h * 60 }),
    ...(d.m > 0
      ? [t.say('zeit.hmin.step.add', { hm: d.h * 60, m: d.m, total: d.h * 60 + d.m })]
      : []),
  ],
  hints: (d, t) => [t.say('zeit.hmin.hint1'), t.say('zeit.hmin.hint2', { h: d.h })],
})

// The span between two clock times ---------------------------------------------------

/** Start and end in minutes after midnight. */
export interface SpanData {
  readonly start: number
  readonly end: number
}

interface SpanLevel extends LevelDef {
  readonly kind: 'inside' | 'cross' | 'hours'
}

const SPAN_LEVELS: readonly SpanLevel[] = [
  {
    b: -0.8,
    kind: 'inside',
    names: localized(
      'Innerhalb einer Stunde: 14:10 bis 14:45',
      'Dans la même heure : de 14 h 10 à 14 h 45',
      'Nella stessa ora: dalle 14:10 alle 14:45',
      'Within one hour: 14:10 to 14:45',
      'Entaifer ina ura: 14:10 fin 14:45',
    ),
  },
  {
    b: 0.1,
    kind: 'cross',
    names: localized(
      'Über die volle Stunde: 14:35 bis 15:20',
      "Par-dessus l'heure pleine : de 14 h 35 à 15 h 20",
      "Oltre l'ora piena: dalle 14:35 alle 15:20",
      'Across the full hour: 14:35 to 15:20',
      "Sur l'ura plaina: 14:35 fin 15:20",
    ),
  },
  {
    b: 0.9,
    kind: 'hours',
    names: localized(
      'Über mehrere Stunden: 13:40 bis 15:15',
      'Sur plusieurs heures : de 13 h 40 à 15 h 15',
      'Su più ore: dalle 13:40 alle 15:15',
      'Over several hours: 13:40 to 15:15',
      'Sur pliras uras: 13:40 fin 15:15',
    ),
  },
]

const hourOf = (x: number) => Math.floor(x / 60)
const minOf = (x: number) => x % 60

/** A clock time in the locale's way of writing it: 14:35, or 14 h 35 in French. */
export function clock(x: number, locale: Locale): string {
  const h = hourOf(x)
  const m = String(minOf(x)).padStart(2, '0')
  return locale === 'fr-CH' ? `${h} h ${m}` : `${h}:${m}`
}

/** The stops of counting up: start, the full hours between, end. */
function stopsOf(d: SpanData): number[] {
  const stops = [d.start]
  let next = (hourOf(d.start) + 1) * 60
  if (next >= d.end) return [d.start, d.end]
  stops.push(next)
  // All full hours as one jump.
  next = hourOf(d.end) * 60
  if (next > stops[stops.length - 1]!) stops.push(next)
  if (d.end > stops[stops.length - 1]!) stops.push(d.end)
  return stops
}

function zeitstrahl(d: SpanData, locale: Locale, ask: boolean): NumberLineScene {
  const stops = stopsOf(d)
  return {
    type: 'number-line',
    min: d.start,
    max: d.end,
    tick: 1,
    labelEvery: 1,
    empty: true,
    marks: stops.map((at, i) => ({
      at,
      tone: i === 0 || i === stops.length - 1 ? 'a' : 'b',
      label: clock(at, locale),
    })),
    jumps: stops.slice(1).map((to, i) => ({
      from: stops[i]!,
      to,
      label: ask ? '?' : `${to - stops[i]!} min`,
    })),
    ...(ask ? { conceal: true } : {}),
  }
}

function pickSpan(level: SpanLevel, rng: Rng): SpanData {
  const hour = rng.int(7, 17)
  switch (level.kind) {
    case 'inside': {
      const span = 5 * rng.int(2, 10)
      const start = hour * 60 + 5 * rng.int(0, (60 - span) / 5 - 1)
      return { start, end: start + span }
    }
    case 'cross': {
      // Minutes before and after the full hour; together less than an hour.
      const before = rng.int(2, 55)
      const after = rng.int(1, 59 - before)
      const full = (hour + 1) * 60
      return { start: full - before, end: full + after }
    }
    case 'hours': {
      const start = hour * 60 + rng.int(5, 55)
      const span = rng.int(65, 150)
      return { start, end: start + span }
    }
  }
}

export const spanGenerator = defineGenerator<SpanData, SpanLevel>({
  id: 'zeit.spanne.basic',
  skill: 'zeit.spanne',
  levels: SPAN_LEVELS,
  generate: (level, rng) => pickSpan(level, rng),
  check(d, level) {
    const problems: string[] = []
    const span = d.end - d.start
    if (span <= 0) problems.push('the end is after the start')
    if (d.start < 7 * 60 || d.end > 21 * 60) problems.push('between 7:00 and 21:00')
    const crosses = hourOf(d.end) !== hourOf(d.start) && minOf(d.end) !== 0
    if (level.kind === 'inside' && (crosses || span < 10 || span > 50))
      problems.push('inside one hour, 10–50 min')
    if (level.kind === 'cross' && (!crosses || span >= 60 || minOf(d.start) === 0))
      problems.push('crossing the hour, less than 60 min')
    if (level.kind === 'hours' && (span < 65 || span > 150)) problems.push('65–150 min')
    return problems
  },
  answer: (d) => ({ kind: 'number', value: rat(d.end - d.start) }),
  bugs(d) {
    const crosses = hourOf(d.end) !== hourOf(d.start)
    const asNumber = (x: number) => 100 * hourOf(x) + minOf(x)
    return distinctBugs(numberValue(d.end - d.start), [
      crosses
        ? { tag: 'zeit.spanne.decimal', answer: numberValue(asNumber(d.end) - asNumber(d.start)) }
        : undefined,
      crosses
        ? {
            tag: 'zeit.spanne.minutes-only',
            answer: numberValue(Math.abs(minOf(d.end) - minOf(d.start))),
          }
        : undefined,
      crosses
        ? {
            tag: 'zeit.spanne.hour-only',
            answer: numberValue(60 * (hourOf(d.end) - hourOf(d.start))),
          }
        : undefined,
    ])
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'zeit.spanne.decimal':
        return t.say('zeit.spanne.fb.decimal')
      case 'zeit.spanne.minutes-only':
        return t.say('zeit.spanne.fb.minutes-only', {
          full: clock((hourOf(d.start) + 1) * 60, t.locale),
        })
      case 'zeit.spanne.hour-only':
        return t.say('zeit.spanne.fb.hour-only')
      default:
        return undefined
    }
  },
  render: (d, t) => ({
    ...t.say('zeit.spanne.prompt', {
      start: clock(d.start, t.locale),
      end: clock(d.end, t.locale),
    }),
    scenes: [zeitstrahl(d, t.locale, true)],
    input: { kind: 'number', after: 'min' },
  }),
  explain(d, t: Toolkit): Step[] {
    const stops = stopsOf(d)
    const jumps = stops.slice(1).map((to, i) => [stops[i]!, to] as const)
    const steps: Step[] = jumps.map(([from, to]) =>
      t.say(
        minOf(from) === 0 && minOf(to) === 0
          ? 'zeit.spanne.step.hours'
          : minOf(to) === 0
            ? 'zeit.spanne.step.to-full'
            : 'zeit.spanne.step.jump',
        {
          from: clock(from, t.locale),
          to: clock(to, t.locale),
          min: to - from,
          h: (to - from) / 60,
        },
      ),
    )
    const total = d.end - d.start
    steps.push({
      ...(jumps.length > 1
        ? t.say('zeit.spanne.step.sum', {
            parts: jumps.map(([a, b]) => String(b - a)).join(' + '),
            total,
          })
        : t.say('zeit.spanne.step.total', { total })),
      scene: zeitstrahl(d, t.locale, false),
    })
    if (total >= 60)
      steps.push(t.say('zeit.spanne.step.hmin', { total, h: hourOf(total), m: minOf(total) }))
    return steps
  },
  hints: (d, t) => [
    t.say('zeit.spanne.hint1'),
    t.say('zeit.spanne.hint2', {
      start: clock(d.start, t.locale),
      full: clock((hourOf(d.start) + 1) * 60, t.locale),
    }),
  ],
})

export const generators = [hminGenerator, spanGenerator]
