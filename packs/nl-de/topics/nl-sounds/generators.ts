/**
 * Generators of nl.sounds (theory.md sections 3 and 7):
 * - nl.sounds.letters.spell: the Dutch spelling of a word with ui, ij, ei,
 *   oe, eu or ou/au. Level 1: picture and German word, the word spoken (in
 *   the spoken prompt only), three spellings; level 2: German word, three
 *   spellings of the confusable ij/ei and ui/eu words; level 3: typed, the
 *   ui, oe and ou/au words (German bridges help); level 4: typed, all words.
 * - nl.sounds.length.spell: long or short vowel. Level 1: a minimal pair
 *   (man/maan), the word spoken, choose; level 2: a short word typed from
 *   its German gloss (spoken too); level 3: the plural typed (boom → bomen,
 *   man → mannen); level 4: plural or singular typed, mixed.
 * Wrong spellings are the note's mistakes (section 6), so a wrong choice or a
 * typed one carries its tag.
 */
import {
  defineGenerator,
  distinctBugs,
  inLanguage,
  untranslated,
  type BugDef,
  type LevelDef,
  type Scene,
} from '@openmathesis/pack-sdk'
import {
  family,
  GROUPS,
  LENGTH_WORDS,
  lengthWord,
  LETTER_WORDS,
  letterWord,
  otherLength,
  PAIRS,
  PLURALS,
  pluralWord,
  respell,
  sliced,
  VARIANTS,
  type Group,
} from './words.ts'
import { NL } from '../../src/dutch.ts'

const L = 'nl.sounds.letters'
const N = 'nl.sounds.length'

const picture = (name: string, label: string): Scene => ({
  type: 'picture',
  pictures: [{ picture: name }],
  label,
})

/** A German noun starts with a capital or an article ("Haus", "der Baum"): the prompt says "ohne Artikel". */
const isNoun = (german: string) => /^(der |die |das )?[A-ZÄÖÜ]/.test(german)

// Letters ----------------------------------------------------------------------------

export interface LettersData {
  readonly word: string
  /** The spellings to choose from (the right one among them); empty when typed. */
  readonly options: readonly string[]
  /** The word is spoken in the prompt (level 1). */
  readonly listen: boolean
}

interface LettersLevel extends LevelDef {
  readonly groups: readonly Group[]
  readonly pictures: boolean
  readonly typed: boolean
  readonly listen: boolean
}

const lettersWords = (level: LettersLevel) =>
  LETTER_WORDS.filter((x) => level.groups.includes(x.group) && (!level.pictures || x.picture))

/** Every spelling the generator asks for: no wrong spelling may equal one of them. */
const LETTER_ANSWERS = new Set(LETTER_WORDS.map((x) => x.word))

export const lettersGenerator = defineGenerator<LettersData, LettersLevel>({
  id: `${L}.spell`,
  skill: L,
  levels: [
    {
      b: -1.2,
      groups: GROUPS,
      pictures: true,
      typed: false,
      listen: true,
      names: untranslated('Bild und Wort: drei Schreibungen'),
    },
    {
      b: -0.4,
      groups: ['ij', 'ei', 'ui', 'eu'],
      pictures: false,
      typed: false,
      listen: false,
      names: untranslated('ij oder ei, ui oder eu: wählen'),
    },
    {
      b: 0.4,
      groups: ['ui', 'oe', 'ou', 'au'],
      pictures: false,
      typed: true,
      listen: false,
      names: untranslated('ui, oe, ou, au: schreiben'),
    },
    {
      b: 1.2,
      groups: GROUPS,
      pictures: false,
      typed: true,
      listen: false,
      names: untranslated('Alle Laute: schreiben'),
    },
  ],
  generate(level, rng) {
    const x = rng.pick(lettersWords(level))
    const options = level.typed
      ? []
      : rng.shuffle([x.word, ...VARIANTS[x.group].map((v) => respell(x, v.to))])
    return { word: x.word, options, listen: level.listen }
  },
  answer(d) {
    if (d.options.length === 0) return { kind: 'text', accept: [d.word] }
    return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(d.word) }
  },
  bugs(d): readonly BugDef[] {
    const x = letterWord(d.word)
    const bugs: BugDef[] = []
    for (const v of VARIANTS[x.group]) {
      if (!v.tag) continue
      const wrong = respell(x, v.to)
      const tag = `${L}.${v.tag}`
      if (d.options.length === 0) bugs.push({ tag, answer: { kind: 'text', text: wrong } })
      else bugs.push({ tag, answer: { kind: 'choice', index: d.options.indexOf(wrong) } })
    }
    return bugs
  },
  render(d, t) {
    const x = letterWord(d.word)
    const args = { german: x.german, dutch: t.foreign(NL, x.word) }
    if (d.options.length === 0)
      return {
        ...t.say(isNoun(x.german) ? `${L}.prompt.typed-noun` : `${L}.prompt.typed`, args),
        input: { kind: 'text', lang: NL },
      }
    return {
      ...t.say(d.listen ? `${L}.prompt.listen` : `${L}.prompt.choice`, args),
      ...(d.listen && x.picture ? { scenes: [picture(x.picture, x.german)] } : {}),
      input: { kind: 'choice', options: d.options.map((o) => inLanguage(NL, o)) },
    }
  },
  hints(d, t) {
    const x = letterWord(d.word)
    return [
      t.say(`${L}.hint.${family(x.group)}`),
      t.say(`${L}.hint.group`, { group: t.foreign(NL, x.group) }),
    ]
  },
  feedback(tag, d, t) {
    const x = letterWord(d.word)
    const key = `${L}.feedback.${tag.slice(L.length + 1)}`
    return t.has(key) ? t.say(key, { dutch: t.foreign(NL, x.word) }) : undefined
  },
  explain(d, t) {
    const x = letterWord(d.word)
    return [
      t.say(`${L}.step.${x.group}`),
      t.say(`${L}.step.answer`, { german: x.german, dutch: t.foreign(NL, x.word) }),
    ]
  },
  check(d, level) {
    const problems: string[] = []
    const x = letterWord(d.word)
    if (!level.groups.includes(x.group)) problems.push(`${x.group} is not asked at this level`)
    if (level.pictures && !x.picture) problems.push(`${d.word} has no picture`)
    if (level.typed !== (d.options.length === 0)) problems.push('wrong item form')
    if (!x.word.includes(x.group)) problems.push(`${d.word} has no ${x.group}`)
    for (const v of VARIANTS[x.group]) {
      const wrong = respell(x, v.to)
      if (LETTER_ANSWERS.has(wrong)) problems.push(`${wrong} is a word of the list`)
    }
    if (d.options.length > 0 && new Set(d.options).size !== d.options.length)
      problems.push('options repeat')
    return problems
  },
})

