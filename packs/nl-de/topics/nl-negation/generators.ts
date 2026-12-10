/**
 * Generators of nl.negation (theory.md sections 4, 6 and 7):
 * - nl.negation.choice.basic: niet or geen in a gap (`choice`, two options).
 *   Level 1 clear cases (geen + noun without article, niet + verb); level 2
 *   adjectives, places and definite objects; level 3 nouns with een,
 *   professions and definite nouns that look like geen cases; level 4 typed:
 *   the positive sentence made negative (`text`).
 * - nl.negation.position.basic: where niet stands. Levels 1–3 a German
 *   sentence built from word tiles (`tiles`): niet at the end after the verb
 *   or object; before an adjective or place; then everything with time words
 *   and a fronted part, more distractors. Level 4 typed: add niet to a sentence.
 */
import type { AnswerValue } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  inLanguage,
  untranslated,
  type BugDef,
  type LevelDef,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  CHOICE_ITEMS,
  choiceItemById,
  GEEN,
  geenBeforeDefinite,
  negationOf,
  negative,
  POSITION_ITEMS,
  positionItemById,
  positionPositive,
  positionWords,
  positive,
  withWord,
  wrongPositions,
  type ChoiceItem,
} from './data.ts'
import { asSentence, capitalFirst as capitalized, NL } from '../../src/dutch.ts'

const C = 'nl.negation.choice'
const P = 'nl.negation.position'

const nl = (t: Toolkit, words: readonly string[] | string) =>
  t.foreign(NL, typeof words === 'string' ? words : words.join(' '))

// niet or geen ------------------------------------------------------------------------

export interface ChoiceData {
  readonly item: string
  readonly form: 'choice' | 'text'
  /** Choice only: niet and geen in display order. */
  readonly options?: readonly string[]
}

interface ChoiceLevel extends LevelDef {
  readonly items: readonly string[]
  readonly form: ChoiceData['form']
}

/** The tag of choosing the wrong word of the two. */
const wrongWordTag = (x: ChoiceItem) =>
  GEEN(x.kind)
    ? `${C}.niet-for-geen`
    : x.kind === 'definite'
      ? `${C}.geen-with-definite`
      : `${C}.geen-for-niet`

