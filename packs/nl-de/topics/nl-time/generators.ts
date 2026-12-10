/**
 * Generators of nl.time (theory.md sections 4 and 7):
 * - nl.time.days.basic (fact, one review card per word): level 1 picks the
 *   Dutch day for a German one (choice), level 2 types the day, level 3 types
 *   the month, level 4 the day after or before a day, or the month by its
 *   number, level 5 the other time words (vandaag, de ochtend, de zomer, …).
 * - nl.time.clock.basic: a clock shows the time. Level 1 reads a Dutch time
 *   and picks it (choice, full and half hours), level 2 types full and half
 *   hours, level 3 builds "Het is kwart over vijf." from tiles, level 4 types
 *   quarter hours, level 5 builds five-minute times from tiles with three
 *   distractors, level 6 types every five-minute time.
 */
import {
  defineGenerator,
  untranslated,
  type BugDef,
  type InputSpec,
  type LevelDef,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  CLOCK_RULES,
  clockAlternatives,
  clockPhrase,
  clockWords,
  cycleOf,
  DAYS,
  germanPhrase,
  germanTile,
  hourWord,
  MONTHS,
  OTHERS,
  sayNl,
  shifted,
  timeLabel,
  timeWord,
  wordPairs,
} from './words.ts'
import { NL } from '../../src/dutch.ts'

const D = 'nl.time.days'
const C = 'nl.time.clock'

const nl = (t: Toolkit, text: string): Said => t.foreign(NL, text)

const base = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/** Text bugs without the ones that are an accepted answer, or equal to an earlier bug. */
function textBugs(accept: readonly string[], bugs: readonly (BugDef | false | undefined)[]) {
  const seen = new Set(accept.map(base))
  const out: BugDef[] = []
  for (const bug of bugs) {
    if (!bug || bug.answer.kind !== 'text') continue
    const key = base(bug.answer.text)
    if (seen.has(key)) continue
    seen.add(key)
    out.push(bug)
  }
  return out
}

const text = (tag: string, answer: string): BugDef => ({
  tag,
  answer: { kind: 'text', text: answer },
})

// Days and months --------------------------------------------------------------------

type DayForm = 'pick' | 'translate' | 'after' | 'before' | 'ordinal'

export interface DayData {
  readonly form: DayForm
  /** The word asked for (its id). */
  readonly word: string
  /** For `after`/`before`: the day given in the prompt; for `ordinal`: the month's number. */
  readonly from?: string
  readonly number?: number
  /** For `pick`: the options (word ids), the right one among them. */
  readonly options?: readonly string[]
}

interface DayLevel extends LevelDef {
  readonly kind: 'pick' | 'days' | 'months' | 'order' | 'others'
}

