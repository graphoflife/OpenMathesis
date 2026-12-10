/**
 * Generators of nl.health (theory.md sections 4 and 7):
 * - nl.health.cards.cards: the deck's picture cards (`deckGenerator`), Dutch names with article.
 * - nl.health.cards.choose: a picture and three or four Dutch words (`choice`). Level 1 the wrong
 *   words come from another group, level 2 from the same group (`same-group`), level 3 they look
 *   alike (`look-alike`: *pil*, *pijn*, *prik*).
 * - nl.health.words.translate: "Schreib auf Niederländisch mit Artikel: «das Pflaster»", typed
 *   (`text`), every word its own fact. Level 1 the common words whose article German does not
 *   mislead, level 2 the words whose German article misleads (*de pleister*, *het gips*), level 3
 *   the compounds, the plural-only words and the rarer ones, level 4 the adjectives and verbs
 *   without article.
 * - nl.health.words.article: *de* or *het*? (`choice`). Level 1 the common article traps, level 2
 *   the rarer ones, level 3 the compounds and plural-only words.
 * - nl.health.phrases.choose: a German sentence and three Dutch ones (`choice`), the wrong ones
 *   made by the rules of section 6. Level 1 being ill and pain, level 2 at the huisarts and the
 *   apotheek, level 3 the perfect.
 * - nl.health.phrases.build: the German sentence built in Dutch from tiles (`tiles`). Level 1 short
 *   sentences with the German word as the only distractor, level 2 all sentences and one more
 *   distractor (*ben*, *doen*, *hals*), level 3 the long and the perfect sentences with two more.
 * - nl.health.phrases.write: the same sentences typed (`text`): short ones, then four words, then
 *   the long ones.
 *
 * Built by ../../src/vocab.ts; the phrase mistakes are this topic's rules.
 */
import { deckGenerator } from '@openmathesis/pack-sdk'
import { withArticle } from '../../src/dutch.ts'
import {
  articleGenerator,
  buildGenerator,
  chooseCardGenerator,
  chooseGenerator,
  germanWordIn,
  length,
  replaceAt,
  translateGenerator,
  typedAsWritten,
  writeGenerator,
  type Mistake,
  type PhraseConfig,
} from '../../src/vocab.ts'
import { DECK } from './deck.ts'
import { SENTENCES, type Sentence, type SentenceGroup } from './sentences.ts'
import { ARTICLE_LEVELS, HEALTH } from './words.ts'

/** The *pijn* nouns and the adjectives of the two frames (*Ik heb koorts*, *Ik ben ziek*). */
const ILL_NOUNS = ['koorts', 'hoofdpijn', 'buikpijn', 'keelpijn', 'griep', 'hoest']
const ILL_ADJECTIVES = ['ziek', 'verkouden', 'misselijk', 'duizelig']

/** The other auxiliary of a perfect. */
const OTHER_AUXILIARY: Readonly<Record<string, string>> = {
  heb: 'ben',
  ben: 'heb',
  heeft: 'is',
  is: 'heeft',
}