// Length -----------------------------------------------------------------------------

type LengthForm = 'pair' | 'word' | 'plural' | 'singular'

export interface LengthData {
  readonly form: LengthForm
  /** pair: the asked word of the pair; word: the word; plural/singular: the singular. */
  readonly word: string
  /** pair: the two words in display order. */
  readonly options: readonly string[]
}

interface LengthLevel extends LevelDef {
  readonly forms: readonly LengthForm[]
}

/** Every answer of the generator: a vowel-length bug that equals one is not tagged (theory.md 6). */
const LENGTH_ANSWERS = new Set([
  ...PAIRS.flatMap((x) => [x.short, x.long]),
  ...LENGTH_WORDS.map((x) => x.word),
  ...PLURALS.flatMap((x) => [x.singular, x.plural]),
])

function pairOf(word: string) {
  const pair = PAIRS.find((x) => x.short === word || x.long === word)
  if (!pair) throw new Error(`no pair for ${word}`)
  return pair
}

/** The asked word, its German gloss, whether its vowel is long, and the right answer. */
function lengthItem(d: LengthData) {
  switch (d.form) {
    case 'pair': {
      const pair = pairOf(d.word)
      const long = pair.long === d.word
      return { german: long ? pair.longGerman : pair.shortGerman, long, answer: d.word }
    }
    case 'word': {
      const x = lengthWord(d.word)
      return { german: x.german, long: x.long, answer: x.word }
    }
    case 'plural': {
      const x = pluralWord(d.word)
      return { german: x.germanPlural, long: x.long, answer: x.plural }
    }
    case 'singular': {
      const x = pluralWord(d.word)
      return { german: x.german, long: x.long, answer: x.singular }
    }
  }
}

