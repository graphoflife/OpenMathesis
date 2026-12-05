/**
 * qty.clock.minutes (theory.md sections 3–8, year 2): the time to the minute.
 * Level 0 turns quarter-hour words into a clock time (choice); level 1 reads
 * five-minute steps (minutes after the hour as a number, or a choice of digital
 * times); level 2 does the same to the minute; level 3 goes between the dial
 * and the 24-hour clock (afternoon and evening, the hour as a number).
 */
import { E, rat } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Said,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  arrange,
  choiceBugs,
  clock,
  dial,
  keyTime,
  pad2,
  phrase,
  time,
  tkey,
  type Option,
} from './common.ts'

const K = 'qty.clock.minutes'
const NUMBER = `${K}.number-as-minutes`
const ROUNDED = `${K}.hour-rounded-up`
const VOR_NACH = `${K}.vor-nach-swapped`
const TWELVE = `${K}.twelve-as-ten`
const HALB = 'qty.clock.hours.halb-as-half-past'

/**
 * `quarter`: words → clock time (choice); `past`: minutes after the hour (number);
 * `digital`: clock → digital time (choice); `to24`: afternoon words → hour of the
 * 24-hour time (number); `to12`: 24-hour time → hour on the dial (number).
 */
type Form = 'quarter' | 'past' | 'digital' | 'to24' | 'to12'

export interface ClockMinutesData {
  readonly form: Form
  /** Hour on the dial 1–12; for `to24` 1–9; for `to12` the 24-hour hour 13–21. */
  readonly h: number
  readonly m: number
  readonly shift: number
}

interface MinutesLevel extends LevelDef {
  readonly stage: 'quarter' | 'fives' | 'any' | 'day'
}

const LEVELS: readonly MinutesLevel[] = [
  {
    b: -1.2,
    stage: 'quarter',
    names: localized(
      'Viertelstunden',
      'Quarts d’heure',
      'Quarti d’ora',
      'Quarter hours',
      'Quarts d’ura',
    ),
  },
  {
    b: -0.4,
    stage: 'fives',
    names: localized(
      'In Fünferschritten',
      'De cinq en cinq minutes',
      'Di cinque in cinque minuti',
      'In steps of five minutes',
      'En pass da tschintg minutas',
    ),
  },
  {
    b: 0.3,
    stage: 'any',
    names: localized(
      'Auf die Minute',
      'À la minute près',
      'Al minuto',
      'To the minute',
      'Sin la minuta',
    ),
  },
  {
    b: 1.0,
    stage: 'day',
    names: localized(
      '24-Stunden-Uhr',
      'Horloge de 24 heures',
      'Orologio di 24 ore',
      '24-hour clock',
      'Ura da 24 uras',
    ),
  },
]

const daypart = (h24: number) => (h24 < 18 ? 'afternoon' : 'evening')

function options(d: ClockMinutesData): (Option | undefined)[] {
  const { h, m } = d
  if (d.form === 'quarter') {
    if (m === 15) {
      return [
        { key: tkey(h, 15) },
        { key: tkey(dial(h - 1), 45), tag: VOR_NACH },
        { key: tkey(h, 45) },
      ]
    }
    if (m === 45) {
      return [
        { key: tkey(h, 45) },
        { key: tkey(dial(h + 1), 15), tag: VOR_NACH },
        { key: tkey(dial(h + 1), 45), tag: ROUNDED },
      ]
    }
    return [
      { key: tkey(h, 30) },
      { key: tkey(dial(h + 1), 30), tag: HALB },
      { key: tkey(dial(h + 1), 0) },
    ]
  }
  if (d.form === 'digital') {
    return [
      { key: tkey(h, m) },
      m % 5 === 0 && m >= 10 ? { key: tkey(h, m / 5), tag: NUMBER } : undefined,
      { key: tkey(dial(h + 1), m), ...(m >= 30 ? { tag: ROUNDED } : {}) },
      { key: tkey(dial(h - 1), m) },
    ]
  }
  return []
}

const arranged = (d: ClockMinutesData) => arrange(options(d), d.shift)
const isChoice = (d: ClockMinutesData) => d.form === 'quarter' || d.form === 'digital'

function numberAnswer(d: ClockMinutesData): number {
  switch (d.form) {
    case 'to24':
      return d.h + 12
    case 'to12':
      return d.h - 12
    default:
      return d.m
  }
}

