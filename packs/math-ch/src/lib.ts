/**
 * Helpers shared by the topic folders of the mathematics pack. Pack code uses
 * only @openmathesis/core and @openmathesis/pack-sdk (CLAUDE.md).
 */
import { E, R, rat, type Expr } from '@openmathesis/core'
import { NBSP, type Messages, type Said, type Toolkit } from '@openmathesis/pack-sdk'

/**
 * The last step of a fraction calculation: "lhs = n/d reduced", plus the mixed
 * number when the result is above one and not whole.
 */
export function fractionResult(t: Toolkit, lhs: Expr, n: number, d: number): Said {
  const value = rat(n, d)
  const result = E.eq(lhs, E.fractionExpr(value))
  if (value.d === 1 || R.compare(value, R.ONE) <= 0) return t.say('common.result', { result })
  return t.say('common.result-mixed', {
    result,
    mixed: E.eq(E.fractionExpr(value), E.mixedExpr(value)),
  })
}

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
