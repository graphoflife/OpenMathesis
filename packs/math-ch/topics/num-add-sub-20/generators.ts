/**
 * Bonds to 10 and adding to 20 with crossing ten (theory.md sections 5–7).
 * `num.add20.cross.basic` explains by filling up to ten (Zehnerübergang); its
 * steps expand into `num.bonds10.basic` (the partner of ten, splitting a
 * number). Other topics (to 100, to 1000) reuse both as sub-steps.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  type TwentyFrameScene,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const n = (value: number) => E.num(value)

/** The minus sign of plain text and scene labels (U+2212). */
export const MINUS = String.fromCharCode(0x2212)

/** A token of a number sentence with a box: a number, an operator, or null for the box. */
export type BoxToken = number | null | '+' | '-' | '='

/**
 * A number sentence with a box for the missing number, "8 + □ = 13", as a
 * `Said` message argument. Prompts that use it give their own spoken form
 * (`<key>.spoken`), because a box cannot be read aloud.
 */
export function boxed(t: Toolkit, tokens: readonly BoxToken[]): Said {
  const latex = tokens
    .map((x) => (x === null ? '\\square' : typeof x === 'number' ? t.latex(n(x)) : x))
    .join(' ')
  const plain = tokens
    .map((x) => (x === null ? '□' : typeof x === 'number' ? t.num(x) : x === '-' ? MINUS : x))
    .join(' ')
  return { text: `$${latex}$`, spoken: plain }
}

/** Twenty-frame with groups of counters, filled row by row. */
const frame = (...groups: readonly [number, 'a' | 'b'][]): TwentyFrameScene => ({
  type: 'twenty-frame',
  counters: groups.filter(([count]) => count > 0).map(([count, tone]) => ({ count, tone })),
})

// Bonds to 10 -------------------------------------------------------------------------

/**
 * `whole = part + □`. With whole 10 the prompt asks for the partner of ten
 * (8 + □ = 10); below 10 it asks to split the number (5 = 2 + □).
 */
export interface BondData {
  readonly whole: number
  readonly part: number
}

interface BondLevel extends LevelDef {
  readonly wholes: readonly number[]
}

const BOND_LEVELS: readonly BondLevel[] = [
  {
    b: -1,
    wholes: [10],
    names: same(
      'Ergänzen bis 10',
      'Compléter à 10',
      'Completare a 10',
      'Partners of ten',
      'Cumplettar fin 10',
    ),
  },
  {
    b: -0.5,
    wholes: [3, 4, 5, 6],
    names: same(
      'Zahlen bis 6 zerlegen',
      'Décomposer les nombres jusqu’à 6',
      'Scomporre i numeri fino a 6',
      'Splitting numbers up to 6',
      'Decumponer ils dumbers fin 6',
    ),
  },
  {
    b: 0,
    wholes: [7, 8, 9],
    names: same(
      'Zahlen von 7 bis 9 zerlegen',
      'Décomposer les nombres de 7 à 9',
      'Scomporre i numeri da 7 a 9',
      'Splitting numbers from 7 to 9',
      'Decumponer ils dumbers da 7 fin 9',
    ),
  },
]

