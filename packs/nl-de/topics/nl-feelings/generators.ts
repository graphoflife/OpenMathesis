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
 *
 * The picture cards and the phrases are built by ../../src/vocab.ts (the phrase mistakes are
 * this topic's rules); the words items stay here: feelings are adjectives, asked bare and with a
 * noun (*een blije vrouw*), and their false friends have a German meaning each.
 */
import {
  deckGenerator,
  defineGenerator,
  untranslated,
  type BugDef,
  type LevelDef,
} from '@openmathesis/pack-sdk'
import {
  byId,
  distinctTextBugs,
  germanMain,
  markDutch,
  NL,
  shortVowel,
  text,
} from '../../src/dutch.ts'
import {
  buildGenerator,
  chooseCardGenerator,
  chooseGenerator,
  germanWordIn,
  length,
  moveWord,
  replaceAt,
  writeGenerator,
  type Mistake,
  type PhraseConfig,
} from '../../src/vocab.ts'
import { DECK } from './deck.ts'
import { SENTENCES, type Sentence, type SentenceGroup } from './sentences.ts'
import {
  FALSE_FRIENDS,
  FEEL_WORDS,
  NEAR_MEANING,
  PHRASES,
  phraseAnswer,
  takesE,
  type AttributivePhrase,
  type FeelWord,
} from './words.ts'

const W = 'nl.feelings.words'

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

const feelWord = (id: string) => byId(FEEL_WORDS, id)
const phraseById = (id: string) => byId(PHRASES, id)
const ids = (pred: (w: FeelWord) => boolean) => FEEL_WORDS.filter(pred).map((w) => w.id)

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
  return distinctTextBugs(bugs, accepted(w))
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
  return distinctTextBugs(bugs, phraseAccepted(p))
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
  factOrder: (level) => level.phrases?.map((p) => `phrase.${p}`) ?? level.words!,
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
function typed(s: Sentence): string[] {
  const conj = s.clause?.conj ?? s.want?.conj
  const comma = (a: readonly string[]) =>
    conj === undefined
      ? []
      : [[...a.slice(0, conj - 1), `${a[conj - 1]!},`, ...a.slice(conj)].join(' ')]
  return [s.dutch, ...s.accept.flatMap((a) => [a.join(' '), ...comma(a)]), ...(s.typed ?? [])]
}

/** The phrase mistakes of section 6, each by its rule. */
function mistakes(s: Sentence): Mistake[] {
  const base = s.accept[0]!
  const lower = base.map((w) => w.toLowerCase())
  const at = (i: number, word: string) => replaceAt(base, i, word)
  // The German word in place of its Dutch one: a preposition is `preposition`.
  const out: Mistake[] = [
    germanWordIn(s, s.germanWord.replaces === s.preposition?.index ? 'preposition' : 'german-word'),
  ]
  // omdat, dat, als: the finite verb right after the subject, or right after the conjunction.
  if (s.clause) {
    const { conj, subject, finite, perfect } = s.clause
    out.push({
      tag: perfect ? 'perfect-order' : 'verb-position',
      words: moveWord(base, finite, conj + 1 + subject),
    })
    out.push({ tag: 'verb-position', words: moveWord(base, finite, conj + 1) })
    if (s.datOmdat)
      out.push({ tag: 'dat-omdat', words: at(conj, lower[conj] === 'dat' ? 'omdat' : 'dat') })
  }
  // want: the verb moved to the end as after omdat, when something follows it.
  if (s.want) {
    const finite = s.want.conj + 1 + s.want.subject
    if (finite < base.length - 1)
      out.push({ tag: 'want-verb-final', words: moveWord(base, finite, base.length - 1) })
  }
  // The reflexive pronoun left out.
  if (s.reflexive !== undefined)
    out.push({ tag: 'reflexive-missing', words: base.filter((_, j) => j !== s.reflexive) })
  // Angst haben: heb bang, ben angst.
  const bang = lower.indexOf('bang')
  if (bang > 0 && lower[bang - 1] === 'ben') {
    out.push({ tag: 'angst', words: at(bang - 1, 'heb') })
    out.push({ tag: 'angst', words: at(bang, 'angst') })
  }
  // Mir ist kalt: ik ben koud, mij is koud.
  if (lower[1] === 'heb' && lower[2] === 'het' && base.length === 4) {
    out.push({ tag: 'kalt', words: ['Ik', 'ben', base[3]!] })
    out.push({ tag: 'kalt', words: ['Mij', 'is', base[3]!] })
  }
  // A state with the other verb: ik ben honger, ik heb moe.
  if (base.length === 3 && lower[0] === 'ik' && (lower[1] === 'ben' || lower[1] === 'heb'))
    out.push({ tag: 'honger', words: at(1, lower[1] === 'ben' ? 'heb' : 'ben') })
  // German or German-like prepositions.
  for (const wrong of s.preposition?.wrong ?? [])
    out.push({ tag: 'preposition', words: at(s.preposition!.index, wrong) })
  return out
}

const SENTENCE_CONFIG: PhraseConfig<Sentence> = {
  topic: 'nl.feelings',
  sentences: SENTENCES,
  mistakes,
  typed,
}

const inGroups =
  (...groups: SentenceGroup[]) =>
  (s: Sentence) =>
    groups.includes(s.group)

export const generators = [
  deckGenerator(DECK),
  chooseCardGenerator({
    topic: 'nl.feelings',
    words: FEEL_WORDS,
    name: (w) => w.dutch,
    first: (w) => w.dutch.replace(/^de /, '').slice(0, 1),
    near: { pairs: NEAR_MEANING },
    names: [
      'Drei Gefühle, verschiedene Gruppen',
      'Vier Gefühle aus einer Gruppe',
      'Ähnliche Gefühle',
    ],
  }),
  wordsGenerator,
  falseFriendGenerator,
  chooseGenerator(SENTENCE_CONFIG, [
    {
      b: -1.2,
      when: (s) => s.group === 'state' && length(s) <= 4,
      name: 'Kurze Sätze: Auswählen',
    },
    { b: -0.6, when: (s) => s.preposition !== undefined, name: 'Mit Präposition: Auswählen' },
    {
      b: 0,
      when: inGroups('omdat', 'dat-als', 'want', 'perfect'),
      name: 'Weil, dass, wenn, denn: Auswählen',
    },
  ]),
  buildGenerator(SENTENCE_CONFIG, [
    { b: -0.9, when: inGroups('state'), others: 0, name: 'Gefühle sagen, ein falsches Wort' },
    { b: -0.2, when: inGroups('omdat'), others: 1, name: 'Mit omdat, zwei falsche Wörter' },
    { b: 0.4, when: inGroups('dat-als'), others: 1, name: 'Mit dat und als, zwei falsche Wörter' },
    {
      b: 1.0,
      when: inGroups('want', 'perfect', 'mixed'),
      others: 2,
      name: 'want, Perfekt und Charakter, drei falsche Wörter',
    },
  ]),
  writeGenerator(SENTENCE_CONFIG, [
    { b: 0.2, when: (s) => length(s) <= 3, name: 'Kurze Sätze schreiben' },
    {
      b: 0.8,
      when: (s) => length(s) >= 4 && length(s) <= 5,
      name: 'Sätze mit vier oder fünf Wörtern schreiben',
    },
    { b: 1.3, when: (s) => length(s) >= 6, name: 'Längere Sätze schreiben' },
  ]),
]
