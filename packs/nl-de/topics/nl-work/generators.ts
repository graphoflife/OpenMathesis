/**
 * Generators of nl.work (theory.md sections 4 and 7):
 * - nl.work.cards.cards: the deck's picture cards (`deckGenerator`), Dutch names with article.
 * - nl.work.words.translate: "Schreib auf Niederländisch mit Artikel: «das Büro»", typed (`text`),
 *   every word of section 1.1 its own fact. Level 1 the common words that look like German, level 2
 *   the other common ones, level 3 the less common ones, level 4 the *het* words and the words whose
 *   German article misleads.
 * - nl.work.phrases.build: a German sentence built in Dutch from tiles (`tiles`). Level 1 short
 *   present sentences with the German word as the only distractor, level 2 all present sentences and
 *   one more distractor, level 3 the perfect with *hebben*, level 4 the whole perfect (*zijn* too)
 *   with two more distractors (the wrong auxiliary, a wrong participle, *een*).
 * - nl.work.phrases.write: the same sentences typed (`text`): short present sentences, longer ones,
 *   the perfect with *hebben*, then the whole perfect.
 *
 * Built by ../../src/vocab.ts; the phrase mistakes are this topic's rules.
 */
import { deckGenerator, type MessageArgs } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'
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
} from '../../src/vocab.ts'
import { DECK } from './deck.ts'
import { SENTENCES, type Sentence } from './sentences.ts'
import { WORK } from './words.ts'

/** The auxiliary of the other class: *heb* ↔ *ben*, *hebben* ↔ *zijn*. */
const SWAPPED_AUXILIARY: Readonly<Record<string, string>> = {
  heb: 'ben',
  ben: 'heb',
  hebben: 'zijn',
  zijn: 'hebben',
}

/** The phrase mistakes of section 6, each by its rule. */
function mistakes(s: Sentence): Mistake[] {
  const base = s.accept[0]!
  const out: Mistake[] = [germanWordIn(s), firstTwoSwapped(s)]
  if (s.profession) {
    const i = base.indexOf('ben')
    out.push({
      tag: 'profession-article',
      words: [...base.slice(0, i + 1), 'een', ...base.slice(i + 1)],
    })
  }
  if (base.includes('bij')) out.push({ tag: 'preposition', words: swapWord(base, 'bij', 'in') })
  if (s.perfect) {
    const { participle, wrong } = s.perfect
    const aux = base.findIndex((w) => SWAPPED_AUXILIARY[w] !== undefined)
    out.push({ tag: 'auxiliary', words: replaceAt(base, aux, SWAPPED_AUXILIARY[base[aux]!]!) })
    for (const form of wrong)
      out.push({ tag: 'participle', words: swapWord(base, participle, form) })
    const rest = base.filter((w) => w !== participle)
    out.push({
      tag: 'participle-position',
      words: [...rest.slice(0, aux + 1), participle, ...rest.slice(aux + 1)],
    })
  }
  return out
}

const PHRASES: PhraseConfig<Sentence> = {
  topic: 'nl.work',
  sentences: SENTENCES,
  mistakes,
  typed: typedAsWritten,
  // The perfect's messages name the participle, the auxiliary's the right one.
  feedbackKey: (tag, s) =>
    tag !== 'auxiliary' && tag !== 'participle'
      ? tag
      : !s.perfect
        ? undefined
        : tag === 'auxiliary'
          ? `auxiliary-${s.perfect.auxiliary}`
          : tag,
  feedbackArgs: (s, t): MessageArgs =>
    s.perfect ? { participle: t.foreign(NL, s.perfect.participle) } : {},
}

/** A sentence in the present tense. */
const present = (s: Sentence) => s.perfect === undefined

export const generators = [
  deckGenerator(DECK),
  translateGenerator(WORK),
  buildGenerator(PHRASES, [
    {
      b: -0.8,
      when: (s) => present(s) && length(s) <= 4,
      others: 0,
      name: 'Kurze Sätze, ein falsches Wort',
    },
    { b: -0.1, when: present, others: 1, name: 'Alle Sätze in der Gegenwart, zwei falsche Wörter' },
    {
      b: 0.5,
      when: (s) => s.perfect?.auxiliary === 'hebben',
      others: 1,
      name: 'Perfekt mit «hebben», zwei falsche Wörter',
    },
    {
      b: 1.0,
      when: (s) => s.perfect !== undefined,
      others: 2,
      name: 'Perfekt mit «hebben» und «zijn», drei falsche Wörter',
    },
  ]),
  writeGenerator(PHRASES, [
    { b: 0.0, when: (s) => present(s) && length(s) <= 4, name: 'Kurze Sätze schreiben' },
    { b: 0.6, when: (s) => present(s) && length(s) >= 5, name: 'Längere Sätze schreiben' },
    {
      b: 1.0,
      when: (s) => s.perfect?.auxiliary === 'hebben',
      name: 'Perfekt mit «hebben» schreiben',
    },
    {
      b: 1.4,
      when: (s) => s.perfect !== undefined,
      name: 'Perfekt mit «hebben» und «zijn» schreiben',
    },
  ]),
]