export const choiceGenerator = defineGenerator<ChoiceData, ChoiceLevel>({
  id: `${C}.basic`,
  skill: C,
  levels: [
    {
      b: -1.2,
      form: 'choice',
      items: [
        'tijd',
        'honger',
        'brood',
        'melk',
        'koffie',
        'kinderen',
        'zin',
        'frans',
        'werk',
        'regent',
      ],
      names: untranslated('Nomen ohne Artikel oder Verb'),
    },
    {
      b: -0.4,
      form: 'choice',
      items: [
        'moe',
        'groot',
        'ziek',
        'man',
        'boek',
        'appel',
        'anna',
        'bus',
        'utrecht',
        'duitsland',
        'school',
        'morgen-school',
      ],
      names: untranslated('Adjektive, Orte, bestimmte Nomen'),
    },
    {
      b: 0.4,
      form: 'choice',
      items: [
        'auto',
        'fiets',
        'huis',
        'hond',
        'leraar',
        'dokter',
        'er-melk',
        'mijn-fiets',
        'boek',
        'appel',
        'bus',
        'anna',
      ],
      names: untranslated('een, Berufe und Verwechslungen'),
    },
    {
      b: 1.2,
      form: 'text',
      items: CHOICE_ITEMS.filter((x) => x.typed !== false).map((x) => x.id),
      names: untranslated('Den Satz verneinen'),
    },
  ],
  generate(level, rng) {
    const item = rng.pick(level.items)
    if (level.form === 'text') return { item, form: 'text' }
    return { item, form: 'choice', options: rng.shuffle(['niet', 'geen']) }
  },
  answer(d) {
    const x = choiceItemById(d.item)
    if (d.form === 'text') return { kind: 'text', accept: [negative(x)] }
    return { kind: 'choice', count: 2, correct: d.options!.indexOf(negationOf(x)) }
  },
  bugs(d): readonly BugDef[] {
    const x = choiceItemById(d.item)
    if (d.form === 'choice') {
      const wrong = negationOf(x) === 'geen' ? 'niet' : 'geen'
      return [
        { tag: wrongWordTag(x), answer: { kind: 'choice', index: d.options!.indexOf(wrong) } },
      ]
    }
    const text = (tag: string, s: string): BugDef => ({
      tag: `${C}.${tag}`,
      answer: { kind: 'text', text: s },
    })
    const bugs: BugDef[] = []
    if (GEEN(x.kind)) {
      if (x.kind === 'een') {
        bugs.push(
          text('geen-een', withWord(x, 'geen een')),
          text('niet-een', withWord(x, 'niet een')),
        )
      }
      bugs.push(
        text('niet-for-geen', withWord(x, 'niet')),
        text('german-kein', withWord(x, x.kein!)),
      )
    } else if (x.kind === 'definite') {
      bugs.push(text('geen-with-definite', geenBeforeDefinite(x)))
    } else {
      bugs.push(text('geen-for-niet', withWord(x, 'geen')))
    }
    return distinctBugs({ kind: 'text', text: negative(x) }, bugs)
  },
  render(d, t) {
    const x = choiceItemById(d.item)
    if (d.form === 'text') {
      return {
        ...t.say(`${C}.prompt.text`, { sentence: nl(t, positive(x)) }),
        input: { kind: 'text', lang: NL },
      }
    }
    const gap: Said = {
      text: inLanguage(NL, withWord(x, '___')),
      spoken: inLanguage(NL, withWord(x, '…')),
    }
    return {
      ...t.say(`${C}.prompt.choice`, { gap }),
      input: { kind: 'choice', options: d.options!.map((o) => inLanguage(NL, o)) },
    }
  },
  hints(d, t) {
    const x = choiceItemById(d.item)
    return [
      t.say(`${C}.hint.test`, { geen: nl(t, 'geen'), niet: nl(t, 'niet') }),
      t.say(`${C}.hint.german`, {
        german: x.german,
        geen: nl(t, 'geen'),
        niet: nl(t, 'niet'),
      }),
    ]
  },
  feedback(tag, d, t) {
    const x = choiceItemById(d.item)
    const args = {
      geen: nl(t, 'geen'),
      niet: nl(t, 'niet'),
      een: nl(t, 'een'),
      noun: nl(t, x.after || x.before),
    }
    switch (tag) {
      case `${C}.niet-for-geen`:
        return t.say(`${C}.feedback.niet-for-geen`, args)
      case `${C}.geen-for-niet`:
        return t.say(`${C}.feedback.geen-for-niet`, args)
      case `${C}.geen-with-definite`:
        return t.say(`${C}.feedback.geen-with-definite`, args)
      case `${C}.geen-een`:
        return t.say(`${C}.feedback.geen-een`, args)
      case `${C}.niet-een`:
        return t.say(`${C}.feedback.niet-een`, args)
      case `${C}.german-kein`:
        return t.say(`${C}.feedback.german-kein`, { ...args, kein: x.kein ?? 'kein' })
      default:
        return undefined
    }
  },
  explain(d, t) {
    const x = choiceItemById(d.item)
    const args = {
      geen: nl(t, 'geen'),
      niet: nl(t, 'niet'),
      een: nl(t, 'een'),
      noun: nl(t, x.after || x.before),
      np: nl(t, x.np ?? x.after),
    }
    return [
      t.say(`${C}.step.${x.kind}`, args),
      t.say(`${C}.step.answer`, { german: x.german, dutch: nl(t, negative(x)) }),
    ]
  },
  check(d, level) {
    const problems: string[] = []
    if (!level.items.includes(d.item)) problems.push(`${d.item} is not asked at this level`)
    if (d.form !== level.form) problems.push(`form ${d.form}`)
    if (d.form === 'choice' && [...(d.options ?? [])].sort().join() !== 'geen,niet')
      problems.push('the options are not niet and geen')
    return problems
  },
})

// Where niet stands --------------------------------------------------------------------

export interface PositionData {
  readonly item: string
  readonly form: 'tiles' | 'text'
  /** Tiles only: the tiles in display order. */
  readonly tiles?: readonly string[]
}

interface PositionLevel extends LevelDef {
  readonly items: readonly string[]
  readonly form: PositionData['form']
  readonly distractors: number
}

const distractorsOf = (germanSubject: string) => ['nicht', 'geen', germanSubject]

