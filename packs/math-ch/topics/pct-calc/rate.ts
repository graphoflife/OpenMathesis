/**
 * The percentage rate (`pct.rate`, theory.md sections 5 and 8 B): L1 out of 100, 50, 25, 20, 10; L2
 * reducing and expanding; L3 eighths and thirds; L4 estimating (choice).
 */
import { R, rat, type Rational, type Rng, E } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import {
  choiceBugs,
  eq,
  fieldScene,
  nudge,
  type Options,
  options,
  pct,
  pctLabel,
  places,
  rateSteps,
  roundTo,
  say,
} from './common.ts'

type RateStage = 'easy' | 'reduce' | 'divide' | 'estimate'

interface RateLevel extends LevelDef {
  readonly stage: RateStage
}

/**
 * - bare: how many percent are P of G. class: P of G children come by bike.
 *   field: a hundred square (or a field of 10, 20, 25, 50) with P cells coloured.
 * - estimate: P/G near a benchmark fraction (choice).
 */
export type PctRateData =
  | { readonly form: 'bare' | 'class' | 'field'; readonly P: number; readonly G: number }
  | {
      readonly form: 'estimate'
      readonly P: number
      readonly G: number
      readonly PB: number
      readonly B: number
    }

const RATE_LEVELS: readonly RateLevel[] = [
  {
    b: -1,
    stage: 'easy',
    names: localized(
      'Von 100, 50, 25, 20, 10',
      'Sur 100, 50, 25, 20, 10',
      'Su 100, 50, 25, 20, 10',
      'Out of 100, 50, 25, 20, 10',
      'Da 100, 50, 25, 20, 10',
    ),
  },
  {
    b: -0.3,
    stage: 'reduce',
    names: localized(
      'Kürzen und erweitern',
      'Simplifier et amplifier',
      'Semplificare e amplificare',
      'Reducing and expanding',
      'Simplifitgar ed amplifitgar',
    ),
  },
  {
    b: 0.4,
    stage: 'divide',
    names: localized(
      'Achtel und Drittel',
      'Huitièmes et tiers',
      'Ottavi e terzi',
      'Eighths and thirds',
      'Otgavels e terzs',
    ),
  },
  {
    b: 1,
    stage: 'estimate',
    names: localized('Schätzen', 'Estimer', 'Stimare', 'Estimating', 'Stimar'),
  },
]

const rateOf = (d: { P: number; G: number }): Rational => R.mul(rat(d.P, d.G), rat(100))

/** The answer: exact, or rounded to one decimal for thirds and sixths. */
function rateAnswer(d: PctRateData): Rational {
  const p = rateOf(d)
  return places(p) <= 2 ? p : roundTo(p, 1)
}

const RATE_ESTIMATES: readonly (readonly [number, number])[] = [
  [1, 2],
  [1, 3],
  [1, 4],
  [1, 5],
  [1, 10],
  [2, 3],
  [3, 4],
]

function rateOptions(d: Extract<PctRateData, { form: 'estimate' }>): Options {
  const b = rat(d.PB, d.B)
  return options(roundTo(R.mul(b, rat(100)), 0), [
    ['pct.rate.not-times-100', roundTo(b, 2)],
    ['pct.rate.inverted', roundTo(R.div(rat(100), b), 0)],
    ['pct.rate.part-as-pct', rat(d.P)],
    [undefined, roundTo(R.mul(b, rat(10)), 0)],
  ])
}

