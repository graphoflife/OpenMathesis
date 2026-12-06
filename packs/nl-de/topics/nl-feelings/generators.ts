/**
 * Generators of nl.feelings (theory.md sections 4 and 7):
 * - nl.feelings.cards.cards: the deck's picture cards (`deckGenerator`): faces, *lachen*, *de traan*.
 * - nl.feelings.cards.choose: a face and three or four Dutch words (`choice`). Level 1 the wrong
 *   words come from another group, level 2 from the same group (`same-group`), level 3 one of them
 *   is close in meaning (`near-meaning`: *teleurgesteld* and *verdrietig*).
 * - nl.feelings.words.translate: "Schreib auf Niederländisch: «müde»", typed (`text`), every word
 *   its own fact. Level 1 the feelings with a face, level 2 the other feelings, level 3 an article,
 *   an adjective and a noun (*een blije vrouw*, *een blij kind*), level 4 the character words.
 * - nl.feelings.words.false-friends: what a false friend means (`choice`): *brutaal* is frech, not
 *   brutal. Level 1 two meanings, level 2 three, level 3 four.
 * - nl.feelings.phrases.choose: a German sentence and three Dutch ones (`choice`), the wrong ones
 *   made by the rules of section 6. Level 1 short frames, level 2 frames with a preposition, level
 *   3 sentences with *omdat*, *dat*, *als* and *want*.
 * - nl.feelings.phrases.build: the German sentence built in Dutch from tiles (`tiles`). Level 1 the
 *   frames (*Ik heb het koud*) with the German word as the only distractor, level 2 *omdat*, level
 *   3 *dat* and *als*, level 4 *want*, the perfect after *omdat* and the character sentences, with
 *   two more distractors.
 * - nl.feelings.phrases.write: the same sentences typed (`text`): three words, four or five, then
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
  FALSE_FRIENDS,
  FEEL_WORDS,
  feelWord,
  germanMain,
  markDutch,
  NEAR_MEANING,
  NL,
  PHRASES,
  phraseAnswer,
  phraseById,
  PICTURED,
  takesE,
  type AttributivePhrase,
  type FeelWord,
} from './words.ts'

const C = 'nl.feelings.cards'
const W = 'nl.feelings.words'
const P = 'nl.feelings.phrases'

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

const sameGroup = (w: FeelWord) => PICTURED.filter((x) => x.group === w.group && x.id !== w.id)

/** The near-meaning partner of a pictured word, if it has one. */
const partner = (id: string) => {
  const pair = NEAR_MEANING.find((p) => p.includes(id))
  return pair ? (pair[0] === id ? pair[1] : pair[0]) : undefined
}

