/**
 * Rounding decimals (dec.round, theory.md sections 1, 3, 6–8): to whole
 * numbers, tenths and hundredths; carries and the kept zero (2.97 ≈ 3.0);
 * estimating decimal sums and differences (level 5, LP21 A.2.h); cash to
 * 5 Rappen (extended). Numbers are stored as written: m · 10^−q with q
 * decimals, so the data stays exact and Fr. 4.90 keeps its zero.
 */
import { E, R, rat, type AnswerSpec, type Expr, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  localized,
  moneyInput,
  type BugDef,
  type LevelDef,
  type NumberLineScene,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
  distinctBugs,
  NBSP,
} from '@openmathesis/pack-sdk'
import {
  approxSaid,
  digitCount,
  fixedLatex,
  fixedSaid,
  mathPart,
  nextDigit,
  roundTo,
  sortedOptions,
  truncTo,
} from './shared.ts'

/** A decimal as written: m · 10^−q, shown with exactly q decimals. */
/** m · 10^−q francs (q ≤ 2) as an amount: "Fr. 12.45", spoken "12 Franken 45". */
const chf = (t: Toolkit, m: number, q: number): Said => t.money(m * 10 ** (2 - q))

export interface DecNum {
  readonly m: number
  readonly q: number
}

export type DecForm = 'round' | 'money' | 'estimate' | 'judge'

export interface DecRoundData {
  readonly form: DecForm
  /** One number (round, money) or the terms (estimate, judge). */
  readonly nums: readonly DecNum[]
  /** Sums or differences (estimate, judge); 'add' otherwise. */
  readonly op: 'add' | 'sub'
  /** Decimals kept: 0 whole numbers, 1 tenths, 2 hundredths (and money); 0 for estimates. */
  readonly keep: number
  /** The numbers are prices in francs. */
  readonly money: boolean
}

export const DEC_ROUND_GENERATOR = 'dec.round.basic'

const valueOf = (x: DecNum): Rational => rat(x.m, 10 ** x.q)
const num = (x: DecNum): Expr => E.num(valueOf(x))

/** Select key of the place kept. */
const PLACES = ['ones', 'tenths', 'hundredths'] as const
const decPlace = (keep: number) => PLACES[keep] ?? 'hundredths'

/** The rounding step in units of 10^−q: 10^(q − keep), or 5 Rappen. */
const stepOf = (x: DecRoundData) => (x.form === 'money' ? 5 : 10 ** (x.nums[0]!.q - x.keep))

/** The rounded number in units of 10^−q. */
const roundedUnits = (x: DecRoundData) => roundTo(x.nums[0]!.m, stepOf(x))

/** A whole number of units of 10^−q shown with `keep` decimals. */
const shown = (t: Toolkit, units: number, q: number, keep: number) =>
  fixedSaid(t, units / 10 ** (q - keep), keep)

// Estimates ------------------------------------------------------------------------------

const termsExpr = (x: DecRoundData, f: (d: DecNum) => Expr): Expr => {
  const parts = x.nums.map(f)
  return x.op === 'add' ? E.add(...parts) : E.sub(parts[0]!, parts[1]!)
}

/** "4.90 + 2.35 + 7.80" in LaTeX, zeros kept. */
const termsLatex = (x: DecRoundData, t: Toolkit) =>
  x.nums.map((d) => fixedLatex(t, d.m, d.q)).join(x.op === 'add' ? ' + ' : ' - ')

const wholeOf = (d: DecNum) => roundTo(d.m, 10 ** d.q) / 10 ** d.q
const cutOf = (d: DecNum) => truncTo(d.m, 10 ** d.q) / 10 ** d.q

const combine = (x: DecRoundData, values: readonly number[]) =>
  x.op === 'add' ? values.reduce((s, v) => s + v, 0) : values[0]! - values[1]!

/** The estimate with whole numbers. */
const estimateOf = (x: DecRoundData) => combine(x, x.nums.map(wholeOf))

/** The exact result. */
function exactOf(x: DecRoundData): Rational {
  const values = x.nums.map(valueOf)
  return x.op === 'add'
    ? values.reduce((s, v) => R.add(s, v), rat(0))
    : R.sub(values[0]!, values[1]!)
}

