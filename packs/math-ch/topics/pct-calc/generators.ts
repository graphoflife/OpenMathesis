/**
 * Percentage calculations (theory.md). Friendly numbers on every level: the
 * calculator items of section 5 are replaced by estimates offered as choices,
 * so nothing needs a calculator. Pictures: the percent bar (`double-line`)
 * and the hundred square (`dot-field` with squares). Main methods: benchmarks
 * and the rule of three via 10 % or 1 % (section 8 A, B), the factor for
 * changes (C), the old value as the base (D).
 */
import { E, R, rat, type Expr, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type DotFieldScene,
  type DoubleLineScene,
  type LevelDef,
  type MessageArgs,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, fracExpr, numberValue } from '../../src/lib.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

// Numbers and words -----------------------------------------------------------------

type Num = number | Rational
const q = (x: Num): Rational => (typeof x === 'number' ? R.fromNumber(x) : x)
const n = (x: Num): Expr => E.num(q(x))
const of = (G: Num, p: Num): Rational => R.div(R.mul(q(G), q(p)), rat(100))
const places = (x: Rational): number => R.decimalPlaces(x) ?? 99
/** At most two decimals and a whole number of 5 Rappen. */
export const isMoney = (x: Rational): boolean => places(x) <= 2 && R.isInteger(R.mul(x, rat(20)))

/**
 * The Italian article before a percentage depends on the spoken number:
 * l’1 %, l’8 %, l’11 %, l’80 %; lo 0,5 %; otherwise il 25 %.
 */
export function itArticle(p: Rational): 'l' | 'lo' | 'il' {
  const w = R.floor(p)
  if (w === 0) return 'lo'
  if (w === 1 || w === 8 || w === 11 || (w >= 80 && w <= 89) || (w >= 800 && w <= 899)) return 'l'
  return 'il'
}

/**
 * "35 %" with its spoken form, for running text. In Italian it carries its
 * article ("il 35%"), so the Italian messages never add one before a rate.
 */
export const pct = (t: Toolkit, p: Num): Said => t.say('pct.pct', { p: q(p), a: itArticle(q(p)) })

/** "35 %" without an article, for choice options. */
export const pctLabel = (t: Toolkit, p: Num) => t.msg('pct.label', { p: q(p) })

/** Rates spoken in messages: 1 %, 5 %, 10 %, 50 %, 100 %. */
const fixed = (t: Toolkit) => ({
  one: pct(t, 1),
  five: pct(t, 5),
  ten: pct(t, 10),
  half: pct(t, 50),
  whole: pct(t, 100),
})

/** A message with the fixed rates as arguments. */
export const say = (t: Toolkit, key: string, args: MessageArgs = {}): Said =>
  t.say(key, { ...fixed(t), ...args })

/** "Fr. 62.95" or "Fr. 80.–", spoken "62 Franken 95". */
export function money(t: Toolkit, v: Num): Said {
  const x = q(v)
  const whole = R.isInteger(x)
  const fr = R.floor(x)
  return t.say('pct.money', {
    x: t.num(x, whole ? {} : { minFractionDigits: 2 }),
    fr,
    rp: Math.round((R.toNumber(x) - fr) * 100),
    cents: whole ? 'none' : 'some',
  })
}

const plainNum = (t: Toolkit, v: Num): Said => ({ text: t.num(q(v)), spoken: t.speak(q(v)) })
export const amount = (t: Toolkit, v: Num, isMoneyAmount: boolean): Said =>
  isMoneyAmount ? money(t, v) : plainNum(t, v)

/** Which benchmark rates are a simple fraction (section 5). */
const BENCH: Readonly<Record<number, { k: number; part: string }>> = {
  50: { k: 2, part: 'half' },
  25: { k: 4, part: 'quarter' },
  20: { k: 5, part: 'fifth' },
  10: { k: 10, part: 'tenth' },
  5: { k: 20, part: 'twentieth' },
  1: { k: 100, part: 'hundredth' },
}

export const eq = (left: Expr, right: Expr) => E.eq(left, right)
export const divEq = (a: Num, b: Num) => eq(E.divide(n(a), n(b)), n(R.div(q(a), q(b))))
export const mulEq = (a: Num, b: Num) => eq(E.mul(n(a), n(b)), n(R.mul(q(a), q(b))))

// Scenes -------------------------------------------------------------------------------

/** A mark on the percent bar: the rate below, the amount above ("?" when asked). */
export interface BarMark {
  readonly p: Num
  readonly top: Num | '?'
}

/**
 * A percent bar from 0 % to 100 % (or to 100 % + p for an increase): amounts
 * above, percent below. The 0 mark is left out when a mark sits close to it.
 * Money amounts show their Rappen (2.40), other numbers as they are (4.8).
 */
export function barScene(
  t: Toolkit,
  marks: readonly BarMark[],
  isMoneyAmount: boolean,
  shaded?: Num,
): DoubleLineScene {
  const end = Math.max(100, ...marks.map((m) => R.toNumber(q(m.p))))
  const at = (p: Num) => R.toNumber(q(p)) / end
  const label = (v: Num | '?') => {
    if (v === '?') return v
    const x = q(v)
    return t.num(x, isMoneyAmount && !R.isInteger(x) ? { minFractionDigits: 2 } : {})
  }
  const zero = marks.every((m) => at(m.p) >= 0.08)
  return {
    type: 'double-line',
    bar: true,
    marks: [
      ...(zero ? [{ at: 0, top: '0', bottom: '0' }] : []),
      ...marks.map((m) => ({ at: at(m.p), top: label(m.top), bottom: t.num(q(m.p)) })),
    ],
    ...(shaded === undefined ? {} : { shaded: at(shaded) }),
    ...(isMoneyAmount ? { topUnit: t.msg('pct.unit.money') } : {}),
    bottomUnit: '%',
  }
}

/** A hundred square (or a smaller field) with `filled` cells. */
export function fieldScene(total: number, filled: number, conceal: boolean): DotFieldScene {
  const [rows, cols] =
    total === 100
      ? [10, 10]
      : total === 50
        ? [5, 10]
        : total === 25
          ? [5, 5]
          : total === 20
            ? [4, 5]
            : [2, 5]
  return {
    type: 'dot-field',
    rows,
    cols,
    squares: true,
    fill: [{ count: filled, tone: 'a' }],
    ...(conceal ? { conceal: true } : {}),
  }
}

// Rule of three -------------------------------------------------------------------------

