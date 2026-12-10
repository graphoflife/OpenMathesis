/**
 * Estimating roots (`root.estimate`, theory.md section 3): L1 between two whole numbers; L2 the
 * nearest whole number; L3 one decimal by squaring; L4 exact or rounded.
 */
import { E, R, rat, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type NumberLineScene,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  floorRoot,
  half,
  isqrt,
  type M,
  mJoin,
  mNum,
  placeValueKept,
  rootOf,
  roundRoot,
  said,
  sqrtRat,
} from './common.ts'

type EstimateStage = 'between' | 'nearest' | 'tenth' | 'exact'

interface EstimateLevel extends LevelDef {
  readonly stage: EstimateStage
}

/**
 * - between: between which two whole numbers is √a (choice); also large a at stage 4.
 * - nearest: the nearest whole number to √a.
 * - tenth: √a rounded to one decimal.
 * - tenth-between: between which two numbers with one decimal is √a (choice).
 * - square-rounded: √a ≈ r (one decimal); compute r².
 * - near: which of three values is nearest to √a (choice).
 */
export type RootEstimateData =
  | { readonly form: 'between'; readonly a: number }
  | { readonly form: 'nearest'; readonly a: number }
  | { readonly form: 'tenth'; readonly a: number }
  | { readonly form: 'tenth-between'; readonly a: number }
  | { readonly form: 'square-rounded'; readonly a: number }
  | { readonly form: 'near'; readonly a: Rational }

const ESTIMATE_LEVELS: readonly EstimateLevel[] = [
  {
    b: -1,
    stage: 'between',
    names: localized(
      'Zwischen zwei ganzen Zahlen',
      'Entre deux nombres entiers',
      'Tra due numeri interi',
      'Between two whole numbers',
      'Tranter dus dumbers entirs',
    ),
  },
  {
    b: -0.3,
    stage: 'nearest',
    names: localized(
      'Nächste ganze Zahl',
      'Nombre entier le plus proche',
      'Numero intero più vicino',
      'Nearest whole number',
      'Il dumber entir il pli datiers',
    ),
  },
  {
    b: 0.5,
    stage: 'tenth',
    names: localized(
      'Auf eine Dezimale',
      'À un chiffre après la virgule',
      'A una cifra decimale',
      'To one decimal place',
      'Sin ina cifra decimala',
    ),
  },
  {
    b: 1.2,
    stage: 'exact',
    names: localized(
      'Exakt oder gerundet',
      'Exact ou arrondi',
      'Esatto o arrotondato',
      'Exact or rounded',
      'Exact u arrundà',
    ),
  },
]

/** Large radicands with a root between 10 and 100 (stage 4). */
const LARGE = [200, 300, 500, 600, 700, 800, 1000, 2000, 3000, 5000, 6000, 7000, 8000]

/** Radicands for "which value is nearest" (stage 4): a = N/10 or N·10 with N a square. */
const NEAR: readonly Rational[] = [
  rat(9, 10),
  rat(16, 10),
  rat(25, 10),
  rat(49, 10),
  rat(64, 10),
  rat(81, 10),
  rat(90),
  rat(160),
  rat(250),
  rat(490),
  rat(640),
  rat(810),
]

type Pair = readonly [number, number]

/** The four options of a "between" item, sorted, with the index of each tagged one. */
export function betweenOptions(a: number): {
  pairs: Pair[]
  correct: number
  square: number
  halved: number
} {
  const n = floorRoot(rat(a))
  const correct: Pair = [n, n + 1]
  const squares: Pair = [n * n, (n + 1) * (n + 1)]
  const h = Math.floor(a / 2)
  const halved: Pair = [h, h + 1]
  const nearLow = a - n * n < (n + 1) * (n + 1) - a
  const other: Pair = nearLow && n >= 2 ? [n - 1, n] : [n + 1, n + 2]
  const spare: Pair = [n + 2, n + 3]
  const key = (p: Pair) => `${p[0]}-${p[1]}`
  const seen = new Set<string>()
  const chosen: Pair[] = []
  for (const p of [correct, squares, halved, other, spare]) {
    if (chosen.length === 4 || seen.has(key(p))) continue
    seen.add(key(p))
    chosen.push(p)
  }
  const pairs = [...chosen].sort((p, q) => p[0] - q[0] || p[1] - q[1])
  const index = (p: Pair) => pairs.findIndex((q) => key(q) === key(p))
  return { pairs, correct: index(correct), square: index(squares), halved: index(halved) }
}

