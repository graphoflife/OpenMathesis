/**
 * Shared pieces of frac.mul-div (theory.md): numbers as written (a whole
 * number, a fraction or a mixed number), the answer and the input for a
 * value, the pictures of section 4 and the steps all four generators use.
 */
import {
  E,
  gcd,
  R,
  rat,
  type AnswerSpec,
  type Equation,
  type Expr,
  type Rational,
} from '@openmathesis/core'
import type {
  AreaModelScene,
  FractionBarsScene,
  FractionShapeScene,
  InputSpec,
  NumberLineScene,
  Said,
  Step,
  Toolkit,
} from '@openmathesis/pack-sdk'
import { fracExpr, reducedExpr } from '../../src/lib.ts'
import type { MixedData } from '../frac-basics/generators.ts'
import { chain } from '../frac-convert/generators.ts'
import type { ReduceData } from '../frac-equivalent/generators.ts'

export const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/**
 * Denominators of the given numbers: the LP21 list of MA.1.A.3.g (section 7)
 * without 20, 50 and 100, so products and quotients stay within the times
 * tables.
 */
export const DENS: readonly number[] = [2, 3, 4, 5, 6, 8, 10]

/** A number as written: w n/d. A whole number has n = 0 and d = 1, a fraction w = 0. */
export interface Q {
  readonly w: number
  readonly n: number
  readonly d: number
}

/** A fraction n/d (d = 1 for a whole number), e.g. the improper form of a mixed number. */
export interface Frac {
  readonly n: number
  readonly d: number
}

export const whole = (k: number): Q => ({ w: k, n: 0, d: 1 })
export const fraction = (n: number, d: number): Q => ({ w: 0, n, d })
export const mixedNumber = (w: number, n: number, d: number): Q => ({ w, n, d })

export const isWhole = (q: Q): boolean => q.n === 0 && q.d === 1
export const isMixed = (q: Q): boolean => q.w > 0 && q.n > 0
/** A proper fraction (not necessarily reduced). */
export const isProper = (q: Q): boolean => q.w === 0 && q.n > 0 && q.n < q.d
/** The numerator of the improper form: 2 1/4 → 9. */
export const topOf = (q: Q): number => q.w * q.d + q.n
export const valueOf = (q: Q): Rational => rat(topOf(q), q.d)
export const improperOf = (q: Q): Frac => ({ n: topOf(q), d: q.d })
export const reciprocalOf = (f: Frac): Frac => ({ n: f.d, d: f.n })
export const fracValue = (f: Frac): Rational => rat(f.n, f.d)

/** A number as written: 3, 2/5 or 2 1/4. */
export function qExpr(q: Q): Expr {
  if (isWhole(q)) return E.num(q.w)
  if (q.w === 0) return fracExpr(q.n, q.d)
  return E.mixed(q.w, q.n, q.d)
}

/** n/d as written (n alone when d = 1). */
export const fracOf = (f: Frac): Expr => (f.d === 1 ? E.num(f.n) : fracExpr(f.n, f.d))

/** A value as a result is written: whole number, fraction or mixed number. */
export const valueExpr = (v: Rational): Expr => E.mixedExpr(v)

/** A mixed number with a proper, reduced fraction part and 1–`maxWhole` wholes. */
export function mixedProblems(q: Q, maxWhole: number): string[] {
  const out: string[] = []
  if (!Number.isInteger(q.w) || q.w < 1 || q.w > maxWhole) out.push('wholes out of range')
  if (q.n < 1 || q.n >= q.d || gcd(q.n, q.d) !== 1) out.push('fraction part not proper and reduced')
  return out
}

/** A proper, reduced fraction. */
export const properReduced = (q: Q): boolean => isProper(q) && gcd(q.n, q.d) === 1

/** A whole number answer for a whole value, else a reduced fraction. */
export function answerFor(v: Rational, mixed: 'allow' | 'require' = 'allow'): AnswerSpec {
  return v.d === 1
    ? { kind: 'number', value: v }
    : { kind: 'fraction', value: v, reduced: true, mixed }
}

/** The input that fits `answerFor`: digits for a whole number, fraction boxes otherwise. */
export function inputFor(v: Rational): InputSpec {
  return v.d === 1 ? { kind: 'number' } : { kind: 'fraction', mixed: R.compare(v, R.ONE) > 0 }
}

/** Choice items: `order[i]` is the base option shown at place i. */
export function validOrder(order: readonly number[], count: number): boolean {
  return order.length === count && [...order].sort((a, b) => a - b).every((v, i) => v === i)
}

const prod = (xs: readonly Expr[]): Expr => (xs.length === 1 ? xs[0]! : E.mul(...xs))

// Pictures ------------------------------------------------------------------------------------

const label = (n: number, d: number): string => `${n}/${d}`

