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
  germanMain,
  markDutch,
  NL,
  withArticle,
  WORK_WORDS,
  workWord,
  type WorkWord,
} from './words.ts'

const W = 'nl.work.words'
const P = 'nl.work.phrases'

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

// Words ------------------------------------------------------------------------------

export interface WordData {
  readonly word: string
}

interface WordLevel extends LevelDef {
  readonly words: readonly string[]
}

const ids = (pred: (w: WorkWord) => boolean) => WORK_WORDS.filter(pred).map((w) => w.id)

/** The first doubled vowel or digraph written single (*kantoor* → *kantor*, *fabriek* → *fabrik*), or undefined. */
export function shortVowel(noun: string): string | undefined {
  const short = noun.replace(/aa|ee|oo|uu|oe|ie/, (m) => m[0]!)
  return short === noun ? undefined : short
}

const otherArticle = (w: WorkWord) => (w.article === 'de' ? 'het' : 'de')

/** Accepted answers of a word, the usual one first. */
const accepted = (w: WorkWord) => [withArticle(w), ...(w.also ?? [])]

/** The mistakes of section 6 for a word, each by its rule. */
export function wordBugs(w: WorkWord): BugDef[] {
  const both = (tag: string, noun: string): BugDef[] => [
    { tag, answer: text(`${w.article} ${noun}`) },
    { tag, answer: text(noun) },
  ]
  const german = germanMain(w)
  const germanNoun = german.split(' ').slice(1).join(' ')
  const short = w.noVowelSlip ? undefined : shortVowel(w.noun)
  const bugs: BugDef[] = [
    // Several words: the article slips by hand (the checker's near miss takes one word).
    ...(w.noun.includes(' ')
      ? [
          { tag: `${W}.article`, answer: text(w.noun) },
          { tag: `${W}.article`, answer: text(`${otherArticle(w)} ${w.noun}`) },
        ]
      : []),
    ...(w.germanGender
      ? [{ tag: `${W}.german-gender`, answer: text(`${otherArticle(w)} ${w.noun}`) }]
      : []),
    ...(w.spelling ?? []).flatMap((s) => both(`${W}.german-spelling`, s)),
    ...(short ? both(`${W}.vowel-length`, short) : []),
    { tag: `${W}.german-word`, answer: text(german) },
    // The German noun alone, unless it is the Dutch noun (computer, film): that is the article slip.
    ...(norm(germanNoun) === norm(w.noun)
      ? []
      : [{ tag: `${W}.german-word`, answer: text(germanNoun) }]),
  ]
  return uniqueTexts(bugs, accepted(w))
}