/** e, e : 10, e · 10 and a wrong leading digit, in units of 10^−(q+1); undefined without a clear wrong one. */
function judgeUnits(x: DecRoundData): number[] | undefined {
  const q = Math.max(...x.nums.map((d) => d.q))
  const units = R.toNumber(R.mul(exactOf(x), rat(10 ** q)))
  const lp = 10 ** (digitCount(units) - 1)
  const est = estimateOf(x) * 10 ** q
  const far = Math.max(2 * Math.abs(units - est), 0.3 * est)
  for (const delta of [2, 3, -2, -3, 1, -1, 4]) {
    const w = units + delta * lp
    if (w >= lp && w < 10 * lp && Math.abs(w - units) >= 0.3 * units && Math.abs(w - est) >= far) {
      return sortedOptions([units, units * 10, units * 100, w * 10])
    }
  }
  return undefined
}

/** The options of a judge item, as rationals: e : 10, e, e · 10 and a wrong leading digit. */
function judgeOptions(x: DecRoundData): Rational[] {
  const q = Math.max(...x.nums.map((d) => d.q))
  return (judgeUnits(x) ?? []).map((v) => rat(v, 10 ** (q + 1)))
}

/** True when the judge item has four options with one clearly wrong leading digit. */
const judgeClear = (x: DecRoundData) => judgeUnits(x)?.length === 4

// Answers and bugs -----------------------------------------------------------------------

function decAnswer(x: DecRoundData): AnswerSpec {
  switch (x.form) {
    case 'round':
    case 'money':
      return { kind: 'number', value: rat(roundedUnits(x), 10 ** x.nums[0]!.q), places: x.keep }
    case 'estimate':
      return { kind: 'number', value: rat(estimateOf(x)) }
    case 'judge': {
      const options = judgeOptions(x)
      const e = exactOf(x)
      return {
        kind: 'choice',
        count: options.length,
        correct: options.findIndex((o) => R.eq(o, e)),
      }
    }
  }
}

/** Wrong numbers of section 6 for rounding one decimal, in table order (units of 10^−q). */
function roundBugValues(x: DecRoundData): [string, number][] {
  const { m, q } = x.nums[0]!
  const p = stepOf(x)
  const c = roundTo(m, p)
  const low = truncTo(m, p)
  if (x.form === 'money') return c > m ? [['dec.round.truncate', low]] : []
  const d = nextDigit(m, p)
  const out: [string, number][] = []
  if (d === 5) out.push(['num.round.down-at-5', low])
  // Rounding step by step from the last decimal: 3.449 → 3.45 → 3.5.
  let chain = m
  for (let j = q - 1; j >= x.keep; j--) chain = roundTo(chain, 10 ** (q - j))
  out.push(['num.round.chain', chain])
  if (d >= 6) out.push(['dec.round.truncate', low])
  const one = 10 ** q
  if (x.keep >= 1 && m >= 10 * one) {
    out.push(['dec.round.tens-tenths', roundTo(m, (x.keep === 1 ? 10 : 100) * one)])
  }
  if (x.keep >= 1 && Math.floor(m / p) % 10 === 9 && d >= 5) {
    out.push(['dec.round.nine-to-ten', truncTo(m, 10 * p) + p])
  }
  return out.filter(([, v]) => v > 0)
}

function decBugs(x: DecRoundData): BugDef[] {
  const value = (units: number, q: number) => ({
    kind: 'number' as const,
    value: rat(units, 10 ** q),
  })
  switch (x.form) {
    case 'round':
    case 'money': {
      const q = x.nums[0]!.q
      return distinctBugs(
        value(roundedUnits(x), q),
        roundBugValues(x).map(([tag, v]) => ({ tag, answer: value(v, q) })),
      )
    }
    case 'estimate': {
      const cut = combine(x, x.nums.map(cutOf))
      return distinctBugs(value(estimateOf(x), 0), [
        cut > 0 ? { tag: 'dec.round.truncate', answer: value(cut, 0) } : undefined,
      ])
    }
    case 'judge':
      return []
  }
}

// Prompt ---------------------------------------------------------------------------------

function decRender(x: DecRoundData, t: Toolkit): Prompt {
  const first = x.nums[0]!
  switch (x.form) {
    case 'round':
      return {
        ...t.say('dec.round.prompt.round', {
          n: fixedSaid(t, first.m, first.q),
          place: decPlace(x.keep),
        }),
        input: { kind: 'number', keypad: 'decimal' },
      }
    case 'money':
      return {
        ...t.say('dec.round.prompt.money', { n: chf(t, first.m, first.q) }),
        input: moneyInput(t),
      }
    case 'estimate': {
      const expr = { text: `$${termsLatex(x, t)}$`, spoken: t.speak(termsExpr(x, num)) }
      return {
        ...t.say(x.money ? 'dec.round.prompt.shopping' : 'dec.round.prompt.estimate', { expr }),
        input: { kind: 'number', keypad: 'digits', before: '≈' },
      }
    }
    case 'judge': {
      const expr = { text: `$${termsLatex(x, t)}$`, spoken: t.speak(termsExpr(x, num)) }
      return {
        ...t.say('num.estimate.prompt.judge', { expr }),
        input: { kind: 'choice', options: judgeOptions(x).map((v) => t.math(E.num(v))) },
      }
    }
  }
}

