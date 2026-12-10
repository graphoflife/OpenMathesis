/**
 * The machinery of the Dutch vocabulary topics (docs/architecture/dutch.md,
 * "Vocabulary topics"): a word list (`Word`, ./dutch.ts) with the slips of the
 * theory note, curated sentences with the topic's mistake rules, and the
 * generators built from them. A topic passes its data and its choices as a
 * `VocabConfig` (words) and a `PhraseConfig` (sentences); the messages are the
 * topic's own (`<skill>.…` keys). Netherlands Dutch; unreviewed by a native
 * speaker (gate in PLAN.md phase 15).
 *
 * - `<topic>.cards.choose`: a picture and three or four Dutch words (`choice`).
 * - `<topic>.words.translate`: German gloss → Dutch noun with article (or a bare word), typed.
 * - `<topic>.words.article`: *de* or *het*? (`choice`).
 * - `<topic>.words.plural`: Dutch noun → its plural, typed (`text`).
 * - `<topic>.words.meaning`: Dutch false friend → German meaning (`choice`).
 * - `<topic>.phrases.choose`: a German sentence and three Dutch ones (`choice`).
 * - `<topic>.phrases.build` / `.write`: a German sentence in Dutch, from tiles or typed.
 */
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
  type MessageArgs,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  ARTICLES,
  asChecked,
  asSentence,
  byId,
  distinctTextBugs,
  distinctTexts,
  germanMain,
  markDutch,
  NL,
  otherArticle,
  quoteDutch,
  shortVowel,
  text,
  withArticle,
  words,
  type VowelRule,
  type Word,
} from './dutch.ts'

/** The mistake tags of a topic's words skill that its theory note names (besides the article ones). */
export type WordSlip =
  'vowel-length' | 'plural-s' | 'apostrophe' | 'plural-no-voicing' | 'plural-doubling'

/** A level of a words item: the words `when` picks, in list order. */
export interface WordLevelSpec<W extends Word = Word> {
  readonly b: number
  readonly name: string
  readonly when: (w: W) => boolean
}

/** Words asked without article (colours, adjectives): message keys under `<topic>.words.`. */
export interface BareWords {
  /** `prompt.colour`: the prompt without "mit Artikel". */
  readonly prompt: string
  /** `hint.colour`: the second hint (with `{count}`, the number of letters). */
  readonly hint: string
  /** `step.colour`: the first step of the solution; none: the fact comes first. */
  readonly step?: string
  /** `color-article`: the slip of a bare word written with an article (*de rood*). */
  readonly articleSlip?: string
  /** The picture in the item (default true); colours are named without their circle. */
  readonly picture?: boolean
}

export interface VocabConfig<W extends Word = Word> {
  /** `nl.media` */
  readonly topic: string
  readonly words: readonly W[]
  /** The word slips the theory note names. */
  readonly slips: readonly WordSlip[]
  /** `plural-s` for a word whose plural is *-s*: the *-en* form (nature, society) or none (media). */
  readonly enForS?: boolean
  /** The spellings `vowel-length` writes single (default: *aa*, *ee*, *oo*, *uu*). */
  readonly vowels?: VowelRule
  /** `vowel-length` also for *ij* written as the German *ei* (*pijn* → *pein*). */
  readonly ijAsEi?: boolean
  /** The tag (last part) of the slip `Word.confusable`: `lake-sea`. */
  readonly confusable?: string
  /** The translate item's levels (default `wordLevels()`). */
  readonly levels?: readonly WordLevelSpec<W>[]
  /** The tight set of a word (default `Word.set`). */
  readonly set?: (w: W) => string | undefined
  /** How words without article are asked. */
  readonly bare?: BareWords
}

/** A sentence of a phrases skill; a topic adds what its mistake rules need. */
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
  /** More distractors, each from a slip. */
  readonly others: readonly string[]
  /** Wrong sentences written out (section 6): tag (last part) and the words. */
  readonly slips?: readonly { readonly tag: string; readonly words: string }[]
  /** Stage of section 7: 1 short, 2 longer, 3 harder order, 4 hardest. */
  readonly stage?: 1 | 2 | 3 | 4
  /** One sentence on what to notice (German, Dutch words in `*…*`), the first step of the solution. */
  readonly note: string
}

/** A wrong sentence: the tag's last part and the words. */
export interface Mistake {
  readonly tag: string
  readonly words: readonly string[]
}

