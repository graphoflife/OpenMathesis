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
 */
import {
  deckGenerator,
  defineGenerator,
  distinctBugs,
  inLanguage,
  untranslated,
  type BugDef,
  type LevelDef,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import type { AnswerValue } from '@openmathesis/core'
import { cardId, DECK } from './deck.ts'
import { length, SENTENCES, sentenceById, type Sentence, type SentenceGroup } from './sentences.ts'
import {
  ARTICLES,
  germanMain,
  HEALTH_WORDS,
  healthWord,
  markDutch,
  NL,
  PICTURED,
  withArticle,
  type HealthWord,
} from './words.ts'

const C = 'nl.health.cards'
const W = 'nl.health.words'
const P = 'nl.health.phrases'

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

/** Letters to change to turn one word into the other (Levenshtein). */
export function editDistance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++)
      next[j] = Math.min(
        row[j]! + 1,
        next[j - 1]! + 1,
        row[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1),
      )
    row = next
  }
  return row[b.length]!
}

// Cards ------------------------------------------------------------------------------

export interface ChooseCardData {
  /** The asked word's id. */
  readonly word: string
  /** Word ids in display order, the asked one included. */
  readonly options: readonly string[]
}

type CardMode = 'other' | 'same' | 'near'

interface ChooseCardLevel extends LevelDef {
  readonly mode: CardMode
  readonly options: number
}

const sameGroup = (w: HealthWord) => PICTURED.filter((x) => x.group === w.group && x.id !== w.id)

/** The pictured words nearest in spelling, nearest first (ties in list order). */
const lookAlikes = (w: HealthWord) =>
  PICTURED.filter((x) => x.id !== w.id)
    .map((x, i) => ({ x, i, d: editDistance(w.noun, x.noun) }))
    .sort((a, b) => a.d - b.d || a.i - b.i)
    .map((e) => e.x)

export const chooseCardGenerator = defineGenerator<ChooseCardData, ChooseCardLevel>({
  id: `${C}.choose`,
  skill: C,
  levels: [
    {
      b: -1.2,
      mode: 'other',
      options: 3,
      names: untranslated('Drei Wörter, verschiedene Gruppen'),
    },
    { b: -0.3, mode: 'same', options: 4, names: untranslated('Vier Wörter aus einer Gruppe') },
    { b: 0.6, mode: 'near', options: 4, names: untranslated('Ähnliche Wörter') },
  ],
  generate(level, rng) {
    const pool =
      level.mode === 'same'
        ? PICTURED.filter((w) => sameGroup(w).length >= level.options - 1)
        : PICTURED
    const asked = rng.pick(pool)
    const wrong =
      level.mode === 'other'
        ? rng.sample(
            PICTURED.filter((x) => x.group !== asked.group),
            level.options - 1,
          )
        : level.mode === 'same'
          ? rng.sample(sameGroup(asked), level.options - 1)
          : lookAlikes(asked).slice(0, level.options - 1)
    return { word: asked.id, options: rng.shuffle([asked, ...wrong]).map((w) => w.id) }
  },
  fact: (d) => cardId(d.word),
  answer: (d) => ({ kind: 'choice', count: d.options.length, correct: d.options.indexOf(d.word) }),
  bugs(d) {
    const asked = healthWord(d.word)
    // A look-alike differs in at most two letters (pil, pijn, prik).
    const near = (w: HealthWord) => editDistance(asked.noun, w.noun) <= 2
    const out: BugDef[] = []
    d.options.forEach((id, index) => {
      if (id === d.word) return
      const w = healthWord(id)
      if (near(w)) out.push({ tag: `${C}.look-alike`, answer: { kind: 'choice', index } })
      else if (w.group === asked.group)
        out.push({ tag: `${C}.same-group`, answer: { kind: 'choice', index } })
    })
    return out
  },
  render(d, t) {
    const w = healthWord(d.word)
    return {
      ...t.say(`${C}.prompt`),
      scenes: [
        {
          type: 'picture',
          pictures: [{ picture: w.picture! }],
          label: germanMain(w),
          conceal: true,
        },
      ],
      input: {
        kind: 'choice',
        options: d.options.map((id) => inLanguage(NL, withArticle(healthWord(id)))),
      },
    }
  },
  hints(d, t) {
    const w = healthWord(d.word)
    return [
      t.say(`${C}.hint.german`, { german: germanMain(w) }),
      t.say(`${C}.hint.first`, { first: t.foreign(NL, w.noun.slice(0, 1)) }),
    ]
  },
  feedback(tag, d, t) {
    const w = healthWord(d.word)
    const args = { dutch: t.foreign(NL, withArticle(w)), german: germanMain(w) }
    switch (tag) {
      case `${C}.same-group`:
        return t.say(`${C}.feedback.same-group`, args)
      case `${C}.look-alike`:
        return t.say(`${C}.feedback.look-alike`, args)
      default:
        return undefined
    }
  },
  explain(d, t) {
    const w = healthWord(d.word)
    return [
      t.say(`${C}.step.answer`, { dutch: t.foreign(NL, withArticle(w)), german: germanMain(w) }),
      t.say(`${C}.step.fact`, { fact: markDutch(w.fact) }),
    ]
  },
  check(d, level) {
    const problems: string[] = []
    const w = healthWord(d.word)
    if (!w.picture) problems.push(`${d.word} has no picture`)
    if (d.options.length !== level.options) problems.push(`${d.options.length} options`)
    if (new Set(d.options).size !== d.options.length) problems.push('an option appears twice')
    if (!d.options.includes(d.word)) problems.push('the asked word is not an option')
    const others = d.options.filter((id) => id !== d.word).map(healthWord)
    if (level.mode === 'other' && others.some((x) => x.group === w.group))
      problems.push('a wrong word from the same group')
    if (level.mode === 'same' && others.some((x) => x.group !== w.group))
      problems.push('a wrong word from another group')
    return problems
  },
})