// Worked solution ------------------------------------------------------------------------

/** Number line from low to low + p (units of 10^−q), ticks every tenth of the step (or every Rappen). */
export function decLine(
  low: number,
  p: number,
  q: number,
  marks: readonly number[],
): NumberLineScene {
  const scale = 10 ** q
  return {
    type: 'number-line',
    min: low / scale,
    max: (low + p) / scale,
    tick: (p === 5 ? 1 : p / 10) / scale,
    labelEvery: 5,
    marks: marks.map((at, i) => ({
      at: at / scale,
      tone: i === 0 ? ('a' as const) : ('b' as const),
    })),
  }
}

/** Steps for rounding one decimal (number line first, theory.md 8 A). */
export function decRoundSteps(x: DecRoundData, t: Toolkit): Step[] {
  const { m, q } = x.nums[0]!
  const p = stepOf(x)
  const c = roundTo(m, p)
  const low = truncTo(m, p)
  const keep = x.keep
  const nSaid = fixedSaid(t, m, q)
  const approx = approxSaid(
    t,
    { latex: fixedLatex(t, m, q), spoken: num(x.nums[0]!) },
    { latex: fixedLatex(t, c / 10 ** (q - keep), keep), spoken: E.num(rat(c, 10 ** q)) },
  )
  if (x.form === 'money') {
    return [
      {
        ...t.say('dec.round.step.money-between', {
          n: chf(t, m, q),
          low: chf(t, low, q),
          high: chf(t, low + p, q),
        }),
        scene: decLine(low, p, q, [m]),
      },
      t.say('dec.round.step.money-nearer', {
        down: m - low,
        up: low + p - m,
        c: chf(t, c, q),
      }),
      t.say('dec.round.step.money-result', { c: chf(t, c, q) }),
    ]
  }
  if (m % p === 0) return [t.say('dec.round.step.result', { approx })]
  const mid = low + p / 2
  const side = m === mid ? 'middle' : m > mid ? 'above' : 'below'
  const args = {
    n: nSaid,
    low: shown(t, low, q, keep),
    high: shown(t, low + p, q, keep),
    mid: shown(t, mid, q, keep + 1),
    place: decPlace(keep),
  }
  const steps: Step[] = [
    {
      ...t.say('dec.round.step.neighbours', args),
      scene: decLine(low, p, q, m === mid ? [m] : [m, mid]),
    },
    t.say(`num.round.step.${side}`, args),
  ]
  const lastKept = Math.floor(c / p) % 10
  steps.push(
    keep >= 1 && lastKept === 0
      ? t.say('dec.round.step.result-zero', { approx, place: decPlace(keep) })
      : t.say('dec.round.step.result', { approx }),
  )
  return steps
}

/** Rounding one term to a whole number, as data for this generator. */
const termData = (d: DecNum): DecRoundData => ({
  form: 'round',
  nums: [d],
  op: 'add',
  keep: 0,
  money: false,
})

function estimateSteps(x: DecRoundData, t: Toolkit): Step[] {
  const steps: Step[] = x.nums.map((d) => ({
    ...t.say('dec.round.step.term', {
      approx: approxSaid(
        t,
        { latex: fixedLatex(t, d.m, d.q), spoken: num(d) },
        mathPart(t, E.num(wholeOf(d))),
      ),
    }),
    uses: 'dec.round',
    sub: { skill: 'dec.round', generator: DEC_ROUND_GENERATOR, data: termData(d) },
  }))
  const wholes = x.nums.map(wholeOf)
  steps.push(
    t.say('num.estimate.step.compute', {
      eq: E.eq(
        x.op === 'add'
          ? E.add(...wholes.map((v) => E.num(v)))
          : E.sub(E.num(wholes[0]!), E.num(wholes[1]!)),
        E.num(estimateOf(x)),
      ),
    }),
  )
  return steps
}

