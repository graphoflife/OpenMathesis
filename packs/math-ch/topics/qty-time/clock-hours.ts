/**
 * qty.clock.hours (theory.md sections 3–8, year 1): full and half hours.
 * Level 0 reads a full hour off the clock (number); level 1 names a half hour
 * ("halb vier", choice of words); level 2 also turns words into a clock time
 * (choice of digital times); level 3 asks for the time one hour later.
 * Choice options are text: a choice of clock pictures is not possible yet.
 */
import { rat } from '@openmathesis/core'
import { defineGenerator, type LevelDef, localized } from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  arrange,
  choiceBugs,
  clock,
  dial,
  hourWord,
  keyTime,
  phrase,
  tkey,
  type Option,
} from './common.ts'

const K = 'qty.clock.hours'
const HANDS = `${K}.hands-swapped`
const HALB = `${K}.halb-as-half-past`

/** `read`: full hour → number; `words`: half hour → words; `time`: words → digital time; `later`: one hour later. */
type Form = 'read' | 'words' | 'time' | 'later'

export interface ClockHoursData {
  readonly form: Form
  /** Hour on the dial, 1–12 (the hour the short hand has passed). */
  readonly h: number
  /** 0 or 30. */
  readonly m: number
  /** Rotation of the options. */
  readonly shift: number
}

interface HoursLevel extends LevelDef {
  readonly forms: readonly Form[]
}

const LEVELS: readonly HoursLevel[] = [
  {
    b: -1.2,
    forms: ['read'],
    names: localized('Volle Stunden', 'Heures pleines', 'Ore intere', 'Full hours', 'Uras entiras'),
  },
  {
    b: -0.5,
    forms: ['words', 'read'],
    names: localized('Halbe Stunden', 'Demi-heures', 'Mezze ore', 'Half hours', 'Mesas uras'),
  },
  {
    b: 0.3,
    forms: ['time', 'words'],
    names: localized(
      'Wörter und Uhrzeit',
      'Mots et heure',
      'Parole e ora',
      'Words and times',
      'Pleds ed ura',
    ),
  },
  {
    b: 1.1,
    forms: ['later'],
    names: localized(
      'Eine Stunde später',
      'Une heure plus tard',
      'Un’ora dopo',
      'One hour later',
      'Ina ura pli tard',
    ),
  },
]

/** The options of a choice item, correct first. */
function options(d: ClockHoursData): (Option | undefined)[] {
  const { h, m } = d
  switch (d.form) {
    case 'words':
      // Phrases "full:h" / "half:h" (h = the hour passed).
      return [
        { key: `half:${h}` },
        { key: `half:${dial(h - 1)}`, tag: HALB },
        { key: `full:${dial(h + 1)}` },
      ]
    case 'time':
      return [
        { key: tkey(h, 30) },
        { key: tkey(dial(h + 1), 30), tag: HALB },
        { key: tkey(dial(h + 1), 0) },
      ]
    case 'later':
      if (m === 30) {
        return [
          { key: `half:${dial(h + 1)}` },
          { key: `half:${h}`, tag: HALB },
          { key: `full:${dial(h + 1)}` },
        ]
      }
      return [
        { key: `full:${dial(h + 1)}` },
        h === 12 ? undefined : { key: 'full:1', tag: HANDS },
        { key: `full:${dial(h - 1)}` },
        { key: `full:${dial(h + 2)}` },
      ]
    case 'read':
      return []
  }
}

const arranged = (d: ClockHoursData) => arrange(options(d), d.shift)

/** The text of an option key. */
function optionText(t: Parameters<typeof phrase>[0], key: string): string {
  if (key.startsWith('full:')) return phrase(t, Number(key.slice(5)), 0).text
  if (key.startsWith('half:')) return phrase(t, Number(key.slice(5)), 30).text
  return keyTime(t, key).text
}

