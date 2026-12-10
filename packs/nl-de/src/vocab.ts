/**
 * The machinery of the B1 vocabulary topics (nl.media, nl.nature, nl.society):
 * a word list with article, plural, German gloss and the slips of the theory
 * notes, curated sentences with their explicit wrong versions, and the
 * generators built from them. Each topic passes its own data and its theory
 * note's mistake tags; the messages are the topic's own (`<skill>.…` keys).
 * Netherlands Dutch; unreviewed by a native speaker (gate in PLAN.md phase 15).
 *
 * - `<topic>.words.translate`: German gloss → Dutch noun with article, typed (`text`).
 * - `<topic>.words.plural`: Dutch noun → its plural, typed (`text`).
 * - `<topic>.words.meaning`: Dutch false friend → German meaning (`choice`).
 * - `<topic>.phrases.build` / `.write`: a German sentence in Dutch, from tiles or typed.
 */
import type { AnswerValue } from '@openmathesis/core'
import {
  defineDeck,
  defineGenerator,
  distinctBugs,
  inLanguage,
  untranslated,
  type BugDef,
  type DeckDef,
  type GeneratorDef,
  type LevelDef,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

/** The articles of Dutch: a noun takes `de` or `het`. */
export const ARTICLES = ['de', 'het'] as const
export type Article = (typeof ARTICLES)[number]

export interface Word {
  /** Stable id: the fact key and the card id's last part. */
  readonly id: string
  readonly article: Article
  readonly noun: string
  /** The plural without article; none for a word without a normal plural. */
  readonly plural?: string
  /** Further accepted plurals (*keuzen* beside *keuzes*). */
  readonly pluralAlso?: readonly string[]
  /** German with its article; the first one is the prompt, a clarification in brackets. */
  readonly german: string
  /** Level in the theory note: 1 common, 2 less common. */
  readonly level: 1 | 2
  /** Looks like its German relative (section 3: asked first). */
  readonly lookAlike: boolean
  /** Picture name from the picture set; none for gloss-only words. */
  readonly picture?: string
  /** One German sentence for the card and the solution (Dutch words in `*…*`). */
  readonly fact: string
  /** A tight set (colours, left and right): its words are not asked one right after another. */
  readonly set?: string
  /** Further accepted answers with article. */
  readonly also?: readonly string[]
  /** German class differs from Dutch: the article German suggests (`german-gender`). */
  readonly germanGender?: boolean
  /** The noun in German spelling (`german-spelling`), bare. */
  readonly spelling?: readonly string[]
  /** No `vowel-length` slip for this word. */
  readonly noVowelSlip?: boolean
  /** False friend (`false-friend`): the German word it looks like, a wrong meaning. */
  readonly lookalike?: string
}

/** The mistake tags of a topic's words skill that its theory note names (besides the article ones). */
export type WordSlip =
  'vowel-length' | 'plural-s' | 'apostrophe' | 'plural-no-voicing' | 'plural-doubling'

export interface VocabConfig {
  /** `nl.media` */
  readonly topic: string
  readonly words: readonly Word[]
  /** The word slips the theory note names. */
  readonly slips: readonly WordSlip[]
  /** `plural-s` for a word whose plural is *-s*: the *-en* form (nature, society) or none (media). */
  readonly enForS: boolean
}

export interface Sentence {
  readonly id: string
  /** The German sentence the student translates (Swiss form). */
  readonly german: string
  /** Accepted word sequences for tiles, the usual one first. Case does not count. */
  readonly accept: readonly (readonly string[])[]
  /** Further sentences accepted when typed; punctuation is free. */
  readonly typed?: readonly string[]
  /** The full Dutch sentence with its punctuation, for the solution. */
  readonly dutch: string
  /** The German word a student may put in, and the word of `accept[0]` it replaces. */
  readonly germanWord: { readonly word: string; readonly replaces: number }
  /** More distractors, each from a slip below. */
  readonly others: readonly string[]
  /** The wrong sentences of section 6: tag (last part) and the words. */
  readonly slips: readonly { readonly tag: string; readonly words: string }[]
  /** Stage of section 7: 1 short, 2 longer, 3 harder order, 4 hardest. */
  readonly stage: 1 | 2 | 3 | 4
  /** One sentence on what to notice (German, Dutch words in `*…*`), the first step of the solution. */
  readonly note: string
}

export const words = (s: string) => s.split(' ')

/** "het scherm" */
export const withArticle = (w: Pick<Word, 'article' | 'noun'>) => `${w.article} ${w.noun}`

/** The German prompt word without the clarification in brackets: "der Bildschirm". */
export const germanMain = (w: Word) => w.german.replace(/\s*\(.*\)$/, '')

/** Dutch words written `*…*` in a German text, marked for the Dutch voice. */
export const markDutch = (s: string) =>
  s.replace(/\*([^*]+)\*/g, (_, w: string) => inLanguage(NL, w))

/** The same for plain text (a card's fact): Dutch words in guillemets. */
export const quoteDutch = (s: string) => s.replace(/\*([^*]+)\*/g, '«$1»')

const text = (s: string): AnswerValue => ({ kind: 'text', text: s })

/** Compared as the checker does: case, accents, spaces and final punctuation do not count. */
const norm = (s: string) =>
  s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[’`]/g, "'")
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

const dedupe = (list: readonly string[]) => {
  const seen = new Set<string>()
  return list.filter((a) => {
    const k = norm(a)
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })
}

/** The first doubled vowel written single (*maan* → *man*, *probleem* → *problem*), or undefined. */
export function shortVowel(noun: string): string | undefined {
  const short = noun.replace(/aa|ee|oo|uu/, (m) => m[0]!)
  return short === noun ? undefined : short
}

/** How a plural is formed (section 5 of the notes), for the hint and the slips. */
export type PluralKind = 'apostrophe' | 's' | 'en' | 'double' | 'single' | 'voice' | 'other'

export function pluralKind(w: Word): PluralKind {
  const { noun, plural } = w
  if (!plural) return 'other'
  if (plural === `${noun}'s`) return 'apostrophe'
  if (plural === `${noun}s`) return 's'
  if (plural === `${noun}en`) return 'en'
  if (plural === `${noun}${noun.at(-1)!}en`) return 'double'
  if (plural === `${shortVowel(noun) ?? ''}en`) return 'single'
  if (/[fs]$/.test(noun) && plural === `${noun.slice(0, -1)}${noun.endsWith('f') ? 'v' : 'z'}en`)
    return 'voice'
  return 'other'
}

export function lookupWord(list: readonly Word[], id: string): Word {
  const w = list.find((x) => x.id === id)
  if (!w) throw new Error(`unknown word ${id}`)
  return w
}

export function lookupSentence(list: readonly Sentence[], id: string): Sentence {
  const s = list.find((x) => x.id === id)
  if (!s) throw new Error(`unknown sentence ${id}`)
  return s
}

/** Number of words of the usual sentence. */
export const length = (s: Sentence) => s.accept[0]!.length

// Deck -------------------------------------------------------------------------------

/** The deck of a topic: every word with a picture, Dutch with article, a German fact. */
export function vocabDeck(cfg: VocabConfig): DeckDef {
  return defineDeck({
    id: `${cfg.topic}.deck`,
    topic: cfg.topic,
    skill: `${cfg.topic}.cards`,
    lang: NL,
    cards: cfg.words.flatMap((w) =>
      w.picture
        ? [
            {
              id: `${cfg.topic}.card.${w.id}`,
              picture: w.picture,
              names: untranslated(withArticle(w)),
              fact: untranslated(quoteDutch(w.fact)),
            },
          ]
        : [],
    ),
  })
}

// Words: translate -------------------------------------------------------------------

export interface WordData {
  readonly word: string
}

interface WordLevel extends LevelDef {
  readonly words: readonly string[]
}

const otherArticle = (w: Word) => (w.article === 'de' ? 'het' : 'de')

/** Accepted answers of a word, the usual one first. */
const accepted = (w: Word) => [withArticle(w), ...(w.also ?? [])]

/** The mistakes of section 6 for a typed word, each by its rule. */
export function wordBugs(cfg: VocabConfig, w: Word): BugDef[] {
  const W = `${cfg.topic}.words`
  const both = (tag: string, noun: string): BugDef[] => [
    { tag, answer: text(`${w.article} ${noun}`) },
    { tag, answer: text(noun) },
  ]
  const german = germanMain(w)
  const germanNoun = german.split(' ').slice(1).join(' ')
  const short =
    cfg.slips.includes('vowel-length') && !w.noVowelSlip ? shortVowel(w.noun) : undefined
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
    // A German spelling that differs only in accents (*bürger*) is the checker's accent note, not a slip.
    ...(w.spelling ?? [])
      .filter((s) => norm(s) !== norm(w.noun))
      .flatMap((s) => both(`${W}.german-spelling`, s)),
    ...(short ? both(`${W}.vowel-length`, short) : []),
    { tag: `${W}.german-word`, answer: text(german) },
    // The German noun alone, unless it is the Dutch noun (film, laptop): that is the article slip.
    ...(norm(germanNoun) === norm(w.noun)
      ? []
      : [{ tag: `${W}.german-word`, answer: text(germanNoun) }]),
  ]
  return uniqueTexts(bugs, accepted(w))
}

