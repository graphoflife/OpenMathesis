/**
 * The base value (`pct.base`, theory.md sections 5 and 8 D): L1 benchmarks; L2 via 10 % or 1 %; L3
 * any rate; L4 estimating (choice).
 */
import { R, rat, toRappen, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  localized,
  moneyInput,
  type BugDef,
  type InputSpec,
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
  baseSteps,
  choiceBugs,
  ESTIMATE_RATES,
  FRIENDLY_BASES,
  isMoney,
  MONEY_BASES,
  of,
  type Options,
  options,
  pct,
  say,
} from './common.ts'

type BaseStage = 'bench' | 'tens' | 'any' | 'estimate'

interface BaseLevel extends LevelDef {
  readonly stage: BaseStage
}

/**
 * - bare: p % of a number are P; the number. bar: the same on a percent bar.
 *   goal: you have saved P, that is p % of your goal.
 * - estimate: p near a benchmark b, P near a round PB (choice).
 */
export type PctBaseData =
  | { readonly form: 'bare' | 'bar' | 'goal'; readonly G: Rational; readonly p: number }
  | {
      readonly form: 'estimate'
      readonly P: number
      readonly p: number
      readonly PB: number
      readonly b: number
    }

const BASE_LEVELS: readonly BaseLevel[] = [
  {
    b: -0.8,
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
    b: -0.1,
    stage: 'tens',
    names: localized(
      'Über 10 % oder 1 %',
      'En passant par 10 % ou 1 %',
      'Passando per il 10% o l’1%',
      'Via 10% or 1%',
      'Sur 10 % u 1 %',
    ),
  },
  {
    b: 0.6,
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
    b: 1.2,
    stage: 'estimate',
    names: localized('Schätzen', 'Estimer', 'Stimare', 'Estimating', 'Stimar'),
  },
]

const baseP = (d: Extract<PctBaseData, { form: 'bare' | 'bar' | 'goal' }>) => of(d.G, d.p)

function baseOptions(d: Extract<PctBaseData, { form: 'estimate' }>): Options {
  const est = rat((d.PB * 100) / d.b)
  return options(est, [
    ['pct.base.pct-of-given', R.div(rat(d.PB * d.b), rat(100))],
    ['pct.base.one-percent-only', rat(d.PB, d.b)],
    [undefined, R.div(est, rat(10))],
    [undefined, R.mul(est, rat(10))],
  ])
}

function baseProblems(d: PctBaseData, level: BaseLevel): string[] {
  const out: string[] = []
  if (d.form === 'estimate') {
    if (level.stage !== 'estimate') out.push('estimates only at stage 4')
    if (Math.abs(d.p - d.b) > 2 || d.p === d.b) out.push('estimate: rate near a benchmark')
    if (Math.abs(d.P - d.PB) > d.PB * 0.04 || d.P === d.PB)
      out.push('estimate: part near a round number')
    if (baseOptions(d).values.length !== 4) out.push('estimate: four options')
    return out
  }
  const P = baseP(d)
  if (level.stage === 'estimate') out.push('stage 4 is estimates')
  if (d.p <= 0 || d.p >= 100) out.push('rate 1 to 99')
  if (R.compare(d.G, rat(2000)) > 0) out.push('base at most 2000')
  switch (level.stage) {
    case 'bench':
      if (
        100 % d.p !== 0 ||
        d.p === 5 ||
        d.p === 4 ||
        d.p === 2 ||
        !R.isInteger(P) ||
        !R.isInteger(d.G)
      ) {
        out.push('bench: 50, 25, 20, 10, 1 with whole numbers')
      }
      break
    case 'tens':
      if (100 % d.p === 0 || d.p % 10 !== 0 || !R.isInteger(P) || !R.isInteger(d.G)) {
        out.push('tens: multiples of 10, whole numbers')
      }
      break
    case 'any':
      if (d.p % 10 === 0 || 100 % d.p === 0 || !isMoney(P) || !isMoney(d.G)) {
        out.push('any: other rates, money amounts')
      }
      break
  }
  return out
}

function baseCandidate(level: BaseLevel, rng: Rng): PctBaseData {
  const form = rng.weighted([
    ['bare', 0.4],
    ['bar', 0.3],
    ['goal', 0.3],
  ] as const)
  switch (level.stage) {
    case 'bench': {
      const p = rng.pick([50, 25, 20, 10, 1])
      const P = rng.int(2, p === 1 ? 9 : 60)
      return { form, G: rat((P * 100) / p), p }
    }
    case 'tens': {
      const p = rng.pick([30, 40, 60, 70, 80, 90])
      return { form, G: rat(rng.pick(FRIENDLY_BASES)), p }
    }
    case 'any':
      return { form, G: rat(rng.pick(MONEY_BASES)), p: rng.int(2, 98) }
    case 'estimate': {
      const b = rng.pick(ESTIMATE_RATES)
      const PB = rng.pick([40, 60, 80, 120, 150, 200, 300, 400, 600])
      const dP = rng.int(1, Math.max(1, Math.floor(PB * 0.03))) * (rng.chance(0.5) ? 1 : -1)
      return { form: 'estimate', P: PB + dP, p: b + rng.pick([-2, -1, 1, 2]), PB, b }
    }
  }
}

