/**
 * num.divisibility (theory.md sections 1, 5 and 7): the rules for 2, 5, 10,
 * 100, 1000 (last digits), 3 and 9 (digit sum), 4 and 25 (last two digits),
 * 8 (last three) and 6 (2 and 3). Yes/no items and "which one is divisible".
 */
import { E, type Rng, type AnswerValue } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Said,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs } from '../../src/lib.ts'
import { n, yesNo } from './helpers.ts'

export const DIVISIBILITY_GENERATOR = 'num.divisibility.basic'

export type DivisibilityData =
  /** Is n divisible by d? (option 0 = yes) */
  | { readonly form: 'yesno'; readonly n: number; readonly d: number }
  /** Which of four numbers is divisible by d? */
  | { readonly form: 'pick'; readonly d: number; readonly options: readonly number[] }

type DivisibilityStage = 'ends' | 'round' | 'sum' | 'more'

interface DivisibilityLevel extends LevelDef {
  readonly stage: DivisibilityStage
}

const DIVISIBILITY_LEVELS: readonly DivisibilityLevel[] = [
  {
    b: -0.8,
    stage: 'ends',
    names: localized(
      'Teilbar durch 2, 5 und 10',
      'Divisible par 2, 5 et 10',
      'Divisibile per 2, 5 e 10',
      'Divisible by 2, 5 and 10',
      'Divisibel tras 2, 5 e 10',
    ),
  },
  {
    b: -0.2,
    stage: 'round',
    names: localized(
      'Teilbar durch 10, 100 und 1000',
      'Divisible par 10, 100 et 1000',
      'Divisibile per 10, 100 e 1000',
      'Divisible by 10, 100 and 1000',
      'Divisibel tras 10, 100 e 1000',
    ),
  },
  {
    b: 0.6,
    stage: 'sum',
    names: localized(
      'Teilbar durch 3 und 9: die Quersumme',
      'Divisible par 3 et 9 : la somme des chiffres',
      'Divisibile per 3 e 9: la somma delle cifre',
      'Divisible by 3 and 9: the digit sum',
      'Divisibel tras 3 e 9: la summa da las cifras',
    ),
  },
  {
    b: 1.3,
    stage: 'more',
    names: localized(
      'Teilbar durch 4, 25, 50, 8 und 6',
      'Divisible par 4, 25, 50, 8 et 6',
      'Divisibile per 4, 25, 50, 8 e 6',
      'Divisible by 4, 25, 50, 8 and 6',
      'Divisibel tras 4, 25, 50, 8 e 6',
    ),
  },
]

const STAGE_DIVISORS: Readonly<Record<DivisibilityStage, readonly number[]>> = {
  ends: [2, 5, 10],
  round: [10, 100, 1000, 2, 5],
  sum: [3, 9],
  more: [4, 25, 50, 8, 6],
}

/** How many last digits the rule for d looks at (0 = the digit sum, −1 = 2 and 3). */
const LAST_DIGITS: Readonly<Record<number, number>> = {
  2: 1,
  5: 1,
  10: 1,
  100: 2,
  1000: 3,
  4: 2,
  25: 2,
  50: 2,
  8: 3,
  3: 0,
  9: 0,
  6: -1,
}

const digitSum = (v: number) => [...String(v)].reduce((s, c) => s + Number(c), 0)

/** The answer the last-digit rule gives for 3 or 9: "ends in 3, 6, 9" or "ends in 9". */
const lastDigitRule = (v: number, d: number) => (v % 10) % d === 0 && v % 10 !== 0

/** A number of the size the stage asks for. */
function numberFor(rng: Rng, stage: DivisibilityStage): number {
  switch (stage) {
    case 'ends':
      return rng.chance(0.4) ? rng.int(20, 99) : rng.int(100, 999)
    case 'round':
      return rng.int(1000, 999_999)
    case 'sum':
      return rng.int(100, rng.chance(0.5) ? 9999 : 99_999)
    case 'more':
      return rng.int(1000, 99_999)
  }
}

/** A number divisible by d (or not), of the stage's size. Not by 100 or 1000: often a near miss (…70, …500). */
function numberWith(rng: Rng, stage: DivisibilityStage, d: number, divisible: boolean): number {
  for (let i = 0; i < 200; i++) {
    let v = numberFor(rng, stage)
    if (divisible) v -= v % d
    else if (d >= 100 && rng.chance(0.6)) {
      v -= v % (d / 10)
      if (v % d === 0) v += d / 10
    }
    if (v >= 20 && (v % d === 0) === divisible) return v
  }
  return divisible ? d * 37 : d * 37 + 1
}

/** A trap for 3 or 9: the last digit says yes, the digit sum says no (or the other way). */
function trapFor(rng: Rng, stage: DivisibilityStage, d: number): number {
  for (let i = 0; i < 200; i++) {
    const v = numberFor(rng, stage)
    if (lastDigitRule(v, d) !== (v % d === 0)) return v
  }
  return d === 3 ? 413 : 819
}

