/**
 * Generators of nl.numbers (theory.md sections 4 and 7):
 * - nl.numbers.to20.basic (fact, one review card per number): level 1 reads a
 *   word 0–10 and picks the digit (choice), level 2 writes 0–10 as a word
 *   (text), level 3 reads 11–20, level 4 writes 11–20, level 5 writes 0–20.
 * - nl.numbers.to1000.basic: level 1 writes round tens (twintig … honderd),
 *   level 2 reads 21–99 and picks the digits (choice: 87, 78, 80, 70), level 3
 *   writes 21–99 (half of them with a spelling trap), level 4 writes 100–199
 *   and round hundreds, level 5 writes 200–999 and duizend. Written numbers
 *   come partly in a Dutch frame (age, price, house number).
 */
import type { Rng } from '@openmathesis/core'
import {
  defineGenerator,
  untranslated,
  type BugDef,
  type LevelDef,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  below100,
  GERMAN,
  hundredsWord,
  linkAfter,
  numberWord,
  numberWords,
  sayNl,
  TENS,
  UNITS,
} from './words.ts'
import { NL } from '../../src/dutch.ts'

const A = 'nl.numbers.to20'
const B = 'nl.numbers.to1000'

const nl = (t: Toolkit, text: string): Said => t.foreign(NL, text)