/** The four usual levels: look-alikes, other common words, rarer words, *het* words and traps. */
export function wordLevels(list: readonly Word[]): WordLevel[] {
  const ids = (pred: (w: Word) => boolean) => list.filter(pred).map((w) => w.id)
  return [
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
  ]
}

export function translateGenerator(cfg: VocabConfig): GeneratorDef<WordData, WordLevel> {
  const W = `${cfg.topic}.words`
  const word = (id: string) => lookupWord(cfg.words, id)
  return defineGenerator<WordData, WordLevel>({
    id: `${W}.translate`,
    skill: W,
    levels: wordLevels(cfg.words),
    generate: (level, rng) => ({ word: rng.pick(level.words) }),
    fact: (d) => d.word,
    // New words in the order of the list: the levels already put useful and look-alike ones first.
    factOrder: (level) => level.words,
    factSet: (fact) => word(fact).set,
    answer(d) {
      const w = word(d.word)
      // The checker's article near miss works on one-word nouns; *plastic tas* has its slips as bugs.
      return {
        kind: 'text',
        accept: accepted(w),
        ...(w.noun.includes(' ')
          ? {}
          : {
              article: {
                article: w.article,
                word: w.noun,
                articles: ARTICLES,
                tag: `${W}.article`,
              },
            }),
      }
    },
    bugs: (d) => wordBugs(cfg, word(d.word)),
    render(d, t) {
      const w = word(d.word)
      return {
        ...t.say(`${W}.prompt`, { german: w.german }),
        ...(w.picture
          ? { scenes: [{ type: 'picture', pictures: [{ picture: w.picture }], label: w.german }] }
          : {}),
        input: { kind: 'text', lang: NL },
      }
    },
    hints(d, t) {
      const w = word(d.word)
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
      const w = word(d.word)
      const dutch = t.foreign(NL, withArticle(w))
      switch (tag) {
        case `${W}.german-gender`:
          return t.say(`${W}.feedback.german-gender`, { german: germanMain(w), dutch })
        case `${W}.article`:
          return t.say(`${W}.feedback.article`, { dutch })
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
      const w = word(d.word)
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
}

// Words: plural ----------------------------------------------------------------------

/** The plural slips of section 6 for a word, each by its rule and only if the note names it. */
export function pluralSlips(cfg: VocabConfig, w: Word): { tag: WordSlip; form: string }[] {
  const kind = pluralKind(w)
  const on = (tag: WordSlip) => cfg.slips.includes(tag)
  const out: { tag: WordSlip; form: string }[] = []
  if (kind === 'apostrophe' && on('apostrophe')) out.push({ tag: 'apostrophe', form: `${w.noun}s` })
  if (on('plural-s')) {
    if (kind === 's' || kind === 'apostrophe') {
      // The *-en* plural instead: *adelaaren*, *keuzen* (an *-e* takes only *-n*).
      if (cfg.enForS && !w.noun.endsWith('en'))
        out.push({ tag: 'plural-s', form: `${w.noun}${w.noun.endsWith('e') ? 'n' : 'en'}` })
    } else if (!w.noun.endsWith('s')) out.push({ tag: 'plural-s', form: `${w.noun}s` })
  }
  if (kind === 'voice' && on('plural-no-voicing'))
    out.push({ tag: 'plural-no-voicing', form: `${w.noun}en` })
  if ((kind === 'double' || kind === 'single') && on('plural-doubling'))
    out.push({ tag: 'plural-doubling', form: `${w.noun}en` })
  return out
}

const pluralAccepted = (w: Word) =>
  [w.plural!, ...(w.pluralAlso ?? [])].flatMap((p) => [p, `de ${p}`])

export function pluralGenerator(cfg: VocabConfig): GeneratorDef<WordData, WordLevel> {
  const W = `${cfg.topic}.words`
  const word = (id: string) => lookupWord(cfg.words, id)
  const withPlural = cfg.words.filter((w) => w.plural)
  const ids = (pred: (w: Word) => boolean) => withPlural.filter(pred).map((w) => w.id)
  return defineGenerator<WordData, WordLevel>({
    id: `${W}.plural`,
    skill: W,
    levels: [
      {
        b: 0.0,
        words: ids((w) => w.level === 1),
        names: untranslated('Mehrzahl der häufigen Wörter'),
      },
      {
        b: 0.6,
        words: ids((w) => w.level === 2),
        names: untranslated('Mehrzahl der selteneren Wörter'),
      },
      {
        b: 1.2,
        words: ids((w) => !['s', 'en'].includes(pluralKind(w))),
        names: untranslated('Mehrzahl mit Apostroph oder anderer Schreibung'),
      },
    ],
    generate: (level, rng) => ({ word: rng.pick(level.words) }),
    fact: (d) => `${d.word}.plural`,
    factOrder: (level) => level.words.map((id) => `${id}.plural`),
    factSet: (fact) => word(fact.replace(/\.plural$/, '')).set,
    answer: (d) => ({ kind: 'text', accept: dedupe(pluralAccepted(word(d.word))) }),
    bugs(d) {
      const w = word(d.word)
      const bugs = pluralSlips(cfg, w).flatMap((s): BugDef[] => [
        { tag: `${W}.${s.tag}`, answer: text(s.form) },
        { tag: `${W}.${s.tag}`, answer: text(`de ${s.form}`) },
      ])
      return uniqueTexts(bugs, pluralAccepted(w))
    },
    render(d, t) {
      const w = word(d.word)
      return {
        ...t.say(`${W}.prompt.plural`, { dutch: t.foreign(NL, withArticle(w)), german: w.german }),
        input: { kind: 'text', lang: NL, before: t.foreign(NL, 'de').text },
      }
    },
    hints(d, t) {
      const w = word(d.word)
      return [t.say(`${W}.hint.plural-de`), t.say(`${W}.hint.plural-${pluralKind(w)}`)]
    },
    feedback(tag, d, t) {
      const w = word(d.word)
      const name = tag.slice(W.length + 1)
      const key = `${W}.feedback.${name}`
      return t.has(key) ? t.say(key, { plural: t.foreign(NL, `de ${w.plural!}`) }) : undefined
    },
    explain(d, t) {
      const w = word(d.word)
      return [
        t.say(`${W}.step.plural-${pluralKind(w)}`, {
          dutch: t.foreign(NL, w.noun),
          plural: t.foreign(NL, w.plural!),
        }),
        t.say(`${W}.step.plural`, {
          dutch: t.foreign(NL, withArticle(w)),
          plural: t.foreign(NL, `de ${w.plural!}`),
        }),
      ]
    },
    check(d, level) {
      const problems = level.words.includes(d.word) ? [] : [`${d.word} is not asked at this level`]
      if (!word(d.word).plural) problems.push(`${d.word} has no plural`)
      return problems
    },
  })
}

// Words: meaning (false friends) ----------------------------------------------------

export interface MeaningData {
  readonly word: string
  /** German meanings in display order. */
  readonly options: readonly string[]
}

interface MeaningLevel extends LevelDef {
  readonly words: readonly string[]
  readonly options: number
}

export function meaningGenerator(cfg: VocabConfig): GeneratorDef<MeaningData, MeaningLevel> {
  const W = `${cfg.topic}.words`
  const word = (id: string) => lookupWord(cfg.words, id)
  const meaning = (w: Word) => germanMain(w)
  const friends = cfg.words.filter((w) => w.lookalike).map((w) => w.id)
  /** Meanings of other words, for the other options. */
  const others = (w: Word) =>
    cfg.words.filter((y) => y.id !== w.id && meaning(y) !== meaning(w)).map(meaning)
  return defineGenerator<MeaningData, MeaningLevel>({
    id: `${W}.meaning`,
    skill: W,
    levels: [
      {
        b: -0.5,
        words: friends,
        options: 3,
        names: untranslated('Falsche Freunde, drei Bedeutungen'),
      },
      {
        b: 0.3,
        words: friends,
        options: 4,
        names: untranslated('Falsche Freunde, vier Bedeutungen'),
      },
      {
        b: 0.9,
        words: cfg.words.filter((w) => w.level === 2 || w.lookalike).map((w) => w.id),
        options: 4,
        names: untranslated('Alle schwierigen Wörter, vier Bedeutungen'),
      },
    ],
    generate(level, rng) {
      const w = word(rng.pick(level.words))
      const head = w.lookalike ? [meaning(w), w.lookalike] : [meaning(w)]
      const pool = [...new Set(others(w))].filter((m) => !head.includes(m))
      const rest = rng.sample(pool, level.options - head.length)
      return { word: w.id, options: rng.shuffle([...head, ...rest]) }
    },
    fact: (d) => `${d.word}.meaning`,
    factOrder: (level) => level.words.map((id) => `${id}.meaning`),
    factSet: (fact) => word(fact.replace(/\.meaning$/, '')).set,
    answer: (d) => ({
      kind: 'choice',
      count: d.options.length,
      correct: d.options.indexOf(meaning(word(d.word))),
    }),
    bugs(d) {
      const w = word(d.word)
      if (!w.lookalike) return []
      return [
        {
          tag: `${W}.false-friend`,
          answer: { kind: 'choice', index: d.options.indexOf(w.lookalike) },
        },
      ]
    },
    render(d, t) {
      const w = word(d.word)
      return {
        ...t.say(`${W}.prompt.meaning`, { dutch: t.foreign(NL, withArticle(w)) }),
        input: { kind: 'choice', options: d.options },
      }
    },
    hints(d, t) {
      const w = word(d.word)
      return [
        w.lookalike
          ? t.say(`${W}.hint.meaning-trap`, { lookalike: w.lookalike })
          : t.say(`${W}.hint.meaning`),
        t.say(`${W}.hint.meaning-fact`, { fact: markDutch(w.fact) }),
      ]
    },
    feedback(tag, d, t) {
      const w = word(d.word)
      return tag === `${W}.false-friend`
        ? t.say(`${W}.feedback.false-friend`, {
            dutch: t.foreign(NL, withArticle(w)),
            meaning: meaning(w),
            lookalike: w.lookalike ?? '',
          })
        : undefined
    },
    explain(d, t) {
      const w = word(d.word)
      return [
        t.say(`${W}.step.fact`, { fact: markDutch(w.fact) }),
        t.say(`${W}.step.answer`, { german: w.german, dutch: t.foreign(NL, withArticle(w)) }),
      ]
    },
    check(d, level) {
      const w = word(d.word)
      const problems: string[] = []
      if (!level.words.includes(d.word)) problems.push(`${d.word} is not asked at this level`)
      if (d.options.length !== level.options) problems.push('wrong number of options')
      if (w.lookalike && !d.options.includes(w.lookalike)) problems.push('look-alike missing')
      if (new Set(d.options).size !== d.options.length) problems.push('repeated option')
      return problems
    },
  })
}

// Phrases ----------------------------------------------------------------------------

/** All accepted typed forms of a sentence, with and without commas. */
const typedAccept = (s: Sentence) =>
  dedupe(
    [s.dutch, ...s.accept.map((a) => a.join(' ')), ...(s.typed ?? [])].flatMap((a) => [
      a,
      a.replace(/,/g, ''),
    ]),
  )

const noCommas = (s: string) => norm(s.replace(/,/g, ''))

const isAccepted = (s: Sentence, sentence: string) =>
  typedAccept(s).map(noCommas).includes(noCommas(sentence))

/** The word lists of section 6's phrase mistakes: the German-order rules and the sentence's own slips. */
function phraseMistakes(P: string, s: Sentence): { tag: string; words: string[] }[] {
  const base = s.accept[0]!
  return [
    {
      tag: `${P}.german-order`,
      words: base.map((w, i) => (i === s.germanWord.replaces ? s.germanWord.word : w)),
    },
    { tag: `${P}.german-order`, words: [base[1]!, base[0]!, ...base.slice(2)] },
    ...s.slips.map((x) => ({ tag: `${P}.${x.tag}`, words: words(x.words) })),
  ]
}

/** True if `list` can be laid with `tiles`, each tile once. */
function layable(list: readonly string[], tiles: readonly string[]): boolean {
  const pool = tiles.map((x) => x.toLowerCase())
  for (const w of list) {
    const i = pool.indexOf(w.toLowerCase())
    if (i < 0) return false
    pool.splice(i, 1)
  }
  return true
}

function phraseHints(P: string, s: Sentence, t: Toolkit): Said[] {
  return [
    t.say(`${P}.hint.start`, { first: t.foreign(NL, s.accept[0]![0]!), count: length(s) }),
    t.say(`${P}.hint.note`, { note: markDutch(s.note) }),
  ]
}

function phraseFeedback(P: string, tag: string, s: Sentence, t: Toolkit): Said | undefined {
  const key = `${P}.feedback.${tag.slice(P.length + 1)}`
  return t.has(key) ? t.say(key, { word: s.germanWord.word }) : undefined
}

export interface PhraseData {
  readonly sentence: string
  /** The tiles in display order, distractors included. */
  readonly tiles: readonly string[]
}

export interface PhraseLevelSpec {
  readonly b: number
  readonly stages: readonly number[]
  /** Distractors besides the German word (build only). */
  readonly others: number
  readonly name: string
}

interface BuildLevel extends LevelDef {
  readonly sentences: readonly string[]
  readonly others: number
}

export function buildGenerator(
  topic: string,
  list: readonly Sentence[],
  specs: readonly PhraseLevelSpec[],
): GeneratorDef<PhraseData, BuildLevel> {
  const P = `${topic}.phrases`
  const sentence = (id: string) => lookupSentence(list, id)
  return defineGenerator<PhraseData, BuildLevel>({
    id: `${P}.build`,
    skill: P,
    levels: specs.map((x) => ({
      b: x.b,
      sentences: list.filter((s) => x.stages.includes(s.stage)).map((s) => s.id),
      others: x.others,
      names: untranslated(x.name),
    })),
    generate(level, rng) {
      const s = sentence(rng.pick(level.sentences))
      const others = rng.sample(s.others, Math.min(level.others, s.others.length))
      return {
        sentence: s.id,
        tiles: rng.shuffle([...s.accept[0]!, s.germanWord.word, ...others]),
      }
    },
    answer(d) {
      const s = sentence(d.sentence)
      return { kind: 'tiles', tiles: d.tiles, accept: s.accept.filter((a) => layable(a, d.tiles)) }
    },
    bugs(d): readonly BugDef[] {
      const s = sentence(d.sentence)
      const bugs = phraseMistakes(P, s)
        .filter((m) => layable(m.words, d.tiles) && !isAccepted(s, m.words.join(' ')))
        .map((m): BugDef => ({ tag: m.tag, answer: { kind: 'tiles', words: m.words } }))
      return distinctBugs({ kind: 'tiles', words: s.accept[0]! }, bugs)
    },
    render(d, t) {
      const s = sentence(d.sentence)
      return {
        ...t.say(`${P}.prompt.build`, { german: s.german }),
        input: { kind: 'tiles', tiles: d.tiles, lang: NL },
      }
    },
    hints: (d, t) => phraseHints(P, sentence(d.sentence), t),
    feedback: (tag, d, t) => phraseFeedback(P, tag, sentence(d.sentence), t),
    explain(d, t) {
      const s = sentence(d.sentence)
      return [
        t.say(`${P}.step.note`, { note: markDutch(s.note) }),
        t.say(`${P}.step.answer`, {
          german: s.german,
          dutch: t.foreign(NL, `${s.accept[0]!.join(' ')}${s.dutch.slice(-1)}`),
        }),
      ]
    },
    check(d, level) {
      const s = sentence(d.sentence)
      const problems: string[] = []
      if (!level.sentences.includes(s.id)) problems.push(`${s.id} is not asked at this level`)
      const distractors = d.tiles.length - s.accept[0]!.length
      if (distractors !== 1 + Math.min(level.others, s.others.length))
        problems.push(`${distractors} distractors`)
      if (!d.tiles.includes(s.germanWord.word)) problems.push('the German word is missing')
      return problems
    },
  })
}

export interface WriteData {
  readonly sentence: string
}

interface WriteLevel extends LevelDef {
  readonly sentences: readonly string[]
}

export function writeGenerator(
  topic: string,
  list: readonly Sentence[],
  specs: readonly PhraseLevelSpec[],
): GeneratorDef<WriteData, WriteLevel> {
  const P = `${topic}.phrases`
  const sentence = (id: string) => lookupSentence(list, id)
  return defineGenerator<WriteData, WriteLevel>({
    id: `${P}.write`,
    skill: P,
    levels: specs.map((x) => ({
      b: x.b,
      sentences: list.filter((s) => x.stages.includes(s.stage)).map((s) => s.id),
      names: untranslated(x.name),
    })),
    generate: (level, rng) => ({ sentence: rng.pick(level.sentences) }),
    answer: (d) => ({ kind: 'text', accept: typedAccept(sentence(d.sentence)) }),
    bugs(d): readonly BugDef[] {
      const s = sentence(d.sentence)
      const bugs = phraseMistakes(P, s)
        .map((m) => ({ tag: m.tag, sentence: m.words.join(' ') }))
        .filter((m) => !isAccepted(s, m.sentence))
        .map((m) => ({ tag: m.tag, answer: text(m.sentence) }))
      return uniqueTexts(bugs, typedAccept(s))
    },
    render(d, t) {
      const s = sentence(d.sentence)
      return {
        ...t.say(`${P}.prompt.write`, { german: s.german }),
        input: { kind: 'text', lang: NL },
      }
    },
    hints: (d, t) => phraseHints(P, sentence(d.sentence), t),
    feedback: (tag, d, t) => phraseFeedback(P, tag, sentence(d.sentence), t),
    explain(d, t) {
      const s = sentence(d.sentence)
      return [
        t.say(`${P}.step.note`, { note: markDutch(s.note) }),
        t.say(`${P}.step.answer`, { german: s.german, dutch: t.foreign(NL, s.dutch) }),
      ]
    },
    check(d, level) {
      return level.sentences.includes(d.sentence)
        ? []
        : [`${d.sentence} is not asked at this level`]
    },
  })
}

// Messages ---------------------------------------------------------------------------

const nl = (s: string) => inLanguage(NL, s)

/**
 * The German messages of the words and phrases generators that read the same in every
 * vocabulary topic; only the keys a topic uses (its slips, its plural kinds, the
 * meaning items). Lessons, phrase feedback and the summary are the topic's own.
 */
export function vocabMessages(
  cfg: VocabConfig,
  opts: { readonly plural: boolean; readonly meaning: boolean },
): Record<string, string> {
  const W = `${cfg.topic}.words`
  const P = `${cfg.topic}.phrases`
  const on = (tag: WordSlip) => cfg.slips.includes(tag)
  const kinds = new Set(cfg.words.filter((w) => w.plural).map(pluralKind))
  const pluralTags = new Set(
    cfg.words.flatMap((w) => (w.plural ? pluralSlips(cfg, w) : [])).map((s) => s.tag),
  )
  const hintPlural: Record<PluralKind, string> = {
    apostrophe: `Das Wort endet auf einen Vokal wie «a» oder «o». Damit er lang bleibt, schreibt man die Mehrzahl mit Apostroph: «-'s».`,
    s: 'Wörter auf «-er», «-el», «-e» und «-aar» und viele Lehnwörter bekommen in der Mehrzahl nur «-s».',
    en: 'Die Mehrzahl bekommt «-en», und das Wort selbst bleibt gleich.',
    double:
      'Die Mehrzahl bekommt «-en». Der Vokal ist kurz: Verdopple den letzten Konsonanten, damit er kurz bleibt.',
    single:
      'Die Mehrzahl bekommt «-en». Der lange Vokal steht dann am Silbenende und wird nur einfach geschrieben.',
    voice: 'Die Mehrzahl bekommt «-en», und vor «-en» wird «f» zu «v» und «s» zu «z».',
    other: `Diese Mehrzahl ist besonders: Wörter auf ${nl('-heid')} haben ${nl('-heden')}, andere merkst du dir mit dem Wort.`,
  }
  const stepPlural: Record<PluralKind, string> = {
    apostrophe: '{dutch} endet auf einen langen Vokal, also schreibt man {plural} mit Apostroph.',
    s: '{dutch} bekommt nur «-s»: {plural}.',
    en: '{dutch} bekommt «-en»: {plural}.',
    double: 'Der Vokal von {dutch} ist kurz, darum wird der Konsonant verdoppelt: {plural}.',
    single:
      'Der Vokal von {dutch} ist lang und steht in {plural} am Silbenende, darum nur einfach.',
    voice: 'Vor «-en» wird aus «f» ein «v» und aus «s» ein «z»: {dutch}, {plural}.',
    other: 'Die Mehrzahl von {dutch} ist besonders: {plural}.',
  }
  const feedbackPlural: Record<string, string> = {
    'plural-s':
      'Die Mehrzahl heisst {plural}. Die meisten Wörter bekommen «-en»; «-s» haben Wörter auf «-er», «-el», «-e», «-aar» und viele Lehnwörter.',
    apostrophe:
      'Fast: Nach «a», «o», «i», «u» und «y» steht ein Apostroph, sonst läse man den Vokal kurz. Richtig ist {plural}.',
    'plural-no-voicing': 'Vor «-en» wird «f» zu «v» und «s» zu «z», wie man es spricht: {plural}.',
    'plural-doubling':
      'Achte auf die Silben: Nach einem kurzen Vokal stehen zwei Konsonanten, ein langer Vokal am Silbenende steht nur einfach. Richtig ist {plural}.',
  }
  const out: Record<string, string> = {
    [`${W}.prompt`]: 'Schreib auf Niederländisch mit Artikel: «{german}»',
    [`${W}.hint.related`]: 'Denk an «{german}»: Das niederländische Wort ist damit verwandt.',
    [`${W}.hint.new`]: 'Dieses Wort sieht anders aus als im Deutschen. Es beginnt mit {first}.',
    [`${W}.hint.article-de`]: `Der Artikel ist ${nl('de')}, wie bei den meisten Wörtern.`,
    [`${W}.hint.article-het`]: `Der Artikel ist ${nl('het')}. Nur wenige Wörter haben ${nl('het')}: Merk sie dir als Gruppe.`,
    [`${W}.hint.article-trap`]:
      'Achtung: Hier passt der Artikel nicht zum Deutschen. Er ist {article}.',
    [`${W}.feedback.article`]: 'Achte auf den Artikel: Es heisst {dutch}.',
    [`${W}.feedback.german-gender`]:
      'Im Deutschen heisst es «{german}», auf Niederländisch aber {dutch}. Der Artikel folgt hier nicht dem Deutschen.',
    [`${W}.feedback.german-word`]:
      'Das ist noch das deutsche Wort «{german}». Wie heisst es auf Niederländisch?',
    [`${W}.feedback.german-spelling`]: `Fast: Das ist die deutsche Schreibweise. Niederländisch schreibt man {dutch}: ${nl('ij')} statt «ei», «k» statt «c» oder «ch», lange Vokale doppelt.`,
    [`${W}.step.article-de`]: `Das Wort hat ${nl('de')}, wie die meisten niederländischen Wörter.`,
    [`${W}.step.article-het`]: `Das Wort ist ein ${nl('het')}-Wort.`,
    [`${W}.step.article-trap`]: 'Im Deutschen «{german}», auf Niederländisch aber {article}.',
    [`${W}.step.answer`]: '«{german}» heisst {dutch}.',
    [`${W}.step.fact`]: '{fact}',
    [`${P}.prompt.build`]: 'Bau den Satz auf Niederländisch: «{german}»',
    [`${P}.prompt.write`]: 'Schreib auf Niederländisch: «{german}»',
    [`${P}.hint.start`]: 'Der Satz hat {count} Wörter und beginnt mit {first}.',
    [`${P}.hint.note`]: '{note}',
    [`${P}.step.note`]: '{note}',
    [`${P}.step.answer`]: '«{german}» heisst {dutch}',
  }
  if (on('vowel-length'))
    out[`${W}.feedback.vowel-length`] =
      'Der Vokal ist lang: In einer geschlossenen Silbe schreibt man ihn doppelt, {dutch}.'
  if (opts.plural) {
    out[`${W}.prompt.plural`] = 'Schreib die Mehrzahl von {dutch} («{german}»).'
    out[`${W}.hint.plural-de`] =
      `In der Mehrzahl ist der Artikel immer ${nl('de')}, auch bei ${nl('het')}-Wörtern.`
    out[`${W}.step.plural`] = 'Einzahl {dutch}, Mehrzahl {plural}.'
    for (const k of kinds) {
      out[`${W}.hint.plural-${k}`] = hintPlural[k]
      out[`${W}.step.plural-${k}`] = stepPlural[k]
    }
    for (const tag of pluralTags) out[`${W}.feedback.${tag}`] = feedbackPlural[tag]!
  }
  if (opts.meaning) {
    out[`${W}.prompt.meaning`] = 'Was heisst {dutch} auf Deutsch?'
    out[`${W}.hint.meaning-trap`] =
      'Vorsicht: Das Wort sieht aus wie «{lookalike}», bedeutet aber etwas anderes.'
    out[`${W}.hint.meaning`] =
      'Zerlege das Wort in seine Teile und denk an ein verwandtes deutsches Wort.'
    out[`${W}.hint.meaning-fact`] = '{fact}'
    out[`${W}.feedback.false-friend`] =
      'Ein falscher Freund: {dutch} sieht aus wie «{lookalike}», heisst aber «{meaning}».'
  }
  return out
}