export const chooseCardGenerator = defineGenerator<ChooseCardData, ChooseCardLevel>({
  id: `${C}.choose`,
  skill: C,
  levels: [
    {
      b: -1.2,
      mode: 'other',
      options: 3,
      names: untranslated('Drei Gefühle, verschiedene Gruppen'),
    },
    { b: -0.3, mode: 'same', options: 4, names: untranslated('Vier Gefühle aus einer Gruppe') },
    { b: 0.6, mode: 'near', options: 4, names: untranslated('Ähnliche Gefühle') },
  ],
  generate(level, rng) {
    if (level.mode === 'near') {
      const asked = feelWord(
        rng.pick(PICTURED.filter((w) => partner(w.id) !== undefined).map((w) => w.id)),
      )
      const near = feelWord(partner(asked.id)!)
      const rest = rng.sample(
        sameGroup(asked).filter((x) => x.id !== near.id),
        level.options - 2,
      )
      return { word: asked.id, options: rng.shuffle([asked, near, ...rest]).map((w) => w.id) }
    }
    const asked = rng.pick(PICTURED)
    const wrong =
      level.mode === 'other'
        ? rng.sample(
            PICTURED.filter((x) => x.group !== asked.group),
            level.options - 1,
          )
        : rng.sample(sameGroup(asked), level.options - 1)
    return { word: asked.id, options: rng.shuffle([asked, ...wrong]).map((w) => w.id) }
  },
  fact: (d) => cardId(d.word),
  answer: (d) => ({ kind: 'choice', count: d.options.length, correct: d.options.indexOf(d.word) }),
  bugs(d) {
    const asked = feelWord(d.word)
    const out: BugDef[] = []
    d.options.forEach((id, index) => {
      if (id === d.word) return
      if (id === partner(asked.id))
        out.push({ tag: `${C}.near-meaning`, answer: { kind: 'choice', index } })
      else if (feelWord(id).group === asked.group)
        out.push({ tag: `${C}.same-group`, answer: { kind: 'choice', index } })
    })
    return out
  },
  render(d, t) {
    const w = feelWord(d.word)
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
      input: { kind: 'choice', options: d.options.map((id) => inLanguage(NL, feelWord(id).dutch)) },
    }
  },
  hints(d, t) {
    const w = feelWord(d.word)
    return [
      t.say(`${C}.hint.german`, { german: germanMain(w) }),
      t.say(`${C}.hint.first`, { first: t.foreign(NL, w.dutch.replace(/^de /, '').slice(0, 1)) }),
    ]
  },
  feedback(tag, d, t) {
    const w = feelWord(d.word)
    const args = { dutch: t.foreign(NL, w.dutch), german: germanMain(w) }
    if (tag === `${C}.same-group`) return t.say(`${C}.feedback.same-group`, args)
    if (tag === `${C}.near-meaning`) {
      const near = feelWord(partner(w.id)!)
      return t.say(`${C}.feedback.near-meaning`, {
        ...args,
        other: t.foreign(NL, near.dutch),
        otherGerman: germanMain(near),
      })
    }
    return undefined
  },
  explain(d, t) {
    const w = feelWord(d.word)
    return [
      t.say(`${C}.step.answer`, { dutch: t.foreign(NL, w.dutch), german: germanMain(w) }),
      t.say(`${C}.step.fact`, { fact: markDutch(w.fact) }),
    ]
  },
  check(d, level) {
    const problems: string[] = []
    const w = feelWord(d.word)
    if (!w.picture) problems.push(`${d.word} has no picture`)
    if (d.options.length !== level.options) problems.push(`${d.options.length} options`)
    if (new Set(d.options).size !== d.options.length) problems.push('an option appears twice')
    if (!d.options.includes(d.word)) problems.push('the asked word is not an option')
    const others = d.options.filter((id) => id !== d.word).map(feelWord)
    if (level.mode === 'other' && others.some((x) => x.group === w.group))
      problems.push('a wrong word from the same group')
    if (level.mode === 'same' && others.some((x) => x.group !== w.group))
      problems.push('a wrong word from another group')
    if (level.mode === 'near' && !d.options.includes(partner(w.id) ?? ''))
      problems.push('the near-meaning word is missing')
    return problems
  },
})

// Words ------------------------------------------------------------------------------

export interface WordData {
  /** A word id, or a phrase id at the phrase level. */
  readonly word?: string
  readonly phrase?: string
}

interface WordLevel extends LevelDef {
  readonly words?: readonly string[]
  readonly phrases?: readonly string[]
}

const ids = (pred: (w: FeelWord) => boolean) => FEEL_WORDS.filter(pred).map((w) => w.id)

/** The first doubled vowel written single (*boos* → *bos*), or undefined. */
export function shortVowel(word: string): string | undefined {
  const short = word.replace(/aa|ee|oo|uu/, (m) => m[0]!)
  return short === word ? undefined : short
}

const accepted = (w: FeelWord) => [w.dutch, ...(w.also ?? [])]
const phraseAccepted = (p: AttributivePhrase) => [phraseAnswer(p), ...(p.also ?? [])]