/** Text bugs without the ones that are an accepted answer, or equal to an earlier bug. */
function textBugs(accept: readonly string[], bugs: readonly (BugDef | false)[]): BugDef[] {
  const base = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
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

// Shared item shape ----------------------------------------------------------------

export type Form = 'read' | 'write'

/** A Dutch frame around a written number (theory.md section 7). */
export type Frame = 'none' | 'age' | 'price' | 'house'

export interface NumberData {
  readonly form: Form
  readonly n: number
  /** The digit options of a `read` item, the right one among them. */
  readonly options?: readonly number[]
  readonly frame?: Frame
}

interface NumberLevel extends LevelDef {
  readonly form: Form
  readonly min: number
  readonly max: number
}

const FRAME_BEFORE: Record<Exclude<Frame, 'none'>, string> = {
  age: 'Ik ben',
  price: 'Het kost',
  house: 'Ik woon op nummer',
}
const FRAME_AFTER: Record<Exclude<Frame, 'none'>, string | undefined> = {
  age: 'jaar.',
  price: 'euro.',
  house: undefined,
}

function renderNumber(K: string, d: NumberData, t: Toolkit) {
  if (d.form === 'read') {
    return {
      ...sayNl(t, `${K}.prompt.read`, { word: nl(t, numberWord(d.n)) }),
      input: { kind: 'choice' as const, options: d.options!.map((o) => t.num(o)) },
    }
  }
  const frame = d.frame ?? 'none'
  if (frame === 'none')
    return {
      ...sayNl(t, `${K}.prompt.write`, { n: d.n }),
      input: { kind: 'text' as const, lang: NL },
    }
  const after = FRAME_AFTER[frame]
  return {
    ...sayNl(t, `${K}.prompt.frame`, { n: d.n }),
    input: {
      kind: 'text' as const,
      lang: NL,
      before: nl(t, FRAME_BEFORE[frame]).text,
      ...(after ? { after: nl(t, after).text } : {}),
    },
  }
}

const readAnswer = (d: NumberData) => ({
  kind: 'choice' as const,
  count: d.options!.length,
  correct: d.options!.indexOf(d.n),
})

const writeAnswer = (d: NumberData) => ({ kind: 'text' as const, accept: numberWords(d.n) })

/** A choice bug: the option showing `value`, if it is there. */
function optionBug(d: NumberData, tag: string, value: number): BugDef | undefined {
  const index = d.options!.indexOf(value)
  return index < 0 || value === d.n ? undefined : { tag, answer: { kind: 'choice', index } }
}

function checkOptions(d: NumberData, min: number, max: number): string[] {
  const problems: string[] = []
  const o = d.options ?? []
  if (o.length < 3 || o.length > 4) problems.push(`${o.length} options`)
  if (!o.includes(d.n)) problems.push('the right digit is not an option')
  if (new Set(o).size !== o.length) problems.push('two options are equal')
  if (o.some((x) => x < min || x > max)) problems.push('an option is out of range')
  return problems
}

// Numbers to 20 --------------------------------------------------------------------

/** Options for reading a word 0–20: the neighbours, then the number ±10 and ±2. */
function optionsTo20(n: number): number[] {
  const out: number[] = []
  for (const x of [n - 1, n + 1, n <= 10 ? n + 10 : n - 10, n + 2, n - 2])
    if (x >= 0 && x <= 20 && x !== n && !out.includes(x) && out.length < 3) out.push(x)
  return [n, ...out]
}

export const to20Generator = defineGenerator<NumberData, NumberLevel>({
  id: `${A}.basic`,
  skill: A,
  levels: [
    { b: -1.2, form: 'read', min: 0, max: 10, names: untranslated('0 bis 10 lesen') },
    { b: -0.6, form: 'write', min: 0, max: 10, names: untranslated('0 bis 10 schreiben') },
    { b: 0, form: 'read', min: 11, max: 20, names: untranslated('11 bis 20 lesen') },
    { b: 0.6, form: 'write', min: 11, max: 20, names: untranslated('11 bis 20 schreiben') },
    { b: 1.2, form: 'write', min: 0, max: 20, names: untranslated('0 bis 20 gemischt') },
  ],
  generate(level, rng) {
    const n = rng.int(level.min, level.max)
    if (level.form === 'write') return { form: 'write', n }
    return { form: 'read', n, options: rng.shuffle(optionsTo20(n)) }
  },
  fact: (d) => `n${d.n}`,
  answer: (d) => (d.form === 'read' ? readAnswer(d) : writeAnswer(d)),
  bugs(d): readonly BugDef[] {
    if (d.form === 'read')
      return [
        optionBug(d, `${A}.neighbour`, d.n - 1),
        optionBug(d, `${A}.neighbour`, d.n + 1),
      ].filter((b): b is BugDef => b !== undefined)
    const n = d.n
    return textBugs(numberWords(n), [
      n === 14 && text(`${A}.stem-vier`, 'viertien'),
      n === 13 && text(`${A}.stem-drie`, 'drietien'),
      n === 18 && text(`${A}.single-t`, 'achtien'),
      text(`${A}.german-form`, GERMAN[n]!),
      n > 0 && text(`${A}.neighbour`, numberWord(n - 1)),
      n < 20 && text(`${A}.neighbour`, numberWord(n + 1)),
    ])
  },
  render: (d, t) => renderNumber(A, d, t),
  hints(d, t) {
    const n = d.n
    const word = nl(t, numberWord(n))
    if (d.form === 'read') {
      if (n >= 13 && n <= 19)
        return [
          sayNl(t, `${A}.hint.read-teen`, { tien: nl(t, 'tien') }),
          sayNl(t, `${A}.hint.parts`, { word, unit: nl(t, teenUnit(n)), tien: nl(t, 'tien') }),
        ]
      return [
        sayNl(t, `${A}.hint.read-aloud`),
        sayNl(t, `${A}.hint.german`, { word, german: GERMAN[n]! }),
      ]
    }
    if (n >= 13 && n <= 19)
      return [sayNl(t, `${A}.hint.write-teen`, { tien: nl(t, 'tien') }), stemHint(t, n)]
    return [sayNl(t, `${A}.hint.write-german`, { german: GERMAN[n]! }), stemHint(t, n)]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case `${A}.stem-vier`:
        return sayNl(t, `${A}.feedback.stem-vier`, {
          veer: nl(t, 'veer-'),
          word: nl(t, 'veertien'),
        })
      case `${A}.stem-drie`:
        return sayNl(t, `${A}.feedback.stem-drie`, { der: nl(t, 'der-'), word: nl(t, 'dertien') })
      case `${A}.single-t`:
        return sayNl(t, `${A}.feedback.single-t`, {
          acht: nl(t, 'acht'),
          tien: nl(t, 'tien'),
          word: nl(t, 'achttien'),
        })
      case `${A}.german-form`:
        return sayNl(t, `${A}.feedback.german-form`)
      case `${A}.neighbour`:
        return sayNl(t, `${A}.feedback.neighbour`)
    }
    return undefined
  },
  explain(d, t) {
    const n = d.n
    const word = nl(t, numberWord(n))
    const first =
      n >= 13 && n <= 19
        ? sayNl(t, `${A}.step.teen`, { unit: nl(t, teenUnit(n)), tien: nl(t, 'tien'), word })
        : sayNl(t, `${A}.step.german`, { german: GERMAN[n]!, word })
    const steps = [first]
    if (n === 13 || n === 14 || n === 18)
      steps.push(sayNl(t, `${A}.step.trap${n}`, { word, unit: nl(t, UNITS[n - 10]!) }))
    if (n === 1) steps.push(sayNl(t, `${A}.step.een`, { een: nl(t, 'een'), een2: nl(t, 'één') }))
    steps.push(sayNl(t, `${A}.step.answer`, { n, word }))
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    if (d.form !== level.form) problems.push(`form ${d.form}`)
    if (d.n < level.min || d.n > level.max)
      problems.push(`${d.n} is out of ${level.min}–${level.max}`)
    if (d.form === 'read') problems.push(...checkOptions(d, 0, 20))
    return problems
  },
})

