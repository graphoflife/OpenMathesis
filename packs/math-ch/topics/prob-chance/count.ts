/**
 * prob.count (theory.md sections 3–6): combinations of two choices (a · b, with
 * the table of all pairs), of three choices, arrangements of 3 to 5 different
 * things, codes with and without repeated digits, and pairs where order does
 * or does not matter (handshakes against two roles).
 */
import { E, rat, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  numberValue,
  type LevelDef,
  type Said,
  type Step,
  type TableScene,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { NAMES, numList } from './helpers.ts'

export const COUNT_GENERATOR = 'prob.count.basic'

export type TwoContext = 'outfit' | 'meal' | 'card'
export type ThreeContext = 'outfit' | 'menu' | 'sandwich'
export type ArrangeContext = 'books' | 'photo' | 'talks'
export type PairContext = 'hands' | 'match' | 'duo' | 'roles' | 'reading'

export type CountData =
  | { readonly form: 'two'; readonly ctx: TwoContext; readonly a: number; readonly b: number }
  | {
      readonly form: 'three'
      readonly ctx: ThreeContext
      readonly a: number
      readonly b: number
      readonly c: number
    }
  /** Arrange n different things in a row; names for people. */
  | {
      readonly form: 'arrange'
      readonly ctx: ArrangeContext
      readonly n: number
      readonly names: readonly string[]
    }
  /** Codes of k digits from the given digits, with or without repeats. */
  | {
      readonly form: 'code'
      readonly digits: readonly number[]
      readonly k: number
      readonly repeat: boolean
    }
  /** Pairs from n people: unordered (hands, match, duo) or ordered (roles, reading). */
  | { readonly form: 'pairs'; readonly ctx: PairContext; readonly n: number }

const ORDERED: readonly PairContext[] = ['roles', 'reading']
const isOrdered = (ctx: PairContext) => ORDERED.includes(ctx)

type Stage = 'two' | 'three' | 'arrange' | 'code' | 'pairs'

interface CountLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly CountLevel[] = [
  {
    b: -1.2,
    stage: 'two',
    names: localized(
      'Zwei Auswahlen kombinieren',
      'Combiner deux choix',
      'Combinare due scelte',
      'Combining two choices',
      'Cumbinar duas tschernas',
    ),
  },
  {
    b: -0.5,
    stage: 'three',
    names: localized(
      'Drei Auswahlen kombinieren',
      'Combiner trois choix',
      'Combinare tre scelte',
      'Combining three choices',
      'Cumbinar trais tschernas',
    ),
  },
  {
    b: 0.2,
    stage: 'arrange',
    names: localized(
      'In eine Reihe stellen',
      'Mettre en rang',
      'Mettere in fila',
      'Arranging in a row',
      'Metter en ina retscha',
    ),
  },
  {
    b: 0.8,
    stage: 'code',
    names: localized(
      'Zahlencodes',
      'Codes de chiffres',
      'Codici numerici',
      'Number codes',
      'Codes da cifras',
    ),
  },
  {
    b: 1.3,
    stage: 'pairs',
    names: localized(
      'Paare: Reihenfolge zählt oder nicht',
      'Paires : l’ordre compte ou non',
      'Coppie: l’ordine conta o no',
      'Pairs: does order matter?',
      'Pèrs: l’urden quinta u betg',
    ),
  },
]

const factorial = (k: number): number => (k <= 1 ? 1 : k * factorial(k - 1))

/** The falling product m · (m − 1) · … with k factors. */
const falling = (m: number, k: number): number => (k === 0 ? 1 : m * falling(m - 1, k - 1))

function countOf(d: CountData): number {
  switch (d.form) {
    case 'two':
      return d.a * d.b
    case 'three':
      return d.a * d.b * d.c
    case 'arrange':
      return factorial(d.n)
    case 'code':
      return d.repeat ? d.digits.length ** d.k : falling(d.digits.length, d.k)
    case 'pairs':
      return isOrdered(d.ctx) ? d.n * (d.n - 1) : (d.n * (d.n - 1)) / 2
  }
}

function generateCount(stage: Stage, rng: Rng): CountData {
  switch (stage) {
    case 'two':
      return {
        form: 'two',
        ctx: rng.pick(['outfit', 'meal', 'card'] as const),
        a: rng.int(2, 6),
        b: rng.int(2, 6),
      }
    case 'three':
      return {
        form: 'three',
        ctx: rng.pick(['outfit', 'menu', 'sandwich'] as const),
        a: rng.int(2, 4),
        b: rng.int(2, 4),
        c: rng.int(2, 4),
      }
    case 'arrange': {
      const ctx = rng.pick(['books', 'photo', 'talks'] as const)
      const k = rng.int(3, 5)
      return { form: 'arrange', ctx, n: k, names: ctx === 'books' ? [] : rng.sample(NAMES, k) }
    }
    case 'code': {
      const repeat = rng.chance(0.5)
      const k = rng.chance(0.6) ? 2 : 3
      const m = k === 2 ? rng.int(3, 8) : repeat ? rng.int(3, 4) : rng.int(3, 5)
      const digits = rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], m).sort((x, y) => x - y)
      return { form: 'code', digits, k, repeat }
    }
    case 'pairs': {
      const ctx = rng.pick(['hands', 'match', 'duo', 'roles', 'reading'] as const)
      return { form: 'pairs', ctx, n: isOrdered(ctx) ? rng.int(4, 11) : rng.int(4, 16) }
    }
  }
}

