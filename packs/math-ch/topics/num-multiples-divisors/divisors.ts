/**
 * num.divisors (theory.md sections 1, 3, 5 and 7): divisor pairs, recognising
 * a divisor, the number of divisors (pairs from 1 upwards until they meet),
 * and the largest divisor below the number itself.
 */
import { E, rat, type Rng, type AnswerValue } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Said,
  type Step,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import { factStep } from '../num-times-tables/generators.ts'
import {
  divisorsOf,
  isPrime,
  listSaid,
  mathList,
  missingFactorSaid,
  smallestPrime,
} from './helpers.ts'

export const DIVISORS_GENERATOR = 'num.divisors.basic'

export type DivisorsData =
  /** n = a · □. */
  | { readonly form: 'pair'; readonly n: number; readonly a: number }
  /** Four numbers, exactly one a divisor of n. */
  | { readonly form: 'which'; readonly n: number; readonly options: readonly number[] }
  /** How many divisors n has. */
  | { readonly form: 'count'; readonly n: number }
  /** The largest divisor of n below n. */
  | { readonly form: 'largest'; readonly n: number }

type DivisorsStage = 'pairs' | 'which' | 'count' | 'mixed'

interface DivisorsLevel extends LevelDef {
  readonly stage: DivisorsStage
}

const DIVISORS_LEVELS: readonly DivisorsLevel[] = [
  {
    b: -0.6,
    stage: 'pairs',
    names: localized(
      'Teilerpaare ergänzen',
      'Compléter des paires de diviseurs',
      'Completare coppie di divisori',
      'Completing divisor pairs',
      'Cumplettar pèrs da divisurs',
    ),
  },
  {
    b: 0,
    stage: 'which',
    names: localized(
      'Einen Teiler erkennen',
      'Reconnaître un diviseur',
      'Riconoscere un divisore',
      'Recognising a divisor',
      'Renconuscher in divisur',
    ),
  },
  {
    b: 0.7,
    stage: 'count',
    names: localized(
      'Alle Teiler bis 60',
      'Tous les diviseurs jusqu’à 60',
      'Tutti i divisori fino a 60',
      'All divisors up to 60',
      'Tut ils divisurs fin 60',
    ),
  },
  {
    b: 1.4,
    stage: 'mixed',
    names: localized(
      'Alle Teiler bis 100',
      'Tous les diviseurs jusqu’à 100',
      'Tutti i divisori fino a 100',
      'All divisors up to 100',
      'Tut ils divisurs fin 100',
    ),
  },
]

/** Divisor pairs d · (n : d) with d up to the meeting point. */
const pairsOf = (v: number): [number, number][] =>
  divisorsOf(v)
    .filter((d) => d * d <= v)
    .map((d) => [d, v / d])

/** The number of divisors when only the small one of each pair is counted. */
const halfCount = (v: number) => pairsOf(v).length

function whichOptions(rng: Rng, v: number): number[] | undefined {
  const proper = divisorsOf(v).filter((d) => d > 1 && d < v)
  if (proper.length === 0) return undefined
  const options = new Set<number>([rng.pick(proper), 2 * v])
  for (let i = 0; i < 50 && options.size < 4; i++) {
    const x = rng.int(3, Math.min(v - 1, 30))
    if (v % x !== 0) options.add(x)
  }
  return options.size === 4 ? rng.shuffle([...options]) : undefined
}

