/**
 * Generators of nl.media (theory.md sections 4 and 7), built by ./vocab.ts:
 * - nl.media.cards.cards: the deck's picture cards (`deckGenerator`), Dutch names with article.
 * - nl.media.words.translate: "Schreib auf Niederländisch mit Artikel: «der Bildschirm»", typed
 *   (`text`), every word its own fact. Level 1 the common look-alikes, level 2 the other common
 *   words, level 3 the rarer ones, level 4 the *het* words and the words whose German article misleads.
 * - nl.media.words.plural: the plural typed (`text`): level 1 plain *-s*, *-'s* and *-en*, level 2
 *   plurals that change the spelling (*mappen*, *apparaten*, *muizen*), level 3 all.
 * - nl.media.phrases.build: a German sentence built in Dutch from tiles (`tiles`). Level 1 short
 *   sentences with the German word as the only distractor, level 2 with separable verbs and one more
 *   distractor (*opbel*, *belt*, *het*), level 3 the perfect and modal + separable verb with two more.
 * - nl.media.phrases.write: the same sentences typed (`text`): short ones, separable verbs, then
 *   the perfect and the modals.
 */
import { deckGenerator } from '@openmathesis/pack-sdk'
import { DECK } from './deck.ts'
import { MEDIA_SENTENCES } from './sentences.ts'
import {
  buildGenerator,
  pluralGenerator,
  translateGenerator,
  writeGenerator,
} from '../../src/vocab.ts'
import { MEDIA } from './words.ts'

export const generators = [
  deckGenerator(DECK),
  translateGenerator(MEDIA),
  pluralGenerator(MEDIA),
  buildGenerator({ topic: 'nl.media', sentences: MEDIA_SENTENCES }, [
    { b: -0.8, stages: [1], others: 0, name: 'Kurze Sätze, ein falsches Wort' },
    { b: -0.1, stages: [1, 2], others: 1, name: 'Trennbare Verben, zwei falsche Wörter' },
    { b: 0.7, stages: [2, 3, 4], others: 2, name: 'Perfekt und Modalverben, drei falsche Wörter' },
  ]),
  writeGenerator({ topic: 'nl.media', sentences: MEDIA_SENTENCES }, [
    { b: 0.0, stages: [1], others: 0, name: 'Kurze Sätze schreiben' },
    { b: 0.6, stages: [2], others: 0, name: 'Sätze mit trennbaren Verben schreiben' },
    { b: 1.2, stages: [3, 4], others: 0, name: 'Perfekt und Modalverben schreiben' },
  ]),
]