/** The long hand: "points to the 4" (k · 5 = m) or "r small lines after the k". */
function longHand(d: ClockMinutesData, t: Toolkit): Said {
  const k = Math.floor(d.m / 5)
  const r = d.m % 5
  if (r === 0) {
    return t.say(`${K}.step.long-fives`, { k, eq: E.eq(E.mul(E.num(k), E.num(5)), E.num(d.m)) })
  }
  if (k === 0) return t.say(`${K}.step.long-lines-twelve`, { r })
  return t.say(`${K}.step.long-lines`, {
    k,
    r,
    eq: E.eq(E.add(E.mul(E.num(k), E.num(5)), E.num(r)), E.num(d.m)),
  })
}

export const clockMinutesGenerator = defineGenerator({
  id: 'qty.clock.minutes.basic',
  skill: 'qty.clock.minutes',
  levels: LEVELS,
  generate(level, rng): ClockMinutesData {
    const shift = rng.int(0, 3)
    switch (level.stage) {
      case 'quarter':
        return { form: 'quarter', h: rng.int(1, 12), m: rng.pick([15, 30, 45]), shift }
      case 'fives':
        return {
          form: rng.chance(0.6) ? 'past' : 'digital',
          h: rng.int(1, 12),
          m: 5 * rng.int(1, 11),
          shift,
        }
      case 'any': {
        // Mostly minutes off the five-minute marks (3:37), some on them.
        const m = rng.chance(0.75) ? 5 * rng.int(0, 11) + rng.int(1, 4) : 5 * rng.int(1, 11)
        return { form: rng.chance(0.5) ? 'past' : 'digital', h: rng.int(1, 12), m, shift }
      }
      case 'day':
        return rng.chance(0.6)
          ? { form: 'to24', h: rng.int(1, 9), m: rng.pick([0, 15, 30, 45]), shift }
          : { form: 'to12', h: rng.int(13, 21), m: 0, shift }
    }
  },
  check(d, level) {
    const problems: string[] = []
    const fives = d.m % 5 === 0
    switch (level.stage) {
      case 'quarter':
        if (d.form !== 'quarter' || ![15, 30, 45].includes(d.m)) problems.push('quarter hours')
        break
      case 'fives':
        if (d.form !== 'past' && d.form !== 'digital') problems.push('form')
        if (!fives || d.m < 5 || d.m > 55) problems.push('five-minute steps 5–55')
        break
      case 'any':
        if (d.form !== 'past' && d.form !== 'digital') problems.push('form')
        if (d.m < 1 || d.m > 59) problems.push('minutes 1–59')
        break
      case 'day':
        if (d.form === 'to24' && (d.h < 1 || d.h > 9 || ![0, 15, 30, 45].includes(d.m)))
          problems.push('13:00–21:45 in quarter hours')
        else if (d.form === 'to12' && (d.h < 13 || d.h > 21 || d.m !== 0))
          problems.push('full hours 13–21')
        else if (d.form !== 'to24' && d.form !== 'to12') problems.push('form')
        break
    }
    if (d.form !== 'to12' && (d.h < 1 || d.h > 12)) problems.push('hour on the dial 1–12')
    if (isChoice(d) && arranged(d).list.length < 3) problems.push('3–4 options')
    return problems
  },
  answer(d) {
    if (isChoice(d)) {
      const a = arranged(d)
      return { kind: 'choice', count: a.list.length, correct: a.correct }
    }
    return { kind: 'number', value: rat(numberAnswer(d)) }
  },
  bugs(d) {
    if (isChoice(d)) return choiceBugs(arranged(d))
    const x = numberAnswer(d)
    switch (d.form) {
      case 'past':
        return distinctBugs(numberValue(x), [
          d.m % 5 === 0 && d.m >= 10 ? { tag: NUMBER, answer: numberValue(d.m / 5) } : undefined,
        ])
      case 'to24':
        return distinctBugs(numberValue(x), [{ tag: TWELVE, answer: numberValue(d.h + 10) }])
      default:
        return distinctBugs(numberValue(x), [{ tag: TWELVE, answer: numberValue(d.h - 10) }])
    }
  },
  render(d, t) {
    const opts = () => arranged(d).list.map((o) => keyTime(t, o.key).text)
    switch (d.form) {
      case 'quarter':
        return {
          ...t.say(`${K}.prompt.quarter`, { said: phrase(t, d.h, d.m) }),
          input: { kind: 'choice', options: opts() },
        }
      case 'past':
        return {
          ...t.say(`${K}.prompt.past`, { h: d.h }),
          scenes: [clock(d.h, d.m, { conceal: true })],
          input: { kind: 'number', unit: { text: t.msg('qty.time.unit.min') } },
        }
      case 'digital':
        return {
          ...t.say(`${K}.prompt.digital`),
          scenes: [clock(d.h, d.m, { conceal: true })],
          input: { kind: 'choice', options: opts() },
        }
      case 'to24':
        return {
          ...t.say(`${K}.prompt.to24`, {
            said: phrase(t, d.h, d.m),
            part: daypart(d.h + 12),
          }),
          scenes: [clock(d.h, d.m)],
          input: { kind: 'number', after: `:${pad2(d.m)}` },
        }
      case 'to12':
        return {
          ...t.say(`${K}.prompt.to12`, { said: time(t, d.h, 0) }),
          input: { kind: 'number', after: t.msg('qty.clock.hours.oclock') },
        }
    }
  },
  explain(d, t) {
    switch (d.form) {
      case 'quarter':
        return [
          t.say(`${K}.step.q${d.m}`, {
            said: phrase(t, d.h, d.m),
            h: d.h,
            n: dial(d.h + 1),
          }),
          { ...t.say(`${K}.step.time`, { said: time(t, d.h, d.m) }), scene: clock(d.h, d.m) },
        ]
      case 'past':
      case 'digital':
        return [
          t.say(`${K}.step.short`, { h: d.h, n: dial(d.h + 1) }),
          longHand(d, t),
          {
            ...t.say(`${K}.step.result`, { said: time(t, d.h, d.m), m: d.m, h: d.h }),
            scene: clock(d.h, d.m, { digital: true }),
          },
        ]
      case 'to24': {
        const h24 = d.h + 12
        return [
          t.say(`${K}.step.dial`, { said: time(t, d.h, d.m) }),
          t.say(`${K}.step.plus-twelve`, {
            eq: E.eq(E.add(E.num(d.h), E.num(12)), E.num(h24)),
          }),
          {
            ...t.say(`${K}.step.time`, { said: time(t, h24, d.m) }),
            scene: clock(h24, d.m, { digital: true }),
          },
        ]
      }
      case 'to12':
        return [
          t.say(`${K}.step.dial-again`),
          t.say(`${K}.step.minus-twelve`, {
            eq: E.eq(E.sub(E.num(d.h), E.num(12)), E.num(d.h - 12)),
          }),
          {
            ...t.say(`${K}.step.dial-result`, { h: d.h - 12, part: daypart(d.h) }),
            scene: clock(d.h, 0, { digital: true }),
          },
        ]
    }
  },
  hints(d, t) {
    const k = Math.floor(d.m / 5)
    const long =
      d.m % 5 === 0
        ? t.say(`${K}.hint.long-on`, { k })
        : k === 0
          ? t.say(`${K}.hint.lines-twelve`)
          : t.say(`${K}.hint.lines`, { k })
    switch (d.form) {
      case 'quarter':
        return [
          t.say(`${K}.hint.q${d.m}`),
          t.say(`${K}.hint.q${d.m}-time`, { h: d.h, n: dial(d.h + 1) }),
        ]
      case 'past':
        return [t.say(`${K}.hint.fives`), long]
      case 'digital':
        return [t.say(`${K}.hint.short-first`), long]
      case 'to24':
        return [
          t.say(`${K}.hint.plus-twelve`),
          t.say(`${K}.hint.calc`, { expr: E.add(E.num(d.h), E.num(12)) }),
        ]
      case 'to12':
        return [
          t.say(`${K}.hint.minus-twelve`),
          t.say(`${K}.hint.calc`, { expr: E.sub(E.num(d.h), E.num(12)) }),
        ]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case NUMBER:
        return t.say(`${K}.feedback.number`, { k: d.m / 5, m: d.m })
      case ROUNDED:
        return t.say(`${K}.feedback.rounded`, { h: d.h, n: dial(d.h + 1) })
      case VOR_NACH:
        return d.m === 15
          ? t.say(`${K}.feedback.nach`, { said: phrase(t, d.h, 15), h: d.h })
          : t.say(`${K}.feedback.vor`, { said: phrase(t, d.h, 45), n: dial(d.h + 1) })
      case HALB:
        return t.say(`${K}.feedback.halb`, { said: phrase(t, d.h, 30), n: dial(d.h + 1) })
      case TWELVE:
        return t.say(d.form === 'to24' ? `${K}.feedback.plus-ten` : `${K}.feedback.minus-ten`)
      default:
        return undefined
    }
  },
})