/** Tenths around √a: the lower bound with one decimal and the rounded value. */
export function tenths(a: number): {
  lower: Rational
  upper: Rational
  mid: Rational
  rounded: Rational
} {
  const lower = rat(floorRoot(rat(a * 100)), 10)
  return {
    lower,
    upper: R.add(lower, rat(1, 10)),
    mid: R.add(lower, rat(1, 20)),
    rounded: roundRoot(rat(a), 1),
  }
}

/** The three options of a "near" item: the root to two places, the kept places, the half. */
export function nearOptions(a: Rational): {
  values: Rational[]
  correct: number
  kept: number
  halved: number
} {
  const correct = roundRoot(a, 2)
  const kept = placeValueKept(a) ?? R.ZERO
  const halved = half(a)
  const values = [correct, kept, halved].sort((p, q) => R.compare(p, q))
  const index = (v: Rational) => values.findIndex((w) => R.eq(v, w))
  return { values, correct: index(correct), kept: index(kept), halved: index(halved) }
}

/** The options of a "tenth-between" item: three neighbouring intervals of one tenth. */
export function tenthOptions(a: number): { starts: Rational[]; correct: number } {
  const { lower } = tenths(a)
  const n = floorRoot(rat(a))
  const d = Math.round(R.toNumber(R.mul(R.sub(lower, rat(n)), rat(10))))
  const first = Math.min(Math.max(d - (a % 3), 0), 7)
  const starts = [0, 1, 2].map((i) => R.add(rat(n), rat(first + i, 10)))
  return { starts, correct: d - first }
}

function estimateAnswerValue(d: RootEstimateData): Rational {
  switch (d.form) {
    case 'nearest':
      return roundRoot(rat(d.a), 0)
    case 'tenth':
      return roundRoot(rat(d.a), 1)
    case 'square-rounded':
      return R.pow(roundRoot(rat(d.a), 1), 2)
    default:
      return R.ZERO
  }
}

function estimateProblems(d: RootEstimateData, level: EstimateLevel): string[] {
  const out: string[] = []
  const a = d.form === 'near' ? d.a : rat(d.a)
  if (sqrtRat(a)) out.push('radicand is a square')
  switch (d.form) {
    case 'between':
      if (level.stage === 'between' && (d.a < 2 || d.a > 99)) out.push('between: 2 to 99')
      if (level.stage === 'exact' && !LARGE.includes(d.a)) out.push('between: large radicands')
      if (level.stage !== 'between' && level.stage !== 'exact') out.push('between: stages 1, 4')
      if (betweenOptions(d.a).pairs.length !== 4) out.push('between: four options')
      break
    case 'nearest':
      if (level.stage !== 'nearest' || d.a < 2 || d.a > 400) out.push('nearest: 2 to 400')
      break
    case 'tenth':
    case 'tenth-between': {
      if (level.stage !== 'tenth' || d.a < 2 || d.a > 99) out.push('tenth: 2 to 99')
      if (d.form === 'tenth' && R.isInteger(roundRoot(a, 1))) out.push('tenth: rounds to a whole')
      break
    }
    case 'square-rounded':
      if (level.stage !== 'exact' || d.a < 2 || d.a > 99) out.push('square-rounded: 2 to 99')
      if (R.isInteger(roundRoot(a, 1))) out.push('square-rounded: rounds to a whole')
      break
    case 'near': {
      if (level.stage !== 'exact') out.push('near: stage 4')
      const { values } = nearOptions(d.a)
      const unique = new Set(values.map((v) => R.toNumber(v)))
      if (unique.size !== 3 || values.some((v) => R.sign(v) <= 0)) out.push('near: three options')
      break
    }
  }
  return out
}

