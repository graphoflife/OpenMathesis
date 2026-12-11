/**
 * The percentage value (`pct.of`, theory.md sections 5 and 8 A): L1 benchmarks 50 %, 25 %, 20 %, 10
 * %, 1 %; L2 via 10 % and 5 %; L3 any rate by the rule of three; L4 estimating (choice).
 */
import { R, rat, toRappen, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  localized,
  moneyInput,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import {
  amount,
  barScene,
  BENCH,
  choiceBugs,
  ESTIMATE_BASES,
  ESTIMATE_RATES,
  FRIENDLY_BASES,
  isMoney,
  MONEY_BASES,
  mulEq,
  of,
  type Options,
  options,
  partSteps,
  pct,
  say,
} from './common.ts'

type OfStage = 'bench' | 'composed' | 'any' | 'estimate'

interface OfLevel extends LevelDef {
  readonly stage: OfStage
}

/**
 * - bare: p % of G. bar: the same on a percent bar. discount: the amount of a discount on a price G.
 * - estimate: p % of G with p near a benchmark b and G near a round B (choice).
 */
export type PctOfData =
  | { readonly form: 'bare' | 'bar' | 'discount'; readonly G: Rational; readonly p: number }
  | {
      readonly form: 'estimate'
      readonly G: number
      readonly p: number
      readonly B: number
      readonly b: number
    }

const OF_LEVELS: readonly OfLevel[] = [
  {
    b: -1.2,
    stage: 'bench',
    names: localized(
      '50 %, 25 %, 20 %, 10 %, 1 %',
      '50 %, 25 %, 20 %, 10 %, 1 %',
      '50%, 25%, 20%, 10%, 1%',
      '50%, 25%, 20%, 10%, 1%',
      '50 %, 25 %, 20 %, 10 %, 1 %',
    ),
  },
  {
    b: -0.5,
    stage: 'composed',
    names: localized(
      'Über 10 % und 5 %',
      'En passant par 10 % et 5 %',
      'Passando per il 10% e il 5%',
      'Via 10% and 5%',
      'Sur 10 % e 5 %',
    ),
  },
  {
    b: 0.3,
    stage: 'any',
    names: localized(
      'Beliebige Prozentsätze',
      'Taux quelconques',
      'Percentuali qualsiasi',
      'Any percentage',
      'Procents tgeinas',
    ),
  },
  {
    b: 1,
    stage: 'estimate',
    names: localized('Schätzen', 'Estimer', 'Stimare', 'Estimating', 'Stimar'),
  },
]

function ofOptions(d: Extract<PctOfData, { form: 'estimate' }>): Options {
  const est = of(d.B, d.b)
  return options(est, [
    ['pct.of.no-hundredth', rat(d.B * d.b)],
    ['pct.of.divided-by-pct', rat(d.B / d.b)],
    [undefined, R.div(est, rat(10))],
    [undefined, R.mul(est, rat(10))],
  ])
}

function ofProblems(d: PctOfData, level: OfLevel): string[] {
  const out: string[] = []
  if (d.form === 'estimate') {
    if (level.stage !== 'estimate') out.push('estimates only at stage 4')
    if (Math.abs(d.p - d.b) > 2 || d.p === d.b) out.push('estimate: rate near a benchmark')
    if (Math.abs(d.G - d.B) > d.B * 0.04 || d.G === d.B)
      out.push('estimate: base near a round number')
    if (ofOptions(d).values.length !== 4) out.push('estimate: four options')
    return out
  }
  const P = of(d.G, d.p)
  if (level.stage === 'estimate') out.push('stage 4 is estimates')
  if (d.p <= 0 || d.p >= 100) out.push('rate 1 to 99')
  switch (level.stage) {
    case 'bench':
      if (!BENCH[d.p] || d.p === 5 || !R.isInteger(P))
        out.push('bench: 50, 25, 20, 10, 1 with whole results')
      break
    case 'composed':
      if (BENCH[d.p] || d.p % 5 !== 0 || !R.isInteger(P))
        out.push('composed: multiples of 5, whole results')
      break
    case 'any':
      if (d.p % 5 === 0 || !isMoney(P)) out.push('any: other whole rates, money results')
      break
  }
  return out
}

function ofCandidate(level: OfLevel, rng: Rng): PctOfData {
  const form = rng.weighted([
    ['bare', 0.45],
    ['bar', 0.25],
    ['discount', 0.3],
  ] as const)
  switch (level.stage) {
    case 'bench':
      return { form, G: rat(rng.pick(FRIENDLY_BASES)), p: rng.pick([50, 25, 20, 10, 1]) }
    case 'composed':
      return {
        form,
        G: rat(rng.pick(FRIENDLY_BASES)),
        p: rng.pick([15, 30, 35, 40, 45, 60, 70, 75, 80, 90]),
      }
    case 'any':
      return { form, G: rat(rng.pick(MONEY_BASES)), p: rng.int(2, 98) }
    case 'estimate': {
      const B = rng.pick(ESTIMATE_BASES)
      const b = rng.pick(ESTIMATE_RATES)
      const dp = rng.pick([-2, -1, 1, 2])
      const dG = rng.int(1, Math.max(1, Math.floor(B * 0.03))) * (rng.chance(0.5) ? 1 : -1)
      return { form: 'estimate', G: B + dG, p: b + dp, B, b }
    }
  }
}

function renderOf(d: PctOfData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'estimate': {
      const o = ofOptions(d)
      return {
        ...say(t, 'pct.of.prompt.estimate', { p: pct(t, d.p), G: d.G }),
        input: { kind: 'choice', options: o.values.map((v) => t.num(v)) },
      }
    }
    case 'bar':
      return {
        ...say(t, 'pct.of.prompt.bar', { p: pct(t, d.p), G: d.G }),
        scenes: [
          barScene(
            t,
            [
              { p: d.p, top: '?' },
              { p: 100, top: d.G },
            ],
            false,
            d.p,
          ),
        ],
        input: { kind: 'number', keypad: 'decimal' },
      }
    case 'discount':
      return {
        ...say(t, 'pct.of.prompt.discount', { p: pct(t, d.p), G: t.money(toRappen(d.G)) }),
        input: moneyInput(t),
      }
    case 'bare':
      return {
        ...say(t, 'pct.of.prompt.bare', { p: pct(t, d.p), G: d.G }),
        input: { kind: 'number', keypad: 'decimal' },
      }
  }
}