// Text -------------------------------------------------------------------------------

const product = (factors: readonly number[]): Expr => E.mul(...factors.map((v) => E.num(v)))

/** Table of all pairs of a two-choice item: rows are the first choice, cells numbered. */
function pairTable(t: Toolkit, d: Extract<CountData, { form: 'two' }>): TableScene {
  return {
    type: 'table',
    header: [
      t.msg('prob.count.label.corner'),
      ...Array.from({ length: d.b }, (_, j) => t.msg(`prob.count.label.${d.ctx}.b`, { i: j + 1 })),
    ],
    rows: Array.from({ length: d.a }, (_, i) => [
      t.msg(`prob.count.label.${d.ctx}.a`, { i: i + 1 }),
      ...Array.from({ length: d.b }, (_, j) => i * d.b + j + 1),
    ]),
    firstColumnHeader: true,
  }
}

export const countGenerator = defineGenerator<CountData, CountLevel>({
  id: COUNT_GENERATOR,
  skill: 'prob.count',
  levels: LEVELS,
  generate: (level, rng) => generateCount(level.stage, rng),
  check(d, level) {
    const problems: string[] = []
    if (d.form !== level.stage) problems.push(`form ${d.form} is not in the level`)
    const total = countOf(d)
    if (total < 4 || total > 216) problems.push('4 to 216 possibilities')
    if (d.form === 'arrange' && d.ctx !== 'books' && d.names.length !== d.n)
      problems.push('one name per person')
    if (d.form === 'code' && (d.k < 2 || d.k > 3 || d.digits.length < d.k))
      problems.push('codes of 2 or 3 digits')
    return problems
  },
  answer: (d) => ({ kind: 'number', value: rat(countOf(d)) }),
  bugs(d) {
    const correct = numberValue(countOf(d))
    switch (d.form) {
      case 'two':
        return distinctBugs(correct, [{ tag: 'prob.count.added', answer: numberValue(d.a + d.b) }])
      case 'three':
        return distinctBugs(correct, [
          { tag: 'prob.count.added', answer: numberValue(d.a + d.b + d.c) },
        ])
      case 'arrange':
        return distinctBugs(correct, [
          { tag: 'prob.count.repeats-allowed', answer: numberValue(d.n ** d.n) },
        ])
      case 'code': {
        const m = d.digits.length
        if (d.repeat) return []
        return distinctBugs(correct, [
          { tag: 'prob.count.repeats-allowed', answer: numberValue(m ** d.k) },
          d.k === 2
            ? { tag: 'prob.count.order-ignored', answer: numberValue((m * (m - 1)) / 2) }
            : undefined,
        ])
      }
      case 'pairs':
        return distinctBugs(correct, [
          isOrdered(d.ctx)
            ? { tag: 'prob.count.order-ignored', answer: numberValue((d.n * (d.n - 1)) / 2) }
            : { tag: 'prob.count.pairs-twice', answer: numberValue(d.n * (d.n - 1)) },
        ])
    }
  },
  render(d, t) {
    const input = { kind: 'number' as const }
    switch (d.form) {
      case 'two':
        return { ...t.say(`prob.count.prompt.two.${d.ctx}`, { a: d.a, b: d.b }), input }
      case 'three':
        return {
          ...t.say(`prob.count.prompt.three.${d.ctx}`, { a: d.a, b: d.b, c: d.c }),
          input,
        }
      case 'arrange':
        return {
          ...t.say(`prob.count.prompt.arrange.${d.ctx}`, {
            n: d.n,
            names: t.say('prob.count.names', {
              first: d.names.slice(0, -1).join(', '),
              last: d.names[d.names.length - 1] ?? '',
            }),
          }),
          input,
        }
      case 'code':
        return {
          ...t.say('prob.count.prompt.code', {
            k: d.k,
            digits: numList(t, d.digits),
            repeat: d.repeat ? 'yes' : 'no',
          }),
          input,
        }
      case 'pairs':
        return { ...t.say(`prob.count.prompt.pairs.${d.ctx}`, { n: d.n }), input }
    }
  },
  explain(d, t): Step[] {
    const total = countOf(d)
    switch (d.form) {
      case 'two':
        return [
          {
            ...t.say(`prob.count.step.two.${d.ctx}`, { a: d.a, b: d.b }),
            ...(d.b <= 7 ? { scene: pairTable(t, d) } : {}),
          },
          t.say('prob.count.step.product', { eq: E.eq(product([d.a, d.b]), E.num(total)) }),
        ]
      case 'three':
        return [
          t.say(`prob.count.step.three.${d.ctx}`, {
            a: d.a,
            b: d.b,
            c: d.c,
            ab: E.eq(product([d.a, d.b]), E.num(d.a * d.b)),
          }),
          t.say('prob.count.step.product', { eq: E.eq(product([d.a, d.b, d.c]), E.num(total)) }),
        ]
      case 'arrange': {
        const factors = Array.from({ length: d.n }, (_, i) => d.n - i)
        return [
          t.say('prob.count.step.places', { n: d.n, second: d.n - 1 }),
          t.say('prob.count.step.product', { eq: E.eq(product(factors), E.num(total)) }),
        ]
      }
      case 'code': {
        const m = d.digits.length
        const factors = Array.from({ length: d.k }, (_, i) => (d.repeat ? m : m - i))
        return [
          t.say(d.repeat ? 'prob.count.step.code.repeat' : 'prob.count.step.code.once', {
            m,
            second: m - 1,
          }),
          t.say('prob.count.step.product', { eq: E.eq(product(factors), E.num(total)) }),
        ]
      }
      case 'pairs': {
        const all = d.n * (d.n - 1)
        if (isOrdered(d.ctx))
          return [
            t.say(`prob.count.step.ordered.${d.ctx}`, { n: d.n, second: d.n - 1 }),
            t.say('prob.count.step.product', { eq: E.eq(product([d.n, d.n - 1]), E.num(all)) }),
          ]
        return [
          t.say('prob.count.step.each', {
            n: d.n,
            second: d.n - 1,
            eq: E.eq(product([d.n, d.n - 1]), E.num(all)),
          }),
          t.say('prob.count.step.twice', {
            eq: E.eq(E.divide(E.num(all), E.num(2)), E.num(total)),
          }),
        ]
      }
    }
  },
  hints(d, t): Said[] {
    switch (d.form) {
      case 'two':
      case 'three':
        return [t.say('prob.count.hint.each'), t.say('prob.count.hint.multiply')]
      case 'arrange':
        return [t.say('prob.count.hint.first', { n: d.n }), t.say('prob.count.hint.gone')]
      case 'code':
        return [
          t.say('prob.count.hint.first-digit', { m: d.digits.length }),
          t.say(d.repeat ? 'prob.count.hint.again' : 'prob.count.hint.used'),
        ]
      case 'pairs':
        return isOrdered(d.ctx)
          ? [t.say('prob.count.hint.roles'), t.say('prob.count.hint.first', { n: d.n })]
          : [t.say('prob.count.hint.list'), t.say('prob.count.hint.same-pair')]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'prob.count.added':
        return t.say('prob.count.feedback.added')
      case 'prob.count.repeats-allowed':
        return t.say('prob.count.feedback.repeats-allowed')
      case 'prob.count.order-ignored':
        return d.form === 'code'
          ? t.say('prob.count.feedback.order-ignored', {
              x: `${d.digits[0]}${d.digits[1]}`,
              y: `${d.digits[1]}${d.digits[0]}`,
            })
          : t.say('prob.count.feedback.order-ignored.roles')
      case 'prob.count.pairs-twice':
        return t.say('prob.count.feedback.pairs-twice')
    }
    return undefined
  },
})
