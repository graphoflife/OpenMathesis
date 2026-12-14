/**
 * Generators of nl.greetings (theory.md sections 4 and 7):
 * - nl.greetings.cards.cards: the deck's cards (`deckGenerator`), Dutch names.
 * - nl.greetings.words.translate: "Wie heisst «der Hund» auf Niederländisch?",
 *   typed with the article (answer kind `text`). Level 1 asks four words that
 *   look like German, level 2 the other four, level 3 all eight. A missing or
 *   wrong article is a near miss; the German word typed back is a known mistake.
 * - nl.greetings.sentences.build: a German sentence to build in Dutch from
 *   word tiles (answer kind `tiles`). Level 1: two sentences, one distractor
 *   (the German word); level 2: all four, two distractors; level 3: all four,
 *   every distractor.
 */
import {
  deckGenerator,
  defineGenerator,
  untranslated,
  type BugDef,
  type LevelDef,
} from '@openmathesis/pack-sdk'
import { DECK } from './deck.ts'
import { SENTENCES, sentenceById } from './sentences.ts'
import { wordById, WORDS } from './words.ts'
import { ARTICLES, NL, withArticle } from '../../src/dutch.ts'

const W = 'nl.greetings.words'
const S = 'nl.greetings.sentences'

// Words ------------------------------------------------------------------------------

export interface WordData {
  readonly word: string
}

interface WordLevel extends LevelDef {
  readonly words: readonly string[]
}

/** Words that look like their German relative first (huis, appel, school, melk). */
const LOOK_ALIKE = ['huis', 'appel', 'school', 'melk']
const OTHERS = WORDS.map((w) => w.id).filter((id) => !LOOK_ALIKE.includes(id))

export const wordsGenerator = defineGenerator<WordData, WordLevel>({
  id: `${W}.translate`,
  skill: W,
  levels: [
    { b: -0.8, words: LOOK_ALIKE, names: untranslated('Vier Wörter wie im Deutschen') },
    { b: -0.1, words: OTHERS, names: untranslated('Vier weitere Wörter') },
    { b: 0.5, words: WORDS.map((w) => w.id), names: untranslated('Alle acht Wörter') },
  ],
  generate: (level, rng) => ({ word: rng.pick(level.words) }),
  fact: (d) => d.word,
  factOrder: (level) => level.words,
  answer(d) {
    const w = wordById(d.word)
    return {
      kind: 'text',
      accept: [withArticle(w)],
      article: { article: w.article, word: w.noun, articles: ARTICLES, tag: `${W}.article` },
    }
  },
  bugs(d): readonly BugDef[] {
    // The German word typed back ("der Hund"): the student did not translate.
    const w = wordById(d.word)
    return [{ tag: `${W}.german-word`, answer: { kind: 'text', text: w.german } }]
  },
  render(d, t) {
    const w = wordById(d.word)
    return { ...t.say(`${W}.prompt`, { german: w.german }), input: { kind: 'text', lang: NL } }
  },
  hints(d, t) {
    const w = wordById(d.word)
    return [
      t.say(`${W}.hint.related`),
      t.say(`${W}.hint.article`, { article: t.foreign(NL, w.article) }),
    ]
  },
  feedback(tag, d, t) {
    if (tag === `${W}.german-word`) return t.say(`${W}.feedback.german`)
    return undefined
  },
  explain(d, t) {
    const w = wordById(d.word)
    return [
      t.say(`${W}.step.articles`, { article: t.foreign(NL, w.article) }),
      t.say(`${W}.step.answer`, { german: w.german, dutch: t.foreign(NL, withArticle(w)) }),
    ]
  },
  check(d, level) {
    return level.words.includes(d.word) ? [] : [`${d.word} is not asked at this level`]
  },
})

// Sentences --------------------------------------------------------------------------

export interface SentenceData {
  readonly sentence: string
  /** The tiles in display order, distractors included. */
  readonly tiles: readonly string[]
}

interface SentenceLevel extends LevelDef {
  readonly sentences: readonly string[]
  /** Distractors besides the German word. */
  readonly others: number
}

export const sentencesGenerator = defineGenerator<SentenceData, SentenceLevel>({
  id: `${S}.build`,
  skill: S,
  // Tiles are for the screen; on paper the sentence is written.
  levels: [
    { b: -0.6, sentences: ['name', 'bye'], others: 0, names: untranslated('Zwei kurze Sätze') },
    {
      b: 0,
      sentences: SENTENCES.map((s) => s.id),
      others: 1,
      names: untranslated('Vier Sätze, zwei falsche Wörter'),
    },
    {
      b: 0.6,
      sentences: SENTENCES.map((s) => s.id),
      others: 2,
      names: untranslated('Vier Sätze, mehr falsche Wörter'),
    },
  ],
  generate(level, rng) {
    const s = sentenceById(rng.pick(level.sentences))
    const others = rng.sample(s.others, Math.min(level.others, s.others.length))
    return {
      sentence: s.id,
      tiles: rng.shuffle([...s.accept[0]!, s.germanWord.word, ...others]),
    }
  },
  answer(d) {
    const s = sentenceById(d.sentence)
    return { kind: 'tiles', tiles: d.tiles, accept: s.accept }
  },
  bugs(d): readonly BugDef[] {
    // The German word in place of its Dutch one ("Ich heet Anna").
    const s = sentenceById(d.sentence)
    const words = s.accept[0]!.map((w, i) => (i === s.germanWord.replaces ? s.germanWord.word : w))
    return [{ tag: `${S}.german-word`, answer: { kind: 'tiles', words } }]
  },
  render(d, t) {
    const s = sentenceById(d.sentence)
    return {
      ...t.say(`${S}.prompt`, { german: s.german }),
      input: { kind: 'tiles', tiles: d.tiles, lang: NL },
    }
  },
  feedback(tag, d, t) {
    if (tag !== `${S}.german-word`) return undefined
    return t.say(`${S}.feedback.german`, { word: sentenceById(d.sentence).germanWord.word })
  },
  explain(d, t) {
    const s = sentenceById(d.sentence)
    return [
      t.say(`${S}.step.note`, { note: s.note }),
      t.say(`${S}.step.answer`, { german: s.german, dutch: t.foreign(NL, s.dutch) }),
    ]
  },
  check(d, level) {
    const s = sentenceById(d.sentence)
    const problems: string[] = []
    if (!level.sentences.includes(s.id)) problems.push(`${s.id} is not asked at this level`)
    const distractors = d.tiles.length - s.accept[0]!.length
    if (distractors !== 1 + Math.min(level.others, s.others.length))
      problems.push(`${distractors} distractors`)
    if (!d.tiles.includes(s.germanWord.word)) problems.push('the German word is missing')
    return problems
  },
})

export const generators = [deckGenerator(DECK), wordsGenerator, sentencesGenerator]
