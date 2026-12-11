/**
 * Helpers for pack authors (used by the mathematics pack and by every pack
 * `omp init` creates): the shape of a topic folder's content, merging message
 * catalogs, tidy bug lists, and answers and boxes for money and units.
 */
import {
  LOCALES,
  rat,
  sameAnswer,
  type AnswerSpec,
  type AnswerValue,
  type Rational,
  type UnitId,
} from '@openmathesis/core'
import type { Toolkit } from './toolkit.ts'
import type {
  AnyGenerator,
  BugDef,
  DeckDef,
  InputSpec,
  LessonDef,
  Messages,
  PackDef,
  Said,
  SummaryDef,
  UseDef,
} from './types.ts'

/** What a topic folder contributes (topics/<folder>/content.ts exports `content`). */
export interface TopicContent {
  readonly generators: readonly AnyGenerator[]
  readonly lessons: readonly LessonDef[]
  /** Theory to look at (PLAN.md section 12), written with the theory note. */
  readonly summary?: SummaryDef
  /** "Wozu?" cards, from section 11 of the theory note. */
  readonly uses?: readonly UseDef[]
  /** The topic's deck of cards (Lernkarten); its `deckGenerator` goes in `generators`. */
  readonly deck?: DeckDef
  readonly messages: Messages
}

/** A pack's header and curriculum: everything that does not come from its topic folders. */
export type PackFrame = Omit<
  PackDef,
  'kind' | 'generators' | 'lessons' | 'summaries' | 'uses' | 'decks' | 'messages'
>

/**
 * A content pack from its frame and its topic folders' content. Every field a
 * topic contributes is collected here, so no pack drops one (a deck, say) by
 * leaving it out of its own assembly. `common` are messages shared by the
 * pack's topics.
 */
export function packFromTopics(
  frame: PackFrame,
  contents: readonly TopicContent[],
  ...common: readonly Messages[]
): PackDef {
  const decks = contents.flatMap((c) => (c.deck ? [c.deck] : []))
  return {
    ...frame,
    kind: 'content',
    generators: contents.flatMap((c) => c.generators),
    lessons: contents.flatMap((c) => c.lessons),
    summaries: contents.flatMap((c) => (c.summary ? [c.summary] : [])),
    uses: contents.flatMap((c) => c.uses ?? []),
    ...(decks.length ? { decks } : {}),
    messages: mergeMessages(...common, ...contents.map((c) => c.messages)),
  }
}

/** A catalog without messages (for topic folders that have no content yet). */
export const NO_MESSAGES: Messages = { 'de-CH': {}, 'fr-CH': {}, 'it-CH': {}, en: {}, rm: {} }

/** One catalog from several; a key defined twice is a programming error. */
export function mergeMessages(...parts: readonly Messages[]): Messages {
  const out = Object.fromEntries(LOCALES.map((l) => [l, {}])) as Record<
    (typeof LOCALES)[number],
    Record<string, string>
  >
  for (const part of parts) {
    for (const locale of LOCALES) {
      for (const [key, message] of Object.entries(part[locale])) {
        if (Object.hasOwn(out[locale], key)) throw new Error(`message "${key}" is defined twice`)
        out[locale][key] = message
      }
    }
  }
  return out
}

/**
 * Drops bugs whose answer equals the correct answer or an earlier bug's answer
 * (theory notes: "a bug whose value equals the correct value is dropped";
 * "if two rules give the same number, the first row wins").
 */
export function distinctBugs(
  correct: AnswerValue,
  bugs: readonly (BugDef | undefined)[],
): BugDef[] {
  const out: BugDef[] = []
  for (const bug of bugs) {
    if (!bug || sameAnswer(bug.answer, correct)) continue
    if (out.some((b) => sameAnswer(b.answer, bug.answer))) continue
    out.push(bug)
  }
  return out
}

/** A number answer value (for bugs). */
export const numberValue = (value: number | Rational): AnswerValue => ({
  kind: 'number',
  value: typeof value === 'number' ? rat(value) : value,
})

/** A fraction answer value n/d (for bugs). */
export const fractionValue = (n: number, d: number): AnswerValue => ({
  kind: 'fraction',
  value: rat(n, d),
})

/**
 * `value` rounded to `places` decimals (the middle away from zero for positive values, as
 * `Math.round`), as an exact rational: `roundTo(2.345678, 2)` is 2.35 = 47/20. For a plain
 * number, `R.toNumber(roundTo(x, p))`.
 */
export const roundTo = (value: number, places: number): Rational =>
  rat(Math.round(value * 10 ** places), 10 ** places)

/**
 * The items rotated left by `rot` places (negative: to the right), so the right option of a
 * choice is not always in the same place: `rotate([a, b, c], 1)` is [b, c, a]. Pure; the
 * generator draws `rot` and keeps it in its data.
 */
export function rotate<T>(items: readonly T[], rot: number): T[] {
  const k = ((rot % items.length) + items.length) % items.length
  return [...items.slice(k), ...items.slice(0, k)]
}

/** No-break space: French puts it before a colon ("Résultat : 5"). */
export const NBSP = String.fromCharCode(0xa0)
/** Narrow no-break space: Swiss French puts it before ? ! ; ("Combien ?"). */
export const NNBSP = String.fromCharCode(0x202f)

/**
 * Fixed amounts for a message (a lesson or a "Wozu?" text), named by their rappen:
 * `moneyArgs(t, [1735, 600])` gives `{ fr1735: t.money(1735), fr600: t.money(600) }`, so
 * "{fr1735}" reads "Fr. 17.35" (de-CH), "CHF 17.35" (en) and is spoken "17 Franken 35".
 */
export function moneyArgs(t: Toolkit, rappen: readonly number[]): Record<string, Said> {
  return Object.fromEntries(rappen.map((r) => [`fr${r}`, t.money(r)]))
}

/** A money answer in francs from an amount in rappen: two places unless it is whole francs. */
export const moneyAnswer = (rappen: number): AnswerSpec => ({
  kind: 'number',
  value: rat(rappen, 100),
  ...(rappen % 100 === 0 ? {} : { places: 2 }),
})

/** A number box (with `before`, `after`, a unit or a keypad of its own). */
export type NumberInputSpec = Extract<InputSpec, { kind: 'number' }>
/** The keys of a number box beyond the digits. */
export type Keypad = NonNullable<NumberInputSpec['keypad']>

/**
 * The answer box for money, "Fr. □" ("CHF □" in English): the franc symbol before the box. The
 * keypad is always set ('digits' is the plain one; the app still adds the keys the answer needs).
 */
export const moneyInput = (t: Toolkit, keypad: Keypad = 'decimal'): NumberInputSpec => ({
  kind: 'number',
  keypad,
  unit: { text: t.unit('fr').text, before: true },
})

/**
 * A number box with a unit after it: "□ cm²". Without a keypad the app picks one from the answer.
 * Spread it to add a label: `{ ...unitInput(t, 'cm', 'decimal'), before: '$c =$' }`.
 */
export const unitInput = (t: Toolkit, unit: UnitId, keypad?: Keypad): NumberInputSpec => ({
  kind: 'number',
  ...(keypad ? { keypad } : {}),
  unit: { text: t.unit(unit).text },
})