export interface PhraseConfig<S extends Sentence = Sentence> {
  /** `nl.food` */
  readonly topic: string
  readonly sentences: readonly S[]
  /** The wrong sentences of section 6 by the topic's rules, in checking order (default `basicMistakes`). */
  readonly mistakes?: (s: S) => readonly Mistake[]
  /** Every typed form accepted (default `typedWithoutCommas`). */
  readonly typed?: (s: S) => readonly string[]
  /** The feedback message of a mistake (after `.feedback.`); default the tag's last part. */
  readonly feedbackKey?: (tag: string, s: S) => string | undefined
  /** More feedback arguments besides `{word}`, the German word. */
  readonly feedbackArgs?: (s: S, t: Toolkit) => MessageArgs
  /** The solution of a built sentence: as laid with the final punctuation (default) or as written. */
  readonly built?: 'laid' | 'written'
}

/** A level of a phrases item: the sentences of `stages` that `when` picks. */
export interface PhraseLevelSpec<S extends Sentence = Sentence> {
  readonly b: number
  readonly name: string
  readonly stages?: readonly number[]
  readonly when?: (s: S) => boolean
  /** Distractors besides the German word (build only). */
  readonly others?: number
}

/** The German prompt word's noun: "der Bildschirm" → "Bildschirm"; a bare word as it is. */
const germanNoun = (w: Word) =>
  w.article ? germanMain(w).split(' ').slice(1).join(' ') : germanMain(w)

/** Number of words of the usual sentence. */
export const length = (s: Sentence) => s.accept[0]!.length

// Deck -------------------------------------------------------------------------------

/** The id of a word's card: the topic's, since several decks have a card for *appel*. */
export const cardId = (topic: string, id: string) => `${topic}.card.${id}`

/** What a picture card needs of a word. */
export interface CardWord {
  readonly id: string
  readonly german: string
  readonly fact: string
  readonly picture?: string
  readonly group?: string
}

/** The deck of a topic: every word with a picture, its Dutch `name`, a German fact; `tags` its groups. */
export function pictureDeck<W extends CardWord>(
  topic: string,
  list: readonly W[],
  name: (w: W) => string,
  tags?: (w: W) => readonly string[],
): DeckDef {
  return defineDeck({
    id: `${topic}.deck`,
    topic,
    skill: `${topic}.cards`,
    lang: NL,
    cards: list.flatMap((w) =>
      w.picture
        ? [
            {
              id: cardId(topic, w.id),
              picture: w.picture,
              names: untranslated(name(w)),
              fact: untranslated(quoteDutch(w.fact)),
              ...(tags ? { tags: tags(w) } : {}),
            },
          ]
        : [],
    ),
  })
}

/** The deck of a vocabulary topic: the pictured words with their article. */
export const vocabDeck = <W extends Word>(
  cfg: Pick<VocabConfig<W>, 'topic' | 'words'>,
  tags?: (w: W) => readonly string[],
) => pictureDeck(cfg.topic, cfg.words, withArticle, tags)

// Cards: choose ----------------------------------------------------------------------

export interface ChooseCardConfig<W extends CardWord> {
  readonly topic: string
  /** The topic's words: the pictured ones (with their group) are asked, a partner may be any. */
  readonly words: readonly W[]
  /** The Dutch option: *de pleister*. */
  readonly name: (w: W) => string
  /** Its first letter, for the hint. */
  readonly first: (w: W) => string
  /**
   * The third level's near words: nearest in spelling (`look-alike`: *pil*, *pijn*, *prik*),
   * or one partner close in meaning (`near-meaning`: *teleurgesteld*, *verdrietig*).
   */
  readonly near:
    | { readonly spelling: (w: W) => string }
    | { readonly pairs: readonly (readonly [string, string])[] }
  /** The three level names: other groups, one group, near words. */
  readonly names: readonly [string, string, string]
}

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