/**
 * The unit square of the rectangle model (section 4): the first factor x down
 * the side (x.n of x.d rows), the second factor y along the top. The overlap is
 * the top-left cell; `cell` is its text ("6/12", "?") or null.
 */
export function rectScene(x: Frac, y: Frac, cell: string | null): AreaModelScene {
  return {
    type: 'area-model',
    rows: [label(x.n, x.d), label(x.d - x.n, x.d)],
    cols: [label(y.n, y.d), label(y.d - y.n, y.d)],
    rowSizes: [x.n / x.d, (x.d - x.n) / x.d],
    colSizes: [y.n / y.d, (y.d - y.n) / y.d],
    cells: [
      [cell, null],
      [null, null],
    ],
  }
}

/** Rows and columns of a fraction-shape rectangle: the most square split (as the widget draws it). */
function gridOf(parts: number): [number, number] {
  let rows = 1
  for (let r = 1; r * r <= parts; r++) if (parts % r === 0) rows = r
  return [rows, parts / rows]
}

/**
 * The x.d · y.d cells of the square with the x.n · y.n cells of the overlap
 * shaded, when the shape's grid has exactly x.d by y.d cells (at most 24).
 */
export function cellGrid(x: Frac, y: Frac): FractionShapeScene | undefined {
  const parts = x.d * y.d
  if (parts > 24) return undefined
  const [rows, cols] = gridOf(parts)
  let shadedRows: number
  let shadedCols: number
  if (rows === x.d && cols === y.d) [shadedRows, shadedCols] = [x.n, y.n]
  else if (rows === y.d && cols === x.d) [shadedRows, shadedCols] = [y.n, x.n]
  else return undefined
  const shaded: number[] = []
  for (let r = 0; r < shadedRows; r++)
    for (let c = 0; c < shadedCols; c++) shaded.push(r * cols + c)
  return { type: 'fraction-shape', shape: 'rect', parts, shaded }
}

/** `count` bars of f.d parts with f.n shaded: whole times fraction as repeated addition. */
export function repeatBars(count: number, f: Frac): FractionBarsScene | undefined {
  if (count > 12 || f.d > 60 || f.n > f.d) return undefined
  return {
    type: 'fraction-bars',
    bars: Array.from({ length: count }, () => ({ parts: f.d, shaded: f.n, tone: 'a' as const })),
  }
}

/**
 * Number line from 0 with a fraction scale of `den` and jumps of `step` from 0
 * to `to` ("how many fit"), up to the next whole number. Without `jumps` only
 * the scale and the mark are drawn.
 */
export function fitLine(
  to: Rational,
  step: Frac,
  den: number,
  options: { readonly jumps: boolean; readonly conceal?: boolean },
): NumberLineScene | undefined {
  const max = Math.max(1, Math.ceil(R.toNumber(to)))
  const count = R.div(to, fracValue(step))
  if (den > 24 || max * den > 200 || !R.isInteger(count)) return undefined
  const q = count.n
  const jumps =
    options.jumps && q <= 40
      ? Array.from({ length: q }, (_, k) => ({
          from: (k * step.n) / step.d,
          to: ((k + 1) * step.n) / step.d,
        }))
      : []
  return {
    type: 'number-line',
    min: 0,
    max,
    tick: 1 / den,
    labelEvery: den,
    fractions: { den, ...(max > 1 ? { mixed: true } : {}) },
    marks: [{ at: to.n / to.d, tone: 'a' }],
    ...(jumps.length > 0 ? { jumps } : {}),
    ...(options.conceal ? { conceal: true } : {}),
  }
}

// Steps ---------------------------------------------------------------------------------------

/** "Write 2 1/4 as an improper fraction: 2 1/4 = 9/4", opening frac.mixed. */
export function improperStep(t: Toolkit, q: Q): Step {
  const sub: MixedData = { form: 'to-improper', n: topOf(q), b: q.d, picture: false, person: null }
  return {
    ...t.say('frac.mul-div.step.improper', {
      m: qExpr(q),
      eq: E.eq(qExpr(q), fracExpr(topOf(q), q.d)),
    }),
    uses: 'frac.mixed',
    sub: { skill: 'frac.mixed', generator: 'frac.mixed.basic', data: sub },
  }
}

/**
 * "Reduce: 6/8 = 3/4", opening frac.reduce; "28/4 = 7 wholes", opening
 * frac.mixed, when the fraction is a whole number.
 */
export function reduceStep(t: Toolkit, n: number, d: number): Step {
  if (n % d === 0) {
    const whole: MixedData = { form: 'to-whole', n, b: d, picture: false, person: null }
    return {
      ...t.say('frac.mul-div.step.to-whole', { eq: E.eq(fracExpr(n, d), E.num(n / d)) }),
      uses: 'frac.mixed',
      sub: { skill: 'frac.mixed', generator: 'frac.mixed.basic', data: whole },
    }
  }
  const sub: ReduceData = { n, d }
  return {
    ...t.say('frac.mul-div.step.reduce', { eq: E.eq(fracExpr(n, d), reducedExpr(n, d)) }),
    uses: 'frac.reduce',
    sub: { skill: 'frac.reduce', generator: 'frac.reduce.basic', data: sub },
  }
}