// Words ------------------------------------------------------------------------------

export interface WordData {
  readonly word: string
}

interface WordLevel extends LevelDef {
  readonly words: readonly string[]
}

const ids = (pred: (w: HealthWord) => boolean) => HEALTH_WORDS.filter(pred).map((w) => w.id)
const isNoun = (w: HealthWord) => w.article !== undefined
const isCompound = (w: HealthWord) => w.split !== undefined || w.pluralOnly === true

/** The first doubled vowel written single (*keel* → *kel*), or undefined. */
export function shortVowel(word: string): string | undefined {
  const short = word.replace(/aa|ee|oo|uu/, (m) => m[0]!)
  return short === word ? undefined : short
}

/** *ij* written as the German *ei* (*pijn* → *pein*), or undefined. */
const germanEi = (word: string) => (word.includes('ij') ? word.replace(/ij/g, 'ei') : undefined)

const otherArticle = (w: HealthWord) => (w.article === 'de' ? 'het' : 'de')

/** Accepted answers of a word, the usual one first. */
const accepted = (w: HealthWord) => [withArticle(w), ...(w.also ?? [])]

/** The mistakes of section 6 for a word, each by its rule. */
export function wordBugs(w: HealthWord): BugDef[] {
  // A noun with and without its article; a bare word as it is.
  const both = (tag: string, word: string): BugDef[] =>
    w.article
      ? [
          { tag, answer: text(`${w.article} ${word}`) },
          { tag, answer: text(word) },
        ]
      : [{ tag, answer: text(word) }]
  const german = germanMain(w)
  const germanNoun = w.article ? german.split(' ').slice(1).join(' ') : german
  const short = shortVowel(w.noun)
  const ei = germanEi(w.noun)
  const bugs: BugDef[] = [
    ...(w.germanGender
      ? [{ tag: `${W}.german-gender`, answer: text(`${otherArticle(w)} ${w.noun}`) }]
      : []),
    ...(w.spelling ?? []).flatMap((s) => both(`${W}.german-spelling`, s)),
    ...(short ? both(`${W}.vowel-length`, short) : []),
    ...(ei ? both(`${W}.vowel-length`, ei) : []),
    ...(w.split ? both(`${W}.compound-split`, w.split) : []),
    ...(w.article ? [{ tag: `${W}.german-word`, answer: text(german) }] : []),
    // The German word alone, unless it is the Dutch one (verband, gips): that is the article slip.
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
      b: -1.2,
      words: ids((w) => isNoun(w) && w.level === 1 && !w.germanGender && !isCompound(w)),
      names: untranslated('Häufige Wörter mit Artikel'),
    },
    {
      b: -0.4,
      words: ids((w) => w.germanGender === true),
      names: untranslated('Artikelfallen: anders als im Deutschen'),
    },
    {
      b: 0.4,
      words: ids((w) => isNoun(w) && !w.germanGender && (isCompound(w) || w.level === 2)),
      names: untranslated('Zusammengesetzte und seltenere Wörter'),
    },
    {
      b: 1.0,
      words: ids((w) => !isNoun(w)),
      names: untranslated('Adjektive und Verben'),
    },
  ],
  generate: (level, rng) => ({ word: rng.pick(level.words) }),
  fact: (d) => d.word,
  answer(d) {
    const w = healthWord(d.word)
    return w.article
      ? {
          kind: 'text',
          accept: accepted(w),
          article: { article: w.article, word: w.noun, articles: ARTICLES, tag: `${W}.article` },
        }
      : { kind: 'text', accept: accepted(w) }
  },
  bugs: (d) => wordBugs(healthWord(d.word)),
  render(d, t) {
    const w = healthWord(d.word)
    return {
      ...t.say(w.article ? `${W}.prompt` : `${W}.prompt.bare`, { german: w.german }),
      ...(w.picture
        ? { scenes: [{ type: 'picture', pictures: [{ picture: w.picture }], label: w.german }] }
        : {}),
      input: { kind: 'text', lang: NL },
    }
  },
  hints(d, t) {
    const w = healthWord(d.word)
    const first = t.foreign(NL, w.noun.slice(0, 1))
    const second = !w.article
      ? t.say(`${W}.hint.letters`, { count: w.noun.length })
      : w.pluralOnly
        ? t.say(`${W}.hint.plural`)
        : w.germanGender
          ? t.say(`${W}.hint.article-trap`, { article: t.foreign(NL, w.article) })
          : w.split
            ? t.say(`${W}.hint.compound`)
            : t.say(`${W}.hint.article-${w.article}`)
    return [
      w.lookAlike
        ? t.say(`${W}.hint.related`, { german: germanMain(w) })
        : t.say(`${W}.hint.new`, { first }),
      second,
    ]
  },
  feedback(tag, d, t) {
    const w = healthWord(d.word)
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
      case `${W}.compound-split`:
        return t.say(`${W}.feedback.compound-split`, { dutch: t.foreign(NL, w.noun) })
      default:
        return undefined
    }
  },
  explain(d, t) {
    const w = healthWord(d.word)
    const steps = [
      t.say(`${W}.step.fact`, { fact: markDutch(w.fact) }),
      t.say(`${W}.step.answer`, { german: w.german, dutch: t.foreign(NL, withArticle(w)) }),
    ]
    if (!w.article) return steps
    const article = t.foreign(NL, w.article)
    return [
      w.germanGender
        ? t.say(`${W}.step.article-trap`, { german: germanMain(w), article })
        : w.pluralOnly
          ? t.say(`${W}.step.plural`)
          : t.say(`${W}.step.article-${w.article}`),
      ...steps,
    ]
  },
  check(d, level) {
    return level.words.includes(d.word) ? [] : [`${d.word} is not asked at this level`]
  },
})

