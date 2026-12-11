/**
 * num.primes (theory.md sections 1, 3, 5 and 7): is it a prime, which one is
 * (not) a prime, splitting a composite number, and counting the primes in a
 * part of the hundred chart. Prime test for n < 100: 2, 3, 5 and 7.
 */
import { E, rat, type Rng, type AnswerValue } from '@openmathesis/core'
import {
  defineGenerator,
  type HundredChartScene,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import {
  isPrime,
  listSaid,
  mathList,
  missingFactorSaid,
  primesBetween,
  smallestPrime,
  yesNo,
} from './helpers.ts'

export const PRIMES_GENERATOR = 'num.primes.basic'

export type PrimesData =
  /** Is n a prime? (option 0 = yes) */
  | { readonly form: 'yesno'; readonly n: number }
  /** Four numbers: exactly one prime (want prime) or exactly one composite (want composite). */
  | {
      readonly form: 'pick'
      readonly want: 'prime' | 'composite'
      readonly options: readonly number[]
    }
  /** n is not a prime: n = a · □. */
  | { readonly form: 'factor'; readonly n: number; readonly a: number }
  /** How many primes from `from` to `to`. */
  | { readonly form: 'count'; readonly from: number; readonly to: number }

type PrimesStage = 'small' | 'pick' | 'to100' | 'test'

interface PrimesLevel extends LevelDef {
  readonly stage: PrimesStage
}

const PRIMES_LEVELS: readonly PrimesLevel[] = [
  {
    b: -0.7,
    stage: 'small',
    names: localized(
      'Primzahl oder nicht? Bis 50',
      'Nombre premier ou non ? Jusqu’à 50',
      'Numero primo o no? Fino a 50',
      'Prime or not? Up to 50',
      'Dumber primar u betg? Fin 50',
    ),
  },
  {
    b: -0.1,
    stage: 'pick',
    names: localized(
      'Primzahlen finden bis 50',
      'Trouver des nombres premiers jusqu’à 50',
      'Trovare numeri primi fino a 50',
      'Finding primes up to 50',
      'Chattar dumbers primars fin 50',
    ),
  },
  {
    b: 0.6,
    stage: 'to100',
    names: localized(
      'Primzahlen bis 100, mit Fallen',
      'Nombres premiers jusqu’à 100, avec des pièges',
      'Numeri primi fino a 100, con trabocchetti',
      'Primes up to 100, with traps',
      'Dumbers primars fin 100, cun trapplas',
    ),
  },
  {
    b: 1.2,
    stage: 'test',
    names: localized(
      'Primzahlen prüfen und zählen',
      'Tester et compter des nombres premiers',
      'Verificare e contare numeri primi',
      'Testing and counting primes',
      'Controllar e dumbrar dumbers primars',
    ),
  },
]

/** Odd composite numbers that look like primes (theory.md section 7). */
const TRAPS_50 = [9, 15, 21, 25, 27, 33, 35, 39, 45, 49] as const
const TRAPS_100 = [39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93] as const

const isOddComposite = (v: number) => v > 1 && v % 2 === 1 && !isPrime(v)

/** Primes p with p · p ≤ v: the ones a prime test needs. */
const testPrimes = (v: number) => primesBetween(2, Math.floor(Math.sqrt(v)))

/** A number up to `max`: a prime, an odd trap or another composite. */
function numberUpTo(rng: Rng, max: number, traps: readonly number[]): number {
  const kind = rng.weighted([
    ['prime', 4],
    ['trap', 4],
    ['even', 2],
  ] as const)
  if (kind === 'prime') return rng.pick(primesBetween(2, max))
  if (kind === 'trap') return rng.pick(traps)
  return 2 * rng.int(2, Math.floor(max / 2))
}

function pickOptions(rng: Rng, want: 'prime' | 'composite', max: number, traps: readonly number[]) {
  const primes = primesBetween(max > 50 ? 11 : 2, max)
  const options = new Set<number>()
  if (want === 'prime') {
    options.add(rng.pick(primes))
    for (let i = 0; i < 50 && options.size < 4; i++) {
      options.add(rng.chance(0.75) ? rng.pick(traps) : 2 * rng.int(6, Math.floor(max / 2)))
    }
  } else {
    options.add(rng.pick(traps))
    for (let i = 0; i < 50 && options.size < 4; i++) options.add(rng.pick(primes))
  }
  return rng.shuffle([...options])
}

function primesProblems(d: PrimesData, level: PrimesLevel): string[] {
  const problems: string[] = []
  const forms: Record<PrimesStage, readonly PrimesData['form'][]> = {
    small: ['yesno'],
    pick: ['pick'],
    to100: ['yesno', 'pick'],
    test: ['factor', 'count', 'yesno'],
  }
  if (!forms[level.stage].includes(d.form)) problems.push(`form ${d.form} is not in the level`)
  const max = level.stage === 'small' || level.stage === 'pick' ? 50 : 100
  switch (d.form) {
    case 'yesno':
      if (d.n < 1 || d.n > max) problems.push(`a number from 1 to ${max}`)
      break
    case 'pick': {
      const hits = d.options.filter((v) => isPrime(v) === (d.want === 'prime'))
      if (hits.length !== 1) problems.push(`exactly one ${d.want}`)
      if (new Set(d.options).size !== 4 || d.options.some((v) => v < 2 || v > max))
        problems.push(`four different numbers from 2 to ${max}`)
      break
    }
    case 'factor':
      if (isPrime(d.n) || d.n % d.a !== 0 || d.a !== smallestPrime(d.n) || d.a < 3)
        problems.push('an odd composite number and its smallest prime')
      break
    case 'count':
      if (d.from < 1 || d.to > 100 || d.to - d.from < 9 || d.from % 10 !== 1)
        problems.push('a range of the hundred chart')
      break
  }
  return problems
}

const answerIndex = (d: PrimesData): number => {
  if (d.form === 'yesno') return isPrime(d.n) ? 0 : 1
  if (d.form === 'pick') return d.options.findIndex((v) => isPrime(v) === (d.want === 'prime'))
  return -1
}

/** "51 = 3 · 17" for each number. */
const splits = (t: Toolkit, values: readonly number[]): Said =>
  mathList(
    t,
    values.map((v) => {
      const p = smallestPrime(v)
      return E.eq(E.num(v), E.mul(E.num(p), E.num(v / p)))
    }),
  )

/** Why v is a prime: the test primes, none divides, the next is too large. */
function primeSteps(t: Toolkit, v: number): Said[] {
  const tests = testPrimes(v)
  if (tests.length === 0) return [t.say('num.primes.step.is-prime', { n: v })]
  const next = primesBetween(tests.at(-1)! + 1, 100)[0]!
  return [
    t.say('num.primes.step.test', { n: v, k: tests.length, list: listSaid(t, tests) }),
    t.say('num.primes.step.none', {
      n: v,
      p: next,
      sq: E.eq(E.mul(E.num(next), E.num(next)), E.num(next * next)),
    }),
    t.say('num.primes.step.is-prime', { n: v }),
  ]
}

/** Why v is not a prime: its smallest prime divides it. */
function compositeSteps(t: Toolkit, v: number): Said[] {
  if (v === 1) return [t.say('num.primes.step.one')]
  const p = smallestPrime(v)
  return [
    t.say('num.primes.step.divisible', {
      n: v,
      p,
      eq: E.eq(E.num(v), E.mul(E.num(p), E.num(v / p))),
    }),
    t.say('num.primes.step.not-prime', { n: v, p }),
  ]
}

/** The rows of the hundred chart from `from` to `to`, primes marked. */
function sieveChart(from: number, to: number): HundredChartScene {
  return {
    type: 'hundred-chart',
    start: from,
    rows: (to - from + 1) / 10,
    marks: primesBetween(from, to).map((at) => ({ at, tone: 'a' as const })),
  }
}

export const primesGenerator = defineGenerator({
  id: PRIMES_GENERATOR,
  skill: 'num.primes',
  levels: PRIMES_LEVELS,
  generate(level, rng): PrimesData {
    switch (level.stage) {
      case 'small':
        return { form: 'yesno', n: rng.chance(0.08) ? 1 : numberUpTo(rng, 50, TRAPS_50) }
      case 'pick': {
        const want = rng.chance(0.65) ? 'prime' : 'composite'
        return { form: 'pick', want, options: pickOptions(rng, want, 50, TRAPS_50) }
      }
      case 'to100': {
        if (rng.chance(0.5)) return { form: 'yesno', n: numberUpTo(rng, 100, TRAPS_100) }
        const want = rng.chance(0.65) ? 'prime' : 'composite'
        return { form: 'pick', want, options: pickOptions(rng, want, 100, TRAPS_100) }
      }
      case 'test': {
        const kind = rng.weighted([
          ['factor', 4],
          ['count', 3],
          ['yesno', 3],
        ] as const)
        if (kind === 'factor') {
          const v = rng.pick(TRAPS_100.filter((x) => x > 50))
          return { form: 'factor', n: v, a: smallestPrime(v) }
        }
        if (kind === 'count') {
          const from = 10 * rng.int(0, 8) + 1
          return { form: 'count', from, to: from + (rng.chance(0.5) ? 9 : 19) }
        }
        return { form: 'yesno', n: rng.chance(0.06) ? 1 : numberUpTo(rng, 100, TRAPS_100) }
      }
    }
  },
  check: primesProblems,
  answer(d) {
    switch (d.form) {
      case 'yesno':
        return { kind: 'choice', count: 2, correct: answerIndex(d) }
      case 'pick':
        return { kind: 'choice', count: 4, correct: answerIndex(d) }
      case 'factor':
        return { kind: 'number', value: rat(d.n / d.a) }
      case 'count':
        return { kind: 'number', value: rat(primesBetween(d.from, d.to).length) }
    }
  },
  bugs(d) {
    if (d.form === 'yesno') {
      const correct: AnswerValue = { kind: 'choice', index: answerIndex(d) }
      if (d.n === 1)
        return distinctBugs(correct, [
          { tag: 'num.primes.one-is-prime', answer: { kind: 'choice', index: 0 } },
        ])
      if (isOddComposite(d.n))
        return distinctBugs(correct, [
          { tag: 'num.primes.odd-is-prime', answer: { kind: 'choice', index: 0 } },
        ])
      return []
    }
    if (d.form === 'pick' && d.want === 'prime') {
      const correct: AnswerValue = { kind: 'choice', index: answerIndex(d) }
      const trap = d.options.findIndex(isOddComposite)
      return distinctBugs(correct, [
        trap >= 0
          ? { tag: 'num.primes.odd-is-prime', answer: { kind: 'choice', index: trap } }
          : undefined,
      ])
    }
    if (d.form === 'count' && d.from === 1) {
      const k = primesBetween(d.from, d.to).length
      return distinctBugs(numberValue(k), [
        { tag: 'num.primes.one-is-prime', answer: numberValue(k + 1) },
      ])
    }
    return []
  },
  render(d, t) {
    switch (d.form) {
      case 'yesno':
        return {
          ...t.say('num.primes.prompt.yesno', { n: d.n }),
          input: { kind: 'choice', options: yesNo(t) },
        }
      case 'pick':
        return {
          ...t.say('num.primes.prompt.pick', { want: d.want }),
          input: { kind: 'choice', options: d.options.map((v) => t.num(v)) },
        }
      case 'factor':
        return {
          ...t.say('num.primes.prompt.factor', { n: d.n, task: missingFactorSaid(t, d.n, d.a) }),
          input: { kind: 'number' },
        }
      case 'count':
        return {
          ...t.say('num.primes.prompt.count', { from: d.from, to: d.to }),
          input: { kind: 'number' },
        }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'yesno':
        return isPrime(d.n) ? primeSteps(t, d.n) : compositeSteps(t, d.n)
      case 'pick': {
        const hit = d.options[answerIndex(d)]!
        const others = d.options.filter((v) => v !== hit)
        if (d.want === 'prime') {
          return [
            t.say('num.primes.step.others', { list: splits(t, others) }),
            ...primeSteps(t, hit),
          ]
        }
        return [
          t.say('num.primes.step.others-prime', { list: listSaid(t, others) }),
          ...compositeSteps(t, hit),
        ]
      }
      case 'factor': {
        const b = d.n / d.a
        return [
          t.say('num.primes.step.divide', { eq: E.eq(E.divide(E.num(d.n), E.num(d.a)), E.num(b)) }),
          t.say('num.primes.step.factor-result', {
            n: d.n,
            eq: E.eq(E.num(d.n), E.mul(E.num(d.a), E.num(b))),
          }),
        ]
      }
      case 'count': {
        const primes = primesBetween(d.from, d.to)
        return [
          { ...t.say('num.primes.step.sieve'), scene: sieveChart(d.from, d.to) },
          t.say('num.primes.step.range', {
            from: d.from,
            to: d.to,
            list: listSaid(t, primes),
            k: primes.length,
          }),
        ]
      }
    }
  },
  hints(d, t): Said[] {
    switch (d.form) {
      case 'yesno':
        if (d.n === 1) return [t.say('num.primes.hint.one'), t.say('num.primes.hint.two')]
        return [
          t.say('num.primes.hint.test'),
          isPrime(d.n)
            ? t.say('num.primes.hint.only', { n: d.n })
            : t.say('num.primes.hint.try', { p: smallestPrime(d.n) }),
        ]
      case 'pick':
        return [
          t.say('num.primes.hint.test'),
          d.want === 'prime'
            ? t.say('num.primes.hint.three')
            : t.say('num.primes.hint.try', { p: smallestPrime(d.options[answerIndex(d)]!) }),
        ]
      case 'factor':
        return [
          t.say('num.divisors.hint.pair', { a: d.a, n: d.n }),
          t.say('num.divisors.hint.divide', { expr: E.divide(E.num(d.n), E.num(d.a)) }),
        ]
      case 'count':
        return [t.say('num.primes.hint.chart'), t.say('num.primes.hint.test')]
    }
  },
  feedback(tag, d, t) {
    if (tag === 'num.primes.one-is-prime') return t.say('num.primes.feedback.one')
    if (tag !== 'num.primes.odd-is-prime') return undefined
    const v =
      d.form === 'yesno' ? d.n : d.form === 'pick' ? d.options.find(isOddComposite) : undefined
    if (v === undefined) return undefined
    const p = smallestPrime(v)
    return t.say('num.primes.feedback.odd', {
      m: v,
      eq: E.eq(E.num(v), E.mul(E.num(p), E.num(v / p))),
    })
  },
})