export const wordsGenerator = defineGenerator<WordData, WordLevel>({
  id: `${W}.translate`,
  skill: W,
  levels: [
    {
      b: -1.0,
      words: ids((w) => w.level === 1 && w.lookAlike),
      names: untranslated('Häufige Wörter wie im Deutschen'),
    },
    {
      b: -0.2,
      words: ids((w) => w.level === 1 && !w.lookAlike),
      names: untranslated('Häufige Wörter, anders als im Deutschen'),
    },
    {
      b: 0.5,
      words: ids((w) => w.level === 2),
      names: untranslated('Seltenere Wörter'),
    },
    {
      b: 1.2,
      words: ids((w) => w.article === 'het' || w.germanGender === true),
      names: untranslated('«het»-Wörter und Artikelfallen'),
    },
  ],
  generate: (level, rng) => ({ word: rng.pick(level.words) }),
  fact: (d) => d.word,
  answer(d) {
    const w = workWord(d.word)
    // The checker's article near miss works on one-word nouns; *vrije tijd* has its slips as bugs.
    return {
      kind: 'text',
      accept: accepted(w),
      ...(w.noun.includes(' ')
        ? {}
        : {
            article: { article: w.article, word: w.noun, articles: ARTICLES, tag: `${W}.article` },
          }),
    }
  },
  bugs: (d) => wordBugs(workWord(d.word)),
  render(d, t) {
    const w = workWord(d.word)
    return {
      ...t.say(`${W}.prompt`, { german: w.german }),
      ...(w.picture
        ? { scenes: [{ type: 'picture', pictures: [{ picture: w.picture }], label: w.german }] }
        : {}),
      input: { kind: 'text', lang: NL },
    }
  },
  hints(d, t) {
    const w = workWord(d.word)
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
    const w = workWord(d.word)
    switch (tag) {
      case `${W}.german-gender`:
        return t.say(`${W}.feedback.german-gender`, {
          german: germanMain(w),
          dutch: t.foreign(NL, withArticle(w)),
        })
      case `${W}.article`:
        return t.say(`${W}.feedback.article`, { dutch: t.foreign(NL, withArticle(w)) })
      case `${W}.german-word`:
        return t.say(`${W}.feedback.german-word`, { german: germanMain(w) })
      case `${W}.german-spelling`:
        return t.say(`${W}.feedback.german-spelling`, { dutch: t.foreign(NL, w.noun) })
      case `${W}.vowel-length`:
        return t.say(`${W}.feedback.vowel-length`, { dutch: t.foreign(NL, w.noun) })
      default:
        return undefined
    }
  },
  explain(d, t) {
    const w = workWord(d.word)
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

/** The auxiliary of the other class: *heb* ↔ *ben*, *hebben* ↔ *zijn*. */
const SWAPPED_AUXILIARY: Readonly<Record<string, string>> = {
  heb: 'ben',
  ben: 'heb',
  hebben: 'zijn',
  zijn: 'hebben',
}

/** The word lists of section 6's phrase mistakes, each by its rule (before filtering). */
function phraseMistakes(s: Sentence): { tag: string; words: string[] }[] {
  const base = s.accept[0]!
  const out: { tag: string; words: string[] }[] = []
  // The German word in place of its Dutch one; the first two words swapped.
  out.push({
    tag: `${P}.german-order`,
    words: base.map((w, i) => (i === s.germanWord.replaces ? s.germanWord.word : w)),
  })
  out.push({ tag: `${P}.german-order`, words: [base[1]!, base[0]!, ...base.slice(2)] })
  if (s.profession) {
    const i = base.indexOf('ben')
    out.push({
      tag: `${P}.profession-article`,
      words: [...base.slice(0, i + 1), 'een', ...base.slice(i + 1)],
    })
  }
  if (base.includes('bij'))
    out.push({ tag: `${P}.preposition`, words: base.map((w) => (w === 'bij' ? 'in' : w)) })
  if (s.perfect) {
    const { participle, wrong } = s.perfect
    const aux = base.findIndex((w) => SWAPPED_AUXILIARY[w] !== undefined)
    out.push({
      tag: `${P}.auxiliary`,
      words: base.map((w, i) => (i === aux ? SWAPPED_AUXILIARY[w]! : w)),
    })
    for (const form of wrong)
      out.push({ tag: `${P}.participle`, words: base.map((w) => (w === participle ? form : w)) })
    const rest = base.filter((w) => w !== participle)
    out.push({
      tag: `${P}.participle-position`,
      words: [...rest.slice(0, aux + 1), participle, ...rest.slice(aux + 1)],
    })
  }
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
    case `${P}.profession-article`:
      return t.say(`${P}.feedback.profession-article`)
    case `${P}.preposition`:
      return t.say(`${P}.feedback.preposition`)
    case `${P}.auxiliary`:
      return s.perfect
        ? t.say(`${P}.feedback.auxiliary-${s.perfect.auxiliary}`, {
            participle: t.foreign(NL, s.perfect.participle),
          })
        : undefined
    case `${P}.participle`:
      return s.perfect
        ? t.say(`${P}.feedback.participle`, { participle: t.foreign(NL, s.perfect.participle) })
        : undefined
    case `${P}.participle-position`:
      return t.say(`${P}.feedback.participle-position`)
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
const PRESENT = (s: Sentence) => s.perfect === undefined

export const buildGenerator = defineGenerator<PhraseData, BuildLevel>({
  id: `${P}.build`,
  skill: P,
  levels: [
    {
      b: -0.8,
      sentences: sentenceIds((s) => PRESENT(s) && length(s) <= 4),
      others: 0,
      names: untranslated('Kurze Sätze, ein falsches Wort'),
    },
    {
      b: -0.1,
      sentences: sentenceIds(PRESENT),
      others: 1,
      names: untranslated('Alle Sätze in der Gegenwart, zwei falsche Wörter'),
    },
    {
      b: 0.5,
      sentences: sentenceIds((s) => s.perfect?.auxiliary === 'hebben'),
      others: 1,
      names: untranslated('Perfekt mit «hebben», zwei falsche Wörter'),
    },
    {
      b: 1.0,
      sentences: sentenceIds((s) => s.perfect !== undefined),
      others: 2,
      names: untranslated('Perfekt mit «hebben» und «zijn», drei falsche Wörter'),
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
      b: 0.0,
      sentences: sentenceIds((s) => PRESENT(s) && length(s) <= 4),
      names: untranslated('Kurze Sätze schreiben'),
    },
    {
      b: 0.6,
      sentences: sentenceIds((s) => PRESENT(s) && length(s) >= 5),
      names: untranslated('Längere Sätze schreiben'),
    },
    {
      b: 1.0,
      sentences: sentenceIds((s) => s.perfect?.auxiliary === 'hebben'),
      names: untranslated('Perfekt mit «hebben» schreiben'),
    },
    {
      b: 1.4,
      sentences: sentenceIds((s) => s.perfect !== undefined),
      names: untranslated('Perfekt mit «hebben» und «zijn» schreiben'),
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