function divisorsProblems(d: DivisorsData, level: DivisorsLevel): string[] {
  const problems: string[] = []
  const forms: Record<DivisorsStage, readonly DivisorsData['form'][]> = {
    pairs: ['pair'],
    which: ['which'],
    count: ['count'],
    mixed: ['count', 'largest'],
  }
  if (!forms[level.stage].includes(d.form)) problems.push(`form ${d.form} is not in the level`)
  switch (d.form) {
    case 'pair':
      if (d.n % d.a !== 0 || d.a < 2 || d.n / d.a < 2 || d.a > 20 || d.n / d.a > 20)
        problems.push('a pair of factors from 2 to 20')
      break
    case 'which':
      if (d.options.filter((x) => d.n % x === 0).length !== 1) problems.push('one divisor')
      if (new Set(d.options).size !== 4) problems.push('four different numbers')
      break
    case 'count': {
      const max = level.stage === 'count' ? 60 : 100
      if (d.n > max || divisorsOf(d.n).length < 4)
        problems.push(`at least four divisors, up to ${max}`)
      break
    }
    case 'largest':
      if (isPrime(d.n) || d.n > 100 || d.n < 20) problems.push('a composite number from 20 to 100')
      break
  }
  return problems
}

const answerOf = (d: DivisorsData): number => {
  switch (d.form) {
    case 'pair':
      return d.n / d.a
    case 'count':
      return divisorsOf(d.n).length
    case 'largest':
      return d.n / smallestPrime(d.n)
    case 'which':
      return d.options.findIndex((x) => d.n % x === 0)
  }
}

/** Dot field of a · b when it fits (rows and columns up to 20). */
const dotField = (rows: number, cols: number) =>
  rows <= 20 && cols <= 20 ? { scene: { type: 'dot-field' as const, rows, cols } } : {}