function rateProblems(d: PctRateData, level: RateLevel): string[] {
  const out: string[] = []
  if (d.P <= 0 || d.P >= d.G) out.push('part between 0 and the base')
  if (d.form === 'estimate') {
    if (level.stage !== 'estimate') out.push('estimates only at stage 4')
    const off = Math.abs(d.P / d.G - d.PB / d.B)
    if (off > 0.02 || d.P === d.PB || d.G === d.B)
      out.push('estimate: part and whole near round numbers')
    if (rateOptions(d).values.length !== 4) out.push('estimate: four options')
    return out
  }
  const p = rateOf(d)
  switch (level.stage) {
    case 'easy':
      if (![100, 50, 25, 20, 10].includes(d.G)) out.push('easy: base 100, 50, 25, 20 or 10')
      break
    case 'reduce':
      if ([100, 50, 25, 20, 10].includes(d.G) || !R.isInteger(p) || 100 % rat(d.P, d.G).d !== 0) {
        out.push('reduce: other bases, whole percent via hundredths')
      }
      break
    case 'divide': {
      const den = rat(d.P, d.G).d
      if (den !== 8 && den !== 3 && den !== 6) out.push('divide: eighths, thirds, sixths')
      break
    }
    case 'estimate':
      out.push('stage 4 is estimates')
  }
  if (d.form === 'field' && ![100, 50, 25, 20, 10].includes(d.G)) out.push('field: 10 to 100 cells')
  return out
}

function rateCandidate(level: RateLevel, rng: Rng): PctRateData {
  switch (level.stage) {
    case 'easy': {
      const G = rng.pick([100, 50, 25, 20, 10])
      const form = rng.weighted([
        ['bare', 0.4],
        ['class', 0.3],
        ['field', 0.3],
      ] as const)
      return { form, P: rng.int(1, G - 1), G }
    }
    case 'reduce': {
      const G = rng.pick([
        12, 16, 24, 30, 36, 40, 48, 60, 80, 120, 150, 160, 200, 250, 300, 400, 500,
      ])
      // Rates that give a whole part of this base (18 of 24 = 75 %).
      const rates = [5, 10, 15, 20, 25, 30, 40, 45, 60, 70, 75, 80, 90].filter(
        (p) => (G * p) % 100 === 0,
      )
      return { form: rng.chance(0.5) ? 'bare' : 'class', P: (G * rng.pick(rates)) / 100, G }
    }
    case 'divide': {
      const [num, den] = rng.pick([
        [1, 8],
        [3, 8],
        [5, 8],
        [7, 8],
        [1, 3],
        [2, 3],
        [1, 6],
        [5, 6],
      ] as const)
      const k = rng.int(1, den === 8 ? 5 : 8)
      return { form: rng.chance(0.5) ? 'bare' : 'class', P: num * k, G: den * k }
    }
    case 'estimate': {
      const [a, b] = rng.pick(RATE_ESTIMATES)
      const B = b * rng.int(5, 30) * 10
      const PB = (B * a) / b
      const G = B + nudge(rng, B)
      const P = PB + nudge(rng, PB)
      return { form: 'estimate', P, G, PB, B }
    }
  }
}

function renderRate(d: PctRateData, t: Toolkit): Prompt {
  const percentInput = {
    kind: 'number' as const,
    keypad: 'decimal' as const,
    after: '%',
  }
  const round = places(rateOf(d)) > 2
  switch (d.form) {
    case 'estimate': {
      const o = rateOptions(d)
      return {
        ...say(t, 'pct.rate.prompt.estimate', { P: d.P, G: d.G }),
        input: { kind: 'choice', options: o.values.map((v) => pctLabel(t, v)) },
      }
    }
    case 'field':
      return {
        ...say(t, 'pct.rate.prompt.field'),
        scenes: [fieldScene(d.G, d.P, true)],
        input: percentInput,
      }
    case 'class':
      return {
        ...say(t, round ? 'pct.rate.prompt.class-round' : 'pct.rate.prompt.class', {
          P: d.P,
          G: d.G,
          group: d.G <= 30 ? 'class' : 'school',
        }),
        input: percentInput,
      }
    case 'bare':
      return {
        ...say(t, round ? 'pct.rate.prompt.bare-round' : 'pct.rate.prompt.bare', {
          P: d.P,
          G: d.G,
        }),
        input: percentInput,
      }
  }
}

