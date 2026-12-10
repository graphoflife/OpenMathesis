/**
 * Generators of nl.travel (theory.md sections 4 and 7):
 * - nl.travel.cards.cards: the deck's picture cards (`deckGenerator`), Dutch names with article.
 * - nl.travel.words.translate: "Schreib auf Niederländisch mit Artikel: «der Strand»", typed
 *   (`text`), every word of section 1.1 its own fact. Level 1 the common words that look like
 *   German, level 2 the other common ones, level 3 the less common ones, level 4 the *het* words
 *   and the words whose German article misleads (*het strand*, *de zee*, *het meer*).
 * - nl.travel.phrases.build: a German sentence built in Dutch from tiles (`tiles`). Level 1 the
 *   short weather chunks and wishes with the German word as the only distractor, level 2 the other
 *   sentences without a modal and one more distractor (*heeft*, *een*), level 3 the sentences with
 *   a modal and two more (*moeten*, *koop*).
 * - nl.travel.phrases.write: the same sentences typed (`text`): short ones, then four words, then
 *   the long ones.
 *
 * Built by ../../src/vocab.ts; the phrase mistakes are this topic's rules.
 */
import { deckGenerator } from '@openmathesis/pack-sdk'
import { capital, words } from '../../src/dutch.ts'
import {
  buildGenerator,
  germanWordIn,
  length,
  swapWord,
  translateGenerator,
  typedAsWritten,
  writeGenerator,
  type Mistake,
  type PhraseConfig,
} from '../../src/vocab.ts'
import { DECK } from './deck.ts'
import { hasModal, MODALS, SENTENCES, type Sentence } from './sentences.ts'
import { TRAVEL } from './words.ts'

/** The phrase mistakes of section 6, each by its rule. */
function mistakes(s: Sentence): Mistake[] {
  const base = s.accept[0]!
  const lower = base.map((w) => w.toLowerCase())
  // The German word in place of its Dutch one; the infinitive moved forward.
  const out: Mistake[] = [germanWordIn(s)]
  if (s.infinitiveForward) out.push({ tag: 'german-order', words: words(s.infinitiveForward) })
  // Es hat 20 Grad.
  if (lower.includes('graden') && lower.includes('is'))
    out.push({ tag: 'es-hat', words: swapWord(base, 'is', 'heeft') })
  // Es ist schönes Wetter: an article before mooi/slecht weer.
  if (lower.at(-1) === 'weer' && lower[1] === 'is') {
    for (const article of ['een', 'het'])
      out.push({ tag: 'weather-article', words: [...base.slice(0, 2), article, ...base.slice(2)] })
  }
  // The modal in its infinitive form; the infinitive without -en.
  for (const [modal, infinitive] of Object.entries(MODALS))
    if (lower.includes(modal))
      out.push({
        tag: 'modal-form',
        words: base.map((w) =>
          w.toLowerCase() === modal ? (w === modal ? infinitive : capital(infinitive)) : w,
        ),
      })
  if (s.stem) out.push({ tag: 'modal-form', words: swapWord(base, s.stem[0], s.stem[1]) })
  // Single and return swapped.
  if (lower.includes('retour') && lower[0] === 'een')
    out.push({
      tag: 'retour',
      words: base.flatMap((w) => (w === 'retour' ? ['enkele', 'reis'] : [w])),
    })
  return out
}

const PHRASES: PhraseConfig<Sentence> = {
  topic: 'nl.travel',
  sentences: SENTENCES,
  mistakes,
  typed: typedAsWritten,
  // With a modal the German order puts the infinitive forward.
  feedbackKey: (tag, s) => (tag === 'german-order' && hasModal(s) ? 'german-order-modal' : tag),
}

export const generators = [
  deckGenerator(DECK),
  translateGenerator(TRAVEL),
  buildGenerator(PHRASES, [
    {
      b: -1.0,
      when: (s) => !hasModal(s) && length(s) <= 3,
      others: 0,
      name: 'Kurze Sätze zum Wetter, ein falsches Wort',
    },
    {
      b: -0.2,
      when: (s) => !hasModal(s) && length(s) > 3,
      others: 1,
      name: 'Wetter, Bahnhof und Hotel, zwei falsche Wörter',
    },
    {
      b: 0.6,
      when: hasModal,
      others: 2,
      name: 'Sätze mit «moet», «kan», «wil», «mag», drei falsche Wörter',
    },
  ]),
  writeGenerator(PHRASES, [
    { b: 0.2, when: (s) => length(s) <= 3, name: 'Kurze Sätze schreiben' },
    { b: 0.8, when: (s) => length(s) === 4, name: 'Sätze mit vier Wörtern schreiben' },
    { b: 1.3, when: (s) => length(s) >= 5, name: 'Längere Sätze schreiben' },
  ]),
]
