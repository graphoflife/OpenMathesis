/**
 * Helpers for pack authors (used by the mathematics pack and by every pack
 * `omp init` creates): the shape of a topic folder's content, merging message
 * catalogs, and tidy bug lists.
 */
import { LOCALES, rat, sameAnswer, type AnswerValue, type Rational } from '@openmathesis/core'
import type {
  AnyGenerator,
  BugDef,
  DeckDef,
  LessonDef,
  Messages,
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