export function chooseCardGenerator<W extends CardWord>(
  cfg: ChooseCardConfig<W>,
): GeneratorDef<ChooseCardData, ChooseCardLevel> {
  const C = `${cfg.topic}.cards`
  const word = (id: string) => byId(cfg.words, id)
  /** The pictured words in list order: asked and offered. */
  const all = cfg.words.filter((w) => w.picture !== undefined)
  const sameGroup = (w: W) => all.filter((x) => x.group === w.group && x.id !== w.id)
  const near = cfg.near
  const nearName = 'pairs' in near ? 'near-meaning' : 'look-alike'
  /** The near-meaning partner of a word, if it has one. */
  const partner = (id: string) => {
    if (!('pairs' in near)) return undefined
    const pair = near.pairs.find((p) => p.includes(id))
    return pair ? (pair[0] === id ? pair[1] : pair[0]) : undefined
  }
  /** The words nearest in spelling, nearest first (ties in list order). */
  const lookAlikes = (w: W) =>
    'spelling' in near
      ? all
          .filter((x) => x.id !== w.id)
          .map((x, i) => ({ x, i, d: editDistance(near.spelling(w), near.spelling(x)) }))
          .sort((a, b) => a.d - b.d || a.i - b.i)
          .map((e) => e.x)
      : []
  /** A look-alike differs in at most two letters (pil, pijn, prik); a partner is near in meaning. */
  const isNear = (asked: W, w: W) =>
    'spelling' in near
      ? editDistance(near.spelling(asked), near.spelling(w)) <= 2
      : partner(asked.id) === w.id
  return defineGenerator<ChooseCardData, ChooseCardLevel>({
    id: `${C}.choose`,
    skill: C,
    levels: [
      { b: -1.2, mode: 'other', options: 3, names: untranslated(cfg.names[0]) },
      { b: -0.3, mode: 'same', options: 4, names: untranslated(cfg.names[1]) },
      { b: 0.6, mode: 'near', options: 4, names: untranslated(cfg.names[2]) },
    ],
    generate(level, rng) {
      if (level.mode === 'near' && 'pairs' in near) {
        const asked = word(
          rng.pick(all.filter((w) => partner(w.id) !== undefined).map((w) => w.id)),
        )
        const other = word(partner(asked.id)!)
        const rest = rng.sample(
          sameGroup(asked).filter((x) => x.id !== other.id),
          level.options - 2,
        )
        return { word: asked.id, options: rng.shuffle([asked, other, ...rest]).map((w) => w.id) }
      }
      const pool =
        level.mode === 'same' ? all.filter((w) => sameGroup(w).length >= level.options - 1) : all
      const asked = rng.pick(pool)
      const wrong =
        level.mode === 'other'
          ? rng.sample(
              all.filter((x) => x.group !== asked.group),
              level.options - 1,
            )
          : level.mode === 'same'
            ? rng.sample(sameGroup(asked), level.options - 1)
            : lookAlikes(asked).slice(0, level.options - 1)
      return { word: asked.id, options: rng.shuffle([asked, ...wrong]).map((w) => w.id) }
    },
    fact: (d) => cardId(cfg.topic, d.word),
    answer: (d) => ({
      kind: 'choice',
      count: d.options.length,
      correct: d.options.indexOf(d.word),
    }),
    bugs(d) {
      const asked = word(d.word)
      const out: BugDef[] = []
      d.options.forEach((id, index) => {
        if (id === d.word) return
        const w = word(id)
        if (isNear(asked, w))
          out.push({ tag: `${C}.${nearName}`, answer: { kind: 'choice', index } })
        else if (w.group === asked.group)
          out.push({ tag: `${C}.same-group`, answer: { kind: 'choice', index } })
      })
      return out
    },
    render(d, t) {
      const w = word(d.word)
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
          options: d.options.map((id) => inLanguage(NL, cfg.name(word(id)))),
        },
      }
    },
    hints(d, t) {
      const w = word(d.word)
      return [
        t.say(`${C}.hint.german`, { german: germanMain(w) }),
        t.say(`${C}.hint.first`, { first: t.foreign(NL, cfg.first(w)) }),
      ]
    },
    feedback(tag, d, t) {
      const w = word(d.word)
      const args = { dutch: t.foreign(NL, cfg.name(w)), german: germanMain(w) }
      if (tag === `${C}.same-group`) return t.say(`${C}.feedback.same-group`, args)
      if (tag !== `${C}.${nearName}`) return undefined
      const other = partner(w.id)
      return t.say(`${C}.feedback.${nearName}`, {
        ...args,
        ...(other === undefined
          ? {}
          : {
              other: t.foreign(NL, cfg.name(word(other))),
              otherGerman: germanMain(word(other)),
            }),
      })
    },
    explain(d, t) {
      const w = word(d.word)
      return [
        t.say(`${C}.step.answer`, { dutch: t.foreign(NL, cfg.name(w)), german: germanMain(w) }),
        t.say(`${C}.step.fact`, { fact: markDutch(w.fact) }),
      ]
    },
    check(d, level) {
      const problems: string[] = []
      const w = word(d.word)
      if (!w.picture) problems.push(`${d.word} has no picture`)
      if (d.options.length !== level.options) problems.push(`${d.options.length} options`)
      if (new Set(d.options).size !== d.options.length) problems.push('an option appears twice')
      if (!d.options.includes(d.word)) problems.push('the asked word is not an option')
      const others = d.options.filter((id) => id !== d.word).map(word)
      if (level.mode === 'other' && others.some((x) => x.group === w.group))
        problems.push('a wrong word from the same group')
      if (level.mode === 'same' && others.some((x) => x.group !== w.group))
        problems.push('a wrong word from another group')
      if (level.mode === 'near' && 'pairs' in near && !d.options.includes(partner(w.id) ?? ''))
        problems.push('the near-meaning word is missing')
      return problems
    },
  })
}

