/**
 * Helpers shared by the topic folders of the Gymnasium and university pack (a copy of parts of
 * math-ch/src/lib.ts: packs share no code). Pack code uses
 * only @openmathesis/core and @openmathesis/pack-sdk (CLAUDE.md).
 */
import { E, rat, type AnswerValue, type Expr } from '@openmathesis/core'
import type { Messages } from '@openmathesis/pack-sdk'

export {
  distinctBugs,
  mergeMessages,
  NO_MESSAGES,
  numberValue,
  type TopicContent,
} from '@openmathesis/pack-sdk'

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

/** No-break space: French puts it before a colon ("Résultat : 5"). */
export const NBSP = String.fromCharCode(0xa0)
/** Narrow no-break space: Swiss French puts it before ? ! ; ("Combien ?"). */
export const NNBSP = String.fromCharCode(0x202f)

/** Messages every topic may use. Keys start with `common.`. */
export const COMMON_MESSAGES: Messages = {
  'de-CH': {
    'common.result': 'Ergebnis: {result}',
    'common.your-turn': 'Jetzt du.',
  },
  'fr-CH': {
    'common.result': `Résultat${NBSP}: {result}`,
    'common.your-turn': 'À toi.',
  },
  'it-CH': {
    'common.result': 'Risultato: {result}',
    'common.your-turn': 'Tocca a te.',
  },
  en: {
    'common.result': 'Result: {result}',
    'common.your-turn': 'Your turn.',
  },
  rm: {
    'common.result': 'Resultat: {result}',
    'common.your-turn': 'Ussa es ti vi.',
  },
}