function nonSquare(rng: Rng, min: number, max: number): number {
  for (;;) {
    const a = rng.int(min, max)
    if (isqrt(a) === undefined) return a
  }
}

function estimateCandidate(level: EstimateLevel, rng: Rng): RootEstimateData {
  switch (level.stage) {
    case 'between':
      return { form: 'between', a: nonSquare(rng, 2, 99) }
    case 'nearest':
      return {
        form: 'nearest',
        a: rng.chance(0.4) ? nonSquare(rng, 2, 99) : nonSquare(rng, 101, 399),
      }
    case 'tenth':
      return { form: rng.chance(0.55) ? 'tenth' : 'tenth-between', a: nonSquare(rng, 2, 99) }
    case 'exact':
      return rng.weighted([
        [{ form: 'square-rounded', a: nonSquare(rng, 2, 99) }, 0.35],
        [{ form: 'near', a: rng.pick(NEAR) }, 0.35],
        [{ form: 'between', a: rng.pick(LARGE) }, 0.3],
      ] as const)
  }
}

const ESTIMATE_FALLBACK: Readonly<Record<EstimateStage, RootEstimateData>> = {
  between: { form: 'between', a: 40 },
  nearest: { form: 'nearest', a: 40 },
  tenth: { form: 'tenth', a: 40 },
  exact: { form: 'square-rounded', a: 2 },
}

const pairText = (t: Toolkit, p: Pair) => t.msg('root.estimate.option.pair', { a: p[0], b: p[1] })

/** lo < √a < hi as text and speech. */
export function chain(t: Toolkit, lo: number | Rational, a: Rational, hi: number | Rational): M {
  return mJoin(t, 'lt', mNum(t, lo), rootOf(t, a), mNum(t, hi))
}

/** A number line from lo to hi with √a marked (lo and hi whole, or tenths). */
export function rootLine(t: Toolkit, a: Rational, lo: number, hi: number): NumberLineScene {
  const at = Math.round(Math.sqrt(R.toNumber(a)) * 1000) / 1000
  return {
    type: 'number-line',
    min: lo,
    max: hi,
    tick: (hi - lo) / 10,
    labelEvery: 5,
    marks: [{ at, tone: 'a', label: `√${t.num(a)}` }],
  }
}

function renderEstimate(d: RootEstimateData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'between':
      return {
        ...t.say('root.estimate.prompt.between', { root: said(rootOf(t, rat(d.a))) }),
        input: { kind: 'choice', options: betweenOptions(d.a).pairs.map((p) => pairText(t, p)) },
      }
    case 'nearest':
      return {
        ...t.say('root.estimate.prompt.nearest', { root: said(rootOf(t, rat(d.a))) }),
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'tenth':
      return {
        ...t.say('root.estimate.prompt.tenth', { root: said(rootOf(t, rat(d.a))) }),
        input: { kind: 'number', keypad: 'decimal' },
      }
    case 'tenth-between':
      return {
        ...t.say('root.estimate.prompt.between-tenths', { root: said(rootOf(t, rat(d.a))) }),
        input: {
          kind: 'choice',
          options: tenthOptions(d.a).starts.map((s) =>
            t.msg('root.estimate.option.pair', { a: s, b: R.add(s, rat(1, 10)) }),
          ),
        },
      }
    case 'square-rounded': {
      const r = roundRoot(rat(d.a), 1)
      return {
        ...t.say('root.estimate.prompt.square-rounded', {
          approx: said(mJoin(t, 'approx', rootOf(t, rat(d.a)), mNum(t, r))),
          power: E.pow(E.num(r), 2),
        }),
        input: { kind: 'number', keypad: 'decimal' },
      }
    }
    case 'near':
      return {
        ...t.say('root.estimate.prompt.near', { root: said(rootOf(t, d.a)) }),
        input: { kind: 'choice', options: nearOptions(d.a).values.map((v) => t.num(v)) },
      }
  }
}