export const bonds10Generator = defineGenerator({
  id: 'num.bonds10.basic',
  skill: 'num.bonds10',
  levels: BOND_LEVELS,
  generate(level, rng): BondData {
    const whole = rng.pick(level.wholes)
    return { whole, part: rng.int(1, whole - 1) }
  },
  // 3 + 7 and 7 + 3 are one fact to the student.
  fact: (d) =>
    `${d.whole}=${Math.min(d.part, d.whole - d.part)}+${Math.max(d.part, d.whole - d.part)}`,
  check(d, level) {
    const problems: string[] = []
    if (!level.wholes.includes(d.whole)) problems.push('number not in the level')
    if (d.part < 1 || d.part >= d.whole) problems.push('part must be between 1 and the number')
    return problems
  },
  answer: (d) => ({ kind: 'number', value: rat(d.whole - d.part) }),
  bugs: (d) =>
    distinctBugs(numberValue(d.whole - d.part), [
      { tag: 'num.bonds10.adds-given-numbers', answer: numberValue(d.whole + d.part) },
    ]),
  render(d, t) {
    if (d.whole === 10) {
      return {
        ...t.say('num.bonds10.prompt.fill', {
          eq: boxed(t, [d.part, '+', null, '=', 10]),
          part: d.part,
        }),
        input: { kind: 'number' },
      }
    }
    return {
      ...t.say('num.bonds10.prompt.split', {
        eq: boxed(t, [d.whole, '=', d.part, '+', null]),
        whole: d.whole,
        part: d.part,
      }),
      input: { kind: 'number' },
    }
  },
  explain(d, t) {
    const rest = d.whole - d.part
    if (d.whole === 10) {
      return [
        { ...t.say('num.bonds10.step.row', { part: d.part }), scene: frame([d.part, 'a']) },
        {
          ...t.say('num.bonds10.step.empty', {
            rest,
            eq: E.eq(E.add(n(d.part), n(rest)), n(10)),
          }),
          scene: frame([d.part, 'a'], [rest, 'b']),
        },
      ]
    }
    return [
      {
        ...t.say('num.bonds10.step.lay', { whole: d.whole, part: d.part }),
        scene: frame([d.part, 'a'], [rest, 'b']),
      },
      t.say('num.bonds10.step.rest', { rest, eq: E.eq(n(d.whole), E.add(n(d.part), n(rest))) }),
    ]
  },
  hints(d, t) {
    return d.whole === 10
      ? [t.say('num.bonds10.hint.row'), t.say('num.bonds10.hint.empty', { part: d.part })]
      : [
          t.say('num.bonds10.hint.lay', { whole: d.whole }),
          t.say('num.bonds10.hint.take', { part: d.part }),
        ]
  },
  feedback: (tag, d, t) =>
    tag === 'num.bonds10.adds-given-numbers'
      ? t.say('num.bonds10.feedback.adds-given', { part: d.part, whole: d.whole })
      : undefined,
})

// Adding to 20 with crossing ten -------------------------------------------------------

/** a + b with a sum from 11 to 18; `missing` says which number the student finds. */
export interface Add20Data {
  readonly a: number
  readonly b: number
  readonly missing: 'sum' | 'a' | 'b'
}

interface Add20Level extends LevelDef {
  readonly firstMin: number
  readonly firstMax: number
  /** The first addend is larger than the second (no doubles anyway). */
  readonly largerFirst: boolean
  readonly missingNumber: boolean
}

const ADD20_LEVELS: readonly Add20Level[] = [
  {
    b: -1,
    firstMin: 8,
    firstMax: 9,
    largerFirst: false,
    missingNumber: false,
    names: same(
      'Mit 9 oder 8 über den Zehner',
      'Avec 9 ou 8, passage de la dizaine',
      'Con 9 o 8, passaggio della decina',
      'Crossing ten from 9 or 8',
      'Cun 9 u 8 sur la diesch',
    ),
  },
  {
    b: -0.4,
    firstMin: 6,
    firstMax: 9,
    largerFirst: true,
    missingNumber: false,
    names: same(
      'Grössere Zahl zuerst',
      'Le plus grand nombre d’abord',
      'Prima il numero più grande',
      'Larger number first',
      'L’emprim il dumber pli grond',
    ),
  },
  {
    b: 0.2,
    firstMin: 3,
    firstMax: 9,
    largerFirst: false,
    missingNumber: false,
    names: same(
      'Beliebige Reihenfolge',
      'Dans n’importe quel ordre',
      'In qualsiasi ordine',
      'Any order',
      'En in urden qualunque',
    ),
  },
  {
    b: 0.8,
    firstMin: 3,
    firstMax: 9,
    largerFirst: false,
    missingNumber: true,
    names: same(
      'Fehlende Zahl',
      'Nombre manquant',
      'Numero mancante',
      'Missing number',
      'Dumber mancant',
    ),
  },
]