function renderBase(d: PctBaseData, t: Toolkit): Prompt {
  if (d.form === 'estimate') {
    const o = baseOptions(d)
    return {
      ...say(t, 'pct.base.prompt.estimate', { p: pct(t, d.p), P: d.P }),
      input: { kind: 'choice', options: o.values.map((v) => t.num(v)) },
    }
  }
  const P = baseP(d)
  const isM = d.form === 'goal'
  const input: InputSpec = isM ? moneyInput(t) : { kind: 'number', keypad: 'decimal' }
  switch (d.form) {
    case 'bar':
      return {
        ...say(t, 'pct.base.prompt.bar', { p: pct(t, d.p), P }),
        scenes: [
          barScene(
            t,
            [
              { p: d.p, top: P },
              { p: 100, top: '?' },
            ],
            false,
            d.p,
          ),
        ],
        input,
      }
    case 'goal':
      return {
        ...say(t, 'pct.base.prompt.goal', { p: pct(t, d.p), P: t.money(toRappen(P)) }),
        input,
      }
    case 'bare':
      return { ...say(t, 'pct.base.prompt.bare', { p: pct(t, d.p), P }), input }
  }
}

function explainBase(d: PctBaseData, t: Toolkit): Step[] {
  if (d.form === 'estimate') {
    const est = rat((d.PB * 100) / d.b)
    return [
      say(t, 'pct.estimate.step.base-round', { p: pct(t, d.p), b: pct(t, d.b), P: d.P, PB: d.PB }),
      say(t, 'pct.estimate.step.base', { b: pct(t, d.b), PB: d.PB, E: est }),
    ]
  }
  const isM = d.form === 'goal'
  return [
    ...baseSteps(t, baseP(d), d.p, isM),
    say(t, 'pct.base.step.result', { G: amount(t, d.G, isM) }),
  ]
}

function baseBugs(d: PctBaseData): BugDef[] {
  if (d.form === 'estimate') return choiceBugs(baseOptions(d))
  const P = baseP(d)
  return distinctBugs(numberValue(d.G), [
    { tag: 'pct.base.pct-of-given', answer: numberValue(of(P, d.p)) },
    { tag: 'pct.base.one-percent-only', answer: numberValue(R.div(P, rat(d.p))) },
  ])
}

function hintsBase(d: PctBaseData, t: Toolkit): Said[] {
  if (d.form === 'estimate') {
    return [
      say(t, 'pct.estimate.hint.round'),
      say(t, 'pct.estimate.hint.base', { p: pct(t, d.p), b: pct(t, d.b), P: d.P, PB: d.PB }),
    ]
  }
  const isM = d.form === 'goal'
  const P = baseP(d)
  const first =
    100 % d.p === 0
      ? say(t, 'pct.base.hint.times', { p: pct(t, d.p), k: 100 / d.p })
      : d.p % 10 === 0
        ? say(t, 'pct.base.hint.ten', { v: amount(t, R.div(P, rat(d.p / 10)), isM) })
        : say(t, 'pct.base.hint.one', { v: amount(t, R.div(P, rat(d.p)), isM) })
  return [say(t, 'pct.base.hint.whole', { P: amount(t, P, isM) }), first]
}

function feedbackBase(tag: string, d: PctBaseData, t: Toolkit): Said | undefined {
  const isM = d.form === 'goal'
  const P = d.form === 'estimate' ? rat(d.PB) : baseP(d)
  const p = d.form === 'estimate' ? d.b : d.p
  switch (tag) {
    case 'pct.base.pct-of-given':
      return say(t, 'pct.base.feedback.pct-of-given', { p: pct(t, p), P: amount(t, P, isM) })
    case 'pct.base.one-percent-only':
      return say(t, 'pct.base.feedback.one-percent-only', {
        v: amount(t, R.div(P, rat(p)), isM),
      })
  }
  return undefined
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof BASE_LEVELS)[number]['stage'], PctBaseData>> = {
  bench: { form: 'bar', G: { n: 76, d: 1 }, p: 25 },
  tens: { form: 'goal', G: { n: 500, d: 1 }, p: 70 },
  any: { form: 'bare', G: { n: 75, d: 1 }, p: 13 },
  estimate: { form: 'estimate', P: 201, p: 26, PB: 200, b: 25 },
}

export const pctBaseGenerator = defineGenerator({
  id: 'pct.base.basic',
  skill: 'pct.base',
  levels: BASE_LEVELS,
  candidate: baseCandidate,
  fallback: (level) => FALLBACK[level.stage],
  check: baseProblems,
  answer(d) {
    if (d.form === 'estimate') {
      const o = baseOptions(d)
      return { kind: 'choice', count: o.values.length, correct: o.correct }
    }
    return { kind: 'number', value: d.G }
  },
  bugs: baseBugs,
  render: renderBase,
  explain: explainBase,
  hints: hintsBase,
  feedback: feedbackBase,
})
