/**
 * Generators of nl.body (theory.md sections 4 and 7):
 * - nl.body.cards.cards: the deck's picture cards (`deckGenerator`): body parts, clothes and the
 *   coloured circles, Dutch names.
 * - nl.body.words.translate: "Schreib auf Niederländisch mit Artikel: «der Fuss»", typed (`text`);
 *   colours without article ("Schreib auf Niederländisch: «rot»"). Every word of section 1 is its
 *   own fact. Level 1 common nouns that look like German, level 2 the common colours, level 3 the
 *   common nouns that look Dutch, level 4 the less common nouns, level 5 the less common colours and
 *   the *het* words and article traps.
 */
import {
  deckGenerator,
  defineGenerator,
  untranslated,
  type BugDef,
  type LevelDef,
} from '@openmathesis/pack-sdk'
import type { AnswerValue } from '@openmathesis/core'
import { DECK } from './deck.ts'
import {
  ARTICLES,
  BODY_WORDS,
  bodyWord,
  markDutch,
  NL,
  withArticle,
  type BodyWord,
} from './words.ts'

const W = 'nl.body.words'

const text = (s: string): AnswerValue => ({ kind: 'text', text: s })
/** Compared as the checker does: case, accents, spaces and final punctuation do not count. */
const norm = (s: string) =>
  s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[.!?]+$/, '')
    .replace(/\s+/g, ' ')
    .trim()

export interface WordData {
  readonly word: string
}

interface WordLevel extends LevelDef {
  readonly words: readonly string[]
}

const ids = (pred: (w: BodyWord) => boolean) => BODY_WORDS.filter(pred).map((w) => w.id)
const isNoun = (w: BodyWord) => w.group !== 'colour'

/** The first doubled vowel written single (*oog* → *og*, *groen* → *gron*), or undefined. */
export function shortVowel(word: string): string | undefined {
  const short = word.replace(/aa|ee|oo|uu|oe/, (m) => m[0]!)
  return short === word ? undefined : short
}

/** Accepted answers of a word, the usual one first. */
const accepted = (w: BodyWord) => [withArticle(w), ...(w.also ?? [])]

/** Bugs whose typed text differs from the accepted answers and from earlier bugs. */
function uniqueTexts(bugs: readonly BugDef[], accept: readonly string[]): BugDef[] {
  const seen = new Set(accept.map(norm))
  return bugs.filter((b) => {
    if (b.answer.kind !== 'text') return false
    const k = norm(b.answer.text)
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })
}

/** The mistakes of section 6 for a word, each by its rule. */
export function wordBugs(w: BodyWord): BugDef[] {
  // A noun's slip with and without its article; a colour's bare.
  const forms = (tag: string, word: string): BugDef[] =>
    w.article
      ? [
          { tag, answer: text(`${w.article} ${word}`) },
          { tag, answer: text(word) },
        ]
      : [{ tag, answer: text(word) }]
  const germanNoun = w.article ? w.german.split(' ').slice(1).join(' ') : w.german
  const short = shortVowel(w.noun)
  const bugs: BugDef[] = [
    ...(w.article && w.germanGender
      ? [
          {
            tag: `${W}.german-gender`,
            answer: text(`${w.article === 'de' ? 'het' : 'de'} ${w.noun}`),
          },
        ]
      : []),
    ...(w.article
      ? []
      : ARTICLES.map((a) => ({ tag: `${W}.color-article`, answer: text(`${a} ${w.noun}`) }))),
    ...(w.falseFriend ? forms(`${W}.false-friend`, w.falseFriend) : []),
    ...(w.spelling ?? []).flatMap((s) => forms(`${W}.german-spelling`, s)),
    ...(short ? forms(`${W}.vowel-length`, short) : []),
    { tag: `${W}.german-word`, answer: text(w.german) },
    // The German noun alone, unless it is the Dutch noun (hand, arm): that is the article slip.
    ...(w.article && norm(germanNoun) !== norm(w.noun)
      ? [{ tag: `${W}.german-word`, answer: text(germanNoun) }]
      : []),
  ]
  return uniqueTexts(bugs, accepted(w))
}

