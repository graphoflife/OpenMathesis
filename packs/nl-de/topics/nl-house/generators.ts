/**
 * Generators of nl.house (theory.md sections 3, 6 and 7):
 * - nl.house.cards.cards: the deck's cards (`deckGenerator`): picture → Dutch
 *   name among three, Dutch name → picture, then four options.
 * - nl.house.words.translate: "Schreib auf Niederländisch, mit Artikel:
 *   «das Fenster»", typed article + noun (answer kind `text`), one fact per
 *   word. Level 1 the look-alikes, level 2 the first words that differ from
 *   German (the false friends kamer and raam), level 3 the compounds (the parts
 *   in the hint and the solution), level 4 the second list, level 5 all.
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
import {
  ARTICLES,
  germanArticle,
  germanSpelling,
  markedNote,
  NL,
  shortVowel,
  withArticle,
  wordById,
  WORDS,
  type Stage,
  type Word,
} from './words.ts'

const W = 'nl.house.words'

export interface WordData {
  readonly word: string
}

interface WordLevel extends LevelDef {
  readonly stages: readonly Stage[]
}

const accepted = (w: Word) => [withArticle(w), ...(w.also ?? [])]

/** "die Küche" → "Küche" */
const bare = (german: string) => german.replace(/^(der|die|das) /, '')

/** The mistakes of theory.md section 6 as exact wrong answers, in the order they are checked. */
export function wordBugs(w: Word): BugDef[] {
  const text = (t: string) => ({ kind: 'text' as const, text: t })
  const bugs: BugDef[] = []
  /** The noun with the right article and alone. */
  const both = (tag: string, noun: string) => {
    bugs.push({ tag, answer: text(`${w.article} ${noun}`) })
    bugs.push({ tag, answer: text(noun) })
  }
  const other = germanArticle(w)
  if (other !== w.article)
    bugs.push({ tag: `${W}.german-gender`, answer: text(`${other} ${w.noun}`) })
  if (w.falseFriend) both(`${W}.false-friend`, w.falseFriend)
  // The bare German word, unless it is also a Dutch answer (Sofa, Tante).
  const nouns = accepted(w).map((a) => a.replace(/^\S+ /, ''))
  for (const g of w.germanWords) {
    bugs.push({ tag: `${W}.german-word`, answer: text(g) })
    if (!nouns.includes(bare(g).toLowerCase()))
      bugs.push({ tag: `${W}.german-word`, answer: text(bare(g)) })
  }
  if (w.parts) both(`${W}.compound-space`, w.parts.join(' '))
  if (germanSpelling(w.noun) !== w.noun) both(`${W}.german-spelling`, germanSpelling(w.noun))
  // deur: "dür" and "dur" differ only by an accent, which the check ignores; the first one counts.
  const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '')
  const short = shortVowel(w.noun)
  if (short !== w.noun && plain(short) !== plain(germanSpelling(w.noun)))
    both(`${W}.vowel-length`, short)
  const accept = accepted(w).map((a) => text(a))
  return distinctBugs(accept[0]!, bugs).filter(
    (b) => !accept.some((a) => b.answer.kind === 'text' && b.answer.text === a.text),
  )
}

const stageWords = (stages: readonly Stage[]) =>
  WORDS.filter((w) => stages.includes(w.stage)).map((w) => w.id)

export const wordsGenerator = defineGenerator<WordData, WordLevel>({
  id: `${W}.translate`,
  skill: W,
  levels: [
    { b: -1.2, stages: [1], names: untranslated('Wörter wie im Deutschen') },
    { b: -0.6, stages: [2], names: untranslated('Andere Wörter und falsche Freunde') },
    { b: 0, stages: [3], names: untranslated('Zusammengesetzte Wörter') },
    { b: 0.6, stages: [4], names: untranslated('Mehr Wörter: Treppe, Dach, Balkon') },
    { b: 1.2, stages: [1, 2, 3, 4], names: untranslated('Alle Wörter gemischt') },
  ],
  generate: (level, rng) => ({ word: rng.pick(stageWords(level.stages)) }),
  fact: (d) => d.word,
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
    const article = t.foreign(NL, w.article)
    return [
      t.say(`${W}.hint.note`, { note: markedNote(w) }),
      w.parts
        ? t.say(`${W}.hint.parts`, {
            first: t.foreign(NL, w.parts[0]),
            last: t.foreign(NL, w.parts[1]),
            article,
          })
        : t.say(`${W}.hint.article`, { article }),
    ]
  },
  feedback(tag, d, t) {
    const w = wordById(d.word)
    switch (tag) {
      case `${W}.german-gender`:
        return t.say(`${W}.feedback.german-gender`, {
          german: w.german,
          dutch: t.foreign(NL, withArticle(w)),
        })
      case `${W}.german-word`:
        return t.say(`${W}.feedback.german-word`)
      case `${W}.false-friend`:
        return t.say(`${W}.feedback.false-friend`, { note: markedNote(w) })
      case `${W}.german-spelling`:
        return t.say(`${W}.feedback.german-spelling`, { note: markedNote(w) })
      case `${W}.vowel-length`:
        return t.say(`${W}.feedback.vowel-length`)
      case `${W}.compound-space`:
        return t.say(`${W}.feedback.compound-space`)
      default:
        return undefined
    }
  },
  explain(d, t) {
    const w = wordById(d.word)
    return [
      t.say(`${W}.step.note`, { note: markedNote(w) }),
      ...(w.parts
        ? [
            t.say(`${W}.step.parts`, {
              first: t.foreign(NL, w.parts[0]),
              last: t.foreign(NL, `${w.article} ${w.parts[1]}`),
            }),
          ]
        : []),
      t.say(`${W}.step.plural`, { plural: t.foreign(NL, `de ${w.plural}`) }),
      t.say(`${W}.step.answer`, { german: w.german, dutch: t.foreign(NL, withArticle(w)) }),
    ]
  },
  check(d, level) {
    return stageWords(level.stages).includes(d.word) ? [] : [`${d.word} is not asked at this level`]
  },
})

export const generators = [deckGenerator(DECK), wordsGenerator]