/** n² = …, (n+1)² = …: √a lies between n and n + 1. */
function wholeSteps(t: Toolkit, a: number): Step[] {
  const n = floorRoot(rat(a))
  return [
    t.say('root.estimate.step.squares', {
      lo: E.eq(E.pow(E.num(n), 2), E.num(n * n)),
      hi: E.eq(E.pow(E.num(n + 1), 2), E.num((n + 1) * (n + 1))),
    }),
    {
      ...t.say('root.estimate.step.between', {
        squares: said(mJoin(t, 'lt', mNum(t, n * n), mNum(t, a), mNum(t, (n + 1) * (n + 1)))),
        roots: said(chain(t, n, rat(a), n + 1)),
      }),
      scene: rootLine(t, rat(a), n, n + 1),
    },
  ]
}

function explainEstimate(d: RootEstimateData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'between': {
      if (d.a < 100) return wholeSteps(t, d.a)
      const n = floorRoot(rat(d.a))
      const lo = Math.floor(n / 10) * 10
      return [
        t.say('root.estimate.step.tens', {
          lo: E.eq(E.pow(E.num(lo), 2), E.num(lo * lo)),
          hi: E.eq(E.pow(E.num(lo + 10), 2), E.num((lo + 10) * (lo + 10))),
          roots: said(chain(t, lo, rat(d.a), lo + 10)),
        }),
        ...wholeSteps(t, d.a),
      ]
    }
    case 'nearest': {
      const n = floorRoot(rat(d.a))
      const r = R.toNumber(roundRoot(rat(d.a), 0))
      const below = d.a - n * n
      const above = (n + 1) * (n + 1) - d.a
      return [
        ...wholeSteps(t, d.a),
        t.say('root.estimate.step.distances', {
          below: E.eq(E.sub(E.num(d.a), E.num(n * n)), E.num(below)),
          above: E.eq(E.sub(E.num((n + 1) * (n + 1)), E.num(d.a)), E.num(above)),
          a: d.a,
          near: r === n ? n * n : (n + 1) * (n + 1),
        }),
        t.say('root.estimate.step.nearer', {
          calc: said(mJoin(t, 'approx', rootOf(t, rat(d.a)), mNum(t, r))),
        }),
      ]
    }
    case 'tenth':
    case 'tenth-between': {
      const { lower, upper, mid, rounded } = tenths(d.a)
      const a = rat(d.a)
      const steps: Step[] = [
        ...wholeSteps(t, d.a).slice(1),
        {
          ...t.say('root.estimate.step.tenths', {
            lo: E.eq(E.pow(E.num(lower), 2), E.num(R.pow(lower, 2))),
            hi: E.eq(E.pow(E.num(upper), 2), E.num(R.pow(upper, 2))),
            a: d.a,
            roots: said(chain(t, lower, a, upper)),
          }),
          scene: rootLine(t, a, R.toNumber(lower), R.toNumber(upper)),
        },
      ]
      if (d.form === 'tenth-between') return steps
      const more = R.compare(R.pow(mid, 2), a) > 0
      return [
        ...steps,
        t.say('root.estimate.step.mid', {
          calc: E.eq(E.pow(E.num(mid), 2), E.num(R.pow(mid, 2))),
          cmp: more ? 'more' : 'less',
          a: d.a,
          mid,
          root: said(rootOf(t, a)),
        }),
        t.say('common.result', {
          result: said(mJoin(t, 'approx', rootOf(t, a), mNum(t, rounded))),
        }),
      ]
    }
    case 'square-rounded': {
      const r = roundRoot(rat(d.a), 1)
      const whole = R.toNumber(R.mul(r, rat(10)))
      const r2 = R.pow(r, 2)
      return [
        t.say('root.estimate.step.without-point', {
          calc: E.eq(E.mul(E.num(whole), E.num(whole)), E.num(whole * whole)),
        }),
        t.say('root.estimate.step.places', { r, calc: E.eq(E.pow(E.num(r), 2), E.num(r2)) }),
        t.say('root.estimate.step.not-exact', { r2, a: d.a, r, root: said(rootOf(t, rat(d.a))) }),
        t.say('common.result', { result: E.eq(E.pow(E.num(r), 2), E.num(r2)) }),
      ]
    }
    case 'near': {
      const big = R.compare(d.a, rat(10)) >= 0
      const scale = big ? 1 : 10
      const k = floorRoot(R.mul(d.a, rat(scale * scale)))
      const lo = rat(k, scale)
      const hi = rat(k + 1, scale)
      const { values, correct } = nearOptions(d.a)
      const r = values[correct]!
      return [
        {
          ...t.say('root.estimate.step.tenths', {
            lo: E.eq(E.pow(E.num(lo), 2), E.num(R.pow(lo, 2))),
            hi: E.eq(E.pow(E.num(hi), 2), E.num(R.pow(hi, 2))),
            a: d.a,
            roots: said(chain(t, lo, d.a, hi)),
          }),
          scene: rootLine(t, d.a, R.toNumber(lo), R.toNumber(hi)),
        },
        t.say('root.estimate.step.only-option', { r, lo, hi }),
        t.say('common.result', { result: said(mJoin(t, 'approx', rootOf(t, d.a), mNum(t, r))) }),
      ]
    }
  }
}

