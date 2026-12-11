/**
 * Doubles to 10 + 10 and halves to 20 (`num.doubles20`, `num.halves20`; theory.md
 * sections 3, 5, 8 E). A double is two equal rows of dots; halving is sharing
 * onto two plates and a double read backwards, so its explanation opens into
 * the double (`sub`).
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Step,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import { plates, reversedTeen, twoRows } from './common.ts'
import { boxed } from './generators.ts'

// Doubles ------------------------------------------------------------------------------

/**
 * a + a. `rows`: the sum with two rows of dots; `dots`: how many dots (picture
 * only); `calc`: the bare sum; `word`: "das Doppelte von a".
 */
export interface Doubles20Data {
  readonly a: number
  readonly form: 'rows' | 'dots' | 'calc' | 'word'
}

const PICTURE_FORMS: readonly Doubles20Data['form'][] = ['rows', 'dots']

interface DoublesLevel extends LevelDef {
  readonly min: number
  readonly max: number
  readonly picture: boolean
}

const DOUBLES_LEVELS: readonly DoublesLevel[] = [
  {
    b: -1,
    min: 1,
    max: 5,
    picture: true,
    names: localized(
      'Verdoppeln bis 5 + 5',
      'Doubles jusqu’à 5 + 5',
      'Doppi fino a 5 + 5',
      'Doubles up to 5 + 5',
      'Dublar fin 5 + 5',
    ),
  },
  {
    b: -0.2,
    min: 6,
    max: 10,
    picture: true,
    names: localized(
      'Verdoppeln von 6 bis 10',
      'Doubles de 6 à 10',
      'Doppi da 6 a 10',
      'Doubling 6 to 10',
      'Dublar da 6 fin 10',
    ),
  },
  {
    b: 0.8,
    min: 2,
    max: 10,
    picture: false,
    names: localized(
      'Gemischt, ohne Bild',
      'Mélangé, sans image',
      'Misti, senza immagine',
      'Mixed, without a picture',
      'Maschadà, senza maletg',
    ),
  },
]

const doubleOf = (d: Doubles20Data) => 2 * d.a

export const doubles20Generator = defineGenerator({
  id: 'num.doubles20.basic',
  skill: 'num.doubles20',
  levels: DOUBLES_LEVELS,
  generate(level, rng): Doubles20Data {
    const a = rng.int(level.min, level.max)
    if (level.picture) return { a, form: rng.chance(0.35) ? 'dots' : 'rows' }
    return { a, form: rng.chance(0.5) ? 'word' : 'calc' }
  },
  check(d, level) {
    const problems: string[] = []
    if (!Number.isInteger(d.a) || d.a < level.min || d.a > level.max) problems.push('number range')
    if (PICTURE_FORMS.includes(d.form) !== level.picture) problems.push('form')
    return problems
  },
  fact: (d) => `${d.a}+${d.a}`,
  answer: (d) => ({ kind: 'number', value: rat(doubleOf(d)) }),
  bugs(d) {
    const x = doubleOf(d)
    const reversed = reversedTeen(x)
    return distinctBugs(numberValue(x), [
      d.form === 'dots'
        ? undefined
        : { tag: 'num.addsub10.count-includes-start', answer: numberValue(x - 1) },
      reversed === undefined
        ? undefined
        : { tag: 'num.count20.teen-digits-reversed', answer: numberValue(reversed) },
    ])
  },
  render(d, t) {
    if (d.form === 'dots') {
      return {
        ...t.say('num.doubles20.prompt.dots'),
        scenes: [twoRows(d.a, true)],
        input: { kind: 'number' },
      }
    }
    if (d.form === 'word') {
      return { ...t.say('num.doubles20.prompt.word', { a: d.a }), input: { kind: 'number' } }
    }
    // The rows restate the task (2 rows of 7 dots for 7 + 7), so they need no conceal.
    return {
      ...t.say('common.calculate', { expr: E.add(E.num(d.a), E.num(d.a)) }),
      ...(d.form === 'rows' ? { scenes: [twoRows(d.a)] } : {}),
      input: { kind: 'number' },
    }
  },
  explain(d, t) {
    const a = d.a
    const steps: Step[] = []
    if (d.form === 'word') {
      steps.push(t.say('num.doubles20.step.word', { a, expr: E.add(E.num(a), E.num(a)) }))
    }
    steps.push({ ...t.say('num.doubles20.step.rows', { a }), scene: twoRows(a) })
    if (a > 5 && a < 10) {
      const k = a - 5
      steps.push(
        t.say('num.doubles20.step.fives', {
          k,
          fives: E.eq(E.add(E.num(5), E.num(5)), E.num(10)),
          rest: E.eq(E.add(E.num(k), E.num(k)), E.num(2 * k)),
        }),
      )
    }
    steps.push(
      t.say('num.doubles20.step.result', { eq: E.eq(E.add(E.num(a), E.num(a)), E.num(2 * a)) }),
    )
    return steps
  },
  hints(d, t) {
    const second =
      d.a <= 5
        ? t.say('num.doubles20.hint.small', { a: d.a })
        : d.a < 10
          ? t.say('num.doubles20.hint.fives', { k: d.a - 5 })
          : t.say('num.doubles20.hint.tens')
    return [
      t.say(d.form === 'dots' ? 'num.doubles20.hint.rows' : 'num.doubles20.hint.double'),
      second,
    ]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.addsub10.count-includes-start':
        return t.say('num.addsub10.feedback.count-on')
      case 'num.count20.teen-digits-reversed':
        return t.say('num.add20.cross.feedback.digits-reversed', { ones: doubleOf(d) - 10 })
      default:
        return undefined
    }
  },
})

