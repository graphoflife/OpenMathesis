/**
 * Helpers shared by the topic folders of the mathematics pack. Pack code uses
 * only @openmathesis/core and @openmathesis/pack-sdk (CLAUDE.md).
 */
import {
  E,
  LOCALES,
  R,
  rat,
  sameAnswer,
  type AnswerValue,
  type Expr,
  type Rational,
} from '@openmathesis/core'
import type {
  AnyGenerator,
  BugDef,
  LessonDef,
  Messages,
  Said,
  SummaryDef,
  Toolkit,
  UseDef,
} from '@openmathesis/pack-sdk'

/** What a topic folder contributes (topics/<folder>/content.ts exports `content`). */
export interface TopicContent {
  readonly generators: readonly AnyGenerator[]
  readonly lessons: readonly LessonDef[]
  /** Theory to look at (PLAN.md section 12), written with the theory note. */
  readonly summary?: SummaryDef
  /** "Wozu?" cards, from section 11 of the theory note. */
  readonly uses?: readonly UseDef[]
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

/** A fraction answer value (for bugs). */
export const fractionValue = (n: number, d: number): AnswerValue => ({
  kind: 'fraction',
  value: rat(n, d),
})

/** The fraction n/d as written, not reduced: E.frac(n, d). */
export const fracExpr = (n: number, d: number): Expr => E.frac(E.num(n), E.num(d))

/** n/d reduced, as an integer when it is one. */
export function reducedExpr(n: number, d: number): Expr {
  const value = rat(n, d)
  return value.d === 1 ? E.num(value.n) : fracExpr(value.n, value.d)
}

/**
 * The last step of a fraction calculation: "lhs = n/d reduced", plus the mixed
 * number when the result is above one and not whole.
 */
export function fractionResult(t: Toolkit, lhs: Expr, n: number, d: number): Said {
  const value = rat(n, d)
  const result = E.eq(lhs, reducedExpr(n, d))
  if (value.d === 1 || R.compare(value, R.ONE) <= 0) return t.say('common.result', { result })
  return t.say('common.result-mixed', {
    result,
    mixed: E.eq(reducedExpr(n, d), E.mixedExpr(value)),
  })
}

/** No-break space: French puts it before a colon ("Résultat : 5"). */
export const NBSP = String.fromCharCode(0xa0)
/** Narrow no-break space: Swiss French puts it before ? ! ; ("Combien ?"). */
export const NNBSP = String.fromCharCode(0x202f)

/** Messages every topic may use. Keys start with `common.`. */
export const COMMON_MESSAGES: Messages = {
  'de-CH': {
    'common.calculate': 'Berechne {expr}.',
    'common.result': 'Ergebnis: {result}',
    'common.result-mixed': 'Ergebnis: {result}, als gemischte Zahl {mixed}',
    'common.your-turn': 'Jetzt du.',
  },
  'fr-CH': {
    'common.calculate': 'Calcule {expr}.',
    'common.result': `Résultat${NBSP}: {result}`,
    'common.result-mixed': `Résultat${NBSP}: {result}, en nombre mixte {mixed}`,
    'common.your-turn': 'À toi.',
  },
  'it-CH': {
    'common.calculate': 'Calcola {expr}.',
    'common.result': 'Risultato: {result}',
    'common.result-mixed': 'Risultato: {result}, come numero misto {mixed}',
    'common.your-turn': 'Tocca a te.',
  },
  en: {
    'common.calculate': 'Work out {expr}.',
    'common.result': 'Result: {result}',
    'common.result-mixed': 'Result: {result}, as a mixed number {mixed}',
    'common.your-turn': 'Your turn.',
  },
  rm: {
    'common.calculate': 'Quinta {expr}.',
    'common.result': 'Resultat: {result}',
    'common.result-mixed': 'Resultat: {result}, sco dumber maschadà {mixed}',
    'common.your-turn': 'Ussa es ti vi.',
  },
}