// Words: translate -------------------------------------------------------------------

export interface WordData {
  readonly word: string
}

interface WordLevel extends LevelDef {
  readonly words: readonly string[]
}

/** Accepted answers of a word, the usual one first. */
const accepted = (w: Word) => [withArticle(w), ...(w.also ?? [])]

/** The levels of `specs` with the ids of their words. */
const wordLevelsOf = <W extends Word>(
  list: readonly W[],
  specs: readonly WordLevelSpec<W>[],
): WordLevel[] =>
  specs.map((x) => ({
    b: x.b,
    words: list.filter(x.when).map((w) => w.id),
    names: untranslated(x.name),
  }))

/** The tags whose feedback names the noun alone (`{dutch}`), not the noun with its article. */
const NOUN_FEEDBACK = ['german-spelling', 'vowel-length', 'compound-split']

/** The mistakes of section 6 for a typed word, each by its rule and only if the note names it. */
export function wordBugs<W extends Word>(cfg: VocabConfig<W>, w: W): BugDef[] {
  const W = `${cfg.topic}.words`
  // A noun's slip with and without its article; a bare word's as it is.
  const forms = (tag: string, noun: string): BugDef[] =>
    w.article
      ? [
          { tag, answer: text(`${w.article} ${noun}`) },
          { tag, answer: text(noun) },
        ]
      : [{ tag, answer: text(noun) }]
  const german = germanMain(w)
  const noun = germanNoun(w)
  const short =
    cfg.slips.includes('vowel-length') && !w.noVowelSlip
      ? shortVowel(w.noun, cfg.vowels)
      : undefined
  const ei = cfg.ijAsEi && w.noun.includes('ij') ? w.noun.replace(/ij/g, 'ei') : undefined
  const bugs: BugDef[] = [
    // Several words: the article slips by hand (the checker's near miss takes one word).
    ...(w.article && w.noun.includes(' ')
      ? [
          { tag: `${W}.article`, answer: text(w.noun) },
          { tag: `${W}.article`, answer: text(`${otherArticle(w.article)} ${w.noun}`) },
        ]
      : []),
    ...(w.confusable && cfg.confusable
      ? [{ tag: `${W}.${cfg.confusable}`, answer: text(w.confusable) }]
      : []),
    ...(w.article && w.germanGender
      ? [{ tag: `${W}.german-gender`, answer: text(`${otherArticle(w.article)} ${w.noun}`) }]
      : []),
    ...(!w.article && cfg.bare?.articleSlip
      ? ARTICLES.map((a) => ({
          tag: `${W}.${cfg.bare!.articleSlip!}`,
          answer: text(`${a} ${w.noun}`),
        }))
      : []),
    ...(w.falseFriend ? forms(`${W}.false-friend`, w.falseFriend) : []),
    // A German spelling that differs only in accents (*bürger*) is the checker's accent note, not a slip.
    ...(w.spelling ?? [])
      .filter((s) => asChecked(s) !== asChecked(w.noun))
      .flatMap((s) => forms(`${W}.german-spelling`, s)),
    ...(short ? forms(`${W}.vowel-length`, short) : []),
    ...(ei ? forms(`${W}.vowel-length`, ei) : []),
    ...(w.split ? forms(`${W}.compound-split`, w.split) : []),
    ...(w.article ? [{ tag: `${W}.german-word`, answer: text(german) }] : []),
    // The German noun alone, unless it is the Dutch noun (film, laptop): that is the article slip.
    ...(asChecked(noun) === asChecked(w.noun)
      ? []
      : [{ tag: `${W}.german-word`, answer: text(noun) }]),
  ]
  return distinctTextBugs(bugs, accepted(w))
}

/**
 * The four usual levels: look-alikes, other common words, rarer words, *het* words and
 * traps; `b` their difficulties.
 */
export function wordLevels(b: readonly [number, number, number, number] = [-1.0, -0.2, 0.5, 1.2]) {
  return [
    {
      b: b[0],
      when: (w: Word) => w.level === 1 && w.lookAlike,
      name: 'Häufige Wörter wie im Deutschen',
    },
    {
      b: b[1],
      when: (w: Word) => w.level === 1 && !w.lookAlike,
      name: 'Häufige Wörter, anders als im Deutschen',
    },
    { b: b[2], when: (w: Word) => w.level === 2, name: 'Seltenere Wörter' },
    {
      b: b[3],
      when: (w: Word) => w.article === 'het' || w.germanGender === true,
      name: '«het»-Wörter und Artikelfallen',
    },
  ] satisfies WordLevelSpec[]
}