export const daysGenerator = defineGenerator<DayData, DayLevel>({
  id: `${D}.basic`,
  skill: D,
  levels: [
    { b: -1.2, kind: 'pick', names: untranslated('Wochentage erkennen') },
    { b: -0.6, kind: 'days', names: untranslated('Wochentage schreiben') },
    { b: 0, kind: 'months', names: untranslated('Monate schreiben') },
    { b: 0.6, kind: 'order', names: untranslated('Davor und danach') },
    { b: 1.2, kind: 'others', names: untranslated('Heute, morgen, Jahreszeiten') },
  ],
  generate(level, rng) {
    switch (level.kind) {
      case 'pick': {
        const day = rng.pick(DAYS).id
        const others = DAYS.filter(
          (d) => d.id !== day && d.id !== shifted(day, 1).id && d.id !== shifted(day, -1).id,
        )
        const options = [day, shifted(day, -1).id, shifted(day, 1).id, rng.pick(others).id]
        return { form: 'pick', word: day, options: rng.shuffle(options) }
      }
      case 'days':
        return { form: 'translate', word: rng.pick(DAYS).id }
      case 'months':
        return { form: 'translate', word: rng.pick(MONTHS).id }
      case 'order': {
        if (rng.chance(0.4)) {
          const number = rng.int(1, 12)
          return { form: 'ordinal', word: MONTHS[number - 1]!.id, number }
        }
        const from = rng.pick(DAYS).id
        const form = rng.chance(0.6) ? 'after' : 'before'
        return { form, word: shifted(from, form === 'after' ? 1 : -1).id, from }
      }
      case 'others':
        return { form: 'translate', word: rng.pick(OTHERS).id }
    }
  },
  fact: (d) => d.word,
  answer(d) {
    if (d.form === 'pick')
      return { kind: 'choice', count: d.options!.length, correct: d.options!.indexOf(d.word) }
    return { kind: 'text', accept: timeWord(d.word).dutch }
  },
  bugs(d): readonly BugDef[] {
    const w = timeWord(d.word)
    if (d.form === 'pick')
      return d.options!.flatMap((o, index): BugDef[] =>
        o === shifted(d.word, 1).id || o === shifted(d.word, -1).id
          ? [{ tag: `${D}.neighbour`, answer: { kind: 'choice', index } }]
          : [],
      )
    const cycle = cycleOf(d.word)
    return textBugs(w.dutch, [
      d.form === 'translate' &&
        w.germanTyped !== undefined &&
        text(`${D}.german-word`, w.germanTyped),
      d.form === 'translate' && w.id === 'ochtend' && text(`${D}.morgen-ochtend`, 'morgen'),
      // The day before instead of after (and the reverse), or the month next to it.
      d.form === 'after' && text(`${D}.neighbour`, shifted(d.from!, -1).id),
      d.form === 'before' && text(`${D}.neighbour`, shifted(d.from!, 1).id),
      cycle !== undefined && text(`${D}.neighbour`, shifted(d.word, -1).id),
      cycle !== undefined && text(`${D}.neighbour`, shifted(d.word, 1).id),
    ])
  },
  render(d, t) {
    const w = timeWord(d.word)
    const input: InputSpec = { kind: 'text', lang: NL }
    switch (d.form) {
      case 'pick':
        return {
          ...sayNl(t, `${D}.prompt.pick`, { german: w.german }),
          input: { kind: 'choice', options: d.options!.map((o) => nl(t, o).text) },
        }
      case 'translate': {
        const key = cycleOf(d.word) ? 'translate' : 'translate-word'
        return { ...sayNl(t, `${D}.prompt.${key}`, { german: w.german }), input }
      }
      case 'after':
      case 'before':
        return { ...sayNl(t, `${D}.prompt.${d.form}`, { day: nl(t, d.from!) }), input }
      case 'ordinal':
        return { ...sayNl(t, `${D}.prompt.ordinal`, { number: d.number! }), input }
    }
  },
  hints(d, t) {
    const w = timeWord(d.word)
    if (DAYS.includes(w)) {
      if (d.form === 'after' || d.form === 'before')
        return [sayNl(t, `${D}.hint.week`), sayNl(t, `${D}.hint.german-day`, { german: w.german })]
      return [
        sayNl(t, `${D}.hint.dag`),
        w.id === 'woensdag'
          ? sayNl(t, `${D}.hint.woensdag`, { part: nl(t, 'woens-') })
          : sayNl(t, `${D}.hint.first-part`, { part: nl(t, `${w.id.slice(0, -3)}-`) }),
      ]
    }
    if (MONTHS.includes(w))
      return [
        d.form === 'ordinal'
          ? sayNl(t, `${D}.hint.ordinal`, { german: w.german })
          : sayNl(t, `${D}.hint.months`),
        sayNl(t, `${D}.hint.month-spelling`, { start: w.id.slice(0, 2), letters: w.id.length }),
      ]
    if (w.id === 'ochtend' || w.id === 'morgen')
      return [sayNl(t, `${D}.hint.morgen`), sayNl(t, `${D}.hint.start`, { first: w.id[0]! })]
    const article = w.dutch[0]!.includes(' ') ? w.dutch[0]!.split(' ')[0]! : undefined
    return [
      sayNl(t, `${D}.hint.related`),
      article
        ? sayNl(t, `${D}.hint.article`, { article: nl(t, article), first: w.id[0]! })
        : sayNl(t, `${D}.hint.start`, { first: w.id[0]! }),
    ]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case `${D}.german-word`:
        return sayNl(t, `${D}.feedback.german-word`)
      case `${D}.neighbour`:
        return sayNl(t, `${D}.feedback.neighbour`, {
          list: nl(t, (cycleOf(d.word) ?? DAYS).map((w) => w.id).join(', ')),
        })
      case `${D}.morgen-ochtend`:
        return sayNl(t, `${D}.feedback.morgen-ochtend`)
    }
    return undefined
  },
  explain(d, t) {
    const w = timeWord(d.word)
    const answer = nl(t, w.dutch[0]!)
    const steps: Said[] = []
    if (d.form === 'after' || d.form === 'before')
      steps.push(
        sayNl(t, `${D}.step.${d.form}`, {
          day: nl(t, d.from!),
          list: nl(t, DAYS.map((x) => x.id).join(', ')),
        }),
      )
    if (d.form === 'ordinal') steps.push(sayNl(t, `${D}.step.ordinal`, { number: d.number! }))
    if (DAYS.includes(w)) steps.push(sayNl(t, `${D}.step.days`))
    else if (MONTHS.includes(w)) steps.push(sayNl(t, `${D}.step.months`))
    else if (w.id === 'ochtend' || w.id === 'morgen') steps.push(sayNl(t, `${D}.step.morgen`))
    steps.push(sayNl(t, `${D}.step.answer`, { german: w.german, dutch: answer }))
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    const w = timeWord(d.word)
    const expected: Record<DayLevel['kind'], readonly DayForm[]> = {
      pick: ['pick'],
      days: ['translate'],
      months: ['translate'],
      order: ['after', 'before', 'ordinal'],
      others: ['translate'],
    }
    if (!expected[level.kind].includes(d.form)) problems.push(`form ${d.form}`)
    if (level.kind === 'days' && !DAYS.includes(w)) problems.push(`${d.word} is not a day`)
    if (level.kind === 'months' && !MONTHS.includes(w)) problems.push(`${d.word} is not a month`)
    if (level.kind === 'others' && !OTHERS.includes(w)) problems.push(`${d.word} is a day or month`)
    if (d.form === 'pick') {
      const o = d.options ?? []
      if (o.length !== 4 || new Set(o).size !== 4 || !o.includes(d.word))
        problems.push('the options are not four different days with the answer')
    }
    if (d.form === 'ordinal' && MONTHS[d.number! - 1]?.id !== d.word)
      problems.push(`month ${d.number} is not ${d.word}`)
    return problems
  },
})