function divisibilityProblems(d: DivisibilityData, level: DivisibilityLevel): string[] {
  const problems: string[] = []
  if (!STAGE_DIVISORS[level.stage].includes(d.d))
    problems.push(`divisor ${d.d} is not in the level`)
  if (d.form === 'pick') {
    if (d.options.filter((v) => v % d.d === 0).length !== 1) problems.push('exactly one divisible')
    if (new Set(d.options).size !== 4) problems.push('four different numbers')
  } else if (d.n < 20) problems.push('at least two digits')
  return problems
}

const correctIndex = (d: DivisibilityData): number =>
  d.form === 'yesno' ? (d.n % d.d === 0 ? 0 : 1) : d.options.findIndex((v) => v % d.d === 0)

/** The end of v the rule looks at: "05" for the last two digits of 705. */
const endOf = (v: number, k: number) =>
  String(v % 10 ** k).padStart(Math.min(k, String(v).length), '0')

/** Why v is (not) divisible by d, by the rule (without the verdict). */
function whySteps(t: Toolkit, v: number, d: number): Said[] {
  const k = LAST_DIGITS[d]!
  if (d === 6) return [...whySteps(t, v, 2), ...whySteps(t, v, 3)]
  if (k === 0) {
    const s = digitSum(v)
    const digits = [...String(v)].map(Number)
    return [
      t.say('num.divisibility.step.sum', {
        n: v,
        sum: E.eq(E.add(...digits.map(n)), n(s)),
      }),
      t.say('num.divisibility.step.part', { x: s, d, yes: s % d === 0 ? 'yes' : 'no' }),
    ]
  }
  const end = endOf(v, k)
  const steps: Said[] = [t.say('num.divisibility.step.end', { n: v, k, end })]
  if (d === 4 || d === 8) {
    const x = v % 10 ** k
    steps.push(t.say('num.divisibility.step.part', { x, d, yes: x % d === 0 ? 'yes' : 'no' }))
  }
  return steps
}

const verdict = (t: Toolkit, v: number, d: number) =>
  t.say('num.divisibility.step.verdict', { n: v, d, yes: v % d === 0 ? 'yes' : 'no' })

export const divisibilityGenerator = defineGenerator({
  id: DIVISIBILITY_GENERATOR,
  skill: 'num.divisibility',
  levels: DIVISIBILITY_LEVELS,
  generate(level, rng): DivisibilityData {
    const d = rng.pick(STAGE_DIVISORS[level.stage])
    const sum = d === 3 || d === 9
    if (rng.chance(0.6)) {
      const v =
        sum && rng.chance(0.6)
          ? trapFor(rng, level.stage, d)
          : numberWith(rng, level.stage, d, rng.chance(0.5))
      return { form: 'yesno', n: v, d }
    }
    const options = new Set<number>([numberWith(rng, level.stage, d, true)])
    if (sum) {
      for (let i = 0; i < 50; i++) {
        const v = trapFor(rng, level.stage, d)
        if (v % d !== 0) {
          options.add(v)
          break
        }
      }
    }
    for (let i = 0; i < 50 && options.size < 4; i++)
      options.add(numberWith(rng, level.stage, d, false))
    return { form: 'pick', d, options: rng.shuffle([...options]) }
  },
  check: divisibilityProblems,
  answer: (d) => ({ kind: 'choice', count: d.form === 'yesno' ? 2 : 4, correct: correctIndex(d) }),
  bugs(d) {
    if (d.d !== 3 && d.d !== 9) return []
    const correct: AnswerValue = { kind: 'choice', index: correctIndex(d) }
    const tag = 'num.divisibility.last-digit-for-3'
    if (d.form === 'yesno') {
      return distinctBugs(correct, [
        { tag, answer: { kind: 'choice', index: lastDigitRule(d.n, d.d) ? 0 : 1 } },
      ])
    }
    const trap = d.options.findIndex((v) => v % d.d !== 0 && lastDigitRule(v, d.d))
    return distinctBugs(correct, [
      trap >= 0 ? { tag, answer: { kind: 'choice', index: trap } } : undefined,
    ])
  },
  render(d, t) {
    if (d.form === 'yesno') {
      return {
        ...t.say('num.divisibility.prompt.yesno', { n: d.n, d: d.d }),
        input: { kind: 'choice', options: yesNo(t) },
      }
    }
    return {
      ...t.say('num.divisibility.prompt.pick', { d: d.d }),
      input: { kind: 'choice', options: d.options.map((v) => t.num(v)) },
    }
  },
  explain(d, t) {
    const rule = t.say('num.divisibility.step.rule', { d: d.d })
    if (d.form === 'yesno') return [rule, ...whySteps(t, d.n, d.d), verdict(t, d.n, d.d)]
    const v = d.options[correctIndex(d)]!
    return [rule, ...whySteps(t, v, d.d), t.say('num.divisibility.step.only', { m: v, d: d.d })]
  },
  hints(d, t) {
    const v = d.form === 'yesno' ? d.n : d.options[correctIndex(d)]!
    return [t.say('num.divisibility.step.rule', { d: d.d }), whySteps(t, v, d.d)[0]!]
  },
  feedback(tag, d, t) {
    if (tag !== 'num.divisibility.last-digit-for-3') return undefined
    return t.say('num.divisibility.feedback.last-digit', { d: d.d, ex: d.d === 3 ? 13 : 19 })
  },
})
