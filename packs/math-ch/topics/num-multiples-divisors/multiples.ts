/**
 * num.multiples (theory.md sections 1, 3 and 7): the times row continued past
 * 10 · n, recognising a multiple, the largest multiple up to a limit, and a
 * common multiple of two numbers.
 */
import { E, lcm, rat, type Rng, type AnswerValue } from '@openmathesis/core'
import {
  defineGenerator,
  type HundredChartScene,
  type LevelDef,
  type Said,
  type Step,
  localized,
  distinctBugs,
} from '@openmathesis/pack-sdk'
import { listSaid } from './helpers.ts'

export const MULTIPLES_GENERATOR = 'num.multiples.basic'

export type MultiplesData =
  /** The row of n shown up to k · n; the next multiple (k + 1) · n is asked. */
  | { readonly form: 'next'; readonly n: number; readonly k: number }
  /** Four numbers, exactly one a multiple of n. */
  | { readonly form: 'which'; readonly n: number; readonly options: readonly number[] }
  /** The largest multiple of n that is at most `limit`. */
  | { readonly form: 'largest'; readonly n: number; readonly limit: number }
  /** Four numbers, exactly one a multiple of a and of b. */
  | {
      readonly form: 'common'
      readonly a: number
      readonly b: number
      readonly options: readonly number[]
    }

type MultiplesStage = 'row' | 'which' | 'largest' | 'common'

interface MultiplesLevel extends LevelDef {
  readonly stage: MultiplesStage
}

const MULTIPLES_LEVELS: readonly MultiplesLevel[] = [
  {
    b: -1,
    stage: 'row',
    names: localized(
      'Die Reihe über 10 · n hinaus',
      'La suite au-delà de 10 · n',
      'La successione oltre 10 · n',
      'The row beyond 10 · n',
      'La retscha sur 10 · n ora',
    ),
  },
  {
    b: -0.3,
    stage: 'which',
    names: localized(
      'Ein Vielfaches erkennen',
      'Reconnaître un multiple',
      'Riconoscere un multiplo',
      'Recognising a multiple',
      'Renconuscher in multipel',
    ),
  },
  {
    b: 0.4,
    stage: 'largest',
    names: localized(
      'Das grösste Vielfache bis zu einer Grenze',
      'Le plus grand multiple jusqu’à une limite',
      'Il multiplo più grande fino a un limite',
      'The largest multiple up to a limit',
      'Il pli grond multipel fin ad in cunfin',
    ),
  },
  {
    b: 1,
    stage: 'common',
    names: localized(
      'Gemeinsame Vielfache',
      'Multiples communs',
      'Multipli comuni',
      'Common multiples',
      'Multipels cuminaivels',
    ),
  },
]

const isMultiple = (m: number, k: number) => m % k === 0

/** The four numbers of a "which" item: one multiple, a divisor of n if n has one, two others. */
function whichOptions(rng: Rng, k: number): number[] | undefined {
  const multiple = k * rng.int(2, Math.floor(100 / k))
  const divisors = [2, 3, 4, 5, 6].filter((d) => d < k && k % d === 0)
  const options = new Set<number>([multiple])
  if (divisors.length > 0) options.add(rng.pick(divisors))
  for (let i = 0; i < 50 && options.size < 4; i++) {
    // A number near a multiple: k · q ± 1 or ± 2, never itself a multiple.
    const x = k * rng.int(2, Math.floor(100 / k)) + rng.pick([-2, -1, 1, 2])
    if (x > 1 && x <= 100 && !isMultiple(x, k)) options.add(x)
  }
  return options.size === 4 ? rng.shuffle([...options]) : undefined
}

/** One common multiple of a and b, one multiple of a only, one of b only, one of neither. */
function commonOptions(rng: Rng, a: number, b: number): number[] | undefined {
  const m = lcm(a, b)
  const common = m * rng.int(1, Math.max(1, Math.floor(100 / m)))
  const onlyOf = (x: number, y: number) => {
    for (let i = 0; i < 30; i++) {
      const v = x * rng.int(2, Math.floor(100 / x))
      if (!isMultiple(v, y)) return v
    }
    return undefined
  }
  const options = new Set<number | undefined>([common, onlyOf(a, b), onlyOf(b, a)])
  for (let i = 0; i < 30 && options.size < 4; i++) {
    const v = rng.int(10, 99)
    if (!isMultiple(v, a) && !isMultiple(v, b)) options.add(v)
  }
  const list = [...options].filter((v): v is number => v !== undefined)
  return list.length === 4 ? rng.shuffle(list) : undefined
}

