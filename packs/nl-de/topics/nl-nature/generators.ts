/**
 * Generators of nl.nature (theory.md sections 4 and 7), built by ../../src/vocab.ts:
 * - nl.nature.cards.cards: the deck's picture cards (`deckGenerator`), Dutch names with article.
 * - nl.nature.words.translate: "Schreib auf Niederländisch mit Artikel: «der Wolf»", typed (`text`),
 *   every word its own fact. Level 1 the common look-alikes, level 2 the other common words,
 *   level 3 the rarer ones, level 4 the *het* words and the words whose German article misleads.
 * - nl.nature.words.plural: the plural typed (`text`): level 1 the common words, level 2 the rarer
 *   ones, level 3 the plurals that change the spelling (*wolven*, *muggen*, *stenen*).
 * - nl.nature.phrases.build: a German sentence built in Dutch from tiles (`tiles`). Level 1 short
 *   passives with the German word as the only distractor, level 2 plural subjects and weather with
 *   one more distractor (*wordt*, *gebeschermd*), level 3 longer passives and the modal with two more.
 * - nl.nature.phrases.write: the same sentences typed (`text`): short ones, stage 2, then the long
 *   passives and the modal.
 */
import { deckGenerator } from '@openmathesis/pack-sdk'
import {
  buildGenerator,
  pluralGenerator,
  translateGenerator,
  writeGenerator,
} from '../../src/vocab.ts'
import { DECK } from './deck.ts'
import { NATURE_SENTENCES } from './sentences.ts'
import { NATURE } from './words.ts'

export const generators = [
  deckGenerator(DECK),
  translateGenerator(NATURE),
  pluralGenerator(NATURE),
  buildGenerator({ topic: 'nl.nature', sentences: NATURE_SENTENCES }, [
    { b: -0.6, stages: [1], others: 0, name: 'Kurze Sätze im Passiv, ein falsches Wort' },
    { b: 0.1, stages: [1, 2], others: 1, name: 'Mehrzahl und Wetter, zwei falsche Wörter' },
    {
      b: 0.8,
      stages: [2, 3, 4],
      others: 2,
      name: 'Lange Sätze und Modalverben, drei falsche Wörter',
    },
  ]),
  writeGenerator({ topic: 'nl.nature', sentences: NATURE_SENTENCES }, [
    { b: 0.2, stages: [1], others: 0, name: 'Kurze Sätze schreiben' },
    { b: 0.8, stages: [2], others: 0, name: 'Mehrzahl und Wetter schreiben' },
    { b: 1.3, stages: [3, 4], others: 0, name: 'Lange Sätze und Modalverben schreiben' },
  ]),
]