/** The written first part of 13–19: der-, veer-, vijf-, zes-, zeven-, acht-, negen-. */
const teenUnit = (n: number) => numberWord(n).slice(0, -4)

function stemHint(t: Toolkit, n: number): Said {
  if (n === 13) return sayNl(t, `${A}.hint.stem`, { stem: nl(t, 'der-'), not: nl(t, 'drie-') })
  if (n === 14) return sayNl(t, `${A}.hint.stem`, { stem: nl(t, 'veer-'), not: nl(t, 'vier-') })
  if (n === 18) return sayNl(t, `${A}.hint.double-t`, { acht: nl(t, 'acht'), tien: nl(t, 'tien') })
  if (n >= 15 && n <= 19)
    return sayNl(t, `${A}.hint.first-part`, { unit: nl(t, UNITS[n - 10]!), u: n - 10 })
  const word = numberWord(n)
  return sayNl(t, `${A}.hint.start`, { first: word[0]!, letters: word.length })
}

// Numbers to 1000 ------------------------------------------------------------------

interface To1000Level extends NumberLevel {
  /** Which numbers: round tens, 21–99 without round tens, 100–199 and hundreds, 200–999. */
  readonly set: 'tens' | 'mixed' | 'hundreds' | 'large'
}

/** 21–99 with a spelling trap: ën after twee/drie, or an irregular tens stem. */
const TRAPS = Array.from({ length: 79 }, (_, i) => i + 21).filter(
  (n) => n % 10 !== 0 && ([2, 3].includes(n % 10) || [3, 4, 8].includes(Math.floor(n / 10))),
)
const PLAIN = Array.from({ length: 79 }, (_, i) => i + 21).filter(
  (n) => n % 10 !== 0 && !TRAPS.includes(n),
)
/** 21–99 for reading: units not zero and different from the tens digit, so the swap is another number. */
const READABLE = Array.from({ length: 79 }, (_, i) => i + 21).filter(
  (n) => n % 10 !== 0 && n % 10 !== Math.floor(n / 10),
)

/** A Dutch frame for some written numbers: an age (18–99), a price (to 300 euro) or a house number. */
function pickFrame(n: number, rng: Rng, p: number): Frame {
  if (!rng.chance(p)) return 'none'
  if (n >= 18 && n <= 99) return rng.pick(['age', 'price', 'house'] as const)
  return n <= 300 ? rng.pick(['price', 'house'] as const) : 'house'
}

/** The stem trap of a tens word: viertig, drietig, achtig. */
const WRONG_TENS: Readonly<Record<number, string>> = { 3: 'drietig', 4: 'viertig', 8: 'achtig' }

/** The bugs of 21–99 and the rest after the hundreds, with `head` (the hundreds word) in front. */
function restBugs(head: string, rest: number): (BugDef | false)[] {
  const t = Math.floor(rest / 10)
  const u = rest % 10
  const bugs: (BugDef | false)[] = []
  if (rest >= 20 && WRONG_TENS[t]) {
    const wrong = u === 0 ? WRONG_TENS[t] : `${UNITS[u]}${linkAfter(u)}${WRONG_TENS[t]}`
    bugs.push(text(`${B}.stem-tens`, `${head}${wrong}`))
  }
  if (rest > 20 && u !== 0) {
    bugs.push(text(`${B}.order-reversed`, `${head}${TENS[t]}${UNITS[u]}`))
    bugs.push(text(`${B}.missing-en`, `${head}${UNITS[u]}${TENS[t]}`))
    if (head === '') bugs.push(text(`${B}.split-word`, `${UNITS[u]} en ${TENS[t]}`))
  }
  return bugs
}

