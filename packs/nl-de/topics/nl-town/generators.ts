/**
 * Generators of nl.town (theory.md sections 4 and 7):
 * - nl.town.cards.cards: the deck's picture cards (`deckGenerator`), Dutch names with article.
 * - nl.town.words.translate: "Schreib auf Niederländisch mit Artikel: «der Bahnhof»", typed (`text`),
 *   every word of section 1.1 its own fact. Level 1 the common words that look like German, level 2
 *   the other common ones, level 3 the less common ones, level 4 the *het* words and the words whose
 *   German article misleads.
 * - nl.town.phrases.build: a German sentence built in Dutch from tiles (`tiles`). Level 1 short
 *   sentences with the German word as the only distractor, level 2 all sentences and one more
 *   distractor, level 3 two more (*rennen*, *slaat*, *je*, *links* for *rechts*).
 * - nl.town.phrases.write: the same sentences typed (`text`): short ones, then four words, then the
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
  replaceAt,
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
import { TOWN } from './words.ts'

/** The phrase mistakes of section 6, each by its rule. */
function mistakes(s: Sentence): Mistake[] {
  const base = s.accept[0]!
  const lower = base.map((w) => w.toLowerCase())
  const out: Mistake[] = [germanWordIn(s), firstTwoSwapped(s)]
  // u with a verb form of another person: heeft u → heeft je, wilt u → wilt je.
  lower.forEach((w, i) => {
    if ((w === 'heeft' || w === 'wilt') && lower[i + 1] === 'u')
      out.push({ tag: 'pronoun-verb', words: replaceAt(base, i + 1, 'je') })
  })
  // afslaan: the particle at the front, or the imperative with -t.
  if (lower[0] === 'sla' && lower.at(-1) === 'af') {
    out.push({ tag: 'separable', words: ['Af', ...base.slice(0, -1)] })
    out.push({ tag: 'separable', words: ['Slaat', ...base.slice(1)] })
  }
  // dichtgaan: the particle before the verb.
  const gaat = lower.indexOf('gaat')
  if (gaat >= 0 && lower.at(-1) === 'dicht')
    out.push({
      tag: 'separable',
      words: [...base.slice(0, gaat), 'dicht', ...base.slice(gaat, -1)],
    })
  // lopen (zu Fuss gehen) taken for German laufen: rennen.
  if (lower.includes('lopen'))
    out.push({ tag: 'false-friend', words: swapWord(base, 'lopen', 'rennen') })
  return out
}

const PHRASES: PhraseConfig = {
  topic: 'nl.town',
  sentences: SENTENCES,
  mistakes,
  typed: typedAsWritten,
  // A separable verb: the message names *dichtgaan* or *afslaan*.
  feedbackKey: (tag, s) =>
    tag !== 'separable' ? tag : s.accept[0]!.includes('dicht') ? 'separable-dicht' : 'separable-af',
}

export const generators = [
  deckGenerator(DECK),
  translateGenerator(TOWN),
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