export const clockHoursGenerator = defineGenerator({
  id: 'qty.clock.hours.basic',
  skill: 'qty.clock.hours',
  levels: LEVELS,
  generate(level, rng): ClockHoursData {
    const form = rng.pick(level.forms)
    const h = rng.int(1, 12)
    const m = form === 'read' ? 0 : form === 'later' ? rng.pick([0, 30]) : 30
    return { form, h, m, shift: rng.int(0, 2) }
  },
  check(d, level) {
    const problems: string[] = []
    if (!level.forms.includes(d.form)) problems.push('form of the level')
    if (!(Number.isInteger(d.h) && d.h >= 1 && d.h <= 12)) problems.push('hour 1–12')
    if (d.form === 'read' && d.m !== 0) problems.push('full hours only')
    if ((d.form === 'words' || d.form === 'time') && d.m !== 30) problems.push('half hours only')
    if (d.m !== 0 && d.m !== 30) problems.push('full or half hours')
    if (d.form !== 'read' && arranged(d).list.length < 3) problems.push('3–4 options')
    return problems
  },
  answer(d) {
    if (d.form === 'read') return { kind: 'number', value: rat(d.h) }
    const a = arranged(d)
    return { kind: 'choice', count: a.list.length, correct: a.correct }
  },
  bugs(d) {
    if (d.form === 'read') {
      return distinctBugs(numberValue(d.h), [
        d.h === 12 ? undefined : { tag: HANDS, answer: numberValue(12) },
      ])
    }
    return choiceBugs(arranged(d))
  },
  render(d, t) {
    const opts = () => arranged(d).list.map((o) => optionText(t, o.key))
    switch (d.form) {
      case 'read':
        return {
          ...t.say(`${K}.prompt.read`),
          scenes: [clock(d.h, 0, { conceal: true })],
          input: { kind: 'number', after: t.msg(`${K}.oclock`) },
        }
      case 'words':
        return {
          ...t.say(`${K}.prompt.words`),
          scenes: [clock(d.h, 30, { conceal: true })],
          input: { kind: 'choice', options: opts() },
        }
      case 'time':
        return {
          ...t.say(`${K}.prompt.time`, { said: phrase(t, d.h, 30) }),
          input: { kind: 'choice', options: opts() },
        }
      case 'later':
        return {
          ...t.say(`${K}.prompt.later`),
          scenes: [clock(d.h, d.m, { conceal: true })],
          input: { kind: 'choice', options: opts() },
        }
    }
  },
  explain(d, t) {
    const hw = hourWord(t, d.h)
    const next = hourWord(t, d.h + 1)
    switch (d.form) {
      case 'read':
        return [
          t.say(`${K}.step.short`, { h: d.h }),
          t.say(`${K}.step.long-twelve`),
          { ...t.say(`${K}.step.full`, { h: d.h }), scene: clock(d.h, 0, { digital: true }) },
        ]
      case 'words':
      case 'time':
        return [
          t.say(`${K}.step.long-six`),
          t.say(`${K}.step.between`, { h: d.h, next: dial(d.h + 1) }),
          {
            ...t.say(`${K}.step.half`, {
              said: phrase(t, d.h, 30),
              hw,
              next,
              h: d.h,
              n: dial(d.h + 1),
            }),
            scene: clock(d.h, 30, { digital: true }),
          },
        ]
      case 'later': {
        const now = phrase(t, d.h, d.m)
        const later = phrase(t, d.h + 1, d.m)
        return [
          t.say(`${K}.step.now`, { said: now }),
          t.say(`${K}.step.one-more`),
          { ...t.say(`${K}.step.later`, { said: later }), scene: clock(d.h + 1, d.m) },
        ]
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'read':
        return [t.say(`${K}.hint.short`), t.say(`${K}.hint.short-number`)]
      case 'words':
        return [
          t.say(`${K}.hint.long-six`),
          t.say(`${K}.hint.between`, { h: d.h, next: dial(d.h + 1) }),
        ]
      case 'time':
        return [
          t.say(`${K}.hint.half-means`, { said: phrase(t, d.h, 30), n: dial(d.h + 1) }),
          t.say(`${K}.hint.half-before`, { n: dial(d.h + 1), h: d.h }),
        ]
      case 'later':
        return [t.say(`${K}.hint.read-first`), t.say(`${K}.hint.short-one-more`)]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case HANDS:
        return t.say(`${K}.feedback.hands`)
      case HALB:
        return d.form === 'later'
          ? t.say(`${K}.feedback.halb-now`, { said: phrase(t, d.h, 30) })
          : t.say(`${K}.feedback.halb`, {
              said: phrase(t, d.h, 30),
              n: dial(d.h + 1),
              h: d.h,
            })
      default:
        return undefined
    }
  },
})