function decExplain(x: DecRoundData, t: Toolkit): Step[] {
  if (x.form === 'round' || x.form === 'money') return decRoundSteps(x, t)
  const wholes = x.nums.map(wholeOf)
  const est = estimateOf(x)
  const approx = approxSaid(
    t,
    { latex: termsLatex(x, t), spoken: termsExpr(x, num) },
    mathPart(
      t,
      E.eq(
        x.op === 'add'
          ? E.add(...wholes.map((v) => E.num(v)))
          : E.sub(E.num(wholes[0]!), E.num(wholes[1]!)),
        E.num(est),
      ),
    ),
  )
  if (x.form === 'estimate') {
    return [
      ...estimateSteps(x, t),
      t.say(x.money ? 'dec.round.step.shopping' : 'num.estimate.step.result', { approx }),
    ]
  }
  return [
    ...estimateSteps(x, t),
    t.say('num.estimate.step.judge', {
      est,
      e: exactOf(x),
      eq: E.eq(termsExpr(x, num), E.num(exactOf(x))),
    }),
  ]
}

function decHints(x: DecRoundData, t: Toolkit): Said[] {
  const first = x.nums[0]!
  switch (x.form) {
    case 'round': {
      const p = stepOf(x)
      const low = truncTo(first.m, p)
      return [
        t.say('dec.round.hint.neighbours', {
          n: fixedSaid(t, first.m, first.q),
          place: decPlace(x.keep),
        }),
        t.say(first.m === low + p / 2 ? 'num.round.hint.exact-middle' : 'num.round.hint.middle', {
          n: fixedSaid(t, first.m, first.q),
          low: shown(t, low, first.q, x.keep),
          high: shown(t, low + p, first.q, x.keep),
          mid: shown(t, low + p / 2, first.q, x.keep + 1),
        }),
      ]
    }
    case 'money': {
      const low = truncTo(first.m, 5)
      return [
        t.say('dec.round.hint.money'),
        t.say('dec.round.hint.money-between', {
          n: chf(t, first.m, first.q),
          low: chf(t, low, 2),
          high: chf(t, low + 5, 2),
        }),
      ]
    }
    case 'estimate':
    case 'judge':
      return [
        t.say('dec.round.hint.estimate'),
        t.say('dec.round.hint.estimate-first', {
          approx: approxSaid(
            t,
            { latex: fixedLatex(t, first.m, first.q), spoken: num(first) },
            mathPart(t, E.num(wholeOf(first))),
          ),
        }),
      ]
  }
}

function decFeedback(tag: string, x: DecRoundData, t: Toolkit): Said | undefined {
  const first = x.nums[0]!
  const { m, q } = first
  const p = stepOf(x)
  const low = truncTo(m, p)
  const c = roundTo(m, p)
  const keep = x.form === 'money' ? 2 : x.keep
  const args = {
    n: fixedSaid(t, m, q),
    low: shown(t, low, q, keep),
    high: shown(t, low + p, q, keep),
    c: shown(t, c, q, keep),
    place: decPlace(x.keep),
    d: x.form === 'money' ? 0 : nextDigit(m, p),
  }
  if (x.form === 'estimate') {
    if (tag !== 'dec.round.truncate') return undefined
    const up = x.nums.find((d) => wholeOf(d) > cutOf(d))
    if (!up) return undefined
    return t.say('dec.round.feedback.estimate-truncate', {
      n: fixedSaid(t, up.m, up.q),
      w: wholeOf(up),
    })
  }
  switch (tag) {
    case 'num.round.down-at-5':
      return t.say('num.round.feedback.down-at-5', args)
    case 'num.round.chain':
      return t.say('num.round.feedback.chain', args)
    case 'dec.round.truncate':
      return t.say('num.round.feedback.truncate', args)
    case 'dec.round.tens-tenths':
      return t.say('dec.round.feedback.tens-tenths', args)
    case 'dec.round.nine-to-ten':
      return t.say('dec.round.feedback.nine-to-ten', args)
    default:
      return undefined
  }
}

// Levels ---------------------------------------------------------------------------------

type DecStage = 'wholes' | 'tenths' | 'hundredths' | 'carry' | 'estimate' | 'money'

interface DecLevel extends LevelDef {
  readonly stage: DecStage
}