/** The mistakes of section 6 for a word, each by its rule. */
export function wordBugs(w: FeelWord): BugDef[] {
  const short = shortVowel(w.dutch)
  const bugs: BugDef[] = [
    ...(w.spelling ?? []).map((s) => ({ tag: `${W}.german-spelling`, answer: text(s) })),
    ...(short ? [{ tag: `${W}.vowel-length`, answer: text(short) }] : []),
    { tag: `${W}.german-word`, answer: text(germanMain(w)) },
  ]
  return uniqueTexts(bugs, accepted(w))
}

/** The adjective with *-e* without the doubled consonant (*domme* → *dome*), or undefined. */
const undoubled = (p: AttributivePhrase) =>
  /([bdfgklmnprst])\1e$/.test(p.inflected) ? p.inflected.replace(/(.)\1e$/, '$1e') : undefined

/** The adjective with *-e* without the s/z or f/v shift (*boze* → *bose*), or undefined. */
const unshifted = (p: AttributivePhrase) =>
  /[sf]$/.test(p.adj) && /[zv]e$/.test(p.inflected) ? `${p.adj}e` : undefined

/** The mistakes of section 6 for a noun phrase, each by its rule. */
export function phraseBugs(p: AttributivePhrase): BugDef[] {
  const say = (adj: string) => text(`${p.det} ${adj} ${p.noun}`)
  const noDoubling = undoubled(p)
  const sz = unshifted(p)
  const bugs: BugDef[] = takesE(p)
    ? [
        ...(noDoubling ? [{ tag: `${W}.no-doubling`, answer: say(noDoubling) }] : []),
        ...(sz ? [{ tag: `${W}.s-z`, answer: say(sz) }] : []),
      ]
    : [{ tag: `${W}.het-ending`, answer: say(p.inflected) }]
  return uniqueTexts(bugs, phraseAccepted(p))
}

export const wordsGenerator = defineGenerator<WordData, WordLevel>({
  id: `${W}.translate`,
  skill: W,
  levels: [
    {
      b: -1.2,
      words: ids((w) => w.kind === 'feeling' && w.picture !== undefined),
      names: untranslated('Gefühle mit Gesicht'),
    },
    {
      b: -0.5,
      words: ids((w) => w.kind === 'feeling' && w.picture === undefined),
      names: untranslated('Weitere Gefühle'),
    },
    {
      b: 0.3,
      phrases: PHRASES.map((p) => p.id),
      names: untranslated('Mit Nomen: een blije vrouw'),
    },
    {
      b: 0.9,
      words: ids((w) => w.kind === 'character'),
      names: untranslated('Charakter'),
    },
  ],
  generate: (level, rng) =>
    level.phrases ? { phrase: rng.pick(level.phrases) } : { word: rng.pick(level.words!) },
  fact: (d) => (d.phrase ? `phrase.${d.phrase}` : d.word!),
  answer(d) {
    if (d.phrase) return { kind: 'text', accept: phraseAccepted(phraseById(d.phrase)) }
    return { kind: 'text', accept: accepted(feelWord(d.word!)) }
  },
  bugs: (d) => (d.phrase ? phraseBugs(phraseById(d.phrase)) : wordBugs(feelWord(d.word!))),
  render(d, t) {
    if (d.phrase)
      return {
        ...t.say(`${W}.prompt`, { german: phraseById(d.phrase).german }),
        input: { kind: 'text', lang: NL },
      }
    const w = feelWord(d.word!)
    return {
      ...t.say(`${W}.prompt`, { german: w.german }),
      ...(w.picture
        ? { scenes: [{ type: 'picture', pictures: [{ picture: w.picture }], label: w.german }] }
        : {}),
      input: { kind: 'text', lang: NL },
    }
  },
  hints(d, t) {
    if (d.phrase) {
      const p = phraseById(d.phrase)
      return [
        t.say(`${W}.hint.phrase-adj`, { adj: t.foreign(NL, p.adj) }),
        takesE(p)
          ? t.say(`${W}.hint.phrase-e`, { noun: t.foreign(NL, `${p.nounArticle} ${p.noun}`) })
          : t.say(`${W}.hint.phrase-het`, { noun: t.foreign(NL, `het ${p.noun}`) }),
      ]
    }
    const w = feelWord(d.word!)
    return [
      w.lookAlike
        ? t.say(`${W}.hint.related`, { german: germanMain(w) })
        : t.say(`${W}.hint.new`, { first: t.foreign(NL, w.dutch.slice(0, 1)) }),
      t.say(`${W}.hint.letters`, { count: w.dutch.length }),
    ]
  },
  feedback(tag, d, t) {
    const key = tag.slice(W.length + 1)
    if (d.phrase) {
      const p = phraseById(d.phrase)
      const args = {
        adj: t.foreign(NL, p.adj),
        inflected: t.foreign(NL, p.inflected),
        answer: t.foreign(NL, phraseAnswer(p)),
      }
      if (['no-doubling', 's-z', 'het-ending'].includes(key))
        return t.say(`${W}.feedback.${key}`, args)
      return undefined
    }
    if (['german-word', 'german-spelling', 'vowel-length'].includes(key))
      return t.say(`${W}.feedback.${key}`)
    return undefined
  },
  explain(d, t) {
    if (d.phrase) {
      const p = phraseById(d.phrase)
      const args = {
        adj: t.foreign(NL, p.adj),
        inflected: t.foreign(NL, p.inflected),
        noun: t.foreign(NL, `${p.nounArticle} ${p.noun}`),
        det: t.foreign(NL, p.det),
      }
      return [
        t.say(takesE(p) ? `${W}.step.phrase-e` : `${W}.step.phrase-het`, args),
        ...(takesE(p) && undoubled(p) ? [t.say(`${W}.step.doubling`, args)] : []),
        ...(takesE(p) && unshifted(p) ? [t.say(`${W}.step.shift`, args)] : []),
        t.say(`${W}.step.answer`, { german: p.german, dutch: t.foreign(NL, phraseAnswer(p)) }),
      ]
    }
    const w = feelWord(d.word!)
    return [
      t.say(`${W}.step.fact`, { fact: markDutch(w.fact) }),
      t.say(`${W}.step.answer`, { german: w.german, dutch: t.foreign(NL, w.dutch) }),
    ]
  },
  check(d, level) {
    if (d.phrase)
      return level.phrases?.includes(d.phrase) ? [] : [`${d.phrase} is not asked at this level`]
    return d.word && level.words?.includes(d.word) ? [] : [`${d.word} is not asked at this level`]
  },
})

