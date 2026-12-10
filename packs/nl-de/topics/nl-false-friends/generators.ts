/**
 * Generator of nl.false-friends (theory.md sections 3, 4, 6 and 7), one
 * review card per word (`fact`):
 * - level 1: the Dutch word in a sentence, its German meaning among three
 *   options, the look-alike meaning always one of them; the first eight words;
 * - level 2: the same with four options, the next false friends;
 * - level 3: German → Dutch typed into the example sentence (Wij zitten in de
 *   ___ «Garten» → tuin);
 * - level 4: four options, all words mixed with the partial friends (zin,
 *   mogen), the reversed pair meer/zee and true friends as controls;
 * - level 5: a German sentence where the look-alike meaning needs another
 *   Dutch word, built from tiles (Der Hund bellt → De hond blaft), the false
 *   friend and the German word as distractors.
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
  exampleText,
  exampleWith,
  family,
  friend,
  FRIENDS,
  gapWord,
  reverse,
  REVERSES,
  reverseWith,
  type Friend,
} from './data.ts'
import { NL } from '../../src/dutch.ts'

const F = 'nl.false-friends.meaning'

const nl = (t: Toolkit, text: string) => t.foreign(NL, text)

type Form = 'choice' | 'text' | 'tiles'

export interface FriendData {
  readonly id: string
  readonly form: Form
  /** Choice: German meanings in display order. */
  readonly options?: readonly string[]
  /** Tiles: the tiles in display order. */
  readonly tiles?: readonly string[]
}

interface FriendLevel extends LevelDef {
  readonly form: Form
  readonly ids: readonly string[]
  readonly options: number
}

const ids = (pred: (x: Friend) => boolean) => FRIENDS.filter(pred).map((x) => x.id)

/** Meanings of other words of the same class, for the other options. */
function otherMeanings(x: Friend): string[] {
  const taken = new Set([x.meaning, x.lookalike])
  const out: string[] = []
  for (const y of FRIENDS) {
    if (y.cls !== x.cls || family(y.id) === family(x.id) || taken.has(y.meaning)) continue
    taken.add(y.meaning)
    out.push(y.meaning)
  }
  return out
}

/** The tag of the look-alike option. */
const lookalikeTag = (x: Friend) =>
  x.kind === 'partial'
    ? `${F}.partial`
    : x.kind === 'swapped'
      ? `${F}.swapped-pair`
      : `${F}.german-meaning`

/** The accepted words for a typed gap. */
const accepted = (x: Friend) => [gapWord(x), ...(x.accept ?? [])]

/** The tiles of a reverse sentence besides the right ones: the false friend and the German word. */
function reverseExtras(id: string): { tag: string; word: string }[] {
  const x = reverse(id)
  const words = new Set(x.words.map((w) => w.toLowerCase()))
  const out = [{ tag: `${F}.${x.tag}`, word: x.wrong }]
  if (x.germanWord && !words.has(x.germanWord.toLowerCase()))
    out.push({ tag: `${F}.german-word`, word: x.germanWord })
  return out
}

const gapSaid = (x: Friend): Said => ({
  text: inLanguage(NL, exampleWith(x, '___')),
  spoken: inLanguage(NL, exampleWith(x, '…')),
})