const LEVELS: readonly DecLevel[] = [
  {
    b: -1.1,
    stage: 'wholes',
    names: localized(
      'Auf Ganze runden',
      'Arrondir à l’unité',
      'Arrotondare all’unità',
      'Rounding to whole numbers',
      'Arrundar a dumbers entirs',
    ),
  },
  {
    b: -0.5,
    stage: 'tenths',
    names: localized(
      'Auf Zehntel runden',
      'Arrondir au dixième',
      'Arrotondare ai decimi',
      'Rounding to tenths',
      'Arrundar a dieschavels',
    ),
  },
  {
    b: 0,
    stage: 'hundredths',
    names: localized(
      'Auf Hundertstel runden',
      'Arrondir au centième',
      'Arrotondare ai centesimi',
      'Rounding to hundredths',
      'Arrundar a tschientavels',
    ),
  },
  {
    b: 0.5,
    stage: 'carry',
    names: localized(
      'Überträge und die Null am Schluss: 2.97 ≈ 3.0',
      `Retenues et le zéro final${NBSP}: 2,97 ≈ 3,0`,
      'Riporti e lo zero finale: 2,97 ≈ 3,0',
      'Carrying and the final zero: 2.97 ≈ 3.0',
      'Transports e la nulla a la fin: 2.97 ≈ 3.0',
    ),
  },
  {
    b: 1,
    stage: 'estimate',
    names: localized(
      'Summen und Differenzen von Dezimalzahlen überschlagen',
      'Estimer des sommes et des différences de nombres décimaux',
      'Stimare somme e differenze di numeri decimali',
      'Estimating sums and differences of decimals',
      'Stimar summas e differenzas da dumbers decimals',
    ),
  },
  {
    b: 1.4,
    extended: true,
    stage: 'money',
    names: localized(
      'Bargeld auf 5 Rappen runden',
      'Arrondir les espèces à 5 centimes',
      'Arrotondare i contanti a 5 centesimi',
      'Rounding cash to 5 centimes',
      'Arrundar daners blut a 5 raps',
    ),
  },
]

/** A decimal with q decimals, 1 ≤ value < max, whose digit after the place kept is 5 one time in five. */
function pickNumber(rng: Rng, q: number, keep: number, max: number): DecNum {
  const scale = 10 ** q
  let m = rng.int(scale + 1, max * scale - 1)
  const p = 10 ** (q - keep)
  if (rng.chance(0.2)) m = truncTo(m, p) + p / 2 + rng.int(0, p / 10 - 1)
  if (m % 10 === 0) m += rng.int(1, 9)
  if (m % p === 0) m += 1
  return { m, q }
}

function pickData(stage: DecStage, rng: Rng): DecRoundData {
  const round = (d: DecNum, keep: number): DecRoundData => ({
    form: 'round',
    nums: [d],
    op: 'add',
    keep,
    money: false,
  })
  switch (stage) {
    case 'wholes':
      return round(pickNumber(rng, rng.int(1, 2), 0, rng.chance(0.5) ? 10 : 100), 0)
    case 'tenths':
      return round(pickNumber(rng, rng.chance(0.8) ? 2 : 3, 1, rng.chance(0.5) ? 10 : 100), 1)
    case 'hundredths':
      return round(pickNumber(rng, 3, 2, rng.chance(0.6) ? 10 : 100), 2)
    case 'carry': {
      const keep = rng.chance(0.6) ? 1 : 2
      const q = keep + 1
      const p = 10 ** (q - keep)
      const whole = rng.int(1, 99)
      if (rng.chance(0.7)) {
        // A 9 at the rounding place that turns over: 2.97 → 3.0, 9.96 → 10.0, 4.996 → 5.00.
        const front = keep === 1 ? whole * 10 + 9 : (whole * 10 + rng.int(0, 9)) * 10 + 9
        return round({ m: front * p + rng.int(5, 9), q }, keep)
      }
      // Rounding down to a 0 at the rounding place: 5.03 → 5.0, 3.704 → 3.70.
      const front = keep === 1 ? whole * 10 : (whole * 10 + rng.int(1, 9)) * 10
      return round({ m: front * p + rng.int(1, 4), q }, keep)
    }
    case 'estimate': {
      if (rng.chance(0.4)) {
        // Shopping: three prices with two decimals, to whole francs.
        const prices = Array.from({ length: 3 }, () => ({
          m: 100 * rng.int(1, 19) + 5 * rng.int(1, 19),
          q: 2,
        }))
        return { form: 'estimate', nums: prices, op: 'add', keep: 0, money: true }
      }
      const op = rng.chance(0.5) ? 'add' : 'sub'
      const term = () => {
        const q = rng.int(1, 2)
        return { m: rng.int(10 ** q + 1, 999), q }
      }
      const a = term()
      const b = term()
      const [big, small] = R.compare(valueOf(a), valueOf(b)) >= 0 ? [a, b] : [b, a]
      return {
        form: rng.chance(0.4) ? 'judge' : 'estimate',
        nums: op === 'sub' ? [big, small] : [a, b],
        op,
        keep: 0,
        money: false,
      }
    }
    case 'money': {
      const m = 100 * rng.int(1, 99) + 10 * rng.int(0, 9) + rng.pick([1, 2, 3, 4, 6, 7, 8, 9])
      return { form: 'money', nums: [{ m, q: 2 }], op: 'add', keep: 2, money: true }
    }
  }
}