export interface FalseFriendData {
  readonly word: string
  /** The German meanings in display order: the right one, the look-alike's and others. */
  readonly options: readonly string[]
}

interface FalseFriendLevel extends LevelDef {
  readonly options: number
}

const falseFriend = (word: string) => {
  const f = FALSE_FRIENDS.find((x) => x.word === word)
  if (!f) throw new Error(`unknown false friend ${word}`)
  return f
}

export const falseFriendGenerator = defineGenerator<FalseFriendData, FalseFriendLevel>({
  id: `${W}.false-friends`,
  skill: W,
  levels: [
    { b: -0.6, options: 2, names: untranslated('Falsche Freunde: zwei Bedeutungen') },
    { b: 0.1, options: 3, names: untranslated('Falsche Freunde: drei Bedeutungen') },
    { b: 0.7, options: 4, names: untranslated('Falsche Freunde: vier Bedeutungen') },
  ],
  generate(level, rng) {
    const f = rng.pick(FALSE_FRIENDS)
    const others = rng.sample(
      FALSE_FRIENDS.filter((x) => x.word !== f.word && x.right !== f.wrong).map((x) => x.right),
      level.options - 2,
    )
    return { word: f.word, options: rng.shuffle([f.right, f.wrong, ...others]) }
  },
  fact: (d) => `false-friend.${d.word}`,
  answer: (d) => ({
    kind: 'choice',
    count: d.options.length,
    correct: d.options.indexOf(falseFriend(d.word).right),
  }),
  bugs: (d) => [
    {
      tag: `${W}.false-friend`,
      answer: { kind: 'choice', index: d.options.indexOf(falseFriend(d.word).wrong) },
    },
  ],
  render(d, t) {
    return {
      ...t.say(`${W}.prompt.false-friend`, { word: t.foreign(NL, d.word) }),
      input: { kind: 'choice', options: d.options },
    }
  },
  hints(d, t) {
    const f = falseFriend(d.word)
    return [
      t.say(`${W}.hint.false-friend`),
      t.say(`${W}.hint.example`, { example: t.foreign(NL, f.example) }),
    ]
  },
  feedback(tag, d, t) {
    if (tag !== `${W}.false-friend`) return undefined
    const f = falseFriend(d.word)
    return t.say(`${W}.feedback.false-friend`, {
      word: t.foreign(NL, f.word),
      right: f.right,
      note: markDutch(f.note),
    })
  },
  explain(d, t) {
    const f = falseFriend(d.word)
    return [
      t.say(`${W}.step.false-friend`, { word: t.foreign(NL, f.word), right: f.right }),
      t.say(`${W}.step.fact`, { fact: markDutch(f.note) }),
    ]
  },
  check(d, level) {
    const problems: string[] = []
    const f = falseFriend(d.word)
    if (d.options.length !== level.options) problems.push(`${d.options.length} options`)
    if (new Set(d.options).size !== d.options.length) problems.push('an option appears twice')
    if (!d.options.includes(f.right) || !d.options.includes(f.wrong))
      problems.push('the meaning or the false friend is missing')
    return problems
  },
})

