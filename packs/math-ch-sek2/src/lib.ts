/**
 * Helpers shared by the topic folders of the Gymnasium and university pack (a copy of parts of
 * math-ch/src/lib.ts: packs share no code). Pack code uses
 * only @openmathesis/core and @openmathesis/pack-sdk (CLAUDE.md).
 */
import { NBSP, type Messages } from '@openmathesis/pack-sdk'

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