function estimateAnswer(d: RootEstimateData) {
  switch (d.form) {
    case 'between': {
      const o = betweenOptions(d.a)
      return { kind: 'choice' as const, count: o.pairs.length, correct: o.correct }
    }
    case 'tenth-between':
      return { kind: 'choice' as const, count: 3, correct: tenthOptions(d.a).correct }
    case 'near':
      return { kind: 'choice' as const, count: 3, correct: nearOptions(d.a).correct }
    default:
      return { kind: 'number' as const, value: estimateAnswerValue(d) }
  }
}

const choice = (index: number) => ({ kind: 'choice' as const, index })

function estimateBugs(d: RootEstimateData): BugDef[] {
  switch (d.form) {
    case 'between': {
      const o = betweenOptions(d.a)
      return distinctBugs(choice(o.correct), [
        o.square >= 0 ? { tag: 'root.estimate.square-given', answer: choice(o.square) } : undefined,
        o.halved >= 0 ? { tag: 'root.square.halved', answer: choice(o.halved) } : undefined,
      ])
    }
    case 'nearest': {
      const n = floorRoot(rat(d.a))
      const r = R.toNumber(roundRoot(rat(d.a), 0))
      return distinctBugs(numberValue(r), [
        { tag: 'root.estimate.other-neighbour', answer: numberValue(r === n ? n + 1 : n) },
        { tag: 'root.estimate.square-given', answer: numberValue(r * r) },
        { tag: 'root.square.halved', answer: numberValue(rat(d.a, 2)) },
      ])
    }
    case 'tenth':
      return distinctBugs(numberValue(estimateAnswerValue(d)), [
        { tag: 'root.square.halved', answer: numberValue(rat(d.a, 2)) },
      ])
    case 'tenth-between':
      return []
    case 'square-rounded':
      return distinctBugs(numberValue(estimateAnswerValue(d)), [
        { tag: 'root.estimate.rounded-is-exact', answer: numberValue(d.a) },
      ])
    case 'near': {
      const o = nearOptions(d.a)
      return distinctBugs(choice(o.correct), [
        { tag: 'root.square.place-value-kept', answer: choice(o.kept) },
        { tag: 'root.square.halved', answer: choice(o.halved) },
      ])
    }
  }
}