/** "12/5 is more than one whole: 12/5 = 2 2/5", opening frac.mixed (n/d reduced, above 1). */
export function toMixedStep(t: Toolkit, n: number, d: number): Step {
  const sub: MixedData = { form: 'to-mixed', n, b: d, picture: false, person: null }
  return {
    ...t.say('frac.mul-div.step.to-mixed', {
      f: fracExpr(n, d),
      eq: E.eq(fracExpr(n, d), E.mixedExpr(rat(n, d))),
    }),
    uses: 'frac.mixed',
    sub: { skill: 'frac.mixed', generator: 'frac.mixed.basic', data: sub },
  }
}

/** "Check: 2 · 3/8 = 3/4". */
export const checkStep = (t: Toolkit, eq: Equation): Step =>
  t.say('frac.mul-div.step.check', { eq })

/** The last step of a choice item: the right statement. */
export const answerStep = (t: Toolkit, option: Said): Step =>
  t.say('frac.mul-div.step.answer', { option })

/**
 * The steps of a product of fractions (improper forms; d = 1 for a whole
 * number): all on one fraction bar, reduce crosswise first, then multiply
 * (section 5). Without anything to reduce: "numerator times numerator,
 * denominator times denominator" in one step. Returns the reduced result.
 */
export function productSteps(
  t: Toolkit,
  factors: readonly Frac[],
  lhs: Expr,
): { readonly steps: Step[]; readonly n: number; readonly d: number } {
  const shown = factors.map((f) => f.d !== 1)
  const bar = (ns: readonly number[], ds: readonly number[]): Expr => {
    const dens = ds.filter((_, i) => shown[i])
    return E.frac(
      prod(ns.map((v) => E.num(v))),
      dens.length > 0 ? prod(dens.map((v) => E.num(v))) : E.num(1),
    )
  }
  const nums = factors.map((f) => f.n)
  const dens = factors.map((f) => f.d)
  const cn = [...nums]
  const cd = [...dens]
  let cancelled = false
  for (let i = 0; i < cn.length; i++) {
    for (let j = 0; j < cd.length; j++) {
      if (i === j) continue
      const g = gcd(cn[i]!, cd[j]!)
      if (g > 1) {
        cn[i] = cn[i]! / g
        cd[j] = cd[j]! / g
        cancelled = true
      }
    }
  }
  const N = cn.reduce((p, v) => p * v, 1)
  const D = cd.reduce((p, v) => p * v, 1)
  const steps: Step[] = []
  if (!cancelled) {
    steps.push(
      t.say('frac.mul-div.step.rule', {
        eq: chain(t, lhs, bar(nums, dens), fracOf({ n: N, d: D })),
      }),
    )
    const g = gcd(N, D)
    if (g > 1) {
      steps.push(reduceStep(t, N, D))
      return { steps, n: N / g, d: D / g }
    }
    return { steps, n: N, d: D }
  }
  steps.push(
    t.say('frac.mul-div.step.one-bar', { eq: E.eq(lhs, bar(nums, dens)) }),
    {
      ...t.say('frac.mul-div.step.cancel', { eq: E.eq(bar(nums, dens), bar(cn, cd)) }),
      uses: 'frac.reduce',
    },
    t.say('frac.mul-div.step.multiply', { eq: E.eq(bar(cn, cd), fracOf({ n: N, d: D })) }),
  )
  return { steps, n: N, d: D }
}

/** The first pair a numerator and another factor's denominator can be reduced by: [p, q, g]. */
export function firstCancel(factors: readonly Frac[]): [number, number, number] | undefined {
  for (let i = 0; i < factors.length; i++) {
    for (let j = 0; j < factors.length; j++) {
      if (i === j) continue
      const g = gcd(factors[i]!.n, factors[j]!.d)
      if (g > 1) return [factors[i]!.n, factors[j]!.d, g]
    }
  }
  return undefined
}

/** The result as the last step: "lhs = 5/6", with the mixed number when above 1. */
export function resultStep(t: Toolkit, lhs: Expr, v: Rational): Step {
  const r = valueExpr(v)
  if (v.d === 1 || R.compare(v, R.ONE) < 0) return t.say('common.result', { result: E.eq(lhs, r) })
  return t.say('common.result-mixed', {
    result: E.eq(lhs, fracExpr(v.n, v.d)),
    mixed: E.eq(fracExpr(v.n, v.d), r),
  })
}

/** Math as a Said (for message arguments that are built from several pieces). */
export const mathSaid = (t: Toolkit, e: Expr | Equation): Said => ({
  text: t.math(e),
  spoken: t.speak(e),
})
