/**
 * Generators of nl.family (theory.md sections 3, 6 and 7):
 * - nl.family.cards.cards: the deck's cards (`deckGenerator`): picture → Dutch
 *   name among three, Dutch name → picture, then four options.
 * - nl.family.words.translate: "Schreib auf Niederländisch, mit Artikel:
 *   «die Grossmutter»", typed article + noun (answer kind `text`), one fact per
 *   word. Level 1 the look-alikes, level 2 the words with a Dutch sound, level 3
 *   the later words that still look familiar, level 4 the family words that
 *   differ from German (gezin, familie, neef, nicht, ouders), level 5 all.
 */
import {
  deckGenerator,
  defineGenerator,
  distinctBugs,
  untranslated,
  type BugDef,
  type LevelDef,
} from '@openmathesis/pack-sdk'
import { DECK } from './deck.ts'
import { markedNote, wordById, WORDS, type Stage, type Word } from './words.ts'
import { ARTICLES, germanArticle, NL, shortVowel, text, withArticle } from '../../src/dutch.ts'

const W = 'nl.family.words'

export interface WordData {
  readonly word: string
}

interface WordLevel extends LevelDef {
  readonly stages: readonly Stage[]
}

const accepted = (w: Word) => [withArticle(w), ...(w.also ?? [])]

/** "die Mutter" → "Mutter" */
const bare = (german: string) => german.replace(/^(der|die|das) /, '')

/** The mistakes of theory.md section 6 as exact wrong answers, in the order they are checked. */
export function wordBugs(w: Word): BugDef[] {
  const bugs: BugDef[] = []
  const other = germanArticle(w)
  if (other !== w.article)
    bugs.push({ tag: `${W}.german-gender`, answer: text(`${other} ${w.noun}`) })
  // The bare German word, unless it is also a Dutch answer (Sofa, Tante).
  const nouns = accepted(w).map((a) => a.replace(/^\S+ /, ''))
  for (const g of w.germanWords) {
    bugs.push({ tag: `${W}.german-word`, answer: text(g) })
    if (!nouns.includes(bare(g).toLowerCase()))
      bugs.push({ tag: `${W}.german-word`, answer: text(bare(g)) })
  }
  for (const s of w.spelling ?? []) {
    bugs.push({ tag: `${W}.german-spelling`, answer: text(`${w.article} ${s}`) })
    bugs.push({ tag: `${W}.german-spelling`, answer: text(s) })
  }
  if (w.short) {
    bugs.push({ tag: `${W}.vowel-length`, answer: text(`${w.article} ${w.short}`) })
    bugs.push({ tag: `${W}.vowel-length`, answer: text(w.short) })
  }
  const accept = accepted(w)
  return distinctBugs(text(accept[0]!), bugs).filter(
    (b) => !accept.some((a) => b.answer.kind === 'text' && b.answer.text === a),
  )
}

const stageWords = (stages: readonly Stage[]) =>
  WORDS.filter((w) => stages.includes(w.stage)).map((w) => w.id)

export const wordsGenerator = defineGenerator<WordData, WordLevel>({
  id: `${W}.translate`,
  skill: W,
  levels: [
    { b: -1.2, stages: [1], names: untranslated('Wörter wie im Deutschen') },
    { b: -0.6, stages: [2], names: untranslated('Wörter mit niederländischem Klang') },
    { b: 0, stages: [3], names: untranslated('Weitere Menschen: Onkel, Lehrer, Nachbar') },
    { b: 0.6, stages: [4], names: untranslated('Gezin, familie, neef und nicht') },
    { b: 1.2, stages: [1, 2, 3, 4], names: untranslated('Alle Wörter gemischt') },
  ],
  generate: (level, rng) => ({ word: rng.pick(stageWords(level.stages)) }),
  fact: (d) => d.word,
  factOrder: (level) => stageWords(level.stages),
  answer(d) {
    const w = wordById(d.word)
    return {
      kind: 'text',
      accept: accepted(w),
      article: { article: w.article, word: w.noun, articles: ARTICLES, tag: `${W}.article` },
    }
  },
  bugs: (d) => wordBugs(wordById(d.word)),
  render(d, t) {
    const w = wordById(d.word)
    return { ...t.say(`${W}.prompt`, { german: w.german }), input: { kind: 'text', lang: NL } }
  },
  hints(d, t) {
    const w = wordById(d.word)
    return [
      t.say(`${W}.hint.note`, { note: markedNote(w) }),
      t.say(w.article === 'het' ? `${W}.hint.het` : `${W}.hint.de`, {
        article: t.foreign(NL, w.article),
      }),
    ]
  },
  feedback(tag, d, t) {
    const w = wordById(d.word)
    const dutch = t.foreign(NL, withArticle(w))
    switch (tag) {
      case `${W}.german-gender`:
        return t.say(`${W}.feedback.german-gender`, { german: w.german, dutch })
      case `${W}.german-word`:
        return t.say(`${W}.feedback.german-word`)
      case `${W}.german-spelling`:
        return t.say(`${W}.feedback.german-spelling`, { note: markedNote(w) })
      case `${W}.vowel-length`:
        return shortVowel(w.noun) !== undefined
          ? t.say(`${W}.feedback.vowel-length`)
          : t.say(`${W}.feedback.vowel`, { note: markedNote(w) })
      default:
        return undefined
    }
  },
  explain(d, t) {
    const w = wordById(d.word)
    return [
      t.say(`${W}.step.note`, { note: markedNote(w) }),
      w.plural
        ? t.say(`${W}.step.plural`, { plural: t.foreign(NL, `de ${w.plural}`) })
        : t.say(`${W}.step.plural-only`),
      t.say(`${W}.step.answer`, { german: w.german, dutch: t.foreign(NL, withArticle(w)) }),
    ]
  },
  check(d, level) {
    return stageWords(level.stages).includes(d.word) ? [] : [`${d.word} is not asked at this level`]
  },
})

export const generators = [deckGenerator(DECK), wordsGenerator]