// Halves -------------------------------------------------------------------------------

/**
 * Half of an even n. `share`: n counters onto two plates (picture); `half`: "die
 * Hälfte von n"; `double`: □ + □ = n with the same number in both boxes.
 */
export interface Halves20Data {
  readonly n: number
  readonly form: 'share' | 'half' | 'double'
}

interface HalvesLevel extends LevelDef {
  readonly min: number
  readonly max: number
  readonly mixed: boolean
}

const HALVES_LEVELS: readonly HalvesLevel[] = [
  {
    b: -1,
    min: 2,
    max: 10,
    mixed: false,
    names: localized(
      'Halbieren bis 10',
      'Moitiés jusqu’à 10',
      'Metà fino a 10',
      'Halving to 10',
      'Mesadar fin 10',
    ),
  },
  {
    b: -0.2,
    min: 12,
    max: 20,
    mixed: false,
    names: localized(
      'Halbieren von 12 bis 20',
      'Moitiés de 12 à 20',
      'Metà da 12 a 20',
      'Halving 12 to 20',
      'Mesadar da 12 fin 20',
    ),
  },
  {
    b: 0.6,
    min: 4,
    max: 20,
    mixed: true,
    names: localized(
      'Halbieren und Verdoppeln',
      'Moitiés et doubles',
      'Metà e doppi',
      'Halves and doubles',
      'Mesadar e dublar',
    ),
  },
]

const evenIn = (rng: Rng, min: number, max: number) => 2 * rng.int(min / 2, max / 2)

export const halves20Generator = defineGenerator({
  id: 'num.halves20.basic',
  skill: 'num.halves20',
  levels: HALVES_LEVELS,
  generate(level, rng): Halves20Data {
    const value = evenIn(rng, level.min, level.max)
    if (!level.mixed) return { n: value, form: 'share' }
    return { n: value, form: rng.chance(0.5) ? 'half' : 'double' }
  },
  check(d, level) {
    const problems: string[] = []
    if (d.n % 2 !== 0 || d.n < level.min || d.n > level.max) problems.push('even number in range')
    if ((d.form === 'share') === level.mixed) problems.push('form')
    return problems
  },
  fact: (d) => `${d.n}:2`,
  answer: (d) => ({ kind: 'number', value: rat(d.n / 2) }),
  bugs(d) {
    const h = d.n / 2
    const u = d.n - 10
    return distinctBugs(numberValue(h), [
      d.n >= 12 && d.n <= 18
        ? { tag: 'num.halves20.ten-not-halved', answer: numberValue(10 + u / 2) }
        : undefined,
      { tag: 'num.halves20.doubled', answer: numberValue(2 * d.n) },
      h >= 2 ? { tag: 'num.halves20.neighbour-double', answer: numberValue(h - 1) } : undefined,
      { tag: 'num.halves20.neighbour-double', answer: numberValue(h + 1) },
    ])
  },
  render(d, t) {
    switch (d.form) {
      case 'share':
        return {
          ...t.say('num.halves20.prompt.share', { n: d.n }),
          scenes: [plates(0, d.n)],
          input: { kind: 'number' },
        }
      case 'half':
        return { ...t.say('num.halves20.prompt.half', { n: d.n }), input: { kind: 'number' } }
      case 'double':
        return {
          ...t.say('num.halves20.prompt.double', {
            eq: boxed(t, [null, '+', null, '=', d.n]),
            n: d.n,
          }),
          input: { kind: 'number' },
        }
    }
  },
  explain(d, t) {
    const h = d.n / 2
    const doubleData: Doubles20Data = { a: h, form: 'calc' }
    const steps: Step[] = [
      {
        ...t.say('num.halves20.step.ask', { n: d.n }),
        uses: 'num.doubles20',
        sub: { skill: 'num.doubles20', generator: 'num.doubles20.basic', data: doubleData },
      },
    ]
    if (d.n >= 12 && d.n <= 18) {
      const u = d.n - 10
      steps.push(t.say('num.halves20.step.split', { n: d.n, u, uh: u / 2 }))
    }
    steps.push({
      ...t.say('num.halves20.step.result', {
        eq: E.eq(E.add(E.num(h), E.num(h)), E.num(d.n)),
        n: d.n,
        h,
      }),
      scene: plates(h),
    })
    return steps
  },
  hints(d, t) {
    const second =
      d.n <= 10
        ? t.say('num.halves20.hint.share')
        : d.n < 20
          ? t.say('num.halves20.hint.split', { u: d.n - 10 })
          : t.say('num.halves20.hint.twenty')
    return [t.say('num.halves20.hint.double', { n: d.n }), second]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.halves20.ten-not-halved':
        return t.say('num.halves20.feedback.ten')
      case 'num.halves20.doubled':
        return t.say('num.halves20.feedback.doubled')
      case 'num.halves20.neighbour-double':
        return t.say('num.halves20.feedback.neighbour', { n: d.n })
      default:
        return undefined
    }
  },
})