function multiplesProblems(d: MultiplesData, level: MultiplesLevel): string[] {
  const problems: string[] = []
  const forms: Record<MultiplesStage, readonly MultiplesData['form'][]> = {
    row: ['next'],
    which: ['which'],
    largest: ['largest', 'which'],
    common: ['common'],
  }
  if (!forms[level.stage].includes(d.form)) problems.push(`form ${d.form} is not in the level`)
  switch (d.form) {
    case 'next':
      if (d.n < 2 || d.n > 12 || d.k < 10 || d.k > 14 || (d.k + 1) * d.n > 150)
        problems.push('a row of 2 to 12 past 10 · n, up to 150')
      break
    case 'which':
      if (d.options.filter((m) => isMultiple(m, d.n)).length !== 1) problems.push('one multiple')
      if (new Set(d.options).size !== 4 || d.options.some((m) => m > 100 || m < 2))
        problems.push('four different numbers to 100')
      break
    case 'largest':
      if (d.limit % d.n === 0 || d.limit > 100 || d.n >= d.limit / 3)
        problems.push('the limit is not a multiple')
      break
    case 'common': {
      const both = d.options.filter((m) => isMultiple(m, d.a) && isMultiple(m, d.b))
      if (both.length !== 1) problems.push('one common multiple')
      if (d.a === d.b || d.a % d.b === 0 || d.b % d.a === 0) problems.push('a and b differ')
      if (new Set(d.options).size !== 4 || d.options.some((m) => m > 100))
        problems.push('four different numbers to 100')
      break
    }
  }
  return problems
}

const answerIndex = (d: MultiplesData): number => {
  if (d.form === 'which') return d.options.findIndex((m) => isMultiple(m, d.n))
  if (d.form === 'common')
    return d.options.findIndex((m) => isMultiple(m, d.a) && isMultiple(m, d.b))
  return -1
}

const largestOf = (k: number, limit: number) => k * Math.floor(limit / k)

/** The row of k as a hundred chart, the asked cell marked. */
function rowChart(k: number, asked: number): HundredChartScene {
  const marks: { at: number; tone: 'a' | 'c' }[] = []
  for (let m = k; m <= 100; m += k) marks.push({ at: m, tone: m === asked ? 'c' : 'a' })
  return { type: 'hundred-chart', start: 1, marks }
}

