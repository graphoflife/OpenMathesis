/**
 * Helpers shared by the generators of qty.time: clock times as text, the spoken
 * clock phrases of section 1 of theory.md, the clock scene and choice options.
 */
import type { AnswerValue } from '@openmathesis/core'
import type { BugDef, ClockScene, Said, Toolkit } from '@openmathesis/pack-sdk'
import { distinctBugs } from '@openmathesis/pack-sdk'

/** Hour on the dial: 0 and 12 → 12, 13 → 1. */
export const dial = (h: number) => ((((h - 1) % 12) + 12) % 12) + 1

/** Hour of the day 0–23. */
export const day = (h: number) => ((h % 24) + 24) % 24

export const pad2 = (m: number) => (m < 10 ? `0${m}` : String(m))

/** A clock time as written in the locale ("15:20"), from minutes since midnight. */
export function timeAt(t: Toolkit, minutes: number): Said {
  const total = ((minutes % 1440) + 1440) % 1440
  return t.say('qty.time.hm', { h: String(Math.floor(total / 60)), mm: pad2(total % 60) })
}

export const time = (t: Toolkit, h: number, m: number): Said => timeAt(t, 60 * h + m)

/** The word for an hour of the dial ("drei", "three"). */
export const hourWord = (t: Toolkit, h: number): Said => t.say(`qty.clock.hour.${dial(h)}`)

/**
 * The school phrase for h:m with m 0, 15, 30 or 45 on the dial: "drei Uhr",
 * "Viertel nach drei", "halb vier", "Viertel vor vier".
 */
export function phrase(t: Toolkit, h: number, m: number): Said {
  const key = m === 0 ? 'full' : m === 15 ? 'quarter-past' : m === 30 ? 'half' : 'quarter-to'
  return t.say(`qty.clock.say.${key}`, {
    h: dial(h),
    hw: hourWord(t, h),
    next: hourWord(t, h + 1),
  })
}

export function clock(
  h: number,
  m: number,
  options: { digital?: boolean; conceal?: boolean } = {},
): ClockScene {
  return {
    type: 'clock',
    hours: h,
    minutes: m,
    ...(options.digital ? { digital: true } : {}),
    ...(options.conceal ? { conceal: true } : {}),
  }
}

/** One option of a choice item; the first option of a list is the correct one. */
export interface Option {
  readonly key: string
  readonly tag?: string
}

/**
 * At most four options without duplicates (the first wins, so the correct option and
 * earlier mistakes stay), rotated by `shift` so the right one moves with the data.
 */
export function arrange(options: readonly (Option | undefined)[], shift: number) {
  const seen = new Set<string>()
  const list: Option[] = []
  for (const o of options) {
    if (o && !seen.has(o.key) && list.length < 4) {
      seen.add(o.key)
      list.push(o)
    }
  }
  const s = ((shift % list.length) + list.length) % list.length
  const rotated = [...list.slice(s), ...list.slice(0, s)]
  return { list: rotated, correct: rotated.indexOf(list[0]!) }
}

export const choiceValue = (index: number): AnswerValue => ({ kind: 'choice', index })

export function choiceBugs(arranged: ReturnType<typeof arrange>): BugDef[] {
  return distinctBugs(
    choiceValue(arranged.correct),
    arranged.list.map((o, i) => (o.tag ? { tag: o.tag, answer: choiceValue(i) } : undefined)),
  )
}

/** A clock-time option key "h:m" (minutes since midnight, wrapped to a day). */
export const tkey = (h: number, m: number) => {
  const total = (((60 * h + m) % 1440) + 1440) % 1440
  return `${Math.floor(total / 60)}:${total % 60}`
}

/** The clock time of a key made by `tkey`. */
export function keyTime(t: Toolkit, key: string): Said {
  const [h, m] = key.split(':').map(Number)
  return time(t, h!, m!)
}