// Clock ------------------------------------------------------------------------------

type ClockForm = 'choice' | 'write' | 'tiles'

export interface ClockData {
  readonly form: ClockForm
  /** Hours 1–12 and minutes in five-minute steps. */
  readonly h: number
  readonly m: number
  /** For `choice`: the times to pick from, as minutes after 0:00 (h · 60 + m). */
  readonly options?: readonly number[]
  /** For `tiles`: the tiles in display order, distractors included. */
  readonly tiles?: readonly string[]
}

interface ClockLevel extends LevelDef {
  readonly form: ClockForm
  readonly minutes: readonly number[]
  /** Distractor tiles. */
  readonly distractors?: number
}

const FULL_HALF = [0, 30]
const QUARTERS = [0, 15, 30, 45]
const FIVES = [5, 10, 15, 20, 25, 35, 40, 45, 50, 55]

const sentence = (h: number, m: number) => ['Het', 'is', ...clockWords(h, m)]

/** A time as minutes after 0:00 on the 12-hour dial, wrapped into 1:00–12:59. */
const wrap = (minutes: number) => {
  const h = ((((Math.floor(minutes / 60) - 1) % 12) + 12) % 12) + 1
  return h * 60 + (((minutes % 60) + 60) % 60)
}

/** Options for reading a full or half hour: the right time, the hour after, the half hours around. */
function choiceOptions(h: number, m: number): number[] {
  const at = h * 60 + m
  const candidates =
    m === 30
      ? [at + 60, at + 30, at - 30] /* half vier: 4.30, 4.00, 3.00 */
      : [at + 30, at - 30, at + 60]
  return [at, ...candidates.map(wrap)]
}