export const positionGenerator = defineGenerator<PositionData, PositionLevel>({
  id: `${P}.basic`,
  skill: P,
  levels: [
    {
      b: -1.2,
      form: 'tiles',
      items: ['werk', 'hem', 'man', 'fiets', 'anna'],
      distractors: 1,
      names: untranslated('niet am Ende'),
    },
    {
      b: -0.4,
      form: 'tiles',
      items: ['moe-wij', 'moe-jij', 'duur', 'utrecht', 'school', 'thuis'],
      distractors: 2,
      names: untranslated('niet vor Adjektiv und Ort'),
    },
    {
      b: 0.4,
      form: 'tiles',
      items: POSITION_ITEMS.map((x) => x.id),
      distractors: 3,
      names: untranslated('Mit Zeitangabe, alle Fälle'),
    },
    {
      b: 1.2,
      form: 'text',
      items: POSITION_ITEMS.map((x) => x.id),
      distractors: 0,
      names: untranslated('niet selbst einsetzen'),
    },
  ],
  generate(level, rng) {
    const x = positionItemById(rng.pick(level.items))
    if (level.form === 'text') return { item: x.id, form: 'text' }
    return {
      item: x.id,
      form: 'tiles',
      tiles: rng.shuffle([
        ...capitalized(positionWords(x)),
        ...distractorsOf(x.germanSubject).slice(0, level.distractors),
      ]),
    }
  },
  answer(d) {
    const x = positionItemById(d.item)
    const orders = [positionWords(x), ...(x.alt ?? [])]
    if (d.form === 'text') return { kind: 'text', accept: orders.map((x) => asSentence(x)) }
    return { kind: 'tiles', tiles: d.tiles!, accept: [capitalized(orders[0]!), ...orders.slice(1)] }
  },
  bugs(d): readonly BugDef[] {
    const x = positionItemById(d.item)
    const value = (words: readonly string[]): AnswerValue =>
      d.form === 'text' ? { kind: 'text', text: asSentence(words) } : { kind: 'tiles', words }
    return distinctBugs(
      value(positionWords(x)),
      wrongPositions(x).map((b) => ({ tag: b.tag, answer: value(b.words) })),
    )
  },
  render(d, t) {
    const x = positionItemById(d.item)
    if (d.form === 'text') {
      return {
        ...t.say(`${P}.prompt.text`, {
          sentence: nl(t, asSentence(positionPositive(x))),
          niet: nl(t, 'niet'),
        }),
        input: { kind: 'text', lang: NL },
      }
    }
    return {
      ...t.say(`${P}.prompt.tiles`, { german: x.german }),
      input: { kind: 'tiles', tiles: d.tiles!, lang: NL },
    }
  },
  hints(d, t) {
    const x = positionItemById(d.item)
    const niet = nl(t, 'niet')
    const specific =
      x.kind === 'verb'
        ? t.say(`${P}.hint.verb`, { niet })
        : x.kind === 'object'
          ? t.say(`${P}.hint.object`, { niet, object: nl(t, x.mid) })
          : x.midIs === 'time'
            ? t.say(`${P}.hint.time`, { niet, time: nl(t, x.mid), part: nl(t, x.after) })
            : t.say(`${P}.hint.before`, { niet, part: nl(t, x.after) })
    return [t.say(`${P}.hint.what`, { niet }), specific]
  },
  feedback(tag, d, t) {
    const x = positionItemById(d.item)
    const niet = nl(t, 'niet')
    switch (tag) {
      case `${P}.niet-before-verb`:
        return t.say(`${P}.feedback.before-verb`, { niet, verb: nl(t, x.verb) })
      case `${P}.niet-after-place`:
        return t.say(`${P}.feedback.after-place`, { niet, example: nl(t, ['niet', ...x.after]) })
      case `${P}.niet-after-adjective`:
        return t.say(`${P}.feedback.after-adjective`, {
          niet,
          example: nl(t, ['niet', ...x.after]),
        })
      case `${P}.niet-before-object`:
        return t.say(`${P}.feedback.before-object`, { niet, object: nl(t, x.mid) })
      case `${P}.niet-before-time`:
        return t.say(`${P}.feedback.before-time`, { niet, time: nl(t, x.mid) })
      default:
        return undefined
    }
  },
  explain(d, t) {
    const x = positionItemById(d.item)
    const niet = nl(t, 'niet')
    const steps: Said[] = []
    if (x.kind === 'verb') steps.push(t.say(`${P}.step.verb`, { niet, verb: nl(t, x.verb) }))
    else if (x.kind === 'object')
      steps.push(t.say(`${P}.step.object`, { niet, object: nl(t, x.mid) }))
    else steps.push(t.say(`${P}.step.${x.kind}`, { niet, part: nl(t, x.after) }))
    if (x.midIs === 'time') steps.push(t.say(`${P}.step.time`, { niet, time: nl(t, x.mid) }))
    if (x.front) steps.push(t.say(`${P}.step.front`, { niet, front: nl(t, x.front) }))
    steps.push(
      t.say(`${P}.step.answer`, { german: x.german, dutch: nl(t, asSentence(positionWords(x))) }),
    )
    return steps
  },
  check(d, level) {
    const x = positionItemById(d.item)
    const problems: string[] = []
    if (!level.items.includes(x.id)) problems.push(`${x.id} is not asked at this level`)
    if (d.form !== level.form) problems.push(`form ${d.form}`)
    if (d.form === 'tiles') {
      const extra = d.tiles!.length - positionWords(x).length
      if (extra !== level.distractors) problems.push(`${extra} distractors`)
    }
    return problems
  },
})

export const generators = [choiceGenerator, positionGenerator]