export const divisorsGenerator = defineGenerator({
  id: DIVISORS_GENERATOR,
  skill: 'num.divisors',
  levels: DIVISORS_LEVELS,
  generate(level, rng): DivisorsData {
    switch (level.stage) {
      case 'pairs': {
        const a = rng.int(2, 9)
        const b = rng.int(3, 12)
        return { form: 'pair', n: a * b, a }
      }
      case 'which':
        for (let i = 0; i < 50; i++) {
          const v = rng.pick([
            12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 44, 45, 48, 50, 54, 56, 60,
          ])
          const options = whichOptions(rng, v)
          if (options) return { form: 'which', n: v, options }
        }
        return { form: 'which', n: 24, options: [7, 48, 6, 9] }
      case 'count':
        return {
          form: 'count',
          n: rng.pick([12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 56, 60]),
        }
      case 'mixed': {
        if (rng.chance(0.5)) {
          for (let i = 0; i < 50; i++) {
            const v = rng.int(20, 100)
            if (divisorsOf(v).length >= 6) return { form: 'count', n: v }
          }
          return { form: 'count', n: 72 }
        }
        for (let i = 0; i < 50; i++) {
          const v = rng.int(21, 99)
          if (!isPrime(v) && smallestPrime(v) >= 3) return { form: 'largest', n: v }
        }
        return { form: 'largest', n: 91 }
      }
    }
  },
  check: divisorsProblems,
  answer: (d) =>
    d.form === 'which'
      ? { kind: 'choice', count: 4, correct: answerOf(d) }
      : { kind: 'number', value: rat(answerOf(d)) },
  bugs(d) {
    if (d.form === 'which') {
      const correct: AnswerValue = { kind: 'choice', index: answerOf(d) }
      const multiple = d.options.findIndex((x) => x > d.n && x % d.n === 0)
      return distinctBugs(correct, [
        multiple >= 0
          ? {
              tag: 'num.divisors.multiple-not-divisor',
              answer: { kind: 'choice', index: multiple },
            }
          : undefined,
      ])
    }
    if (d.form === 'count') {
      return distinctBugs(numberValue(answerOf(d)), [
        { tag: 'num.divisors.half-pairs', answer: numberValue(halfCount(d.n)) },
      ])
    }
    return []
  },
  render(d, t) {
    switch (d.form) {
      case 'pair':
        return {
          ...t.say('num.divisors.prompt.pair', { task: missingFactorSaid(t, d.n, d.a) }),
          input: { kind: 'number' },
        }
      case 'which':
        return {
          ...t.say('num.divisors.prompt.which', { n: d.n }),
          input: { kind: 'choice', options: d.options.map((x) => t.num(x)) },
        }
      case 'count':
        return { ...t.say('num.divisors.prompt.count', { n: d.n }), input: { kind: 'number' } }
      case 'largest':
        return { ...t.say('num.divisors.prompt.largest', { n: d.n }), input: { kind: 'number' } }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'pair': {
        const b = d.n / d.a
        const fact: Said = t.say('num.divisors.step.fact', {
          a: d.a,
          eq: E.eq(E.mul(E.num(d.a), E.num(b)), E.num(d.n)),
        })
        return [
          d.a <= 10 && b <= 10 ? factStep(fact, { a: d.a, b, missing: 'b' }) : fact,
          {
            ...t.say('num.divisors.step.pair', {
              a: d.a,
              b,
              n: d.n,
              eq: E.eq(E.num(d.n), E.mul(E.num(d.a), E.num(b))),
            }),
            ...dotField(d.a, b),
          },
        ]
      }
      case 'which': {
        const divisor = d.options[answerOf(d)]!
        const multiple = d.options.find((x) => x > d.n && x % d.n === 0)
        return [
          ...(multiple !== undefined
            ? [t.say('num.divisors.step.multiple', { m: multiple, n: d.n })]
            : []),
          t.say('num.divisors.step.is', {
            d: divisor,
            n: d.n,
            eq: E.eq(E.divide(E.num(d.n), E.num(divisor)), E.num(d.n / divisor)),
          }),
        ]
      }
      case 'count': {
        const pairs = pairsOf(d.n)
        const root = pairs.find(([x, y]) => x === y)
        const all = divisorsOf(d.n)
        return [
          t.say('num.divisors.step.pairs', {
            n: d.n,
            pairs: mathList(
              t,
              pairs.map(([x, y]) => E.mul(E.num(x), E.num(y))),
            ),
          }),
          ...(root
            ? [
                t.say('num.divisors.step.square', {
                  r: root[0],
                  eq: E.eq(E.mul(E.num(root[0]), E.num(root[0])), E.num(d.n)),
                }),
              ]
            : []),
          t.say('num.divisors.step.list', { n: d.n, list: listSaid(t, all), k: all.length }),
        ]
      }
      case 'largest': {
        const p = smallestPrime(d.n)
        return [
          t.say('num.divisors.step.smallest', {
            n: d.n,
            p,
            eq: E.eq(E.divide(E.num(d.n), E.num(p)), E.num(d.n / p)),
          }),
          t.say('num.divisors.step.largest', { n: d.n, p, q: d.n / p }),
        ]
      }
    }
  },
  hints(d, t): Said[] {
    switch (d.form) {
      case 'pair':
        return [
          t.say('num.divisors.hint.pair', { a: d.a, n: d.n }),
          t.say('num.divisors.hint.divide', { expr: E.divide(E.num(d.n), E.num(d.a)) }),
        ]
      case 'which':
        return [
          t.say('num.divisors.hint.which', { n: d.n }),
          t.say('num.divisors.hint.size', { n: d.n }),
        ]
      case 'count':
        return [t.say('num.divisors.hint.pairs', { n: d.n }), t.say('num.divisors.hint.both')]
      case 'largest':
        return [t.say('num.divisors.hint.smallest', { n: d.n }), t.say('num.divisors.hint.partner')]
    }
  },
  feedback(tag, d, t) {
    if (tag === 'num.divisors.multiple-not-divisor' && d.form === 'which') {
      const multiple = d.options.find((x) => x > d.n && x % d.n === 0) ?? 2 * d.n
      return t.say('num.divisors.feedback.multiple', { m: multiple, n: d.n })
    }
    if (tag === 'num.divisors.half-pairs' && d.form === 'count') {
      const [x, y] = pairsOf(d.n)[1] ?? [1, d.n]
      return t.say('num.divisors.feedback.half', {
        d: x,
        partner: y,
        eq: E.eq(E.mul(E.num(x), E.num(y)), E.num(d.n)),
      })
    }
    return undefined
  },
})