export const friendsGenerator = defineGenerator<FriendData, FriendLevel>({
  id: `${F}.basic`,
  skill: F,
  levels: [
    {
      b: -1.0,
      form: 'choice',
      ids: ids((x) => x.tier === 1),
      options: 3,
      names: untranslated('Die ersten falschen Freunde: bellen, raar, tuin'),
    },
    {
      b: -0.3,
      form: 'choice',
      ids: ids((x) => x.tier === 2),
      options: 4,
      names: untranslated('Weitere falsche Freunde: raam, koek, rijden'),
    },
    {
      b: 0.3,
      form: 'text',
      ids: ids((x) => x.kind !== 'true'),
      options: 0,
      names: untranslated('Das niederländische Wort schreiben'),
    },
    {
      b: 0.8,
      form: 'choice',
      ids: ids(() => true),
      options: 4,
      names: untranslated('Gemischt: zin, mogen, meer und zee, echte Freunde'),
    },
    {
      b: 1.3,
      form: 'tiles',
      ids: REVERSES.map((x) => x.friend),
      options: 0,
      names: untranslated('Sätze bauen: Der Hund bellt → De hond blaft'),
    },
  ],
  generate(level, rng) {
    const id = rng.pick(level.ids)
    if (level.form === 'text') return { id, form: 'text' }
    if (level.form === 'tiles') {
      const x = reverse(id)
      const words = x.words
      return {
        id,
        form: 'tiles',
        tiles: rng.shuffle([...words, ...reverseExtras(id).map((o) => o.word)]),
      }
    }
    const x = friend(id)
    const head = x.lookalike ? [x.meaning, x.lookalike] : [x.meaning]
    const others = rng.sample(otherMeanings(x), level.options - head.length)
    return { id, form: 'choice', options: rng.shuffle([...head, ...others]) }
  },
  fact: (d) => d.id,
  answer(d) {
    if (d.form === 'tiles') {
      const x = reverse(d.id)
      return { kind: 'tiles', tiles: d.tiles!, accept: [[...x.words]] }
    }
    const x = friend(d.id)
    if (d.form === 'text') return { kind: 'text', accept: accepted(x) }
    return { kind: 'choice', count: d.options!.length, correct: d.options!.indexOf(x.meaning) }
  },
  bugs(d): readonly BugDef[] {
    if (d.form === 'tiles') {
      const x = reverse(d.id)
      return distinctBugs(
        { kind: 'tiles', words: [...x.words] },
        reverseExtras(d.id).map((o) => ({
          tag: o.tag,
          answer: { kind: 'tiles', words: reverseWith(x, o.word) },
        })),
      )
    }
    const x = friend(d.id)
    if (d.form === 'text') {
      if (!x.trap) return []
      const tag = x.kind === 'swapped' ? `${F}.swapped-pair` : `${F}.german-meaning`
      const value: AnswerValue = { kind: 'text', text: x.trap }
      return [{ tag, answer: value }]
    }
    return d.options!.flatMap((o, index): BugDef[] => {
      if (o === x.meaning) return []
      const tag =
        o === x.lookalike
          ? lookalikeTag(x)
          : x.kind === 'true'
            ? `${F}.true-as-false`
            : `${F}.other-word`
      return [{ tag, answer: { kind: 'choice', index } }]
    })
  },
  render(d, t) {
    if (d.form === 'tiles') {
      const x = reverse(d.id)
      return {
        ...t.say(`${F}.prompt.tiles`, { german: x.german }),
        input: { kind: 'tiles', tiles: d.tiles!, lang: NL },
      }
    }
    const x = friend(d.id)
    if (d.form === 'text')
      return {
        ...t.say(`${F}.prompt.text`, { sentence: gapSaid(x), german: x.german }),
        ...(x.picture
          ? {
              scenes: [
                { type: 'picture' as const, pictures: [{ picture: x.picture }], label: x.meaning },
              ],
            }
          : {}),
        input: { kind: 'text', lang: NL },
      }
    return {
      ...t.say(`${F}.prompt.choice`, {
        word: nl(t, x.word),
        sentence: nl(t, exampleText(x)),
      }),
      input: { kind: 'choice', options: d.options! },
    }
  },
  hints(d, t) {
    if (d.form === 'tiles') {
      const x = reverse(d.id)
      return [
        t.say(`${F}.hint.tiles`),
        t.say(`${F}.hint.tiles-word`, {
          wrong: nl(t, x.wrong),
          meaning: friend(x.friend).meaning,
        }),
      ]
    }
    const x = friend(d.id)
    if (d.form === 'text')
      return [
        t.say(`${F}.hint.text`, { looksLike: x.looksLike ?? '' }),
        t.say(`${F}.hint.first`, { first: nl(t, gapWord(x).charAt(0)) }),
      ]
    return [
      t.say(`${F}.hint.trap`, { word: nl(t, x.word) }),
      t.say(x.kind === 'true' ? `${F}.hint.true` : `${F}.hint.lookalike`, {
        lookalike: x.lookalike ?? '',
      }),
    ]
  },
  feedback(tag, d, t) {
    if (d.form === 'tiles') {
      const x = reverse(d.id)
      const right = nl(t, x.words[x.at]!)
      if (tag === `${F}.german-word`)
        return t.say(`${F}.feedback.german-word`, { german: x.germanWord ?? '', right })
      return t.say(`${F}.feedback.${x.tag}`, {
        wrong: nl(t, x.wrong),
        meaning: friend(x.friend).meaning,
        right,
        rightMeaning: x.rightMeaning,
      })
    }
    const x = friend(d.id)
    const args = {
      word: nl(t, x.word),
      meaning: x.meaning,
      lookalike: x.lookalike ?? '',
      right: nl(t, gapWord(x)),
      wrong: nl(t, x.trap ?? ''),
    }
    const name = tag.slice(F.length + 1)
    const key = d.form === 'text' ? `${F}.feedback.typed-${name}` : `${F}.feedback.${name}`
    return t.has(key) ? t.say(key, args) : undefined
  },
  explain(d, t) {
    if (d.form === 'tiles') {
      const x = reverse(d.id)
      return [
        t.say(`${F}.step.reverse`, {
          wrong: nl(t, x.wrong),
          meaning: friend(x.friend).meaning,
          right: nl(t, x.words[x.at]!),
          rightMeaning: x.rightMeaning,
        }),
        t.say(`${F}.step.answer`, {
          dutch: nl(t, `${x.words.join(' ')}${x.german.endsWith('?') ? '?' : '.'}`),
          german: x.german,
        }),
      ]
    }
    const x = friend(d.id)
    return [
      t.say(x.kind === 'true' ? `${F}.step.true` : `${F}.step.${x.kind}`, {
        word: nl(t, x.word),
        meaning: x.meaning,
        looksLike: x.looksLike ?? '',
        lookalike: x.lookalike ?? '',
      }),
      t.say(`${F}.step.answer`, { dutch: nl(t, exampleText(x)), german: x.german }),
    ]
  },
  check(d, level) {
    const problems: string[] = []
    if (!level.ids.includes(d.id)) problems.push(`${d.id} is not asked at this level`)
    if (d.form !== level.form) problems.push(`form ${d.form}`)
    if (d.form === 'choice') {
      const x = friend(d.id)
      if (d.options!.length !== level.options) problems.push('wrong number of options')
      if (x.lookalike && !d.options!.includes(x.lookalike)) problems.push('look-alike missing')
      if (new Set(d.options).size !== d.options!.length) problems.push('repeated option')
    }
    return problems
  },
})

export const generators = [friendsGenerator]