export const wordsGenerator = defineGenerator<WordData, WordLevel>({
  id: `${W}.translate`,
  skill: W,
  levels: [
    {
      b: -1.2,
      words: ids((w) => isNoun(w) && w.level === 1 && w.lookAlike),
      names: untranslated('Körper und Kleider wie im Deutschen'),
    },
    {
      b: -0.6,
      words: ids((w) => !isNoun(w) && w.level === 1),
      names: untranslated('Sechs Grundfarben'),
    },
    {
      b: 0,
      words: ids((w) => isNoun(w) && w.level === 1 && !w.lookAlike),
      names: untranslated('Körper und Kleider, anders als im Deutschen'),
    },
    {
      b: 0.6,
      words: ids((w) => isNoun(w) && w.level === 2),
      names: untranslated('Seltenere Körperteile und Kleider'),
    },
    {
      b: 1.2,
      words: ids(
        (w) => (!isNoun(w) && w.level === 2) || w.article === 'het' || w.germanGender === true,
      ),
      names: untranslated('Weitere Farben, «het»-Wörter und Artikelfallen'),
    },
  ],
  generate: (level, rng) => ({ word: rng.pick(level.words) }),
  fact: (d) => d.word,
  // New words in the order of the list; the colours are one tight set (PLAN.md 18 C).
  factOrder: (level) => level.words,
  factSet: (fact) => (bodyWord(fact).group === 'colour' ? 'colour' : undefined),
  answer(d) {
    const w = bodyWord(d.word)
    return {
      kind: 'text',
      accept: accepted(w),
      ...(w.article
        ? { article: { article: w.article, word: w.noun, articles: ARTICLES, tag: `${W}.article` } }
        : {}),
    }
  },
  bugs: (d) => wordBugs(bodyWord(d.word)),
  render(d, t) {
    const w = bodyWord(d.word)
    return {
      ...t.say(w.article ? `${W}.prompt` : `${W}.prompt.colour`, { german: w.german }),
      ...(w.picture && isNoun(w)
        ? { scenes: [{ type: 'picture', pictures: [{ picture: w.picture }], label: w.german }] }
        : {}),
      input: { kind: 'text', lang: NL },
    }
  },
  hints(d, t) {
    const w = bodyWord(d.word)
    const first = t.foreign(NL, w.noun.slice(0, 1))
    return [
      w.lookAlike
        ? t.say(`${W}.hint.related`, { german: w.german })
        : t.say(`${W}.hint.new`, { first }),
      !w.article
        ? t.say(`${W}.hint.colour`)
        : w.germanGender
          ? t.say(`${W}.hint.article-trap`, { article: t.foreign(NL, w.article) })
          : t.say(`${W}.hint.article-${w.article}`),
    ]
  },
  feedback(tag, d, t) {
    const w = bodyWord(d.word)
    switch (tag) {
      case `${W}.german-gender`:
        return t.say(`${W}.feedback.german-gender`, {
          german: w.german,
          dutch: t.foreign(NL, withArticle(w)),
        })
      case `${W}.german-word`:
        return t.say(`${W}.feedback.german-word`)
      case `${W}.german-spelling`:
        return t.say(`${W}.feedback.german-spelling`)
      case `${W}.vowel-length`:
        return t.say(`${W}.feedback.vowel-length`)
      case `${W}.false-friend`:
        return t.say(`${W}.feedback.false-friend-${w.id}`)
      case `${W}.color-article`:
        return t.say(`${W}.feedback.color-article`)
      default:
        return undefined
    }
  },
  explain(d, t) {
    const w = bodyWord(d.word)
    return [
      !w.article
        ? t.say(`${W}.step.colour`)
        : w.germanGender
          ? t.say(`${W}.step.article-trap`, {
              german: w.german,
              article: t.foreign(NL, w.article),
            })
          : t.say(`${W}.step.article-${w.article}`),
      t.say(`${W}.step.fact`, { fact: markDutch(w.fact) }),
      t.say(`${W}.step.answer`, { german: w.german, dutch: t.foreign(NL, withArticle(w)) }),
    ]
  },
  check(d, level) {
    return level.words.includes(d.word) ? [] : [`${d.word} is not asked at this level`]
  },
})

export const generators = [deckGenerator(DECK), wordsGenerator]
