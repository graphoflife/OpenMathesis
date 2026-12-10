/**
 * Helpers shared by the generators of pct.calc: numbers and words, the percent bar and hundred
 * square, the rule-of-three steps and the options of an estimate.
 */
import { E, R, rat, type Expr, type Rational, type Rng } from '@openmathesis/core'
import type {
  BugDef,
  DotFieldScene,
  DoubleLineScene,
  MessageArgs,
  Said,
  Step,
  Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, fracExpr } from '../../src/lib.ts'

export type Num = number | Rational
export const q = (x: Num): Rational => (typeof x === 'number' ? R.fromNumber(x) : x)
export const n = (x: Num): Expr => E.num(q(x))
export const of = (G: Num, p: Num): Rational => R.div(R.mul(q(G), q(p)), rat(100))
export const places = (x: Rational): number => R.decimalPlaces(x) ?? 99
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
export const BENCH: Readonly<Record<number, { k: number; part: string }>> = {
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
export function rateSteps(t: Toolkit, P: number, G: number): Step[] {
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
export interface Options {
  readonly values: Rational[]
  readonly correct: number
  readonly tags: readonly (readonly [string, number])[]
}

export function options(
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

export const choiceBugs = (o: Options): BugDef[] =>
  distinctBugs(
    { kind: 'choice', index: o.correct },
    o.tags.map(([tag, index]) => ({ tag, answer: { kind: 'choice' as const, index } })),
  )

/** A small non-zero step away from a round number x: at most 3 % of it. */
export const nudge = (rng: Rng, x: number): number =>
  rng.int(1, Math.max(1, Math.floor(x * 0.03))) * (rng.chance(0.5) ? 1 : -1)

/** Rounded bases for estimates and the benchmark rates near the given rate. */
export const ESTIMATE_BASES = [400, 600, 800, 1200, 2000, 3000, 4000, 6000, 8000]
export const ESTIMATE_RATES = [10, 20, 25, 50]

/** Friendly bases and prices (pct.of, pct.base, pct.change). */
export const FRIENDLY_BASES = [
  40, 60, 80, 120, 160, 200, 240, 300, 360, 400, 500, 600, 700, 800, 900,
]
export const MONEY_BASES = [20, 40, 45, 60, 75, 80, 120, 150, 240, 250, 360, 480, 500, 640, 800]
