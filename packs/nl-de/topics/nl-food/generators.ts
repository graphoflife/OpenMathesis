/**
 * Generators of nl.food (theory.md sections 4 and 7):
 * - nl.food.cards.cards: the deck's picture cards (`deckGenerator`), Dutch names with article.
 * - nl.food.words.translate: "Schreib auf Niederländisch mit Artikel: «der Käse»", typed (`text`),
 *   every word of section 1.1 its own fact. Level 1 the common words that look like German, level 2
 *   the other common ones, level 3 the less common ones, level 4 the *het* words and the words whose
 *   German article misleads.
 * - nl.food.phrases.build: a German sentence built in Dutch from tiles (`tiles`). Level 1 short
 *   sentences with the German word as the only distractor, level 2 all sentences and one more
 *   distractor, level 3 two more (*wilt*, *niet*, *mag*).
 * - nl.food.phrases.write: the same sentences typed (`text`): short ones, then four words, then the
 *   long ones.
 *
 * Built by ../../src/vocab.ts; the phrase mistakes are this topic's rules.
 */
import { deckGenerator } from '@openmathesis/pack-sdk'
import {
  buildGenerator,
  firstTwoSwapped,
  germanWordIn,
  length,
  swapWord,
  translateGenerator,
  typedAsWritten,
  writeGenerator,
  type Mistake,
  type PhraseConfig,
  type Sentence,
} from '../../src/vocab.ts'
import { DECK } from './deck.ts'
import { SENTENCES } from './sentences.ts'
import { FOOD } from './words.ts'

/** The phrase mistakes of section 6, each by its rule. */
function mistakes(s: Sentence): Mistake[] {
  const base = s.accept[0]!
  const out: Mistake[] = [germanWordIn(s), firstTwoSwapped(s)]
  if (base.includes('geen')) out.push({ tag: 'geen-niet', words: swapWord(base, 'geen', 'niet') })
  if (base.includes('niet')) out.push({ tag: 'geen-niet', words: swapWord(base, 'niet', 'geen') })
  // wil ↔ wilt where the pronoun is ik, je or u.
  if (['ik', 'je', 'u'].some((p) => base.map((w) => w.toLowerCase()).includes(p))) {
    if (base.includes('wil')) out.push({ tag: 't-after-u', words: swapWord(base, 'wil', 'wilt') })
    if (base.includes('wilt')) out.push({ tag: 't-after-u', words: swapWord(base, 'wilt', 'wil') })
  }
  if (base.includes('graag')) out.push({ tag: 'graag', words: base.filter((w) => w !== 'graag') })
  return out
}

const PHRASES: PhraseConfig = {
  topic: 'nl.food',
  sentences: SENTENCES,
  mistakes,
  typed: typedAsWritten,
}

export const generators = [
  deckGenerator(DECK),
  translateGenerator(FOOD),
  buildGenerator(PHRASES, [
    { b: -1.0, when: (s) => length(s) <= 4, others: 0, name: 'Kurze Sätze, ein falsches Wort' },
    { b: -0.2, others: 1, name: 'Alle Sätze, zwei falsche Wörter' },
    { b: 0.6, others: 2, name: 'Alle Sätze, drei falsche Wörter' },
  ]),
  writeGenerator(PHRASES, [
    { b: 0.2, when: (s) => length(s) <= 3, name: 'Kurze Sätze schreiben' },
    { b: 0.8, when: (s) => length(s) === 4, name: 'Sätze mit vier Wörtern schreiben' },
    { b: 1.3, when: (s) => length(s) >= 5, name: 'Längere Sätze schreiben' },
  ]),
]