/** The steps from the whole G (100 %) to p % of it: a benchmark, via 10 % (and 5 %), or via 1 %. */
export function partSteps(t: Toolkit, G: Num, p: Num, isMoneyAmount: boolean): Step[] {
  const P = of(G, p)
  const pn = R.toNumber(q(p))
  const scene = (extra: BarMark[]) => barScene(t, [...extra, { p: 100, top: G }], isMoneyAmount)
  const bench = R.isInteger(q(p)) ? BENCH[pn] : undefined
  if (bench) {
    return [
      {
        ...say(t, 'pct.step.bench', { p: pct(t, p), part: bench.part, calc: divEq(G, bench.k) }),
        scene: scene([{ p, top: P }]),
      },
    ]
  }
  const g10 = R.div(q(G), rat(10))
  if (R.isInteger(q(p)) && pn % 10 === 0) {
    return [
      { ...say(t, 'pct.step.ten', { calc: divEq(G, 10) }), scene: scene([{ p: 10, top: g10 }]) },
      {
        ...say(t, 'pct.step.times', { p: pct(t, p), k: pn / 10, calc: mulEq(pn / 10, g10) }),
        scene: scene([{ p, top: P }]),
      },
    ]
  }
  if (R.isInteger(q(p)) && pn % 5 === 0) {
    const k = (pn - 5) / 10
    const g5 = R.div(g10, rat(2))
    const tens = k === 1 ? n(g10) : E.mul(E.num(k), n(g10))
    return [
      { ...say(t, 'pct.step.ten', { calc: divEq(G, 10) }), scene: scene([{ p: 10, top: g10 }]) },
      say(t, 'pct.step.five', { calc: divEq(g10, 2) }),
      {
        ...say(t, 'pct.step.sum', {
          p: pct(t, p),
          tens: pct(t, pn - 5),
          calc: eq(E.add(tens, n(g5)), n(P)),
        }),
        scene: scene([{ p, top: P }]),
      },
    ]
  }
  const g1 = R.div(q(G), rat(100))
  return [
    { ...say(t, 'pct.step.one', { calc: divEq(G, 100) }), scene: scene([{ p: 1, top: g1 }]) },
    {
      ...say(t, 'pct.step.times', { p: pct(t, p), k: q(p), calc: mulEq(p, g1) }),
      scene: scene([{ p, top: P }]),
    },
  ]
}

/** The steps from p % = P back to 100 %: a benchmark, via 10 %, or via 1 %. */
export function baseSteps(t: Toolkit, P: Num, p: Num, isMoneyAmount: boolean): Step[] {
  const G = R.div(R.mul(q(P), rat(100)), q(p))
  const pn = R.toNumber(q(p))
  const scene = (marks: BarMark[]) => barScene(t, marks, isMoneyAmount)
  if (R.isInteger(q(p)) && 100 % pn === 0) {
    return [
      {
        ...say(t, 'pct.step.base-bench', { p: pct(t, p), k: 100 / pn, calc: mulEq(100 / pn, P) }),
        scene: scene([
          { p, top: P },
          { p: 100, top: G },
        ]),
      },
    ]
  }
  if (R.isInteger(q(p)) && pn % 10 === 0) {
    const g10 = R.div(q(P), rat(pn / 10))
    return [
      {
        ...say(t, 'pct.step.base-ten', { p: pct(t, p), calc: divEq(P, pn / 10) }),
        scene: scene([
          { p: 10, top: g10 },
          { p, top: P },
        ]),
      },
      {
        ...say(t, 'pct.step.base-hundred', { k: 10, from: pct(t, 10), calc: mulEq(10, g10) }),
        scene: scene([
          { p, top: P },
          { p: 100, top: G },
        ]),
      },
    ]
  }
  const g1 = R.div(q(P), q(p))
  return [
    {
      ...say(t, 'pct.step.base-one', { p: pct(t, p), calc: divEq(P, p) }),
      scene: scene([
        { p: 1, top: g1 },
        { p, top: P },
      ]),
    },
    {
      ...say(t, 'pct.step.base-hundred', { k: 100, from: pct(t, 1), calc: mulEq(100, g1) }),
      scene: scene([
        { p, top: P },
        { p: 100, top: G },
      ]),
    },
  ]
}

/**
 * P/G as hundredths: expand the fraction (bases dividing 100), reduce and then
 * expand it, or divide (eighths; thirds and sixths rounded to one decimal).
 */
function rateSteps(t: Toolkit, P: number, G: number): Step[] {
  const f = rat(P, G)
  const p = R.mul(f, rat(100))
  const steps: Step[] = [say(t, 'pct.rate.step.fraction', { P, G, calc: fracExpr(P, G) })]
  if (100 % f.d === 0) {
    const hundredths = R.toNumber(p)
    let from = fracExpr(P, G)
    if (100 % G !== 0) {
      from = fracExpr(f.n, f.d)
      steps.push(say(t, 'pct.rate.step.reduce', { calc: eq(fracExpr(P, G), from) }))
    }
    if (G !== 100 && (100 % G === 0 || f.d !== 100)) {
      steps.push(say(t, 'pct.rate.step.expand', { calc: eq(from, fracExpr(hundredths, 100)) }))
    }
    steps.push(say(t, 'pct.rate.step.percent', { frac: fracExpr(hundredths, 100), p: pct(t, p) }))
    return steps
  }
  const d = R.div(rat(P), rat(G))
  if (places(d) <= 4) {
    steps.push(say(t, 'pct.rate.step.divide', { calc: divEq(P, G) }))
    steps.push(say(t, 'pct.rate.step.percent', { frac: n(d), p: pct(t, p) }))
    return steps
  }
  // Thirds and sixths: 5 : 6 = 0.8333…, rounded to one decimal of a percent.
  steps.push(
    say(t, 'pct.rate.step.divide-repeating', {
      calc: E.divide(E.num(P), E.num(G)),
      d: roundTo(d, 4),
      p: pct(t, roundTo(p, 1)),
    }),
  )
  return steps
}

/** x rounded half up to `k` decimals. */
export function roundTo(x: Rational, k: number): Rational {
  const scale = 10 ** k
  const scaled = R.mul(x, rat(scale))
  const fl = R.floor(scaled)
  const up = R.compare(R.sub(scaled, rat(fl)), rat(1, 2)) >= 0
  return rat(up ? fl + 1 : fl, scale)
}

// Estimates ----------------------------------------------------------------------------

/** Values offered for an estimate, sorted, with the index of the right one and of tagged ones. */
interface Options {
  readonly values: Rational[]
  readonly correct: number
  readonly tags: readonly (readonly [string, number])[]
}

function options(
  correct: Rational,
  wrong: readonly (readonly [string | undefined, Rational])[],
): Options {
  const values: Rational[] = [correct]
  const tagged: [string, Rational][] = []
  for (const [tag, v] of wrong) {
    if (values.length === 4 || values.some((w) => R.eq(w, v)) || R.sign(v) <= 0) continue
    values.push(v)
    if (tag) tagged.push([tag, v])
  }
  values.sort((a, b) => R.compare(a, b))
  const index = (v: Rational) => values.findIndex((w) => R.eq(w, v))
  return {
    values,
    correct: index(correct),
    tags: tagged.map(([tag, v]) => [tag, index(v)] as const),
  }
}

