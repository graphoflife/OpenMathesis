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
 */
import {
  deckGenerator,
  defineGenerator,
  distinctBugs,
  untranslated,
  type BugDef,
  type LevelDef,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import type { AnswerValue } from '@openmathesis/core'
import { DECK } from './deck.ts'
import { length, SENTENCES, sentenceById, type Sentence } from './sentences.ts'
import {
  ARTICLES,
  FOOD_WORDS,
  foodWord,
  germanMain,
  markDutch,
  NL,
  withArticle,
  type FoodWord,
} from './words.ts'

const W = 'nl.food.words'
const P = 'nl.food.phrases'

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

// Words ------------------------------------------------------------------------------

export interface WordData {
  readonly word: string
}

interface WordLevel extends LevelDef {
  readonly words: readonly string[]
}

const ids = (pred: (w: FoodWord) => boolean) => FOOD_WORDS.filter(pred).map((w) => w.id)

/** The first doubled vowel written single (*kaas* → *kas*, *soep* → *sop*), or undefined. */
export function shortVowel(noun: string): string | undefined {
  const short = noun.replace(/aa|ee|oo|uu|oe/, (m) => m[0]!)
  return short === noun ? undefined : short
}

const otherArticle = (w: FoodWord) => (w.article === 'de' ? 'het' : 'de')

/** Accepted answers of a word, the usual one first. */
const accepted = (w: FoodWord) => [withArticle(w), ...(w.also ?? [])]

/** The mistakes of section 6 for a word, each by its rule. */
export function wordBugs(w: FoodWord): BugDef[] {
  const both = (tag: string, noun: string): BugDef[] => [
    { tag, answer: text(`${w.article} ${noun}`) },
    { tag, answer: text(noun) },
  ]
  const german = germanMain(w)
  const germanNoun = german.split(' ').slice(1).join(' ')
  const short = shortVowel(w.noun)
  const bugs: BugDef[] = [
    ...(w.germanGender
      ? [{ tag: `${W}.german-gender`, answer: text(`${otherArticle(w)} ${w.noun}`) }]
      : []),
    ...(w.spelling ?? []).flatMap((s) => both(`${W}.german-spelling`, s)),
    ...(short ? both(`${W}.vowel-length`, short) : []),
    { tag: `${W}.german-word`, answer: text(german) },
    // The German noun alone, unless it is the Dutch noun (bier, glas): that is the article slip.
    ...(norm(germanNoun) === norm(w.noun)
      ? []
      : [{ tag: `${W}.german-word`, answer: text(germanNoun) }]),
  ]
  return uniqueTexts(bugs, accepted(w))
}

/** Bugs whose typed text differs from the accepted answers and from earlier bugs, as the checker compares. */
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

export const wordsGenerator = defineGenerator<WordData, WordLevel>({
  id: `${W}.translate`,
  skill: W,
  levels: [
    {
      b: -1.2,
      words: ids((w) => w.level === 1 && w.lookAlike),
      names: untranslated('Häufige Wörter wie im Deutschen'),
    },
    {
      b: -0.4,
      words: ids((w) => w.level === 1 && !w.lookAlike),
      names: untranslated('Häufige Wörter, anders als im Deutschen'),
    },
    {
      b: 0.4,
      words: ids((w) => w.level === 2),
      names: untranslated('Seltenere Wörter'),
    },
    {
      b: 1.1,
      words: ids((w) => w.article === 'het' || w.germanGender === true),
      names: untranslated('«het»-Wörter und Artikelfallen'),
    },
  ],
  generate: (level, rng) => ({ word: rng.pick(level.words) }),
  fact: (d) => d.word,
  answer(d) {
    const w = foodWord(d.word)
    return {
      kind: 'text',
      accept: accepted(w),
      article: { article: w.article, word: w.noun, articles: ARTICLES, tag: `${W}.article` },
    }
  },
  bugs: (d) => wordBugs(foodWord(d.word)),
  render(d, t) {
    const w = foodWord(d.word)
    return {
      ...t.say(`${W}.prompt`, { german: w.german }),
      ...(w.picture
        ? { scenes: [{ type: 'picture', pictures: [{ picture: w.picture }], label: w.german }] }
        : {}),
      input: { kind: 'text', lang: NL },
    }
  },
  hints(d, t) {
    const w = foodWord(d.word)
    const first = t.foreign(NL, w.noun.slice(0, 1))
    return [
      w.lookAlike
        ? t.say(`${W}.hint.related`, { german: germanMain(w) })
        : t.say(`${W}.hint.new`, { first }),
      w.germanGender
        ? t.say(`${W}.hint.article-trap`, { article: t.foreign(NL, w.article) })
        : t.say(`${W}.hint.article-${w.article}`),
    ]
  },
  feedback(tag, d, t) {
    const w = foodWord(d.word)
    switch (tag) {
      case `${W}.german-gender`:
        return t.say(`${W}.feedback.german-gender`, {
          german: germanMain(w),
          dutch: t.foreign(NL, withArticle(w)),
        })
      case `${W}.german-word`:
        return t.say(`${W}.feedback.german-word`)
      case `${W}.german-spelling`:
        return t.say(`${W}.feedback.german-spelling`)
      case `${W}.vowel-length`:
        return t.say(`${W}.feedback.vowel-length`)
      default:
        return undefined
    }
  },
  explain(d, t) {
    const w = foodWord(d.word)
    const article = t.foreign(NL, w.article)
    return [
      w.germanGender
        ? t.say(`${W}.step.article-trap`, { german: germanMain(w), article })
        : t.say(`${W}.step.article-${w.article}`),
      t.say(`${W}.step.fact`, { fact: markDutch(w.fact) }),
      t.say(`${W}.step.answer`, { german: w.german, dutch: t.foreign(NL, withArticle(w)) }),
    ]
  },
  check(d, level) {
    return level.words.includes(d.word) ? [] : [`${d.word} is not asked at this level`]
  },
})

// Phrases ----------------------------------------------------------------------------

/** All accepted typed forms of a sentence. */
const typedAccept = (s: Sentence) => [
  s.dutch,
  ...s.accept.map((a) => a.join(' ')),
  ...(s.typed ?? []),
]

/** The word lists of section 6's phrase mistakes, each by its rule (before filtering). */
function phraseMistakes(s: Sentence): { tag: string; words: string[] }[] {
  const base = s.accept[0]!
  const out: { tag: string; words: string[] }[] = []
  const swap = (from: string, to: string) => base.map((w) => (w === from ? to : w))
  // The German word in place of its Dutch one; the first two words swapped.
  out.push({
    tag: `${P}.german-order`,
    words: base.map((w, i) => (i === s.germanWord.replaces ? s.germanWord.word : w)),
  })
  out.push({ tag: `${P}.german-order`, words: [base[1]!, base[0]!, ...base.slice(2)] })
  if (base.includes('geen')) out.push({ tag: `${P}.geen-niet`, words: swap('geen', 'niet') })
  if (base.includes('niet')) out.push({ tag: `${P}.geen-niet`, words: swap('niet', 'geen') })
  // wil ↔ wilt where the pronoun is ik, je or u.
  if (['ik', 'je', 'u'].some((p) => base.map((w) => w.toLowerCase()).includes(p))) {
    if (base.includes('wil')) out.push({ tag: `${P}.t-after-u`, words: swap('wil', 'wilt') })
    if (base.includes('wilt')) out.push({ tag: `${P}.t-after-u`, words: swap('wilt', 'wil') })
  }
  if (base.includes('graag'))
    out.push({ tag: `${P}.graag`, words: base.filter((w) => w !== 'graag') })
  return out
}

/** True if `words` can be laid with `tiles`, each tile once. */
function layable(words: readonly string[], tiles: readonly string[]): boolean {
  const pool = tiles.map((x) => x.toLowerCase())
  for (const w of words) {
    const i = pool.indexOf(w.toLowerCase())
    if (i < 0) return false
    pool.splice(i, 1)
  }
  return true
}

const isAccepted = (s: Sentence, sentence: string) =>
  typedAccept(s)
    .map((a) => norm(a.replace(/,/g, '')))
    .includes(norm(sentence.replace(/,/g, '')))

function phraseHints(s: Sentence, t: Toolkit) {
  return [
    t.say(`${P}.hint.start`, { first: t.foreign(NL, s.accept[0]![0]!), count: length(s) }),
    t.say(`${P}.hint.note`, { note: markDutch(s.note) }),
  ]
}

function phraseFeedback(tag: string, s: Sentence, t: Toolkit) {
  switch (tag) {
    case `${P}.german-order`:
      return t.say(`${P}.feedback.german-order`, { word: s.germanWord.word })
    case `${P}.geen-niet`:
      return t.say(`${P}.feedback.geen-niet`)
    case `${P}.t-after-u`:
      return t.say(`${P}.feedback.t-after-u`)
    case `${P}.graag`:
      return t.say(`${P}.feedback.graag`)
    default:
      return undefined
  }
}

export interface PhraseData {
  readonly sentence: string
  /** The tiles in display order, distractors included. */
  readonly tiles: readonly string[]
}

interface BuildLevel extends LevelDef {
  readonly sentences: readonly string[]
  /** Distractors besides the German word. */
  readonly others: number
}

const sentenceIds = (pred: (s: Sentence) => boolean) => SENTENCES.filter(pred).map((s) => s.id)
const ALL = SENTENCES.map((s) => s.id)

export const buildGenerator = defineGenerator<PhraseData, BuildLevel>({
  id: `${P}.build`,
  skill: P,
  levels: [
    {
      b: -1.0,
      sentences: sentenceIds((s) => length(s) <= 4),
      others: 0,
      names: untranslated('Kurze Sätze, ein falsches Wort'),
    },
    { b: -0.2, sentences: ALL, others: 1, names: untranslated('Alle Sätze, zwei falsche Wörter') },
    { b: 0.6, sentences: ALL, others: 2, names: untranslated('Alle Sätze, drei falsche Wörter') },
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
    return { kind: 'tiles', tiles: d.tiles, accept: s.accept.filter((a) => layable(a, d.tiles)) }
  },
  bugs(d): readonly BugDef[] {
    const s = sentenceById(d.sentence)
    const bugs = phraseMistakes(s)
      .filter((m) => layable(m.words, d.tiles) && !isAccepted(s, m.words.join(' ')))
      .map((m): BugDef => ({ tag: m.tag, answer: { kind: 'tiles', words: m.words } }))
    return distinctBugs({ kind: 'tiles', words: s.accept[0]! }, bugs)
  },
  render(d, t) {
    const s = sentenceById(d.sentence)
    return {
      ...t.say(`${P}.prompt.build`, { german: s.german }),
      input: { kind: 'tiles', tiles: d.tiles, lang: NL },
    }
  },
  hints: (d, t) => phraseHints(sentenceById(d.sentence), t),
  feedback: (tag, d, t) => phraseFeedback(tag, sentenceById(d.sentence), t),
  explain(d, t) {
    const s = sentenceById(d.sentence)
    return [
      t.say(`${P}.step.note`, { note: markDutch(s.note) }),
      t.say(`${P}.step.answer`, {
        german: s.german,
        dutch: t.foreign(NL, `${s.accept[0]!.join(' ')}${s.dutch.slice(-1)}`),
      }),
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

export interface WriteData {
  readonly sentence: string
}

interface WriteLevel extends LevelDef {
  readonly sentences: readonly string[]
}

export const writeGenerator = defineGenerator<WriteData, WriteLevel>({
  id: `${P}.write`,
  skill: P,
  levels: [
    {
      b: 0.2,
      sentences: sentenceIds((s) => length(s) <= 3),
      names: untranslated('Kurze Sätze schreiben'),
    },
    {
      b: 0.8,
      sentences: sentenceIds((s) => length(s) === 4),
      names: untranslated('Sätze mit vier Wörtern schreiben'),
    },
    {
      b: 1.3,
      sentences: sentenceIds((s) => length(s) >= 5),
      names: untranslated('Längere Sätze schreiben'),
    },
  ],
  generate: (level, rng) => ({ sentence: rng.pick(level.sentences) }),
  answer(d) {
    const s = sentenceById(d.sentence)
    const seen = new Set<string>()
    const accept = typedAccept(s).filter((a) => {
      const k = norm(a)
      if (seen.has(k)) return false
      seen.add(k)
      return true
    })
    return { kind: 'text', accept }
  },
  bugs(d): readonly BugDef[] {
    const s = sentenceById(d.sentence)
    const bugs = phraseMistakes(s)
      .map((m) => ({ tag: m.tag, sentence: m.words.join(' ') }))
      .filter((m) => !isAccepted(s, m.sentence))
      .map((m) => ({ tag: m.tag, answer: text(m.sentence) }))
    return uniqueTexts(bugs, typedAccept(s))
  },
  render(d, t) {
    const s = sentenceById(d.sentence)
    return {
      ...t.say(`${P}.prompt.write`, { german: s.german }),
      input: { kind: 'text', lang: NL },
    }
  },
  hints: (d, t) => phraseHints(sentenceById(d.sentence), t),
  feedback: (tag, d, t) => phraseFeedback(tag, sentenceById(d.sentence), t),
  explain(d, t) {
    const s = sentenceById(d.sentence)
    return [
      t.say(`${P}.step.note`, { note: markDutch(s.note) }),
      t.say(`${P}.step.answer`, { german: s.german, dutch: t.foreign(NL, s.dutch) }),
    ]
  },
  check(d, level) {
    return level.sentences.includes(d.sentence) ? [] : [`${d.sentence} is not asked at this level`]
  },
})

export const generators = [deckGenerator(DECK), wordsGenerator, buildGenerator, writeGenerator]