export const multiplesGenerator = defineGenerator({
  id: MULTIPLES_GENERATOR,
  skill: 'num.multiples',
  levels: MULTIPLES_LEVELS,
  generate(level, rng): MultiplesData {
    switch (level.stage) {
      case 'row': {
        // The row past 10 · n, the asked number at most 150 (theory.md section 7).
        const k = rng.int(2, 12)
        return { form: 'next', n: k, k: rng.int(10, Math.min(14, Math.floor(150 / k) - 1)) }
      }
      case 'which':
      case 'largest': {
        if (level.stage === 'largest' && rng.chance(0.7)) {
          for (let i = 0; i < 50; i++) {
            const limit = rng.pick([50, 60, 80, 100])
            const k = rng.int(6, 15)
            if (limit % k !== 0 && k < limit / 3) return { form: 'largest', n: k, limit }
          }
          return { form: 'largest', n: 7, limit: 100 }
        }
        for (let i = 0; i < 50; i++) {
          const k = rng.int(3, 12)
          const options = whichOptions(rng, k)
          if (options) return { form: 'which', n: k, options }
        }
        return { form: 'which', n: 6, options: [3, 25, 42, 34] }
      }
      case 'common': {
        for (let i = 0; i < 50; i++) {
          const a = rng.int(2, 9)
          const b = rng.int(a + 1, 12)
          if (b % a === 0 || lcm(a, b) > 50) continue
          const options = commonOptions(rng, a, b)
          if (options) return { form: 'common', a, b, options }
        }
        return { form: 'common', a: 4, b: 6, options: [16, 24, 18, 35] }
      }
    }
  },
  check: multiplesProblems,
  answer(d) {
    switch (d.form) {
      case 'next':
        return { kind: 'number', value: rat(d.n * (d.k + 1)) }
      case 'largest':
        return { kind: 'number', value: rat(largestOf(d.n, d.limit)) }
      case 'which':
      case 'common':
        return { kind: 'choice', count: 4, correct: answerIndex(d) }
    }
  },
  bugs(d) {
    if (d.form !== 'which') return []
    const divisor = d.options.findIndex((m) => m < d.n && d.n % m === 0)
    const correct: AnswerValue = { kind: 'choice', index: answerIndex(d) }
    return distinctBugs(correct, [
      divisor >= 0
        ? { tag: 'num.multiples.divisor-not-multiple', answer: { kind: 'choice', index: divisor } }
        : undefined,
    ])
  },
  render(d, t) {
    switch (d.form) {
      case 'next': {
        const row = [d.k - 2, d.k - 1, d.k].map((i) => i * d.n)
        return {
          ...t.say('num.multiples.prompt.next', { n: d.n, row: listSaid(t, row) }),
          input: { kind: 'number' },
        }
      }
      case 'which':
        return {
          ...t.say('num.multiples.prompt.which', { n: d.n }),
          input: { kind: 'choice', options: d.options.map((m) => t.num(m)) },
        }
      case 'largest':
        return {
          ...t.say('num.multiples.prompt.largest', { n: d.n, limit: d.limit }),
          input: { kind: 'number' },
        }
      case 'common':
        return {
          ...t.say('num.multiples.prompt.common', { a: d.a, b: d.b }),
          input: { kind: 'choice', options: d.options.map((m) => t.num(m)) },
        }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'next': {
        const last = d.k * d.n
        const next = last + d.n
        const step: Said = t.say('num.multiples.step.row', { n: d.n })
        return [
          next <= 100 ? { ...step, scene: rowChart(d.n, next) } : step,
          t.say('num.multiples.step.next', {
            eq: E.eq(E.add(E.num(last), E.num(d.n)), E.num(next)),
          }),
        ]
      }
      case 'which': {
        const m = d.options[answerIndex(d)]!
        const divisor = d.options.find((x) => x < d.n && d.n % x === 0)
        return [
          t.say('num.multiples.step.rule', { n: d.n }),
          ...(divisor !== undefined
            ? [t.say('num.multiples.step.divisor', { d: divisor, n: d.n })]
            : []),
          t.say('num.multiples.step.is', {
            m,
            n: d.n,
            eq: E.eq(E.mul(E.num(m / d.n), E.num(d.n)), E.num(m)),
          }),
        ]
      }
      case 'largest': {
        const q = Math.floor(d.limit / d.n)
        return [
          t.say('num.multiples.step.times', {
            limit: d.limit,
            fits: E.eq(E.mul(E.num(q), E.num(d.n)), E.num(q * d.n)),
            over: E.eq(E.mul(E.num(q + 1), E.num(d.n)), E.num((q + 1) * d.n)),
          }),
          t.say('num.multiples.step.largest', { n: d.n, limit: d.limit, m: q * d.n }),
        ]
      }
      case 'common': {
        const m = d.options[answerIndex(d)]!
        return [
          t.say('num.multiples.step.common-rule', { a: d.a, b: d.b }),
          t.say('num.multiples.step.common', {
            m,
            ea: E.eq(E.mul(E.num(m / d.a), E.num(d.a)), E.num(m)),
            eb: E.eq(E.mul(E.num(m / d.b), E.num(d.b)), E.num(m)),
          }),
        ]
      }
    }
  },
  hints(d, t): Said[] {
    switch (d.form) {
      case 'next':
        return [
          t.say('num.multiples.hint.step', { n: d.n }),
          t.say('num.multiples.hint.add', { expr: E.add(E.num(d.k * d.n), E.num(d.n)) }),
        ]
      case 'which':
        return [
          t.say('num.multiples.hint.which', { n: d.n }),
          t.say('num.multiples.hint.row', {
            n: d.n,
            row: listSaid(
              t,
              [1, 2, 3, 4].map((i) => i * d.n),
            ),
          }),
        ]
      case 'largest':
        return [
          t.say('num.multiples.hint.largest', { n: d.n, limit: d.limit }),
          t.say('num.multiples.hint.fits', { n: d.n, limit: d.limit }),
        ]
      case 'common': {
        const [small, big] = d.a < d.b ? [d.a, d.b] : [d.b, d.a]
        return [
          t.say('num.multiples.step.common-rule', { a: d.a, b: d.b }),
          t.say('num.lcm.hint.which', { big, small }),
        ]
      }
    }
  },
  feedback(tag, d, t) {
    if (tag !== 'num.multiples.divisor-not-multiple' || d.form !== 'which') return undefined
    const divisor = d.options.find((x) => x < d.n && d.n % x === 0) ?? 1
    return t.say('num.multiples.feedback.divisor', {
      d: divisor,
      n: d.n,
      row: listSaid(
        t,
        [1, 2, 3].map((i) => i * d.n),
      ),
    })
  },
})