function estimateHints(d: RootEstimateData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'between':
    case 'nearest': {
      const n = floorRoot(rat(d.a))
      const first = t.say('root.estimate.hint.squares', { a: d.a })
      if (d.a >= 100 && d.form === 'between') {
        const lo = Math.floor(n / 10) * 10
        return [
          first,
          t.say('root.estimate.hint.tens', {
            lo: E.eq(E.pow(E.num(lo), 2), E.num(lo * lo)),
            hi: E.eq(E.pow(E.num(lo + 10), 2), E.num((lo + 10) * (lo + 10))),
          }),
        ]
      }
      return [
        first,
        t.say('root.estimate.hint.squares-are', {
          lo: E.eq(E.pow(E.num(n), 2), E.num(n * n)),
          hi: E.eq(E.pow(E.num(n + 1), 2), E.num((n + 1) * (n + 1))),
        }),
      ]
    }
    case 'tenth':
    case 'tenth-between': {
      const { lower } = tenths(d.a)
      return [
        t.say('root.estimate.hint.squares', { a: d.a }),
        t.say('root.estimate.hint.tenths', {
          calc: E.eq(E.pow(E.num(lower), 2), E.num(R.pow(lower, 2))),
        }),
      ]
    }
    case 'square-rounded': {
      const r = roundRoot(rat(d.a), 1)
      const whole = R.toNumber(R.mul(r, rat(10)))
      return [
        t.say('root.estimate.hint.multiply', { calc: E.mul(E.num(r), E.num(r)) }),
        t.say('root.estimate.hint.without-point', { calc: E.mul(E.num(whole), E.num(whole)) }),
      ]
    }
    case 'near':
      return [t.say('root.estimate.hint.squares', { a: d.a }), t.say('root.estimate.hint.near')]
  }
}

function estimateFeedback(tag: string, d: RootEstimateData, t: Toolkit): Said | undefined {
  const a = d.form === 'near' ? d.a : rat(d.a)
  const n = floorRoot(a)
  switch (tag) {
    case 'root.estimate.other-neighbour': {
      if (d.form !== 'nearest') return undefined
      const r = R.toNumber(roundRoot(a, 0))
      return t.say('root.estimate.feedback.other-neighbour', {
        below: E.eq(E.sub(E.num(d.a), E.num(n * n)), E.num(d.a - n * n)),
        above: E.eq(E.sub(E.num((n + 1) * (n + 1)), E.num(d.a)), E.num((n + 1) * (n + 1) - d.a)),
        near: r === n ? n * n : (n + 1) * (n + 1),
        r,
        a: d.a,
      })
    }
    case 'root.estimate.square-given':
      return t.say('root.estimate.feedback.square-given', {
        lo: n * n,
        hi: (n + 1) * (n + 1),
        n,
        m: n + 1,
      })
    case 'root.estimate.rounded-is-exact': {
      const r = roundRoot(a, 1)
      return t.say('root.estimate.feedback.rounded-is-exact', {
        calc: E.eq(E.pow(E.num(r), 2), E.num(R.pow(r, 2))),
        a,
        r,
      })
    }
    case 'root.square.halved':
      return t.say('root.estimate.feedback.halved', { a, h: half(a) })
    case 'root.square.place-value-kept': {
      const kept = placeValueKept(a)
      if (!kept) return undefined
      return t.say('root.square.feedback.place-value', {
        calc: E.eq(E.pow(E.num(kept), 2), E.num(R.pow(kept, 2))),
        a,
        kind: R.isInteger(a) ? 'zeros' : 'places',
      })
    }
  }
  return undefined
}

export const rootEstimateGenerator = defineGenerator({
  id: 'root.estimate.basic',
  skill: 'root.estimate',
  levels: ESTIMATE_LEVELS,
  candidate: estimateCandidate,
  fallback: (level) => ESTIMATE_FALLBACK[level.stage],
  attempts: 100,
  check: estimateProblems,
  answer: estimateAnswer,
  bugs: estimateBugs,
  render: renderEstimate,
  explain: explainEstimate,
  hints: estimateHints,
  feedback: estimateFeedback,
})