const choiceBugs = (o: Options): BugDef[] =>
  distinctBugs(
    { kind: 'choice', index: o.correct },
    o.tags.map(([tag, index]) => ({ tag, answer: { kind: 'choice' as const, index } })),
  )

/** A small non-zero step away from a round number x: at most 3 % of it. */
const nudge = (rng: Rng, x: number): number =>
  rng.int(1, Math.max(1, Math.floor(x * 0.03))) * (rng.chance(0.5) ? 1 : -1)

/** Rounded bases for estimates and the benchmark rates near the given rate. */
const ESTIMATE_BASES = [400, 600, 800, 1200, 2000, 3000, 4000, 6000, 8000]
const ESTIMATE_RATES = [10, 20, 25, 50]

// pct.of ------------------------------------------------------------------------------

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
    names: same(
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
    names: same(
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
    names: same(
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
    names: same('Schätzen', 'Estimer', 'Stimare', 'Estimating', 'Stimar'),
  },
]

const FRIENDLY_BASES = [40, 60, 80, 120, 160, 200, 240, 300, 360, 400, 500, 600, 700, 800, 900]
const MONEY_BASES = [20, 40, 45, 60, 75, 80, 120, 150, 240, 250, 360, 480, 500, 640, 800]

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
        ...say(t, 'pct.of.prompt.discount', { p: pct(t, d.p), G: money(t, d.G) }),
        input: { kind: 'number', keypad: 'decimal', after: t.msg('pct.unit.money') },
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

export const pctOfGenerator = defineGenerator({
  id: 'pct.of.basic',
  skill: 'pct.of',
  levels: OF_LEVELS,
  generate(level, rng): PctOfData {
    for (let i = 0; i < 200; i++) {
      const data = ofCandidate(level, rng)
      if (ofProblems(data, level).length === 0) return data
    }
    return level.stage === 'estimate'
      ? { form: 'estimate', G: 7950, p: 48, B: 8000, b: 50 }
      : { form: 'bare', G: rat(240), p: level.stage === 'bench' ? 25 : 35 }
  },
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

// pct.rate -----------------------------------------------------------------------------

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
    names: same(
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
    names: same(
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
    names: same(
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
    names: same('Schätzen', 'Estimer', 'Stimare', 'Estimating', 'Stimar'),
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
        calc: eq(fracExpr(d.PB, d.B), fracExpr(rat(d.PB, d.B).n, rat(d.PB, d.B).d)),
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
    say(t, 'pct.rate.hint.fraction', { frac: fracExpr(d.P, d.G) }),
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

export const pctRateGenerator = defineGenerator({
  id: 'pct.rate.basic',
  skill: 'pct.rate',
  levels: RATE_LEVELS,
  generate(level, rng): PctRateData {
    for (let i = 0; i < 200; i++) {
      const data = rateCandidate(level, rng)
      if (rateProblems(data, level).length === 0) return data
    }
    return level.stage === 'estimate'
      ? { form: 'estimate', P: 198, G: 610, PB: 200, B: 600 }
      : { form: 'bare', P: 7, G: 20 }
  },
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

// pct.base -----------------------------------------------------------------------------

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
    names: same(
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
    names: same(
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
    names: same(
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
    names: same('Schätzen', 'Estimer', 'Stimare', 'Estimating', 'Stimar'),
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
  const input = {
    kind: 'number' as const,
    keypad: 'decimal' as const,
    ...(isM ? { after: t.msg('pct.unit.money') } : {}),
  }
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
      return { ...say(t, 'pct.base.prompt.goal', { p: pct(t, d.p), P: money(t, P) }), input }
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

export const pctBaseGenerator = defineGenerator({
  id: 'pct.base.basic',
  skill: 'pct.base',
  levels: BASE_LEVELS,
  generate(level, rng): PctBaseData {
    for (let i = 0; i < 200; i++) {
      const data = baseCandidate(level, rng)
      if (baseProblems(data, level).length === 0) return data
    }
    return level.stage === 'estimate'
      ? { form: 'estimate', P: 302, p: 49, PB: 300, b: 50 }
      : { form: 'bare', G: rat(80), p: level.stage === 'bench' ? 25 : 30 }
  },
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

// pct.change ---------------------------------------------------------------------------

type ChangeStage = 'two-steps' | 'factor' | 'rate' | 'back' | 'twice'

interface ChangeLevel extends LevelDef {
  readonly stage: ChangeStage
}

type Dir = 'up' | 'down'
type Ctx = 'sale' | 'raise' | 'vat'

/**
 * - new: G changed by p % (sale: down; raise: pocket money up; vat: up by a VAT rate given as an example).
 * - factor: the factor for "up or down by p %".
 * - rate: the change from G to N in percent.
 * - back: the old value G from the new value after a discount (sale) or VAT (vat).
 * - twice: two changes in a row (extended).
 */
export type PctChangeData =
  | { readonly form: 'new'; readonly G: Rational; readonly p: Rational; readonly ctx: Ctx }
  | { readonly form: 'factor'; readonly p: number; readonly dir: Dir }
  | { readonly form: 'rate'; readonly G: number; readonly p: number; readonly dir: Dir }
  | {
      readonly form: 'back'
      readonly G: Rational
      readonly p: Rational
      readonly ctx: 'sale' | 'vat'
    }
  | {
      readonly form: 'twice'
      readonly G: number
      readonly p1: number
      readonly dir1: Dir
      readonly p2: number
      readonly dir2: Dir
    }

const CHANGE_LEVELS: readonly ChangeLevel[] = [
  {
    b: -0.9,
    stage: 'two-steps',
    names: same(
      'Neuer Wert in zwei Schritten',
      'Nouvelle valeur en deux étapes',
      'Nuovo valore in due passi',
      'New value in two steps',
      'Nova valur en dus pass',
    ),
  },
  {
    b: -0.2,
    stage: 'factor',
    names: same(
      'Mit dem Faktor',
      'Avec le facteur',
      'Con il fattore',
      'With the factor',
      'Cun il factur',
    ),
  },
  {
    b: 0.4,
    stage: 'rate',
    names: same(
      'Änderung in Prozent',
      'Variation en pourcentage',
      'Variazione percentuale',
      'Percentage change',
      'Midada en procents',
    ),
  },
  {
    b: 1,
    stage: 'back',
    names: same(
      'Zurück zum Grundwert',
      'Retour à la valeur de départ',
      'Ritorno al valore di base',
      'Back to the original value',
      'Enavos a la valur da basa',
    ),
  },
  {
    b: 1.6,
    stage: 'twice',
    extended: true,
    names: same(
      'Zwei Änderungen nacheinander',
      'Deux variations successives',
      'Due variazioni di seguito',
      'Two changes in a row',
      'Duas midadas ina suenter l’autra',
    ),
  },
]

/** The example VAT rate (section 1: the normal Swiss rate on 2026-12-04; an example, not a fact). */
export const VAT = rat(81, 10)
/** Net prices whose price with VAT is a whole number of 5 Rappen. */
const VAT_BASES = [50, 100, 150, 200, 250, 300, 400, 500]

const dirOf = (ctx: Ctx): Dir => (ctx === 'sale' ? 'down' : 'up')
const factorOf = (p: Num, dir: Dir): Rational =>
  dir === 'up' ? R.add(rat(1), R.div(q(p), rat(100))) : R.sub(rat(1), R.div(q(p), rat(100)))
const changed = (G: Num, p: Num, dir: Dir): Rational => R.mul(q(G), factorOf(p, dir))

function changeAnswer(d: PctChangeData): Rational {
  switch (d.form) {
    case 'new':
      return changed(d.G, d.p, dirOf(d.ctx))
    case 'factor':
      return factorOf(d.p, d.dir)
    case 'rate':
      return rat(d.p)
    case 'back':
      return d.G
    case 'twice':
      return changed(changed(d.G, d.p1, d.dir1), d.p2, d.dir2)
  }
}

const newValue = (d: Extract<PctChangeData, { form: 'back' }>): Rational =>
  changed(d.G, d.p, d.ctx === 'sale' ? 'down' : 'up')
const rateN = (d: Extract<PctChangeData, { form: 'rate' }>): Rational => changed(d.G, d.p, d.dir)

function changeProblems(d: PctChangeData, level: ChangeLevel): string[] {
  const out: string[] = []
  const stage: Readonly<Record<PctChangeData['form'], readonly ChangeStage[]>> = {
    new: ['two-steps', 'factor'],
    factor: ['factor'],
    rate: ['rate'],
    back: ['back'],
    twice: ['twice'],
  }
  if (!stage[d.form].includes(level.stage)) out.push(`${d.form} not at stage ${level.stage}`)
  switch (d.form) {
    case 'new': {
      const N = changeAnswer(d)
      if (!isMoney(N) || !isMoney(d.G)) out.push('new: money amounts')
      const pn = R.toNumber(d.p)
      if (level.stage === 'two-steps' && (!BENCH[pn] || !R.isInteger(N) || d.ctx === 'vat')) {
        out.push('two steps: benchmark rates, whole results')
      }
      if (d.ctx === 'vat' && !R.eq(d.p, VAT)) out.push('vat: the example rate')
      if (d.ctx === 'sale' && pn >= 100) out.push('sale below 100 %')
      break
    }
    case 'factor':
      if (d.p <= 0 || d.p >= 100 || d.p % 5 !== 0) out.push('factor: rates 5 to 95')
      break
    case 'rate': {
      const N = rateN(d)
      if (!R.isInteger(N) || d.p % 5 !== 0 || d.p > 60)
        out.push('rate: whole values, rates of 5 to 60')
      break
    }
    case 'back': {
      const N = newValue(d)
      if (!isMoney(N) || !isMoney(d.G)) out.push('back: money amounts')
      if (d.ctx === 'sale' && !R.isInteger(N)) out.push('back: whole price after the discount')
      break
    }
    case 'twice': {
      const A = changed(d.G, d.p1, d.dir1)
      const N = changeAnswer(d)
      if (!R.isInteger(A) || !isMoney(N)) out.push('twice: whole first value, money result')
      if (d.dir1 === d.dir2) out.push('twice: one increase and one decrease')
      break
    }
  }
  return out
}

function changeCandidate(level: ChangeLevel, rng: Rng): PctChangeData {
  switch (level.stage) {
    case 'two-steps':
      return {
        form: 'new',
        G: rat(rng.pick([20, 40, 60, 80, 120, 160, 200, 240, 300, 400])),
        p: rat(rng.pick([50, 25, 20, 10])),
        ctx: rng.chance(0.6) ? 'sale' : 'raise',
      }
    case 'factor': {
      const k = rng.weighted([
        ['factor', 0.35],
        ['vat', 0.2],
        ['new', 0.45],
      ] as const)
      if (k === 'factor') {
        return {
          form: 'factor',
          p: rng.pick([5, 15, 20, 25, 30, 35, 40, 60, 75]),
          dir: rng.chance(0.5) ? 'up' : 'down',
        }
      }
      if (k === 'vat') return { form: 'new', G: rat(rng.pick(VAT_BASES)), p: VAT, ctx: 'vat' }
      return {
        form: 'new',
        G: rat(rng.pick(MONEY_BASES)),
        p: rat(rng.pick([15, 30, 35, 40, 45, 60, 70, 75])),
        ctx: rng.chance(0.6) ? 'sale' : 'raise',
      }
    }
    case 'rate':
      return {
        form: 'rate',
        G: rng.pick([20, 40, 60, 80, 120, 160, 200, 240, 400, 500]),
        p: rng.pick([5, 10, 15, 20, 25, 30, 40, 50, 60]),
        dir: rng.chance(0.5) ? 'up' : 'down',
      }
    case 'back':
      if (rng.chance(0.35)) {
        return { form: 'back', G: rat(rng.pick(VAT_BASES)), p: VAT, ctx: 'vat' }
      }
      return {
        form: 'back',
        G: rat(rng.pick([40, 50, 60, 80, 100, 120, 150, 160, 200, 240, 250, 300, 400, 500])),
        p: rat(rng.pick([10, 20, 25, 30, 40, 50])),
        ctx: 'sale',
      }
    case 'twice': {
      // One increase and one decrease, often by the same rate: +10 % then −10 % is not 0 %.
      const p1 = rng.pick([10, 20, 25, 50])
      const up = rng.chance(0.6)
      return {
        form: 'twice',
        G: rng.pick([40, 80, 100, 200, 400, 800]),
        p1,
        dir1: up ? 'up' : 'down',
        p2: rng.chance(0.5) ? p1 : rng.pick([10, 20, 25, 50]),
        dir2: up ? 'down' : 'up',
      }
    }
  }
}

const CHANGE_FALLBACK: Readonly<Record<ChangeStage, PctChangeData>> = {
  'two-steps': { form: 'new', G: rat(80), p: rat(25), ctx: 'sale' },
  factor: { form: 'factor', p: 15, dir: 'up' },
  rate: { form: 'rate', G: 80, p: 25, dir: 'up' },
  back: { form: 'back', G: rat(100), p: rat(20), ctx: 'sale' },
  twice: { form: 'twice', G: 200, p1: 10, dir1: 'up', p2: 10, dir2: 'down' },
}

function renderChange(d: PctChangeData, t: Toolkit): Prompt {
  const moneyInput = {
    kind: 'number' as const,
    keypad: 'decimal' as const,
    after: t.msg('pct.unit.money'),
  }
  switch (d.form) {
    case 'new':
      return {
        ...say(t, `pct.change.prompt.${d.ctx}`, { G: money(t, d.G), p: pct(t, d.p) }),
        input: moneyInput,
      }
    case 'factor':
      return {
        ...say(t, `pct.change.prompt.factor-${d.dir}`, { p: pct(t, d.p) }),
        input: { kind: 'number', keypad: 'decimal' },
      }
    case 'rate':
      return {
        ...say(t, `pct.change.prompt.rate-${d.dir}`, { G: money(t, d.G), N: money(t, rateN(d)) }),
        input: { kind: 'number', keypad: 'decimal', after: '%' },
      }
    case 'back':
      return {
        ...say(t, `pct.change.prompt.back-${d.ctx}`, { N: money(t, newValue(d)), p: pct(t, d.p) }),
        input: moneyInput,
      }
    case 'twice':
      return {
        ...say(t, 'pct.change.prompt.twice', {
          G: money(t, d.G),
          c1: say(t, `pct.change.word.${d.dir1}`, { p: pct(t, d.p1) }),
          c2: say(t, `pct.change.word.${d.dir2}`, { p: pct(t, d.p2) }),
        }),
        input: moneyInput,
      }
  }
}

/** "You pay 75 %, so times 0.75." */
function factorStep(t: Toolkit, p: Num, dir: Dir): Step {
  const share = dir === 'up' ? R.add(rat(100), q(p)) : R.sub(rat(100), q(p))
  return say(t, 'pct.change.step.factor', {
    dir,
    p: pct(t, p),
    share: pct(t, share),
    f: factorOf(p, dir),
  })
}

function explainChange(d: PctChangeData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'new': {
      const dir = dirOf(d.ctx)
      const N = changeAnswer(d)
      const P = of(d.G, d.p)
      if (R.isInteger(d.p) && BENCH[R.toNumber(d.p)] && d.ctx !== 'vat') {
        return [
          ...partSteps(t, d.G, d.p, true),
          {
            ...say(t, 'pct.change.step.new', {
              dir,
              calc: eq(dir === 'up' ? E.add(n(d.G), n(P)) : E.sub(n(d.G), n(P)), n(N)),
            }),
            scene: barScene(
              t,
              [
                { p: dir === 'up' ? 100 : R.sub(rat(100), d.p), top: dir === 'up' ? d.G : N },
                { p: dir === 'up' ? R.add(rat(100), d.p) : 100, top: dir === 'up' ? N : d.G },
              ],
              true,
              dir === 'up' ? 100 : R.sub(rat(100), d.p),
            ),
          },
          say(t, 'pct.change.step.result', { N: money(t, N) }),
        ]
      }
      return [
        factorStep(t, d.p, dir),
        say(t, 'pct.change.step.times', { calc: mulEq(d.G, factorOf(d.p, dir)) }),
        say(t, 'pct.change.step.result', { N: money(t, N) }),
      ]
    }
    case 'factor':
      return [
        factorStep(t, d.p, d.dir),
        say(t, 'pct.change.step.factor-result', { f: factorOf(d.p, d.dir) }),
      ]
    case 'rate': {
      const N = rateN(d)
      const diff = R.abs(R.sub(N, rat(d.G)))
      return [
        say(t, 'pct.change.step.diff', {
          calc: eq(d.dir === 'up' ? E.sub(n(N), n(d.G)) : E.sub(n(d.G), n(N)), n(diff)),
        }),
        say(t, 'pct.change.step.of-old', { d: money(t, diff), G: money(t, d.G) }),
        ...rateSteps(t, R.toNumber(diff), d.G),
        say(t, 'pct.change.step.rate-result', { dir: d.dir, p: pct(t, d.p) }),
      ]
    }
    case 'back': {
      const N = newValue(d)
      const dir: Dir = d.ctx === 'sale' ? 'down' : 'up'
      const share = dir === 'up' ? R.add(rat(100), d.p) : R.sub(rat(100), d.p)
      const first = say(t, 'pct.change.step.back-share', {
        N: money(t, N),
        share: pct(t, share),
        p: pct(t, d.p),
        dir,
      })
      // With VAT the factor is quicker (theory.md section 8 C); after a discount, the rule of three.
      const middle =
        d.ctx === 'vat'
          ? [
              say(t, 'pct.change.step.back-factor', {
                f: factorOf(d.p, dir),
                calc: divEq(N, factorOf(d.p, dir)),
              }),
            ]
          : [
              {
                ...say(t, 'pct.change.step.back-one', { calc: divEq(N, share) }),
                scene: barScene(
                  t,
                  [
                    { p: share, top: N },
                    { p: 100, top: '?' },
                  ],
                  true,
                  share,
                ),
              },
              say(t, 'pct.change.step.back-hundred', { calc: mulEq(100, R.div(N, share)) }),
            ]
      return [
        first,
        ...middle,
        say(t, 'pct.change.step.back-result', { ctx: d.ctx, G: money(t, d.G) }),
      ]
    }
    case 'twice': {
      const A = changed(d.G, d.p1, d.dir1)
      const N = changeAnswer(d)
      return [
        say(t, 'pct.change.step.first', { calc: mulEq(d.G, factorOf(d.p1, d.dir1)) }),
        say(t, 'pct.change.step.second', {
          A: money(t, A),
          calc: mulEq(A, factorOf(d.p2, d.dir2)),
        }),
        say(t, 'pct.change.step.result', { N: money(t, N) }),
      ]
    }
  }
}

function changeBugs(d: PctChangeData): BugDef[] {
  const r = changeAnswer(d)
  switch (d.form) {
    case 'new': {
      const dir = dirOf(d.ctx)
      return distinctBugs(numberValue(r), [
        { tag: 'pct.change.only-change', answer: numberValue(of(d.G, d.p)) },
        // A negative price is no answer anyone gives: no bug for 50 % off Fr. 40.–.
        dir === 'up' || R.compare(d.G, d.p) > 0
          ? {
              tag: 'pct.change.pct-as-francs',
              answer: numberValue(dir === 'up' ? R.add(d.G, d.p) : R.sub(d.G, d.p)),
            }
          : undefined,
      ])
    }
    case 'rate': {
      const N = rateN(d)
      const diff = R.abs(R.sub(N, rat(d.G)))
      const wrong = R.mul(R.div(diff, N), rat(100))
      return distinctBugs(numberValue(r), [
        {
          tag: 'pct.change.rate-of-new',
          answer: numberValue(places(wrong) <= 2 ? wrong : roundTo(wrong, 1)),
        },
      ])
    }
    case 'back': {
      const N = newValue(d)
      return distinctBugs(numberValue(r), [
        {
          tag: 'pct.change.reverse-on-new',
          answer: numberValue(roundTo(changed(N, d.p, d.ctx === 'sale' ? 'up' : 'down'), 2)),
        },
      ])
    }
    default:
      return []
  }
}

function hintsChange(d: PctChangeData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'new': {
      const dir = dirOf(d.ctx)
      const share = dir === 'up' ? R.add(rat(100), d.p) : R.sub(rat(100), d.p)
      return [
        say(t, 'pct.change.hint.two-steps'),
        say(t, 'pct.change.hint.share', { share: pct(t, share) }),
      ]
    }
    case 'factor': {
      const share = d.dir === 'up' ? 100 + d.p : 100 - d.p
      return [
        say(t, 'pct.change.hint.hundred'),
        say(t, 'pct.change.hint.share', { share: pct(t, share) }),
      ]
    }
    case 'rate': {
      const diff = R.abs(R.sub(rateN(d), rat(d.G)))
      return [
        say(t, 'pct.change.hint.old', { G: money(t, d.G) }),
        say(t, 'pct.change.hint.diff', { d: money(t, diff), G: money(t, d.G) }),
      ]
    }
    case 'back': {
      const share = d.ctx === 'sale' ? R.sub(rat(100), d.p) : R.add(rat(100), d.p)
      return [
        say(t, 'pct.change.hint.back', { N: money(t, newValue(d)), share: pct(t, share) }),
        say(t, 'pct.change.hint.back-one', { calc: E.divide(n(newValue(d)), n(share)) }),
      ]
    }
    case 'twice':
      return [
        say(t, 'pct.change.hint.second'),
        say(t, 'pct.change.hint.first', { A: money(t, changed(d.G, d.p1, d.dir1)) }),
      ]
  }
}

function feedbackChange(tag: string, d: PctChangeData, t: Toolkit): Said | undefined {
  switch (tag) {
    case 'pct.change.only-change':
      return d.form === 'new'
        ? say(t, 'pct.change.feedback.only-change', { dir: dirOf(d.ctx) })
        : undefined
    case 'pct.change.pct-as-francs':
      return d.form === 'new'
        ? say(t, 'pct.change.feedback.pct-as-francs', {
            p: pct(t, d.p),
            francs: money(t, d.p),
            G: money(t, d.G),
          })
        : undefined
    case 'pct.change.rate-of-new':
      return d.form === 'rate'
        ? say(t, 'pct.change.feedback.rate-of-new', { N: money(t, rateN(d)), G: money(t, d.G) })
        : undefined
    case 'pct.change.reverse-on-new': {
      if (d.form !== 'back') return undefined
      const share = d.ctx === 'sale' ? R.sub(rat(100), d.p) : R.add(rat(100), d.p)
      return say(t, 'pct.change.feedback.reverse-on-new', {
        p: pct(t, d.p),
        N: money(t, newValue(d)),
        share: pct(t, share),
      })
    }
  }
  return undefined
}

export const pctChangeGenerator = defineGenerator({
  id: 'pct.change.basic',
  skill: 'pct.change',
  levels: CHANGE_LEVELS,
  generate(level, rng): PctChangeData {
    for (let i = 0; i < 200; i++) {
      const data = changeCandidate(level, rng)
      if (changeProblems(data, level).length === 0) return data
    }
    return CHANGE_FALLBACK[level.stage]
  },
  check: changeProblems,
  answer: (d) => ({ kind: 'number', value: changeAnswer(d) }),
  bugs: changeBugs,
  render: renderChange,
  explain: explainChange,
  hints: hintsChange,
  feedback: feedbackChange,
})

// pct.interest -------------------------------------------------------------------------

type InterestStage = 'year' | 'balance' | 'months' | 'unknown' | 'days'

interface InterestLevel extends LevelDef {
  readonly stage: InterestStage
}

/**
 * - year: the interest for one year. balance: the balance after one year.
 * - months: interest for m months (Marchzins); `late`: default interest of 5 % on an invoice.
 * - rate: the yearly rate from K and Z. capital: K from Z and p.
 * - days: interest for d days with 360 days a year (extended).
 */
export type PctInterestData =
  | {
      readonly form: 'year' | 'balance'
      readonly K: number
      readonly p: Rational
      readonly ctx: 'savings' | 'suppose'
    }
  | {
      readonly form: 'months'
      readonly K: number
      readonly p: number
      readonly m: number
      readonly ctx: 'suppose' | 'late'
    }
  | { readonly form: 'rate' | 'capital'; readonly K: number; readonly p: Rational }
  | { readonly form: 'days'; readonly K: number; readonly p: number; readonly days: number }

const INTEREST_LEVELS: readonly InterestLevel[] = [
  {
    b: -0.8,
    stage: 'year',
    names: same(
      'Jahreszins',
      'Intérêt annuel',
      'Interesse annuo',
      'Interest for a year',
      'Tschains annual',
    ),
  },
  {
    b: -0.2,
    stage: 'balance',
    names: same(
      'Kontostand nach einem Jahr',
      'Solde après un an',
      'Saldo dopo un anno',
      'Balance after a year',
      'Stadi dal conto suenter in onn',
    ),
  },
  {
    b: 0.5,
    stage: 'months',
    names: same(
      'Zins für Monate',
      'Intérêt pour des mois',
      'Interesse per mesi',
      'Interest for months',
      'Tschains per mais',
    ),
  },
  {
    b: 1.1,
    stage: 'unknown',
    names: same(
      'Zinssatz oder Kapital gesucht',
      'Taux ou capital cherché',
      'Tasso o capitale cercato',
      'Finding the rate or the capital',
      'Tschertgar la taxa u il chapital',
    ),
  },
  {
    b: 1.6,
    stage: 'days',
    extended: true,
    names: same(
      'Zins für Tage',
      'Intérêt pour des jours',
      'Interesse per giorni',
      'Interest for days',
      'Tschains per dis',
    ),
  },
]

/** Savings rates (theory.md section 10: about 0.1 % in 2026; youth accounts pay a little more). */
const SAVINGS_RATES = [rat(1, 10), rat(1, 5), rat(1, 4), rat(1, 2)]

const yearInterest = (K: number, p: Num) => of(K, p)
function interestOf(d: PctInterestData): Rational {
  switch (d.form) {
    case 'year':
    case 'rate':
    case 'capital':
      return yearInterest(d.K, d.p)
    case 'balance':
      return yearInterest(d.K, d.p)
    case 'months':
      return R.div(R.mul(yearInterest(d.K, d.p), rat(d.m)), rat(12))
    case 'days':
      return R.div(R.mul(yearInterest(d.K, d.p), rat(d.days)), rat(360))
  }
}

function interestAnswer(d: PctInterestData): Rational {
  switch (d.form) {
    case 'balance':
      return R.add(rat(d.K), interestOf(d))
    case 'rate':
      return d.p
    case 'capital':
      return rat(d.K)
    default:
      return interestOf(d)
  }
}

const STAGE_FORMS: Readonly<Record<InterestStage, readonly PctInterestData['form'][]>> = {
  year: ['year'],
  balance: ['balance', 'year'],
  months: ['months'],
  unknown: ['rate', 'capital'],
  days: ['days'],
}

function interestProblems(d: PctInterestData, level: InterestLevel): string[] {
  const out: string[] = []
  if (!STAGE_FORMS[level.stage].includes(d.form)) out.push(`${d.form} not at stage ${level.stage}`)
  const Z = interestOf(d)
  if (!isMoney(Z) || R.sign(Z) <= 0) out.push('interest: a money amount')
  if (!isMoney(interestAnswer(d))) out.push('answer: a money amount or rate')
  if (
    (d.form === 'year' || d.form === 'balance') &&
    d.ctx === 'savings' &&
    R.compare(d.p, rat(1)) > 0
  ) {
    out.push('savings rates at most 1 %')
  }
  if (level.stage === 'year' && !R.isInteger(Z)) out.push('year: whole interest')
  if (d.form === 'months' && (d.m < 1 || d.m > 11)) out.push('months 1 to 11')
  if (d.form === 'months' && d.ctx === 'late' && d.p !== 5) out.push('late: 5 %')
  if (d.form === 'capital' && !R.isInteger(Z)) out.push('capital: whole interest')
  return out
}

function interestCandidate(level: InterestLevel, rng: Rng): PctInterestData {
  switch (level.stage) {
    case 'year':
      // Savings at 0.1 % or 0.5 % (section 7: honest rates), larger rates only as "suppose".
      return rng.chance(0.4)
        ? { form: 'year', K: 1000 * rng.int(1, 10), p: rng.pick(SAVINGS_RATES), ctx: 'savings' }
        : { form: 'year', K: 100 * rng.int(5, 100), p: rat(rng.int(1, 5)), ctx: 'suppose' }
    case 'balance': {
      const savings = rng.chance(0.6)
      const p = savings ? rng.pick(SAVINGS_RATES) : rat(rng.int(2, 5))
      return {
        form: rng.chance(0.7) ? 'balance' : 'year',
        K: 400 * rng.int(1, 25),
        p,
        ctx: savings ? 'savings' : 'suppose',
      }
    }
    case 'months': {
      const late = rng.chance(0.4)
      return {
        form: 'months',
        K: 600 * rng.int(1, 16),
        p: late ? 5 : rng.pick([1, 2, 3, 4, 5]),
        m: rng.int(1, 11),
        ctx: late ? 'late' : 'suppose',
      }
    }
    case 'unknown':
      return {
        form: rng.chance(0.5) ? 'rate' : 'capital',
        K: 100 * rng.int(5, 100),
        p: rng.pick([rat(1, 2), rat(1), rat(3, 2), rat(2), rat(5, 2), rat(3), rat(4), rat(5)]),
      }
    case 'days':
      return {
        form: 'days',
        K: 3600 * rng.int(1, 5),
        p: rng.pick([1, 2, 3, 4, 5]),
        days: rng.pick([30, 45, 60, 72, 90, 120, 144, 180, 240, 270, 300]),
      }
  }
}

const INTEREST_FALLBACK: Readonly<Record<InterestStage, PctInterestData>> = {
  year: { form: 'year', K: 5000, p: rat(2), ctx: 'suppose' },
  balance: { form: 'balance', K: 2400, p: rat(1, 4), ctx: 'savings' },
  months: { form: 'months', K: 3600, p: 2, m: 5, ctx: 'suppose' },
  unknown: { form: 'capital', K: 1500, p: rat(2) },
  days: { form: 'days', K: 3600, p: 2, days: 90 },
}

function renderInterest(d: PctInterestData, t: Toolkit): Prompt {
  const moneyInput = {
    kind: 'number' as const,
    keypad: 'decimal' as const,
    after: t.msg('pct.unit.money'),
  }
  switch (d.form) {
    case 'year':
    case 'balance':
      return {
        ...say(t, `pct.interest.prompt.${d.form}`, {
          ctx: d.ctx,
          K: money(t, d.K),
          p: pct(t, d.p),
        }),
        input: moneyInput,
      }
    case 'months':
      return {
        ...say(t, 'pct.interest.prompt.months', {
          ctx: d.ctx,
          K: money(t, d.K),
          p: pct(t, d.p),
          months: say(t, 'pct.interest.months', { m: d.m }),
        }),
        input: moneyInput,
      }
    case 'rate':
      return {
        ...say(t, 'pct.interest.prompt.rate', { K: money(t, d.K), Z: money(t, interestOf(d)) }),
        input: { kind: 'number', keypad: 'decimal', after: '%' },
      }
    case 'capital':
      return {
        ...say(t, 'pct.interest.prompt.capital', { p: pct(t, d.p), Z: money(t, interestOf(d)) }),
        input: moneyInput,
      }
    case 'days':
      return {
        ...say(t, 'pct.interest.prompt.days', { K: money(t, d.K), p: pct(t, d.p), days: d.days }),
        input: moneyInput,
      }
  }
}

function explainInterest(d: PctInterestData, t: Toolkit): Step[] {
  const Zy = yearInterest(d.K, d.p)
  const yearSteps = () => [
    ...partSteps(t, d.K, d.p, true),
    say(t, 'pct.interest.step.year', { Z: money(t, Zy) }),
  ]
  switch (d.form) {
    case 'year':
      return yearSteps()
    case 'balance':
      return [
        ...yearSteps(),
        say(t, 'pct.interest.step.balance', {
          calc: eq(E.add(n(d.K), n(Zy)), n(interestAnswer(d))),
          B: money(t, interestAnswer(d)),
        }),
      ]
    case 'months': {
      const Z = interestOf(d)
      return [
        ...yearSteps(),
        say(t, 'pct.interest.step.months', {
          months: say(t, 'pct.interest.months', { m: d.m }),
          calc: eq(E.divide(E.mul(n(Zy), E.num(d.m)), E.num(12)), n(Z)),
        }),
        say(t, 'pct.interest.step.result', { Z: money(t, Z) }),
      ]
    }
    case 'days': {
      const Z = interestOf(d)
      return [
        ...yearSteps(),
        say(t, 'pct.interest.step.days', {
          days: d.days,
          calc: eq(E.divide(E.mul(n(Zy), E.num(d.days)), E.num(360)), n(Z)),
        }),
        say(t, 'pct.interest.step.result', { Z: money(t, Z) }),
      ]
    }
    case 'rate': {
      const one = of(d.K, 1)
      return [
        say(t, 'pct.step.one', { calc: divEq(d.K, 100) }),
        say(t, 'pct.interest.step.how-many', { Z: money(t, Zy), calc: divEq(Zy, one) }),
        say(t, 'pct.interest.step.rate-result', { p: pct(t, d.p) }),
      ]
    }
    case 'capital':
      return [
        ...baseSteps(t, Zy, d.p, true),
        say(t, 'pct.interest.step.capital-result', { K: money(t, d.K) }),
      ]
  }
}

function interestBugs(d: PctInterestData): BugDef[] {
  const r = interestAnswer(d)
  const Zy = yearInterest(d.K, d.p)
  const confused = 'pct.interest.balance-confused'
  switch (d.form) {
    case 'year':
      return distinctBugs(numberValue(r), [
        { tag: confused, answer: numberValue(R.add(rat(d.K), Zy)) },
      ])
    case 'balance':
      return distinctBugs(numberValue(r), [{ tag: confused, answer: numberValue(Zy) }])
    case 'months':
      return distinctBugs(numberValue(r), [
        { tag: 'pct.interest.time-ignored', answer: numberValue(Zy) },
        { tag: 'pct.interest.months-as-years', answer: numberValue(R.mul(Zy, rat(d.m))) },
        { tag: confused, answer: numberValue(R.add(rat(d.K), r)) },
      ])
    case 'days':
      return distinctBugs(numberValue(r), [
        { tag: 'pct.interest.time-ignored', answer: numberValue(Zy) },
        { tag: confused, answer: numberValue(R.add(rat(d.K), r)) },
      ])
    case 'rate': {
      const ratio = R.div(Zy, rat(d.K))
      return distinctBugs(numberValue(r), [
        { tag: 'pct.rate.part-as-pct', answer: numberValue(Zy) },
        places(ratio) <= 4
          ? { tag: 'pct.rate.not-times-100', answer: numberValue(ratio) }
          : undefined,
      ])
    }
    case 'capital':
      return distinctBugs(numberValue(r), [
        { tag: 'pct.base.pct-of-given', answer: numberValue(of(Zy, d.p)) },
        { tag: 'pct.base.one-percent-only', answer: numberValue(R.div(Zy, d.p)) },
      ])
  }
}

function hintsInterest(d: PctInterestData, t: Toolkit): Said[] {
  const one = money(t, of(d.K, 1))
  switch (d.form) {
    case 'year':
      return [
        say(t, 'pct.interest.hint.year', { p: pct(t, d.p) }),
        say(t, 'pct.interest.hint.one', { K: money(t, d.K), v: one }),
      ]
    case 'balance':
      return [
        say(t, 'pct.interest.hint.balance'),
        say(t, 'pct.interest.hint.one', { K: money(t, d.K), v: one }),
      ]
    case 'months':
      return [
        say(t, 'pct.interest.hint.months', { months: say(t, 'pct.interest.months', { m: d.m }) }),
        say(t, 'pct.interest.hint.month'),
      ]
    case 'days':
      return [
        say(t, 'pct.interest.hint.days-first', { days: d.days }),
        say(t, 'pct.interest.hint.days'),
      ]
    case 'rate':
      return [
        say(t, 'pct.interest.hint.rate'),
        say(t, 'pct.interest.hint.one', { K: money(t, d.K), v: one }),
      ]
    case 'capital':
      return [
        say(t, 'pct.base.hint.whole', { P: money(t, yearInterest(d.K, d.p)) }),
        say(t, 'pct.interest.hint.capital', {
          p: pct(t, d.p),
          Z: money(t, yearInterest(d.K, d.p)),
        }),
      ]
  }
}

function feedbackInterest(tag: string, d: PctInterestData, t: Toolkit): Said | undefined {
  switch (tag) {
    case 'pct.interest.time-ignored':
      if (d.form === 'months') {
        return say(t, 'pct.interest.feedback.time-ignored', {
          time: say(t, 'pct.interest.months', { m: d.m }),
        })
      }
      if (d.form === 'days') {
        return say(t, 'pct.interest.feedback.time-ignored', {
          time: say(t, 'pct.interest.days', { d: d.days }),
        })
      }
      return undefined
    case 'pct.interest.months-as-years':
      return d.form === 'months'
        ? say(t, 'pct.interest.feedback.months-as-years', { m: d.m })
        : undefined
    case 'pct.interest.balance-confused':
      return say(t, 'pct.interest.feedback.balance-confused', {
        ask: d.form === 'balance' ? 'balance' : 'interest',
      })
    case 'pct.rate.part-as-pct':
      return d.form === 'rate'
        ? say(t, 'pct.rate.feedback.part-as-pct', {
            P: money(t, yearInterest(d.K, d.p)),
            G: money(t, d.K),
          })
        : undefined
    case 'pct.rate.not-times-100': {
      if (d.form !== 'rate') return undefined
      const ratio = R.div(yearInterest(d.K, d.p), rat(d.K))
      return say(t, 'pct.rate.feedback.not-times-100', { x: ratio, p: pct(t, d.p) })
    }
    case 'pct.base.pct-of-given':
      return d.form === 'capital'
        ? say(t, 'pct.base.feedback.pct-of-given', {
            p: pct(t, d.p),
            P: money(t, yearInterest(d.K, d.p)),
          })
        : undefined
    case 'pct.base.one-percent-only':
      return d.form === 'capital'
        ? say(t, 'pct.base.feedback.one-percent-only', {
            v: money(t, R.div(yearInterest(d.K, d.p), d.p)),
          })
        : undefined
  }
  return undefined
}

export const pctInterestGenerator = defineGenerator({
  id: 'pct.interest.basic',
  skill: 'pct.interest',
  levels: INTEREST_LEVELS,
  generate(level, rng): PctInterestData {
    for (let i = 0; i < 200; i++) {
      const data = interestCandidate(level, rng)
      if (interestProblems(data, level).length === 0) return data
    }
    return INTEREST_FALLBACK[level.stage]
  },
  check: interestProblems,
  answer: (d) => ({ kind: 'number', value: interestAnswer(d) }),
  bugs: interestBugs,
  render: renderInterest,
  explain: explainInterest,
  hints: hintsInterest,
  feedback: feedbackInterest,
})