export const articleGenerator = defineGenerator<WordData, WordLevel>({
  id: `${W}.article`,
  skill: W,
  levels: [
    {
      b: -0.8,
      words: ids((w) => w.germanGender === true && w.level === 1),
      names: untranslated('de oder het? Häufige Fallen'),
    },
    {
      b: -0.1,
      words: ids((w) => w.germanGender === true && w.level === 2),
      names: untranslated('de oder het? Seltenere Fallen'),
    },
    {
      b: 0.5,
      words: ids((w) => isNoun(w) && !w.germanGender && isCompound(w)),
      names: untranslated('de oder het? Zusammengesetzte Wörter'),
    },
  ],
  generate: (level, rng) => ({ word: rng.pick(level.words) }),
  fact: (d) => `article.${d.word}`,
  answer: (d) => ({
    kind: 'choice',
    count: 2,
    correct: ARTICLES.indexOf(healthWord(d.word).article!),
  }),
  bugs(d) {
    const w = healthWord(d.word)
    const index = ARTICLES.indexOf(otherArticle(w))
    return [
      {
        tag: w.germanGender ? `${W}.german-gender` : `${W}.article`,
        answer: { kind: 'choice', index },
      },
    ]
  },
  render(d, t) {
    const w = healthWord(d.word)
    return {
      ...t.say(`${W}.prompt.article`, { word: t.foreign(NL, w.noun), german: germanMain(w) }),
      input: { kind: 'choice', options: ARTICLES.map((a) => inLanguage(NL, `${a} ${w.noun}`)) },
    }
  },
  hints(d, t) {
    const w = healthWord(d.word)
    return [
      t.say(`${W}.hint.article-own`),
      w.pluralOnly
        ? t.say(`${W}.hint.plural`)
        : w.split
          ? t.say(`${W}.hint.compound-last`, { last: t.foreign(NL, w.split.split(' ').at(-1)!) })
          : t.say(`${W}.hint.article-trap`, { article: t.foreign(NL, w.article!) }),
    ]
  },
  feedback(tag, d, t) {
    const w = healthWord(d.word)
    const dutch = t.foreign(NL, withArticle(w))
    if (tag === `${W}.german-gender`)
      return t.say(`${W}.feedback.german-gender`, { german: germanMain(w), dutch })
    if (tag === `${W}.article`) return t.say(`${W}.feedback.article`, { dutch })
    return undefined
  },
  explain(d, t) {
    const w = healthWord(d.word)
    const article = t.foreign(NL, w.article!)
    return [
      w.germanGender
        ? t.say(`${W}.step.article-trap`, { german: germanMain(w), article })
        : w.pluralOnly
          ? t.say(`${W}.step.plural`)
          : t.say(`${W}.step.compound-last`, {
              last: t.foreign(NL, w.split!.split(' ').at(-1)!),
              article,
            }),
      t.say(`${W}.step.fact`, { fact: markDutch(w.fact) }),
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

/** The *pijn* nouns and the adjectives of the two frames (*Ik heb koorts*, *Ik ben ziek*). */
const ILL_NOUNS = ['koorts', 'hoofdpijn', 'buikpijn', 'keelpijn', 'griep', 'hoest']
const ILL_ADJECTIVES = ['ziek', 'verkouden', 'misselijk', 'duizelig']

/** The word lists of section 6's phrase mistakes, each by its rule (before filtering). */
export function phraseMistakes(s: Sentence): { tag: string; words: string[] }[] {
  const base = s.accept[0]!
  const lower = base.map((w) => w.toLowerCase())
  const out: { tag: string; words: string[] }[] = []
  const at = (i: number, word: string) => base.map((w, j) => (j === i ? word : w))
  // German word in place of its Dutch one (a German preposition is `preposition`).
  if (s.germanWord.replaces !== s.preposition?.index)
    out.push({ tag: `${P}.german-order`, words: at(s.germanWord.replaces, s.germanWord.word) })
  // German order: the finite verb of a statement at the end.
  if (s.verb !== undefined)
    out.push({
      tag: `${P}.german-order`,
      words: [...base.filter((_, j) => j !== s.verb), base[s.verb]!],
    })
  // Pain as a noun: is / zijn or heb instead of doet / doen.
  lower.forEach((w, i) => {
    if ((w === 'doet' || w === 'doen') && lower.slice(i + 1).includes('pijn')) {
      out.push({ tag: `${P}.pain-noun`, words: at(i, w === 'doet' ? 'is' : 'zijn') })
      if (lower[0] === 'mijn')
        out.push({ tag: `${P}.pain-noun`, words: ['Ik', 'heb', ...lower.slice(0, i), 'pijn'] })
      out.push({ tag: `${P}.verb-form`, words: at(i, w === 'doet' ? 'doen' : 'doet') })
    }
  })
  // Being ill: zijn with adjectives, hebben with nouns.
  if (base.length === 3 && lower[0] === 'ik') {
    if (lower[1] === 'heb' && ILL_NOUNS.includes(lower[2]!))
      out.push({ tag: `${P}.ben-for-heb`, words: at(1, 'ben') })
    if (lower[1] === 'ben' && ILL_ADJECTIVES.includes(lower[2]!))
      out.push({ tag: `${P}.heb-for-ben`, words: at(1, 'heb') })
  }
  // voelen without me.
  const voel = lower.indexOf('voel')
  if (voel >= 0 && (lower[voel + 1] === 'me' || lower[voel + 1] === 'mij'))
    out.push({ tag: `${P}.reflexive-missing`, words: base.filter((_, j) => j !== voel + 1) })
  // moet with the plural form.
  const moet = lower.indexOf('moet')
  if (moet >= 0) out.push({ tag: `${P}.verb-form`, words: at(moet, 'moeten') })
  // The other auxiliary in a perfect.
  if (s.aux !== undefined) {
    const other: Record<string, string> = { heb: 'ben', ben: 'heb', heeft: 'is', is: 'heeft' }
    out.push({ tag: `${P}.auxiliary`, words: at(s.aux, other[lower[s.aux]!]!) })
  }
  // A strong participle with a weak ending.
  for (const wrong of s.participle?.wrong ?? [])
    out.push({ tag: `${P}.participle`, words: at(s.participle!.index, wrong) })
  // The German preposition.
  if (s.preposition)
    out.push({ tag: `${P}.preposition`, words: at(s.preposition.index, s.preposition.german) })
  // hals for keel.
  lower.forEach((w, i) => {
    if (w === 'keel') out.push({ tag: `${P}.false-friend`, words: at(i, 'hals') })
    if (w === 'keelpijn') out.push({ tag: `${P}.false-friend`, words: at(i, 'halspijn') })
  })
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

/** The rule's mistakes that are not accepted, one per distinct sentence. */
function distinctMistakes(s: Sentence) {
  const seen = new Set<string>()
  return phraseMistakes(s).filter((m) => {
    const k = norm(m.words.join(' '))
    if (seen.has(k) || isAccepted(s, k)) return false
    seen.add(k)
    return true
  })
}

/** A word list as a sentence with the punctuation of the Dutch one and a capital. */
const punctuated = (s: Sentence, words: readonly string[]) => {
  const line = words.join(' ')
  return `${line.charAt(0).toUpperCase()}${line.slice(1)}${s.dutch.slice(-1)}`
}

function phraseHints(s: Sentence, t: Toolkit) {
  return [
    t.say(`${P}.hint.start`, { first: t.foreign(NL, s.accept[0]![0]!), count: length(s) }),
    t.say(`${P}.hint.note`, { note: markDutch(s.note) }),
  ]
}

const PHRASE_TAGS = [
  'german-order',
  'pain-noun',
  'ben-for-heb',
  'heb-for-ben',
  'reflexive-missing',
  'verb-form',
  'auxiliary',
  'participle',
  'preposition',
  'false-friend',
]

function phraseFeedback(tag: string, s: Sentence, t: Toolkit) {
  const key = tag.slice(P.length + 1)
  if (!PHRASE_TAGS.includes(key)) return undefined
  return key === 'german-order'
    ? t.say(`${P}.feedback.german-order`, { word: s.germanWord.word })
    : t.say(`${P}.feedback.${key}`)
}

function phraseExplain(s: Sentence, t: Toolkit) {
  return [
    t.say(`${P}.step.note`, { note: markDutch(s.note) }),
    t.say(`${P}.step.answer`, { german: s.german, dutch: t.foreign(NL, s.dutch) }),
  ]
}

const sentenceIds = (pred: (s: Sentence) => boolean) => SENTENCES.filter(pred).map((s) => s.id)
const inGroups =
  (...groups: SentenceGroup[]) =>
  (s: Sentence) =>
    groups.includes(s.group)

export interface ChooseData {
  readonly sentence: string
  /** The options in display order: the right sentence and two mistakes, as word lists. */
  readonly options: readonly (readonly string[])[]
}

interface ChooseLevel extends LevelDef {
  readonly sentences: readonly string[]
}

/** Sentences with at least two mistakes to choose from. */
const choosable = (s: Sentence) => distinctMistakes(s).length >= 2

export const chooseGenerator = defineGenerator<ChooseData, ChooseLevel>({
  id: `${P}.choose`,
  skill: P,
  levels: [
    {
      b: -1.2,
      sentences: sentenceIds((s) => choosable(s) && inGroups('ill', 'pain')(s)),
      names: untranslated('Krank sein und Schmerzen: Auswählen'),
    },
    {
      b: -0.6,
      sentences: sentenceIds((s) => choosable(s) && inGroups('visit', 'pharmacy', 'wish')(s)),
      names: untranslated('Arzt und Apotheke: Auswählen'),
    },
    {
      b: 0,
      sentences: sentenceIds((s) => choosable(s) && inGroups('perfect')(s)),
      names: untranslated('Was passiert ist: Auswählen'),
    },
  ],
  generate(level, rng) {
    const s = sentenceById(rng.pick(level.sentences))
    const wrong = rng.sample(distinctMistakes(s), 2).map((m) => m.words)
    return { sentence: s.id, options: rng.shuffle([s.accept[0]!, ...wrong]) }
  },
  answer(d) {
    const s = sentenceById(d.sentence)
    return {
      kind: 'choice',
      count: d.options.length,
      correct: d.options.findIndex((o) => isAccepted(s, o.join(' '))),
    }
  },
  bugs(d) {
    const s = sentenceById(d.sentence)
    const mistakes = distinctMistakes(s)
    const out: BugDef[] = []
    d.options.forEach((o, index) => {
      const m = mistakes.find((x) => norm(x.words.join(' ')) === norm(o.join(' ')))
      if (m) out.push({ tag: m.tag, answer: { kind: 'choice', index } })
    })
    return out
  },
  render(d, t) {
    const s = sentenceById(d.sentence)
    return {
      ...t.say(`${P}.prompt.choose`, { german: s.german }),
      input: { kind: 'choice', options: d.options.map((o) => inLanguage(NL, punctuated(s, o))) },
    }
  },
  hints: (d, t) => phraseHints(sentenceById(d.sentence), t),
  feedback: (tag, d, t) => phraseFeedback(tag, sentenceById(d.sentence), t),
  explain: (d, t) => phraseExplain(sentenceById(d.sentence), t),
  check(d, level) {
    const s = sentenceById(d.sentence)
    const problems: string[] = []
    if (!level.sentences.includes(s.id)) problems.push(`${s.id} is not asked at this level`)
    if (d.options.filter((o) => isAccepted(s, o.join(' '))).length !== 1)
      problems.push('not exactly one right option')
    if (new Set(d.options.map((o) => norm(o.join(' ')))).size !== d.options.length)
      problems.push('an option appears twice')
    return problems
  },
})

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

export const buildGenerator = defineGenerator<PhraseData, BuildLevel>({
  id: `${P}.build`,
  skill: P,
  levels: [
    {
      b: -0.8,
      sentences: sentenceIds((s) => length(s) >= 2 && length(s) <= 4),
      others: 0,
      names: untranslated('Kurze Sätze, ein falsches Wort'),
    },
    {
      b: 0,
      sentences: sentenceIds((s) => length(s) >= 2),
      others: 1,
      names: untranslated('Alle Sätze, zwei falsche Wörter'),
    },
    {
      b: 0.8,
      sentences: sentenceIds((s) => s.group === 'perfect' || length(s) >= 5),
      others: 2,
      names: untranslated('Lange Sätze und Perfekt, drei falsche Wörter'),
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
    const bugs = distinctMistakes(s)
      .filter((m) => layable(m.words, d.tiles))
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
  explain: (d, t) => phraseExplain(sentenceById(d.sentence), t),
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
    const bugs = distinctMistakes(s).map((m) => ({ tag: m.tag, answer: text(m.words.join(' ')) }))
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
  explain: (d, t) => phraseExplain(sentenceById(d.sentence), t),
  check(d, level) {
    return level.sentences.includes(d.sentence) ? [] : [`${d.sentence} is not asked at this level`]
  },
})

export const generators = [
  deckGenerator(DECK),
  chooseCardGenerator,
  wordsGenerator,
  articleGenerator,
  chooseGenerator,
  buildGenerator,
  writeGenerator,
]