function estimateOfSteps(t: Toolkit, d: Extract<PctOfData, { form: 'estimate' }>): Step[] {
  const est = of(d.B, d.b)
  return [
    say(t, 'pct.estimate.step.round', { p: pct(t, d.p), b: pct(t, d.b), G: d.G, B: d.B }),
    say(t, 'pct.estimate.step.of', { b: pct(t, d.b), B: d.B, E: est }),
  ]
}

function explainOf(d: PctOfData, t: Toolkit): Step[] {
  if (d.form === 'estimate') return estimateOfSteps(t, d)
  const isM = d.form === 'discount'
  const P = of(d.G, d.p)
  const steps = partSteps(t, d.G, d.p, isM)
  if (!BENCH[d.p] && d.p % 5 !== 0) {
    steps.push(say(t, 'pct.step.factor', { calc: mulEq(d.G, R.div(rat(d.p), rat(100))) }))
  }
  steps.push(
    say(t, 'pct.of.step.result', { p: pct(t, d.p), G: amount(t, d.G, isM), P: amount(t, P, isM) }),
  )
  return steps
}

function ofBugs(d: PctOfData): BugDef[] {
  if (d.form === 'estimate') return choiceBugs(ofOptions(d))
  const P = of(d.G, d.p)
  return distinctBugs(numberValue(P), [
    { tag: 'pct.of.divided-by-pct', answer: numberValue(R.div(d.G, rat(d.p))) },
    { tag: 'pct.of.no-hundredth', answer: numberValue(R.mul(d.G, rat(d.p))) },
    d.form === 'discount'
      ? { tag: 'pct.of.new-value-given', answer: numberValue(R.sub(d.G, P)) }
      : undefined,
  ])
}

/** The first number a rule-of-three hint can give: the benchmark, 10 % or 1 %. */
function firstStep(G: Rational, p: number): { p: number; v: Rational } {
  if (BENCH[p]) return { p, v: of(G, p) }
  if (p % 5 === 0) return { p: 10, v: of(G, 10) }
  return { p: 1, v: of(G, 1) }
}

function hintsOf(d: PctOfData, t: Toolkit): Said[] {
  if (d.form === 'estimate') {
    return [
      say(t, 'pct.estimate.hint.round'),
      say(t, 'pct.estimate.hint.near', { p: pct(t, d.p), b: pct(t, d.b), G: d.G, B: d.B }),
    ]
  }
  const f = firstStep(d.G, d.p)
  const isM = d.form === 'discount'
  return [
    say(t, 'pct.of.hint.bench'),
    say(t, 'pct.of.hint.first', { p: pct(t, f.p), G: amount(t, d.G, isM), v: amount(t, f.v, isM) }),
  ]
}

function feedbackOf(tag: string, d: PctOfData, t: Toolkit): Said | undefined {
  const G = d.form === 'estimate' ? rat(d.B) : d.G
  const isM = d.form === 'discount'
  switch (tag) {
    case 'pct.of.divided-by-pct':
      return say(t, 'pct.of.feedback.divided-by-pct', {
        p: pct(t, d.p),
        G: amount(t, G, isM),
        tenth: amount(t, of(G, 10), isM),
      })
    case 'pct.of.no-hundredth':
      return say(t, 'pct.of.feedback.no-hundredth', { G: amount(t, G, isM) })
    case 'pct.of.new-value-given':
      return say(t, 'pct.of.feedback.new-value-given', { p: pct(t, d.p), G: amount(t, G, isM) })
  }
  return undefined
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof OF_LEVELS)[number]['stage'], PctOfData>> = {
  bench: { form: 'bare', G: { n: 300, d: 1 }, p: 1 },
  composed: { form: 'discount', G: { n: 400, d: 1 }, p: 75 },
  any: { form: 'bare', G: { n: 20, d: 1 }, p: 33 },
  estimate: { form: 'estimate', G: 393, p: 48, B: 400, b: 50 },
}

export const pctOfGenerator = defineGenerator({
  id: 'pct.of.basic',
  skill: 'pct.of',
  levels: OF_LEVELS,
  candidate: ofCandidate,
  fallback: (level) => FALLBACK[level.stage],
  check: ofProblems,
  answer(d) {
    if (d.form === 'estimate') {
      const o = ofOptions(d)
      return { kind: 'choice', count: o.values.length, correct: o.correct }
    }
    return { kind: 'number', value: of(d.G, d.p) }
  },
  bugs: ofBugs,
  render: renderOf,
  explain: explainOf,
  hints: hintsOf,
  feedback: feedbackOf,
})