function add20Fits(d: Add20Data, level: Add20Level): boolean {
  const sum = d.a + d.b
  if (sum < 11 || sum > 17 || d.a === d.b) return false
  if (d.a < level.firstMin || d.a > level.firstMax || d.b < 3 || d.b > 9) return false
  if (level.largerFirst && d.a < d.b) return false
  return level.missingNumber ? d.missing !== 'sum' : d.missing === 'sum'
}

const ADD20_FALLBACK: readonly Add20Data[] = [
  { a: 9, b: 4, missing: 'sum' },
  { a: 8, b: 5, missing: 'sum' },
  { a: 6, b: 7, missing: 'sum' },
  { a: 8, b: 5, missing: 'b' },
]

function pickAdd20(level: Add20Level, rng: Rng): Add20Data | undefined {
  // Result first: the sum spreads evenly over 11–17, then the first addend.
  for (let i = 0; i < 100; i++) {
    const sum = rng.int(11, 17)
    const a = rng.int(level.firstMin, level.firstMax)
    const missing = level.missingNumber ? (rng.chance(0.5) ? 'a' : 'b') : 'sum'
    const data: Add20Data = { a, b: sum - a, missing }
    if (add20Fits(data, level)) return data
  }
  return undefined
}

const answerOf = (d: Add20Data) => (d.missing === 'a' ? d.a : d.missing === 'b' ? d.b : d.a + d.b)