function explainRate(d: PctRateData, t: Toolkit): Step[] {
  if (d.form === 'estimate') {
    const o = rateOptions(d)
    return [
      say(t, 'pct.estimate.step.rate', {
        P: d.P,
        G: d.G,
        PB: d.PB,
        B: d.B,
        calc: eq(E.frac(d.PB, d.B), E.frac(rat(d.PB, d.B).n, rat(d.PB, d.B).d)),
      }),
      say(t, 'pct.estimate.step.rate-result', { p: pct(t, o.values[o.correct]!) }),
    ]
  }
  const steps: Step[] = []
  if (d.form === 'field') {
    steps.push({
      ...say(t, 'pct.rate.step.field', { P: d.P, G: d.G }),
      scene: fieldScene(d.G, d.P, false),
    })
  }
  steps.push(...rateSteps(t, d.P, d.G))
  const p = rateAnswer(d)
  steps.push(
    say(t, places(rateOf(d)) > 2 ? 'pct.rate.step.result-rounded' : 'pct.rate.step.result', {
      P: d.P,
      G: d.G,
      p: pct(t, p),
    }),
  )
  return steps
}

function rateBugs(d: PctRateData): BugDef[] {
  if (d.form === 'estimate') return choiceBugs(rateOptions(d))
  const r = rateAnswer(d)
  const ratio = rat(d.P, d.G)
  const clean = (x: Rational) => (places(x) <= 2 ? x : roundTo(x, 1))
  return distinctBugs(numberValue(r), [
    { tag: 'pct.rate.part-as-pct', answer: numberValue(d.P) },
    { tag: 'pct.rate.inverted', answer: numberValue(clean(R.div(rat(100), ratio))) },
    places(ratio) <= 4 ? { tag: 'pct.rate.not-times-100', answer: numberValue(ratio) } : undefined,
  ])
}

function hintsRate(d: PctRateData, t: Toolkit): Said[] {
  if (d.form === 'estimate') {
    return [
      say(t, 'pct.estimate.hint.round'),
      say(t, 'pct.estimate.hint.rate', { P: d.P, G: d.G, PB: d.PB, B: d.B }),
    ]
  }
  const f = rat(d.P, d.G)
  return [
    say(t, 'pct.rate.hint.fraction', { frac: E.frac(d.P, d.G) }),
    say(t, 100 % f.d === 0 ? 'pct.rate.hint.hundredths' : 'pct.rate.hint.divide', {
      P: d.P,
      G: d.G,
    }),
  ]
}

function feedbackRate(tag: string, d: PctRateData, t: Toolkit): Said | undefined {
  const ratio = rat(d.P, d.G)
  switch (tag) {
    case 'pct.rate.part-as-pct':
      return say(t, 'pct.rate.feedback.part-as-pct', { P: d.P, G: d.G })
    case 'pct.rate.inverted':
      return say(t, 'pct.rate.feedback.inverted', { P: d.P, G: d.G })
    case 'pct.rate.not-times-100': {
      const x = d.form === 'estimate' ? rat(d.PB, d.B) : ratio
      const shown = places(x) <= 4 ? x : roundTo(x, 2)
      return say(t, 'pct.rate.feedback.not-times-100', {
        x: shown,
        p: pct(t, R.mul(shown, rat(100))),
      })
    }
  }
  return undefined
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof RATE_LEVELS)[number]['stage'], PctRateData>> = {
  easy: { form: 'class', P: 7, G: 20 },
  reduce: { form: 'class', P: 96, G: 160 },
  divide: { form: 'class', P: 21, G: 24 },
  estimate: { form: 'estimate', P: 113, G: 546, PB: 110, B: 550 },
}

export const pctRateGenerator = defineGenerator({
  id: 'pct.rate.basic',
  skill: 'pct.rate',
  levels: RATE_LEVELS,
  candidate: rateCandidate,
  fallback: (level) => FALLBACK[level.stage],
  check: rateProblems,
  answer(d) {
    if (d.form === 'estimate') {
      const o = rateOptions(d)
      return { kind: 'choice', count: o.values.length, correct: o.correct }
    }
    return { kind: 'number', value: rateAnswer(d) }
  },
  bugs: rateBugs,
  render: renderRate,
  explain: explainRate,
  hints: hintsRate,
  feedback: feedbackRate,
})