export const lengthGenerator = defineGenerator<LengthData, LengthLevel>({
  id: `${N}.spell`,
  skill: N,
  levels: [
    { b: -1.2, forms: ['pair'], names: untranslated('Hörpaare: man oder maan?') },
    { b: -0.4, forms: ['word'], names: untranslated('Kurze Wörter schreiben') },
    { b: 0.4, forms: ['plural'], names: untranslated('Die Mehrzahl schreiben') },
    { b: 1.2, forms: ['plural', 'singular'], names: untranslated('Mehrzahl und Einzahl') },
  ],
  generate(level, rng) {
    const form = rng.pick(level.forms)
    switch (form) {
      case 'pair': {
        const pair = rng.pick(PAIRS)
        return {
          form,
          word: rng.chance(0.5) ? pair.long : pair.short,
          options: rng.shuffle([pair.short, pair.long]),
        }
      }
      case 'word':
        return { form, word: rng.pick(LENGTH_WORDS).word, options: [] }
      default:
        return { form, word: rng.pick(PLURALS).singular, options: [] }
    }
  },
  answer(d) {
    if (d.form === 'pair') return { kind: 'choice', count: 2, correct: d.options.indexOf(d.word) }
    if (d.form === 'plural') {
      const x = pluralWord(d.word)
      return { kind: 'text', accept: [x.plural, ...(x.also ?? [])] }
    }
    return { kind: 'text', accept: [lengthItem(d).answer] }
  },
  bugs(d): readonly BugDef[] {
    const item = lengthItem(d)
    const tagSingle = `${N}.vowel-single`
    const tagDouble = `${N}.vowel-double`
    if (d.form === 'pair') {
      // The other word of the pair: a short vowel for a long one, or the reverse.
      const other = d.options.find((o) => o !== d.word)!
      return [
        {
          tag: item.long ? tagSingle : tagDouble,
          answer: { kind: 'choice', index: d.options.indexOf(other) },
        },
      ]
    }
    const text = (tag: string, wrong: string | undefined): BugDef | undefined =>
      wrong === undefined ? undefined : { tag, answer: { kind: 'text', text: wrong } }
    const unlessAnswer = (tag: string, wrong: string | undefined) =>
      wrong !== undefined && !LENGTH_ANSWERS.has(wrong) ? text(tag, wrong) : undefined
    const right = { kind: 'text' as const, text: item.answer }
    if (d.form === 'word' || d.form === 'singular') {
      const wrong = otherLength(item.answer, item.long)
      return distinctBugs(right, [unlessAnswer(item.long ? tagSingle : tagDouble, wrong)])
    }
    // Plural: boom → boomen (double vowel kept), bommen (consonant doubled); man → manen.
    const x = pluralWord(d.word)
    const { singular, plural } = x
    if (x.long) {
      const end = singular.at(-1)!
      return distinctBugs(right, [
        text(`${N}.consonant-double`, plural.replace(`${end}en`, `${end}${end}en`)),
        text(tagDouble, `${singular}en`),
      ])
    }
    return distinctBugs(right, [text(`${N}.consonant-single`, `${singular}en`)])
  },
  render(d, t) {
    const item = lengthItem(d)
    switch (d.form) {
      case 'pair':
        return {
          ...t.say(`${N}.prompt.pair`, { german: item.german, dutch: t.foreign(NL, d.word) }),
          input: { kind: 'choice', options: d.options.map((o) => inLanguage(NL, o)) },
        }
      case 'word': {
        const x = lengthWord(d.word)
        return {
          ...t.say(isNoun(x.german) ? `${N}.prompt.word-noun` : `${N}.prompt.word`, {
            german: x.german,
            dutch: t.foreign(NL, x.word),
          }),
          ...(x.picture ? { scenes: [picture(x.picture, x.german)] } : {}),
          input: { kind: 'text', lang: NL },
        }
      }
      case 'plural': {
        const x = pluralWord(d.word)
        return {
          ...t.say(`${N}.prompt.plural`, {
            german: x.germanPlural,
            dutch: t.foreign(NL, x.singular),
          }),
          input: { kind: 'text', lang: NL },
        }
      }
      case 'singular': {
        const x = pluralWord(d.word)
        return {
          ...t.say(`${N}.prompt.singular`, { german: x.german, dutch: t.foreign(NL, x.plural) }),
          input: { kind: 'text', lang: NL },
        }
      }
    }
  },
  hints(d, t) {
    const item = lengthItem(d)
    const first = d.form === 'pair' || d.form === 'word' ? 'hint.listen' : 'hint.syllable'
    let second: string
    if (d.form === 'plural') second = item.long ? 'hint.open' : 'hint.double-consonant'
    else if (!item.long) second = 'hint.short'
    else second = /[aeiou]$/.test(item.answer) ? 'hint.final' : 'hint.long'
    return [t.say(`${N}.${first}`), t.say(`${N}.${second}`)]
  },
  feedback(tag, _d, t) {
    const key = `${N}.feedback.${tag.slice(N.length + 1)}`
    return t.has(key) ? t.say(key) : undefined
  },
  explain(d, t) {
    const item = lengthItem(d)
    const dutch = t.foreign(NL, item.answer)
    if (d.form === 'pair' || d.form === 'word') {
      const pair = d.form === 'pair' ? pairOf(d.word) : undefined
      return [
        t.say(
          !item.long
            ? `${N}.step.closed-short`
            : /[aeiou]$/.test(item.answer)
              ? `${N}.step.final-long`
              : `${N}.step.closed-long`,
          { dutch },
        ),
        ...(pair
          ? [
              t.say(`${N}.step.pair`, {
                short: t.foreign(NL, pair.short),
                shortGerman: pair.shortGerman,
                long: t.foreign(NL, pair.long),
                longGerman: pair.longGerman,
              }),
            ]
          : [t.say(`${N}.step.answer`, { german: item.german, dutch })]),
      ]
    }
    const x = pluralWord(d.word)
    const args = {
      singular: t.foreign(NL, x.singular),
      plural: t.foreign(NL, x.plural),
      sliced: t.foreign(NL, sliced(x)),
    }
    return [
      t.say(x.long ? `${N}.step.plural-long` : `${N}.step.plural-short`, args),
      t.say(
        d.form === 'plural'
          ? `${N}.step.plural`
          : x.long
            ? `${N}.step.singular-long`
            : `${N}.step.singular-short`,
        args,
      ),
    ]
  },
  check(d, level) {
    const problems: string[] = []
    if (!level.forms.includes(d.form)) problems.push(`${d.form} is not asked at this level`)
    if (d.form === 'pair' && (d.options.length !== 2 || !d.options.includes(d.word)))
      problems.push('the pair is not shown')
    if (d.form !== 'pair' && d.options.length > 0) problems.push('typed items have no options')
    return problems
  },
})

export const generators = [lettersGenerator, lengthGenerator]