export const to1000Generator = defineGenerator<NumberData, To1000Level>({
  id: `${B}.basic`,
  skill: B,
  levels: [
    {
      b: -1.2,
      form: 'write',
      set: 'tens',
      min: 20,
      max: 100,
      names: untranslated('Zehner: twintig bis honderd'),
    },
    {
      b: -0.6,
      form: 'read',
      set: 'mixed',
      min: 21,
      max: 99,
      names: untranslated('21 bis 99 lesen'),
    },
    {
      b: 0,
      form: 'write',
      set: 'mixed',
      min: 21,
      max: 99,
      names: untranslated('21 bis 99 schreiben'),
    },
    {
      b: 0.7,
      form: 'write',
      set: 'hundreds',
      min: 100,
      max: 900,
      names: untranslated('Hunderter'),
    },
    {
      b: 1.3,
      form: 'write',
      set: 'large',
      min: 200,
      max: 1000,
      names: untranslated('Bis 1000'),
    },
  ],
  generate(level, rng) {
    switch (level.set) {
      case 'tens': {
        const n = 10 * rng.int(2, 10)
        return { form: 'write', n, frame: pickFrame(n, rng, 0.3) }
      }
      case 'mixed': {
        if (level.form === 'read') {
          const n = rng.pick(READABLE)
          const swap = 10 * (n % 10) + Math.floor(n / 10)
          return {
            form: 'read',
            n,
            options: rng.shuffle([n, swap, n - (n % 10), 10 * (n % 10)]),
          }
        }
        const n = rng.pick(rng.chance(0.5) ? TRAPS : PLAIN)
        return { form: 'write', n, frame: pickFrame(n, rng, 0.4) }
      }
      case 'hundreds': {
        const n = rng.chance(0.4) ? 100 * rng.int(2, 9) : 100 + rng.int(1, 99)
        return { form: 'write', n, frame: pickFrame(n, rng, 0.3) }
      }
      case 'large': {
        if (rng.chance(0.1)) return { form: 'write', n: 1000, frame: 'none' }
        const rest = rng.chance(0.6) ? rng.pick([...TRAPS, ...PLAIN]) : rng.int(1, 99)
        const n = 100 * rng.int(2, 9) + rest
        return { form: 'write', n, frame: pickFrame(n, rng, 0.3) }
      }
    }
  },
  answer: (d) => (d.form === 'read' ? readAnswer(d) : writeAnswer(d)),
  bugs(d): readonly BugDef[] {
    const n = d.n
    if (d.form === 'read') {
      const swap = 10 * (n % 10) + Math.floor(n / 10)
      const bug = optionBug(d, `${B}.digit-swap`, swap)
      return bug ? [bug] : []
    }
    if (n === 1000) return textBugs(['duizend'], [text(`${B}.eenduizend`, 'eenduizend')])
    if (n < 100) return textBugs(numberWords(n), restBugs('', n))
    const head = hundredsWord(Math.floor(n / 100))
    const rest = n % 100
    return textBugs(numberWords(n), [
      rest !== 0 && text(`${B}.hundred-and`, `${head} en ${below100(rest)}`),
      ...restBugs(head, rest),
    ])
  },
  render: (d, t) => renderNumber(B, d, t),
  hints(d, t) {
    const n = d.n
    if (d.form === 'read')
      return [
        sayNl(t, `${B}.hint.read-order`, { en: nl(t, 'en') }),
        sayNl(t, `${B}.hint.read-parts`, {
          unit: nl(t, UNITS[n % 10]!),
          tens: nl(t, TENS[Math.floor(n / 10)]!),
        }),
      ]
    if (n === 1000)
      return [
        sayNl(t, `${B}.hint.round`),
        sayNl(t, `${B}.hint.duizend`, { duizend: nl(t, 'duizend') }),
      ]
    if (n === 100)
      return [
        sayNl(t, `${B}.hint.round`),
        sayNl(t, `${B}.hint.honderd`, { honderd: nl(t, 'honderd') }),
      ]
    const rest = n % 100
    const hint1 =
      n >= 100
        ? sayNl(t, `${B}.hint.hundreds`, { honderd: nl(t, 'honderd') })
        : rest % 10 === 0
          ? sayNl(t, `${B}.hint.tig`, { tig: nl(t, '-tig') })
          : sayNl(t, `${B}.hint.unit-first`, { en: nl(t, 'en') })
    const tens = Math.floor(rest / 10)
    const hint2 =
      rest >= 20 && WRONG_TENS[tens]
        ? sayNl(t, `${B}.hint.stems`, {
            stems: nl(t, 'dertig, veertig, tachtig'),
          })
        : rest > 20 && [2, 3].includes(rest % 10)
          ? sayNl(t, `${B}.hint.diaeresis`, { link: nl(t, 'ën') })
          : sayNl(t, `${B}.hint.one-word`)
    return [hint1, hint2]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case `${B}.stem-tens`:
        return sayNl(t, `${B}.feedback.stem-tens`, { stems: nl(t, 'dertig, veertig, tachtig') })
      case `${B}.order-reversed`:
        return sayNl(t, `${B}.feedback.order-reversed`, { en: nl(t, 'en') })
      case `${B}.missing-en`:
        return sayNl(t, `${B}.feedback.missing-en`, { en: nl(t, 'en') })
      case `${B}.split-word`:
        return sayNl(t, `${B}.feedback.split-word`)
      case `${B}.hundred-and`:
        return sayNl(t, `${B}.feedback.hundred-and`, { honderd: nl(t, 'honderd'), en: nl(t, 'en') })
      case `${B}.eenduizend`:
        return sayNl(t, `${B}.feedback.eenduizend`, { duizend: nl(t, 'duizend') })
      case `${B}.digit-swap`:
        return sayNl(t, `${B}.feedback.digit-swap`)
    }
    return undefined
  },
  explain(d, t) {
    const n = d.n
    const word = nl(t, numberWord(n))
    if (n === 1000) return [sayNl(t, `${B}.step.duizend`, { word })]
    const steps: Said[] = []
    const rest = n % 100
    if (n >= 100)
      steps.push(
        sayNl(t, `${B}.step.hundreds`, {
          h: Math.floor(n / 100) * 100,
          head: nl(t, hundredsWord(Math.floor(n / 100))),
        }),
      )
    const tens = Math.floor(rest / 10)
    const u = rest % 10
    if (rest >= 20 && WRONG_TENS[tens])
      steps.push(
        sayNl(t, `${B}.step.stem`, { tens: nl(t, TENS[tens]!), wrong: nl(t, WRONG_TENS[tens]) }),
      )
    if (rest > 20 && u !== 0)
      steps.push(
        sayNl(t, `${B}.step.unit-first`, {
          unit: nl(t, UNITS[u]!),
          link: nl(t, linkAfter(u)),
          tens: nl(t, TENS[tens]!),
          rest: nl(t, below100(rest)),
        }),
      )
    if (rest > 20 && (u === 2 || u === 3)) steps.push(sayNl(t, `${B}.step.diaeresis`))
    if (n >= 100 && rest !== 0) steps.push(sayNl(t, `${B}.step.together`))
    steps.push(sayNl(t, `${B}.step.answer`, { n, word }))
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    const n = d.n
    if (d.form !== level.form) problems.push(`form ${d.form}`)
    if (n < level.min || n > level.max) problems.push(`${n} is out of ${level.min}–${level.max}`)
    if (level.set === 'tens' && n % 10 !== 0) problems.push(`${n} is not a round ten`)
    if (level.set === 'mixed' && n % 10 === 0) problems.push(`${n} is a round ten`)
    if (level.set === 'hundreds' && n > 199 && n % 100 !== 0) problems.push(`${n} is not a hundred`)
    if (d.form === 'read') {
      problems.push(...checkOptions(d, 1, 99))
      if (n % 10 === Math.floor(n / 10)) problems.push('the swapped digits give the same number')
    }
    if (d.frame === 'age' && (n < 18 || n > 99)) problems.push(`age ${n}`)
    return problems
  },
})

export const generators = [to20Generator, to1000Generator]