/** The phrase mistakes of section 6, each by its rule. */
function mistakes(s: Sentence): Mistake[] {
  const base = s.accept[0]!
  const lower = base.map((w) => w.toLowerCase())
  const out: Mistake[] = []
  const at = (i: number, word: string) => replaceAt(base, i, word)
  // German word in place of its Dutch one (a German preposition is `preposition`).
  if (s.germanWord.replaces !== s.preposition?.index) out.push(germanWordIn(s))
  // German order: the finite verb of a statement at the end.
  if (s.verb !== undefined)
    out.push({
      tag: 'german-order',
      words: [...base.filter((_, j) => j !== s.verb), base[s.verb]!],
    })
  // Pain as a noun: is / zijn or heb instead of doet / doen.
  lower.forEach((w, i) => {
    if ((w === 'doet' || w === 'doen') && lower.slice(i + 1).includes('pijn')) {
      out.push({ tag: 'pain-noun', words: at(i, w === 'doet' ? 'is' : 'zijn') })
      if (lower[0] === 'mijn')
        out.push({ tag: 'pain-noun', words: ['Ik', 'heb', ...lower.slice(0, i), 'pijn'] })
      out.push({ tag: 'verb-form', words: at(i, w === 'doet' ? 'doen' : 'doet') })
    }
  })
  // Being ill: zijn with adjectives, hebben with nouns.
  if (base.length === 3 && lower[0] === 'ik') {
    if (lower[1] === 'heb' && ILL_NOUNS.includes(lower[2]!))
      out.push({ tag: 'ben-for-heb', words: at(1, 'ben') })
    if (lower[1] === 'ben' && ILL_ADJECTIVES.includes(lower[2]!))
      out.push({ tag: 'heb-for-ben', words: at(1, 'heb') })
  }
  // voelen without me.
  const voel = lower.indexOf('voel')
  if (voel >= 0 && (lower[voel + 1] === 'me' || lower[voel + 1] === 'mij'))
    out.push({ tag: 'reflexive-missing', words: base.filter((_, j) => j !== voel + 1) })
  // moet with the plural form.
  const moet = lower.indexOf('moet')
  if (moet >= 0) out.push({ tag: 'verb-form', words: at(moet, 'moeten') })
  // The other auxiliary in a perfect.
  if (s.aux !== undefined)
    out.push({ tag: 'auxiliary', words: at(s.aux, OTHER_AUXILIARY[lower[s.aux]!]!) })
  // A strong participle with a weak ending.
  for (const wrong of s.participle?.wrong ?? [])
    out.push({ tag: 'participle', words: at(s.participle!.index, wrong) })
  // The German preposition.
  if (s.preposition)
    out.push({ tag: 'preposition', words: at(s.preposition.index, s.preposition.german) })
  // hals for keel.
  lower.forEach((w, i) => {
    if (w === 'keel') out.push({ tag: 'false-friend', words: at(i, 'hals') })
    if (w === 'keelpijn') out.push({ tag: 'false-friend', words: at(i, 'halspijn') })
  })
  return out
}

const PHRASES: PhraseConfig<Sentence> = {
  topic: 'nl.health',
  sentences: SENTENCES,
  mistakes,
  typed: typedAsWritten,
  built: 'written',
}

const inGroups =
  (...groups: SentenceGroup[]) =>
  (s: Sentence) =>
    groups.includes(s.group)

export const generators = [
  deckGenerator(DECK),
  chooseCardGenerator({
    topic: 'nl.health',
    words: HEALTH.words,
    name: withArticle,
    first: (w) => w.noun.slice(0, 1),
    near: { spelling: (w) => w.noun },
    names: ['Drei Wörter, verschiedene Gruppen', 'Vier Wörter aus einer Gruppe', 'Ähnliche Wörter'],
  }),
  translateGenerator(HEALTH),
  articleGenerator(HEALTH, ARTICLE_LEVELS),
  chooseGenerator(PHRASES, [
    { b: -1.2, when: inGroups('ill', 'pain'), name: 'Krank sein und Schmerzen: Auswählen' },
    { b: -0.6, when: inGroups('visit', 'pharmacy', 'wish'), name: 'Arzt und Apotheke: Auswählen' },
    { b: 0, when: inGroups('perfect'), name: 'Was passiert ist: Auswählen' },
  ]),
  buildGenerator(PHRASES, [
    {
      b: -0.8,
      when: (s) => length(s) >= 2 && length(s) <= 4,
      others: 0,
      name: 'Kurze Sätze, ein falsches Wort',
    },
    { b: 0, when: (s) => length(s) >= 2, others: 1, name: 'Alle Sätze, zwei falsche Wörter' },
    {
      b: 0.8,
      when: (s) => s.group === 'perfect' || length(s) >= 5,
      others: 2,
      name: 'Lange Sätze und Perfekt, drei falsche Wörter',
    },
  ]),
  writeGenerator(PHRASES, [
    { b: 0.2, when: (s) => length(s) <= 3, name: 'Kurze Sätze schreiben' },
    { b: 0.8, when: (s) => length(s) === 4, name: 'Sätze mit vier Wörtern schreiben' },
    { b: 1.3, when: (s) => length(s) >= 5, name: 'Längere Sätze schreiben' },
  ]),
]