/** The tiles that may be added to a sentence, with the mistake each one makes possible. */
function distractorPool(h: number, m: number): { tagged: string[]; plain: string[] } {
  const words = clockWords(h, m)
  const tagged: string[] = []
  const germanWords = words.map(germanTile).filter((w): w is string => w !== undefined)
  if (germanWords.length) tagged.push(germanWords[0]!)
  if (words.includes('over')) tagged.push('voor')
  if (words.includes('voor')) tagged.push('over')
  const same = CLOCK_RULES.halfSameHour(h, m)
  if (same) tagged.push(hourWord(h))
  const plain = ['uur', 'half', 'kwart', 'over', 'voor'].filter(
    (w) => !words.includes(w) && !tagged.includes(w),
  )
  return { tagged, plain }
}

export const clockGenerator = defineGenerator<ClockData, ClockLevel>({
  id: `${C}.basic`,
  skill: C,
  levels: [
    {
      b: -1.2,
      form: 'choice',
      minutes: FULL_HALF,
      names: untranslated('Volle und halbe Stunden erkennen'),
    },
    { b: -0.6, form: 'write', minutes: FULL_HALF, names: untranslated('Volle und halbe Stunden') },
    {
      b: -0.1,
      form: 'tiles',
      minutes: QUARTERS,
      distractors: 2,
      names: untranslated('Viertelstunden: Satz bauen'),
    },
    { b: 0.4, form: 'write', minutes: QUARTERS, names: untranslated('Viertelstunden schreiben') },
    {
      b: 0.8,
      form: 'tiles',
      minutes: FIVES,
      distractors: 3,
      names: untranslated('Fünf-Minuten-Schritte: Satz bauen'),
    },
    {
      b: 1.3,
      form: 'write',
      minutes: FIVES,
      names: untranslated('Fünf-Minuten-Schritte schreiben'),
    },
  ],
  generate(level, rng) {
    const h = rng.int(1, 12)
    const m = rng.pick(level.minutes)
    switch (level.form) {
      case 'choice':
        return { form: 'choice', h, m, options: rng.shuffle(choiceOptions(h, m)) }
      case 'write':
        return { form: 'write', h, m }
      case 'tiles': {
        const { tagged, plain } = distractorPool(h, m)
        const want = level.distractors ?? 1
        const extra = rng.shuffle(tagged).slice(0, want)
        extra.push(...rng.shuffle(plain).slice(0, want - extra.length))
        return { form: 'tiles', h, m, tiles: rng.shuffle([...sentence(h, m), ...extra]) }
      }
    }
  },
  answer(d) {
    switch (d.form) {
      case 'choice':
        return {
          kind: 'choice',
          count: d.options!.length,
          correct: d.options!.indexOf(d.h * 60 + d.m),
        }
      case 'tiles':
        return { kind: 'tiles', tiles: d.tiles!, accept: [sentence(d.h, d.m)] }
      case 'write': {
        const phrases = [clockPhrase(d.h, d.m), ...clockAlternatives(d.h, d.m)]
        return { kind: 'text', accept: [...phrases, ...phrases.map((p) => `het is ${p}`)] }
      }
    }
  },
  bugs(d): readonly BugDef[] {
    const { h, m } = d
    if (d.form === 'choice') {
      // "half vier" read as 4.30 (English "half past four").
      if (m !== 30) return []
      const index = d.options!.indexOf(wrap(h * 60 + m + 60))
      return index < 0 ? [] : [{ tag: `${C}.half-same-hour`, answer: { kind: 'choice', index } }]
    }
    const rules: [string, string[] | undefined][] = [
      [`${C}.half-same-hour`, CLOCK_RULES.halfSameHour(h, m)],
      [`${C}.over-voor-swap`, CLOCK_RULES.overVoorSwap(h, m)],
      [`${C}.missing-half`, CLOCK_RULES.missingHalf(h, m)],
      [`${C}.uur-missing`, CLOCK_RULES.uurMissing(h, m)],
    ]
    if (d.form === 'tiles') {
      const tiles = d.tiles!
      const right = sentence(h, m)
      const bugs: BugDef[] = []
      const layable = (words: readonly string[]) =>
        words.every(
          (w) => words.filter((x) => x === w).length <= tiles.filter((x) => x === w).length,
        )
      for (const [tag, words] of rules) {
        const full = words && ['Het', 'is', ...words]
        if (full && layable(full)) bugs.push({ tag, answer: { kind: 'tiles', words: full } })
      }
      // A German tile in place of its Dutch word.
      const german = right.findIndex((w) => {
        const g = germanTile(w)
        return g !== undefined && tiles.includes(g)
      })
      if (german >= 0) {
        const words = right.map((w, i) => (i === german ? germanTile(w)! : w))
        bugs.push({ tag: `${C}.german-word`, answer: { kind: 'tiles', words } })
      }
      return bugs
    }
    const accept = [clockPhrase(h, m), ...clockAlternatives(h, m)]
    return textBugs(accept, [
      ...rules.map(([tag, words]) => words && text(tag, words.join(' '))),
      text(`${C}.german-word`, germanPhrase(h, m)),
    ])
  },
  render(d, t) {
    const { h, m } = d
    const clock = { type: 'clock' as const, hours: h, minutes: m, digital: true }
    switch (d.form) {
      case 'choice':
        return {
          ...sayNl(t, `${C}.prompt.choice`, { time: nl(t, `Het is ${clockPhrase(h, m)}.`) }),
          input: {
            kind: 'choice',
            options: d.options!.map((o) => timeLabel(Math.floor(o / 60), o % 60)),
          },
        }
      case 'write':
        return {
          ...sayNl(t, `${C}.prompt.write`),
          scenes: [clock],
          input: {
            kind: 'text',
            lang: NL,
            before: nl(t, 'Het is').text,
            after: '.',
          },
        }
      case 'tiles':
        return {
          ...sayNl(t, `${C}.prompt.tiles`),
          scenes: [clock],
          input: { kind: 'tiles', tiles: d.tiles!, lang: NL },
        }
    }
  },
  hints(d, t) {
    const { h, m } = d
    const first =
      m === 0
        ? sayNl(t, `${C}.hint.full`)
        : [20, 25, 30, 35, 40].includes(m)
          ? sayNl(t, `${C}.hint.half`, { example: nl(t, 'half vier') })
          : sayNl(t, `${C}.hint.words`)
    return [first, sayNl(t, `${C}.hint.german`, { german: germanPhrase(h, m) })]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case `${C}.half-same-hour`:
        return sayNl(t, `${C}.feedback.half-same-hour`, { example: nl(t, 'half vier') })
      case `${C}.over-voor-swap`:
        return sayNl(t, `${C}.feedback.over-voor-swap`)
      case `${C}.missing-half`:
        return sayNl(t, `${C}.feedback.missing-half`, { example: nl(t, 'tien over half vier') })
      case `${C}.uur-missing`:
        return sayNl(t, `${C}.feedback.uur-missing`, { example: nl(t, 'Het is drie uur.') })
      case `${C}.german-word`:
        return sayNl(t, `${C}.feedback.german-word`, { pairs: wordPairs(d.h, d.m) })
    }
    return undefined
  },
  explain(d, t) {
    const { h, m } = d
    const steps: Said[] = [
      sayNl(t, `${C}.step.german`, { time: timeLabel(h, m), german: germanPhrase(h, m) }),
    ]
    if (clockWords(h, m).some((w) => germanTile(w)))
      steps.push(sayNl(t, `${C}.step.words`, { pairs: wordPairs(h, m) }))
    for (const alt of clockAlternatives(h, m))
      steps.push(sayNl(t, `${C}.step.alternative`, { alt: nl(t, alt) }))
    steps.push(sayNl(t, `${C}.step.answer`, { dutch: nl(t, `Het is ${clockPhrase(h, m)}.`) }))
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    if (d.form !== level.form) problems.push(`form ${d.form}`)
    if (d.h < 1 || d.h > 12) problems.push(`hour ${d.h}`)
    if (!level.minutes.includes(d.m)) problems.push(`${d.m} minutes are not asked at this level`)
    if (d.form === 'choice') {
      const o = d.options ?? []
      if (o.length !== 4 || new Set(o).size !== 4 || !o.includes(d.h * 60 + d.m))
        problems.push('the options are not four different times with the answer')
    }
    if (d.form === 'tiles') {
      const extra = d.tiles!.length - sentence(d.h, d.m).length
      if (extra !== level.distractors) problems.push(`${extra} distractors`)
    }
    return problems
  },
})

export const generators = [daysGenerator, clockGenerator]