// Phrases ----------------------------------------------------------------------------

/** All accepted typed forms of a sentence, with a comma before *omdat*, *dat*, *als* or *want*. */
const typedAccept = (s: Sentence) => {
  const conj = s.clause?.conj ?? s.want?.conj
  const comma = (a: readonly string[]) =>
    conj === undefined
      ? []
      : [[...a.slice(0, conj - 1), `${a[conj - 1]!},`, ...a.slice(conj)].join(' ')]
  return [s.dutch, ...s.accept.flatMap((a) => [a.join(' '), ...comma(a)]), ...(s.typed ?? [])]
}

/** The word lists of section 6's phrase mistakes, each by its rule (before filtering). */
export function phraseMistakes(s: Sentence): { tag: string; words: string[] }[] {
  const base = s.accept[0]!
  const lower = base.map((w) => w.toLowerCase())
  const out: { tag: string; words: string[] }[] = []
  const at = (i: number, word: string) => base.map((w, j) => (j === i ? word : w))
  /** The word at `from` moved to just before index `to` of the sentence without it. */
  const move = (from: number, to: number) => {
    const rest = base.filter((_, j) => j !== from)
    return [...rest.slice(0, to), base[from]!, ...rest.slice(to)]
  }
  // The German word in place of its Dutch one: a preposition is `preposition`.
  out.push({
    tag: s.germanWord.replaces === s.preposition?.index ? `${P}.preposition` : `${P}.german-word`,
    words: at(s.germanWord.replaces, s.germanWord.word),
  })
  // omdat, dat, als: the finite verb right after the subject, or right after the conjunction.
  if (s.clause) {
    const { conj, subject, finite, perfect } = s.clause
    out.push({
      tag: perfect ? `${P}.perfect-order` : `${P}.verb-position`,
      words: move(finite, conj + 1 + subject),
    })
    out.push({ tag: `${P}.verb-position`, words: move(finite, conj + 1) })
    if (s.datOmdat)
      out.push({ tag: `${P}.dat-omdat`, words: at(conj, lower[conj] === 'dat' ? 'omdat' : 'dat') })
  }
  // want: the verb moved to the end as after omdat, when something follows it.
  if (s.want) {
    const finite = s.want.conj + 1 + s.want.subject
    if (finite < base.length - 1)
      out.push({ tag: `${P}.want-verb-final`, words: move(finite, base.length - 1) })
  }
  // The reflexive pronoun left out.
  if (s.reflexive !== undefined)
    out.push({ tag: `${P}.reflexive-missing`, words: base.filter((_, j) => j !== s.reflexive) })
  // Angst haben: heb bang, ben angst.
  const bang = lower.indexOf('bang')
  if (bang > 0 && lower[bang - 1] === 'ben') {
    out.push({ tag: `${P}.angst`, words: at(bang - 1, 'heb') })
    out.push({ tag: `${P}.angst`, words: at(bang, 'angst') })
  }
  // Mir ist kalt: ik ben koud, mij is koud.
  if (lower[1] === 'heb' && lower[2] === 'het' && base.length === 4) {
    out.push({ tag: `${P}.kalt`, words: ['Ik', 'ben', base[3]!] })
    out.push({ tag: `${P}.kalt`, words: ['Mij', 'is', base[3]!] })
  }
  // A state with the other verb: ik ben honger, ik heb moe.
  if (base.length === 3 && lower[0] === 'ik' && (lower[1] === 'ben' || lower[1] === 'heb'))
    out.push({ tag: `${P}.honger`, words: at(1, lower[1] === 'ben' ? 'heb' : 'ben') })
  // German or German-like prepositions.
  for (const wrong of s.preposition?.wrong ?? [])
    out.push({ tag: `${P}.preposition`, words: at(s.preposition!.index, wrong) })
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
  'german-word',
  'verb-position',
  'perfect-order',
  'want-verb-final',
  'reflexive-missing',
  'angst',
  'kalt',
  'honger',
  'preposition',
  'dat-omdat',
]