function decProblems(x: DecRoundData, level: DecLevel): string[] {
  const problems: string[] = []
  if (x.nums.some((d) => !Number.isInteger(d.m) || d.m <= 0 || d.q < 1 || d.q > 3))
    return ['numbers with 1–3 decimals']
  const single = x.form === 'round' || x.form === 'money'
  if (single !== (x.nums.length === 1)) problems.push('one number to round, or 2–3 terms')
  if (x.op === 'sub' && x.nums.length !== 2) problems.push('a difference has two terms')
  if (x.money !== (x.form === 'money' || (x.form === 'estimate' && x.nums.length === 3)))
    problems.push('money is cash or shopping')
  if (single) {
    const { m, q } = x.nums[0]!
    if (x.form !== 'money' && x.keep >= q) problems.push('keep fewer decimals than written')
    if (m % stepOf(x) === 0) problems.push('already round')
    if (m % 10 === 0) problems.push('no trailing zero in the number')
  } else {
    if (x.nums.some((d) => d.m % 10 ** d.q === 0 || d.m < 10 ** d.q))
      problems.push('terms from 1, not already whole')
    if (!x.money && x.nums.some((d) => d.m % 10 === 0)) problems.push('no trailing zero')
    const est = estimateOf(x)
    const e = exactOf(x)
    if (R.eq(rat(est), e)) problems.push('the estimate is exact by chance')
    if (x.op === 'sub' && !(est > 0 && R.compare(e, rat(1)) >= 0))
      problems.push('positive difference')
    if (x.form === 'judge' && !judgeClear(x)) problems.push('no clear judge options')
    if (Math.abs(R.toNumber(e) - est) > Math.max(1, 0.35 * est))
      problems.push('estimate too far off')
    if (x.form === 'estimate' && combine(x, x.nums.map(cutOf)) === est)
      problems.push('nothing rounds up')
  }
  const want: Record<DecStage, DecForm[]> = {
    wholes: ['round'],
    tenths: ['round'],
    hundredths: ['round'],
    carry: ['round'],
    estimate: ['estimate', 'judge'],
    money: ['money'],
  }
  if (!want[level.stage].includes(x.form)) problems.push('form does not fit the level')
  const keep: Partial<Record<DecStage, number>> = { wholes: 0, tenths: 1, hundredths: 2 }
  if (keep[level.stage] !== undefined && x.keep !== keep[level.stage]) problems.push('wrong place')
  if (level.stage === 'carry' && single) {
    const c = roundedUnits(x)
    if (Math.floor(c / stepOf(x)) % 10 !== 0) problems.push('a carry or a kept zero')
  }
  return problems
}

const FALLBACK: Readonly<Record<DecStage, DecRoundData>> = {
  wholes: { form: 'round', nums: [{ m: 347, q: 2 }], op: 'add', keep: 0, money: false },
  tenths: { form: 'round', nums: [{ m: 347, q: 2 }], op: 'add', keep: 1, money: false },
  hundredths: { form: 'round', nums: [{ m: 3476, q: 3 }], op: 'add', keep: 2, money: false },
  carry: { form: 'round', nums: [{ m: 297, q: 2 }], op: 'add', keep: 1, money: false },
  estimate: {
    form: 'estimate',
    nums: [
      { m: 345, q: 2 },
      { m: 27, q: 1 },
    ],
    op: 'add',
    keep: 0,
    money: false,
  },
  money: { form: 'money', nums: [{ m: 1243, q: 2 }], op: 'add', keep: 2, money: true },
}

export const decRoundGenerator = defineGenerator({
  id: DEC_ROUND_GENERATOR,
  skill: 'dec.round',
  levels: LEVELS,
  candidate: (level, rng) => pickData(level.stage, rng),
  fallback: (level) => FALLBACK[level.stage],
  check: decProblems,
  answer: decAnswer,
  bugs: decBugs,
  render: decRender,
  explain: decExplain,
  hints: decHints,
  feedback: decFeedback,
})