export const add20CrossGenerator = defineGenerator({
  id: 'num.add20.cross.basic',
  skill: 'num.add20.cross',
  levels: ADD20_LEVELS,
  generate(level, rng): Add20Data {
    return (
      pickAdd20(level, rng) ?? ADD20_FALLBACK[ADD20_LEVELS.indexOf(level)] ?? ADD20_FALLBACK[0]!
    )
  },
  check: (d, level) => (add20Fits(d, level) ? [] : ['does not fit the level']),
  // The missing-number forms ask for the same fact.
  fact: (d) => `${Math.min(d.a, d.b)}+${Math.max(d.a, d.b)}`,
  answer: (d) => ({ kind: 'number', value: rat(answerOf(d)) }),
  bugs(d) {
    const sum = d.a + d.b
    if (d.missing !== 'sum') {
      const known = d.missing === 'a' ? d.b : d.a
      return distinctBugs(numberValue(answerOf(d)), [
        { tag: 'num.bonds10.adds-given-numbers', answer: numberValue(known + sum) },
      ])
    }
    return distinctBugs(numberValue(sum), [
      { tag: 'num.add20.cross.count-on-includes-start', answer: numberValue(sum - 1) },
      { tag: 'num.add20.cross.ten-dropped', answer: numberValue(sum - 10) },
      { tag: 'num.add20.cross.second-addend-not-split', answer: numberValue(10 + d.b) },
      sum === 11
        ? undefined
        : { tag: 'num.add20.cross.digits-reversed', answer: numberValue(10 * (sum - 10) + 1) },
    ])
  },
  render(d, t) {
    const sum = d.a + d.b
    if (d.missing === 'b') {
      return {
        ...t.say('num.add20.cross.prompt.missing-second', {
          eq: boxed(t, [d.a, '+', null, '=', sum]),
          a: d.a,
          sum,
        }),
        input: { kind: 'number' },
      }
    }
    if (d.missing === 'a') {
      return {
        ...t.say('num.add20.cross.prompt.missing-first', {
          eq: boxed(t, [null, '+', d.b, '=', sum]),
          b: d.b,
          sum,
        }),
        input: { kind: 'number' },
      }
    }
    return {
      ...t.say('common.calculate', { expr: E.add(n(d.a), n(d.b)) }),
      input: { kind: 'number' },
    }
  },
  explain(d, t) {
    const sum = d.a + d.b
    const result = E.eq(E.add(n(d.a), n(d.b)), n(sum))
    const rest = sum - 10
    if (d.missing !== 'sum') {
      // Counting up from the known addend: to 10, then to the sum.
      const known = d.missing === 'a' ? d.b : d.a
      const fill = 10 - known
      const fillData: BondData = { whole: 10, part: known }
      return [
        {
          ...t.say('num.add20.cross.step.up-to-ten', {
            known,
            fill,
            eq: E.eq(E.add(n(known), n(fill)), n(10)),
          }),
          scene: frame([known, 'a']),
          uses: 'num.bonds10',
          sub: { skill: 'num.bonds10', generator: 'num.bonds10.basic', data: fillData },
        },
        {
          ...t.say('num.add20.cross.step.up-to-sum', {
            sum,
            rest,
            eq: E.eq(E.add(n(10), n(rest)), n(sum)),
          }),
          scene: frame([known, 'a'], [fill + rest, 'b']),
        },
        t.say('num.add20.cross.step.together', {
          eq: E.eq(E.add(n(fill), n(rest)), n(answerOf(d))),
          result,
        }),
      ]
    }
    const big = Math.max(d.a, d.b)
    const small = Math.min(d.a, d.b)
    const fill = 10 - big
    const steps: Step[] = []
    if (d.a < d.b) {
      steps.push(
        t.say('num.add20.cross.step.swap', {
          eq: E.eq(E.add(n(d.a), n(d.b)), E.add(n(big), n(small))),
        }),
      )
    }
    const fillData: BondData = { whole: 10, part: big }
    const splitData: BondData = { whole: small, part: fill }
    steps.push(
      {
        ...t.say('num.add20.cross.step.fill', { big, fill }),
        scene: frame([big, 'a']),
        uses: 'num.bonds10',
        sub: { skill: 'num.bonds10', generator: 'num.bonds10.basic', data: fillData },
      },
      {
        ...t.say('num.add20.cross.step.split', { small, fill, rest }),
        uses: 'num.bonds10',
        sub: { skill: 'num.bonds10', generator: 'num.bonds10.basic', data: splitData },
      },
      {
        ...t.say('num.add20.cross.step.add', {
          first: E.eq(E.add(n(big), n(fill)), n(10)),
          second: E.eq(E.add(n(10), n(rest)), n(sum)),
          result,
        }),
        scene: frame([big, 'a'], [small, 'b']),
      },
    )
    return steps
  },
  hints(d, t) {
    const sum = d.a + d.b
    if (d.missing !== 'sum') {
      const known = d.missing === 'a' ? d.b : d.a
      return [
        t.say('num.add20.cross.hint.count-up', { known, sum }),
        t.say('num.add20.cross.hint.count-up-rest', { known, fill: 10 - known, sum }),
      ]
    }
    const big = Math.max(d.a, d.b)
    const small = Math.min(d.a, d.b)
    return [
      t.say('num.add20.cross.hint.fill'),
      t.say('num.add20.cross.hint.need', { big }),
      t.say('num.add20.cross.hint.left', {
        eq: E.eq(E.add(n(big), n(10 - big)), n(10)),
        small,
        fill: 10 - big,
      }),
    ]
  },
  feedback(tag, d, t) {
    const sum = d.a + d.b
    const big = Math.max(d.a, d.b)
    switch (tag) {
      case 'num.add20.cross.count-on-includes-start':
        return t.say('num.add20.cross.feedback.count-on', { big, fill: 10 - big })
      case 'num.add20.cross.ten-dropped':
        return t.say('num.add20.cross.feedback.ten-dropped', { rest: sum - 10 })
      case 'num.add20.cross.second-addend-not-split':
        return t.say('num.add20.cross.feedback.not-split', { a: d.a, b: d.b, fill: 10 - d.a })
      case 'num.add20.cross.digits-reversed':
        return t.say('num.add20.cross.feedback.digits-reversed', { ones: sum - 10 })
      case 'num.bonds10.adds-given-numbers':
        return t.say('num.add20.cross.feedback.adds-given', {
          known: d.missing === 'a' ? d.b : d.a,
          sum,
        })
      default:
        return undefined
    }
  },
})