function phraseFeedback(tag: string, s: Sentence, t: Toolkit) {
  const key = tag.slice(P.length + 1)
  if (!PHRASE_TAGS.includes(key)) return undefined
  return key === 'german-word'
    ? t.say(`${P}.feedback.german-word`, { word: s.germanWord.word })
    : t.say(`${P}.feedback.${key}`)
}

/** The note and the answer; tiles show the sentence as laid, without commas. */
function phraseExplain(s: Sentence, t: Toolkit, tiles = false) {
  const dutch = tiles ? punctuated(s, s.accept[0]!) : s.dutch
  return [
    t.say(`${P}.step.note`, { note: markDutch(s.note) }),
    t.say(`${P}.step.answer`, { german: s.german, dutch: t.foreign(NL, dutch) }),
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
      sentences: sentenceIds((s) => choosable(s) && s.group === 'state' && length(s) <= 4),
      names: untranslated('Kurze Sätze: Auswählen'),
    },
    {
      b: -0.6,
      sentences: sentenceIds((s) => choosable(s) && s.preposition !== undefined),
      names: untranslated('Mit Präposition: Auswählen'),
    },
    {
      b: 0,
      sentences: sentenceIds(
        (s) => choosable(s) && inGroups('omdat', 'dat-als', 'want', 'perfect')(s),
      ),
      names: untranslated('Weil, dass, wenn, denn: Auswählen'),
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
      b: -0.9,
      sentences: sentenceIds(inGroups('state')),
      others: 0,
      names: untranslated('Gefühle sagen, ein falsches Wort'),
    },
    {
      b: -0.2,
      sentences: sentenceIds(inGroups('omdat')),
      others: 1,
      names: untranslated('Mit omdat, zwei falsche Wörter'),
    },
    {
      b: 0.4,
      sentences: sentenceIds(inGroups('dat-als')),
      others: 1,
      names: untranslated('Mit dat und als, zwei falsche Wörter'),
    },
    {
      b: 1.0,
      sentences: sentenceIds(inGroups('want', 'perfect', 'mixed')),
      others: 2,
      names: untranslated('want, Perfekt und Charakter, drei falsche Wörter'),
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
  explain: (d, t) => phraseExplain(sentenceById(d.sentence), t, true),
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
      sentences: sentenceIds((s) => length(s) >= 4 && length(s) <= 5),
      names: untranslated('Sätze mit vier oder fünf Wörtern schreiben'),
    },
    {
      b: 1.3,
      sentences: sentenceIds((s) => length(s) >= 6),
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
  falseFriendGenerator,
  chooseGenerator,
  buildGenerator,
  writeGenerator,
]