export function translateGenerator<W extends Word>(
  cfg: VocabConfig<W>,
): GeneratorDef<WordData, WordLevel> {
  const W = `${cfg.topic}.words`
  const word = (id: string) => byId(cfg.words, id)
  const bare = cfg.bare ?? { prompt: 'prompt.bare', hint: 'hint.letters' }
  return defineGenerator<WordData, WordLevel>({
    id: `${W}.translate`,
    skill: W,
    levels: wordLevelsOf(cfg.words, cfg.levels ?? wordLevels()),
    generate: (level, rng) => ({ word: rng.pick(level.words) }),
    fact: (d) => d.word,
    // New words in the order of the list: the levels already put useful and look-alike ones first.
    factOrder: (level) => level.words,
    factSet: (fact) => (cfg.set ? cfg.set(word(fact)) : word(fact).set),
    answer(d) {
      const w = word(d.word)
      // The checker's article near miss works on one-word nouns; *plastic tas* has its slips as bugs.
      return {
        kind: 'text',
        accept: accepted(w),
        ...(w.article && !w.noun.includes(' ')
          ? {
              article: {
                article: w.article,
                word: w.noun,
                articles: ARTICLES,
                tag: `${W}.article`,
              },
            }
          : {}),
      }
    },
    bugs: (d) => wordBugs(cfg, word(d.word)),
    render(d, t) {
      const w = word(d.word)
      const picture = w.picture && (w.article || bare.picture !== false)
      return {
        ...t.say(w.article ? `${W}.prompt` : `${W}.${bare.prompt}`, { german: w.german }),
        ...(picture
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
        !w.article
          ? t.say(`${W}.${bare.hint}`, { count: w.noun.length })
          : w.pluralOnly
            ? t.say(`${W}.hint.plural`)
            : w.germanGender
              ? t.say(`${W}.hint.article-trap`, { article: t.foreign(NL, w.article) })
              : w.split
                ? t.say(`${W}.hint.compound`)
                : t.say(`${W}.hint.article-${w.article}`),
      ]
    },
    feedback(tag, d, t) {
      if (!tag.startsWith(`${W}.`)) return undefined
      const w = word(d.word)
      const name = tag.slice(W.length + 1)
      // A false friend of its own (*bot* for Knochen) or the topic's one message.
      const own = `${W}.feedback.${name}-${w.id}`
      const key = name === 'false-friend' && t.has(own) ? own : `${W}.feedback.${name}`
      if (!t.has(key)) return undefined
      return t.say(key, {
        german: germanMain(w),
        dutch: t.foreign(NL, NOUN_FEEDBACK.includes(name) ? w.noun : withArticle(w)),
      })
    },
    explain(d, t) {
      const w = word(d.word)
      const first = !w.article
        ? bare.step
          ? [t.say(`${W}.${bare.step}`)]
          : []
        : w.germanGender
          ? [
              t.say(`${W}.step.article-trap`, {
                german: germanMain(w),
                article: t.foreign(NL, w.article),
              }),
            ]
          : w.pluralOnly
            ? [t.say(`${W}.step.plural`)]
            : [t.say(`${W}.step.article-${w.article}`)]
      return [
        ...first,
        t.say(`${W}.step.fact`, { fact: markDutch(w.fact) }),
        t.say(`${W}.step.answer`, { german: w.german, dutch: t.foreign(NL, withArticle(w)) }),
      ]
    },
    check(d, level) {
      return level.words.includes(d.word) ? [] : [`${d.word} is not asked at this level`]
    },
  })
}

// Words: article ---------------------------------------------------------------------

/** *de* or *het*? for the nouns `levels` pick: German article traps, compounds, plural-only words. */
export function articleGenerator<W extends Word>(
  cfg: VocabConfig<W>,
  levels: readonly WordLevelSpec<W>[],
): GeneratorDef<WordData, WordLevel> {
  const W = `${cfg.topic}.words`
  const word = (id: string) => byId(cfg.words, id)
  /** The last part of a compound, which gives the article. */
  const last = (w: W) => w.split!.split(' ').at(-1)!
  return defineGenerator<WordData, WordLevel>({
    id: `${W}.article`,
    skill: W,
    levels: wordLevelsOf(
      cfg.words.filter((w) => w.article),
      levels,
    ),
    generate: (level, rng) => ({ word: rng.pick(level.words) }),
    fact: (d) => `article.${d.word}`,
    factOrder: (level) => level.words.map((id) => `article.${id}`),
    factSet: (fact) => word(fact.replace(/^article\./, '')).set,
    answer: (d) => ({
      kind: 'choice',
      count: 2,
      correct: ARTICLES.indexOf(word(d.word).article!),
    }),
    bugs(d) {
      const w = word(d.word)
      const index = ARTICLES.indexOf(otherArticle(w.article!))
      return [
        {
          tag: w.germanGender ? `${W}.german-gender` : `${W}.article`,
          answer: { kind: 'choice', index },
        },
      ]
    },
    render(d, t) {
      const w = word(d.word)
      return {
        ...t.say(`${W}.prompt.article`, { word: t.foreign(NL, w.noun), german: germanMain(w) }),
        input: { kind: 'choice', options: ARTICLES.map((a) => inLanguage(NL, `${a} ${w.noun}`)) },
      }
    },
    hints(d, t) {
      const w = word(d.word)
      return [
        t.say(`${W}.hint.article-own`),
        w.pluralOnly
          ? t.say(`${W}.hint.plural`)
          : w.split
            ? t.say(`${W}.hint.compound-last`, { last: t.foreign(NL, last(w)) })
            : t.say(`${W}.hint.article-trap`, { article: t.foreign(NL, w.article!) }),
      ]
    },
    feedback(tag, d, t) {
      const w = word(d.word)
      const dutch = t.foreign(NL, withArticle(w))
      if (tag === `${W}.german-gender`)
        return t.say(`${W}.feedback.german-gender`, { german: germanMain(w), dutch })
      if (tag === `${W}.article`) return t.say(`${W}.feedback.article`, { dutch })
      return undefined
    },
    explain(d, t) {
      const w = word(d.word)
      const article = t.foreign(NL, w.article!)
      return [
        w.germanGender
          ? t.say(`${W}.step.article-trap`, { german: germanMain(w), article })
          : w.pluralOnly
            ? t.say(`${W}.step.plural`)
            : t.say(`${W}.step.compound-last`, { last: t.foreign(NL, last(w)), article }),
        t.say(`${W}.step.fact`, { fact: markDutch(w.fact) }),
      ]
    },
    check(d, level) {
      return level.words.includes(d.word) ? [] : [`${d.word} is not asked at this level`]
    },
  })
}

// Words: plural ----------------------------------------------------------------------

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
  const word = (id: string) => byId(cfg.words, id)
  return defineGenerator<WordData, WordLevel>({
    id: `${W}.plural`,
    skill: W,
    levels: wordLevelsOf(
      cfg.words.filter((w) => w.plural),
      [
        { b: 0.0, when: (w) => w.level === 1, name: 'Mehrzahl der häufigen Wörter' },
        { b: 0.6, when: (w) => w.level === 2, name: 'Mehrzahl der selteneren Wörter' },
        {
          b: 1.2,
          when: (w) => !['s', 'en'].includes(pluralKind(w)),
          name: 'Mehrzahl mit Apostroph oder anderer Schreibung',
        },
      ],
    ),
    generate: (level, rng) => ({ word: rng.pick(level.words) }),
    fact: (d) => `${d.word}.plural`,
    factOrder: (level) => level.words.map((id) => `${id}.plural`),
    factSet: (fact) => word(fact.replace(/\.plural$/, '')).set,
    answer: (d) => ({ kind: 'text', accept: distinctTexts(pluralAccepted(word(d.word))) }),
    bugs(d) {
      const w = word(d.word)
      const bugs = pluralSlips(cfg, w).flatMap((s): BugDef[] => [
        { tag: `${W}.${s.tag}`, answer: text(s.form) },
        { tag: `${W}.${s.tag}`, answer: text(`de ${s.form}`) },
      ])
      return distinctTextBugs(bugs, pluralAccepted(w))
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
  const word = (id: string) => byId(cfg.words, id)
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

// Phrases: rules ---------------------------------------------------------------------

/** The usual sentence with the word at `i` replaced. */
export const replaceAt = (base: readonly string[], i: number, word: string) =>
  base.map((w, j) => (j === i ? word : w))

/** The usual sentence with every `from` replaced by `to`. */
export const swapWord = (base: readonly string[], from: string, to: string) =>
  base.map((w) => (w === from ? to : w))

/** The word at `from` moved to just before index `to` of the sentence without it. */
export function moveWord(base: readonly string[], from: number, to: number): string[] {
  const rest = base.filter((_, j) => j !== from)
  return [...rest.slice(0, to), base[from]!, ...rest.slice(to)]
}

/** The German word in place of its Dutch one (`german-order` unless a topic names it otherwise). */
export const germanWordIn = (s: Sentence, tag = 'german-order'): Mistake => ({
  tag,
  words: replaceAt(s.accept[0]!, s.germanWord.replaces, s.germanWord.word),
})

/** The first two words swapped, as in a German question or inversion (`german-order`). */
export const firstTwoSwapped = (s: Sentence): Mistake => {
  const base = s.accept[0]!
  return { tag: 'german-order', words: [base[1]!, base[0]!, ...base.slice(2)] }
}

/** The sentence's own wrong versions (`Sentence.slips`). */
export const ownSlips = (s: Sentence): Mistake[] =>
  (s.slips ?? []).map((x) => ({ tag: x.tag, words: words(x.words) }))

/** The mistakes of a topic without rules of its own: the German word, German order, its slips. */
export const basicMistakes = (s: Sentence): Mistake[] => [
  germanWordIn(s),
  firstTwoSwapped(s),
  ...ownSlips(s),
]

/** The sentence as written and as laid, each with and without commas. */
export const typedWithoutCommas = (s: Sentence): string[] =>
  [s.dutch, ...s.accept.map((a) => a.join(' ')), ...(s.typed ?? [])].flatMap((a) => [
    a,
    a.replace(/,/g, ''),
  ])

/** The sentence as written and as laid, commas as written. */
export const typedAsWritten = (s: Sentence): string[] => [
  s.dutch,
  ...s.accept.map((a) => a.join(' ')),
  ...(s.typed ?? []),
]

// Phrases: generators ----------------------------------------------------------------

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

/** What every phrases generator of a topic shares. */
function phrases<S extends Sentence>(cfg: PhraseConfig<S>) {
  const P = `${cfg.topic}.phrases`
  const sentence = (id: string) => byId(cfg.sentences, id)
  const typed = (s: S) => distinctTexts((cfg.typed ?? typedWithoutCommas)(s))
  const noCommas = (x: string) => asChecked(x.replace(/,/g, ''))
  /** The accepted sentences as compared, commas left out; computed once per sentence. */
  const acceptedKeys = new Map<string, ReadonlySet<string>>()
  const isAccepted = (s: S, x: string) => {
    let keys = acceptedKeys.get(s.id)
    if (!keys) acceptedKeys.set(s.id, (keys = new Set(typed(s).map(noCommas))))
    return keys.has(noCommas(x))
  }
  /** The rules' wrong sentences that are not accepted, one per distinct sentence, tags in full. */
  const mistakes = (s: S) => {
    const seen = new Set<string>()
    return (cfg.mistakes ?? basicMistakes)(s)
      .filter((m) => {
        const k = asChecked(m.words.join(' '))
        if (seen.has(k) || isAccepted(s, k)) return false
        seen.add(k)
        return true
      })
      .map((m) => ({ tag: `${P}.${m.tag}`, words: m.words }))
  }
  const ids = (x: PhraseLevelSpec<S>, more: (s: S) => boolean = () => true) =>
    cfg.sentences
      .filter(
        (s) => (!x.stages || x.stages.includes(s.stage ?? 0)) && (!x.when || x.when(s)) && more(s),
      )
      .map((s) => s.id)
  const hints = (s: S, t: Toolkit): Said[] => [
    t.say(`${P}.hint.start`, { first: t.foreign(NL, s.accept[0]![0]!), count: length(s) }),
    t.say(`${P}.hint.note`, { note: markDutch(s.note) }),
  ]
  const feedback = (tag: string, s: S, t: Toolkit): Said | undefined => {
    const name = tag.slice(P.length + 1)
    const key = cfg.feedbackKey ? cfg.feedbackKey(name, s) : name
    if (key === undefined || !t.has(`${P}.feedback.${key}`)) return undefined
    return t.say(`${P}.feedback.${key}`, {
      word: s.germanWord.word,
      ...cfg.feedbackArgs?.(s, t),
    })
  }
  const explain = (s: S, t: Toolkit, dutch = s.dutch) => [
    t.say(`${P}.step.note`, { note: markDutch(s.note) }),
    t.say(`${P}.step.answer`, { german: s.german, dutch: t.foreign(NL, dutch) }),
  ]
  return { P, sentence, typed, isAccepted, mistakes, ids, hints, feedback, explain }
}

export interface ChooseData {
  readonly sentence: string
  /** The options in display order: the right sentence and two mistakes, as word lists. */
  readonly options: readonly (readonly string[])[]
}

interface ChooseLevel extends LevelDef {
  readonly sentences: readonly string[]
}

/** A German sentence and three Dutch ones, two of them made by the topic's mistake rules. */
export function chooseGenerator<S extends Sentence>(
  cfg: PhraseConfig<S>,
  specs: readonly PhraseLevelSpec<S>[],
): GeneratorDef<ChooseData, ChooseLevel> {
  const x = phrases(cfg)
  const { P, sentence } = x
  return defineGenerator<ChooseData, ChooseLevel>({
    id: `${P}.choose`,
    skill: P,
    levels: specs.map((spec) => ({
      b: spec.b,
      // Sentences with at least two mistakes to choose from.
      sentences: x.ids(spec, (s) => x.mistakes(s).length >= 2),
      names: untranslated(spec.name),
    })),
    generate(level, rng) {
      const s = sentence(rng.pick(level.sentences))
      const wrong = rng.sample(x.mistakes(s), 2).map((m) => m.words)
      return { sentence: s.id, options: rng.shuffle([s.accept[0]!, ...wrong]) }
    },
    answer(d) {
      const s = sentence(d.sentence)
      return {
        kind: 'choice',
        count: d.options.length,
        correct: d.options.findIndex((o) => x.isAccepted(s, o.join(' '))),
      }
    },
    bugs(d) {
      const s = sentence(d.sentence)
      const mistakes = x.mistakes(s)
      const out: BugDef[] = []
      d.options.forEach((o, index) => {
        const m = mistakes.find((y) => asChecked(y.words.join(' ')) === asChecked(o.join(' ')))
        if (m) out.push({ tag: m.tag, answer: { kind: 'choice', index } })
      })
      return out
    },
    render(d, t) {
      const s = sentence(d.sentence)
      return {
        ...t.say(`${P}.prompt.choose`, { german: s.german }),
        input: {
          kind: 'choice',
          options: d.options.map((o) => inLanguage(NL, asSentence(o, s.dutch.slice(-1)))),
        },
      }
    },
    hints: (d, t) => x.hints(sentence(d.sentence), t),
    feedback: (tag, d, t) => x.feedback(tag, sentence(d.sentence), t),
    explain: (d, t) => x.explain(sentence(d.sentence), t),
    check(d, level) {
      const s = sentence(d.sentence)
      const problems: string[] = []
      if (!level.sentences.includes(s.id)) problems.push(`${s.id} is not asked at this level`)
      if (d.options.filter((o) => x.isAccepted(s, o.join(' '))).length !== 1)
        problems.push('not exactly one right option')
      if (new Set(d.options.map((o) => asChecked(o.join(' ')))).size !== d.options.length)
        problems.push('an option appears twice')
      return problems
    },
  })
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

export function buildGenerator<S extends Sentence>(
  cfg: PhraseConfig<S>,
  specs: readonly PhraseLevelSpec<S>[],
): GeneratorDef<PhraseData, BuildLevel> {
  const x = phrases(cfg)
  const { P, sentence } = x
  return defineGenerator<PhraseData, BuildLevel>({
    id: `${P}.build`,
    skill: P,
    levels: specs.map((spec) => ({
      b: spec.b,
      sentences: x.ids(spec),
      others: spec.others ?? 0,
      names: untranslated(spec.name),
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
      const bugs = x
        .mistakes(s)
        .filter((m) => layable(m.words, d.tiles))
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
    hints: (d, t) => x.hints(sentence(d.sentence), t),
    feedback: (tag, d, t) => x.feedback(tag, sentence(d.sentence), t),
    // The tiles show the sentence as laid, without commas.
    explain(d, t) {
      const s = sentence(d.sentence)
      return x.explain(
        s,
        t,
        cfg.built === 'written' ? s.dutch : asSentence(s.accept[0]!, s.dutch.slice(-1)),
      )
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

export function writeGenerator<S extends Sentence>(
  cfg: PhraseConfig<S>,
  specs: readonly PhraseLevelSpec<S>[],
): GeneratorDef<WriteData, WriteLevel> {
  const x = phrases(cfg)
  const { P, sentence } = x
  return defineGenerator<WriteData, WriteLevel>({
    id: `${P}.write`,
    skill: P,
    levels: specs.map((spec) => ({
      b: spec.b,
      sentences: x.ids(spec),
      names: untranslated(spec.name),
    })),
    generate: (level, rng) => ({ sentence: rng.pick(level.sentences) }),
    answer: (d) => ({ kind: 'text', accept: x.typed(sentence(d.sentence)) }),
    bugs(d): readonly BugDef[] {
      const s = sentence(d.sentence)
      const bugs = x.mistakes(s).map((m) => ({ tag: m.tag, answer: text(m.words.join(' ')) }))
      return distinctTextBugs(bugs, x.typed(s))
    },
    render(d, t) {
      const s = sentence(d.sentence)
      return {
        ...t.say(`${P}.prompt.write`, { german: s.german }),
        input: { kind: 'text', lang: NL },
      }
    },
    hints: (d, t) => x.hints(sentence(d.sentence), t),
    feedback: (tag, d, t) => x.feedback(tag, sentence(d.sentence), t),
    explain: (d, t) => x.explain(sentence(d.sentence), t),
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
