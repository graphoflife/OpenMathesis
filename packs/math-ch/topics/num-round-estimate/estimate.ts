/**
 * Estimating results (num.estimate, theory.md sections 1, 5, 7): replace the
 * numbers by round ones and compute with those. There is no answer kind for a
 * free estimate (decision log, phase 4), so items ask for a prescribed
 * rounding, the number of digits, a fitting dividend, or the one result that
 * can be right among four. Standard places (section 7): sums and differences
 * to the leading place of the smaller number; factors to one non-zero digit;
 * a quotient with the divisor to one digit and a fitting dividend from its
 * times table (4'832 : 6 ≈ 4'800 : 6).
 */
import { E, rat, type AnswerSpec, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, NBSP, NNBSP } from '../../src/lib.ts'
import { same } from '../num-times-tables/helpers.ts'
import { ROUND_GENERATOR, ROUND_LARGE_GENERATOR, type RoundData } from './round.ts'
import {
  approxSaid,
  digitCount,
  mathPart,
  n,
  placeKey,
  roundTo,
  sortedOptions,
  truncTo,
} from './shared.ts'

export type EstOp = 'add' | 'sub' | 'mul' | 'div'
export type EstForm = 'rounded' | 'judge' | 'digits' | 'fitting'

export interface EstimateData {
  readonly form: EstForm
  readonly op: EstOp
  readonly a: number
  readonly b: number
  /** Sums and differences with a prescribed rounding: the place 10^k; 0 otherwise. */
  readonly k: number
}

export const ESTIMATE_GENERATOR = 'num.estimate.basic'

const exprOf = (op: EstOp, a: number, b: number): Expr =>
  op === 'add'
    ? E.add(n(a), n(b))
    : op === 'sub'
      ? E.sub(n(a), n(b))
      : op === 'mul'
        ? E.mul(n(a), n(b))
        : E.divide(n(a), n(b))

const compute = (op: EstOp, a: number, b: number) =>
  op === 'add' ? a + b : op === 'sub' ? a - b : op === 'mul' ? a * b : a / b

/** The exact result (a quotient as a whole number when it divides; floor for counting digits). */
const exact = (x: EstimateData) => compute(x.op, x.a, x.b)

/** Leading place 10^(digits − 1) of v. */
const leadPlace = (v: number) => 10 ** (digitCount(v) - 1)

/** v rounded to one non-zero digit (one-digit numbers stay). */
const lead1 = (v: number) => (v < 10 ? v : roundTo(v, leadPlace(v)))

/** v cut to its leading digit (truncated estimate). */
const lead1Cut = (v: number) => (v < 10 ? v : truncTo(v, leadPlace(v)))

/**
 * A fitting dividend for the divisor d: a times-table product of d times a
 * power of ten, the nearest to a (4'832 with 6 → 4'800 = 8 · 6 · 100).
 */
export function fittingDividend(a: number, d: number): { value: number; t: number; place: number } {
  let best = { value: d, t: 1, place: 1 }
  for (let place = 1; place * d <= 10 * a; place *= 10) {
    for (let t = 1; t <= 9; t++) {
      const value = t * d * place
      if (Math.abs(value - a) < Math.abs(best.value - a)) best = { value, t, place }
    }
  }
  return best
}

/** The place exponent of a sum or difference: prescribed, or the leading place of the smaller number. */
const sumPlace = (x: EstimateData) => (x.k > 0 ? x.k : digitCount(Math.min(x.a, x.b)) - 1)

/** The two rounded numbers of the standard estimate (section 7). */
function roundedPair(x: EstimateData): [number, number] {
  switch (x.op) {
    case 'add':
    case 'sub': {
      const p = 10 ** sumPlace(x)
      return [roundTo(x.a, p), roundTo(x.b, p)]
    }
    case 'mul':
      return [lead1(x.a), lead1(x.b)]
    case 'div': {
      const d = lead1(x.b)
      return [fittingDividend(x.a, d).value, d]
    }
  }
}

const estimateOf = (x: EstimateData) => {
  const [ra, rb] = roundedPair(x)
  return compute(x.op, ra, rb)
}

/** The truncated estimate (bug num.estimate.truncated): every number cut to its place. */
function truncatedOf(x: EstimateData): number | undefined {
  if (x.op === 'div') return undefined
  if (x.op === 'mul') return lead1Cut(x.a) * lead1Cut(x.b)
  const p = 10 ** sumPlace(x)
  return compute(x.op, truncTo(x.a, p), truncTo(x.b, p))
}

/** The option with a wrong leading digit: at least 30 % from e and clearly further from E than e. */
function wrongLead(e: number, est: number): number | undefined {
  const lp = leadPlace(e)
  for (const delta of [1, 2, 3, -2, -3, -4, -1, 4]) {
    const w = e + delta * lp
    if (w < lp || w >= 10 * lp) continue
    const far = Math.max(2 * Math.abs(e - est), 0.3 * est)
    if (Math.abs(w - e) >= 0.3 * e && Math.abs(w - est) >= far) return w
  }
  return undefined
}

/** The four results of a judge item: e : 10, e, e · 10 and one with a wrong leading digit. */
function judgeOptions(x: EstimateData): number[] {
  const e = exact(x)
  return sortedOptions([Math.floor(e / 10), e, e * 10, wrongLead(e, estimateOf(x)) ?? e + 1])
}

/** Options of a fitting item: the fitting dividend and two that do not divide easily. */
function fittingOptions(x: EstimateData): number[] {
  const f = roundedPair(x)[0]
  const lp = leadPlace(x.a)
  const others = [roundTo(x.a, lp), truncTo(x.a, lp), truncTo(x.a, lp) + lp, roundTo(x.a, lp / 10)]
    .filter((v) => v > 0 && v !== f && v % x.b !== 0)
    .filter((v, i, all) => all.indexOf(v) === i)
  return sortedOptions([f, ...others.slice(0, 2)])
}

const isPlain = (x: EstimateData) => x.op === 'add' || x.op === 'sub'

function estimateAnswer(x: EstimateData): AnswerSpec {
  switch (x.form) {
    case 'rounded':
      return { kind: 'number', value: rat(estimateOf(x)) }
    case 'digits':
      return { kind: 'number', value: rat(digitCount(exact(x))) }
    case 'judge': {
      const options = judgeOptions(x)
      return { kind: 'choice', count: options.length, correct: options.indexOf(exact(x)) }
    }
    case 'fitting': {
      const options = fittingOptions(x)
      return { kind: 'choice', count: options.length, correct: options.indexOf(roundedPair(x)[0]) }
    }
  }
}

function estimateBugs(x: EstimateData): BugDef[] {
  const zeros = 'num.estimate.zeros-miscounted'
  const est = estimateOf(x)
  switch (x.form) {
    case 'rounded': {
      const cut = truncatedOf(x)
      return distinctBugs({ kind: 'number', value: rat(est) }, [
        cut !== undefined && cut > 0
          ? { tag: 'num.estimate.truncated', answer: { kind: 'number', value: rat(cut) } }
          : undefined,
        isPlain(x) ? undefined : { tag: zeros, answer: { kind: 'number', value: rat(est / 10) } },
        isPlain(x) ? undefined : { tag: zeros, answer: { kind: 'number', value: rat(est * 10) } },
      ])
    }
    case 'digits': {
      const k = digitCount(exact(x))
      return distinctBugs({ kind: 'number', value: rat(k) }, [
        { tag: zeros, answer: { kind: 'number', value: rat(k - 1) } },
        { tag: zeros, answer: { kind: 'number', value: rat(k + 1) } },
      ])
    }
    case 'judge': {
      if (isPlain(x)) return []
      const options = judgeOptions(x)
      const e = exact(x)
      return [Math.floor(e / 10), e * 10].map((v) => ({
        tag: zeros,
        answer: { kind: 'choice', index: options.indexOf(v) },
      }))
    }
    case 'fitting':
      return []
  }
}

function estimateRender(x: EstimateData, t: Toolkit): Prompt {
  const expr = exprOf(x.op, x.a, x.b)
  switch (x.form) {
    case 'rounded':
      return {
        ...(isPlain(x)
          ? t.say('num.estimate.prompt.rounded', { expr, place: placeKey(sumPlace(x)) })
          : t.say('num.estimate.prompt.rounded-lead', { expr })),
        input: { kind: 'number', keypad: 'digits', before: '≈' },
      }
    case 'digits':
      return {
        ...t.say('num.estimate.prompt.digits', { expr }),
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'judge':
      return {
        ...t.say('num.estimate.prompt.judge', { expr }),
        input: { kind: 'choice', options: judgeOptions(x).map((v) => t.math(n(v))) },
      }
    case 'fitting':
      return {
        ...t.say('num.estimate.prompt.fitting', { expr, a: x.a, d: x.b }),
        input: { kind: 'choice', options: fittingOptions(x).map((v) => t.math(n(v))) },
      }
  }
}

/** A rounding sub-step: num.round up to hundreds, num.round.large from thousands. */
function roundSub(v: number, k: number) {
  const data: RoundData = { form: 'round', n: v, k, line: false }
  return k >= 3
    ? { skill: 'num.round.large', generator: ROUND_LARGE_GENERATOR, data }
    : { skill: 'num.round', generator: ROUND_GENERATOR, data }
}

/** "a ≈ ra" for one number, opening into its rounding when it changes. */
function roundStep(t: Toolkit, v: number, r: number, k: number, key: string): Step {
  const said = t.say(key, {
    n: v,
    place: placeKey(k),
    approx: approxSaid(t, mathPart(t, n(v)), mathPart(t, n(r))),
  })
  return v % 10 ** k === 0 ? said : { ...said, uses: roundSub(v, k).skill, sub: roundSub(v, k) }
}

/** The skill used to compute with the round numbers. */
function computeSkill(x: EstimateData, ra: number, rb: number): string {
  switch (x.op) {
    case 'add':
    case 'sub':
      return Math.max(ra, rb, compute(x.op, ra, rb)) <= 1000
        ? 'num.addsub1000.mental'
        : 'num.addsub.large'
    case 'mul':
      return 'num.mul.tens'
    case 'div':
      return 'num.div.place'
  }
}

/** The estimate as steps: round each number, then compute with the round numbers. */
function estimateSteps(x: EstimateData, t: Toolkit): Step[] {
  const [ra, rb] = roundedPair(x)
  const steps: Step[] = []
  if (isPlain(x)) {
    const k = sumPlace(x)
    steps.push(
      roundStep(t, x.a, ra, k, 'num.estimate.step.round'),
      roundStep(t, x.b, rb, k, 'num.estimate.step.round'),
    )
  } else if (x.op === 'mul') {
    for (const v of [x.a, x.b]) {
      if (v >= 10)
        steps.push(roundStep(t, v, lead1(v), digitCount(v) - 1, 'num.estimate.step.lead'))
    }
  } else {
    if (x.b >= 10) steps.push(roundStep(t, x.b, rb, digitCount(x.b) - 1, 'num.estimate.step.lead'))
    const fit = fittingDividend(x.a, rb)
    steps.push(
      t.say('num.estimate.step.fitting', {
        approx: approxSaid(t, mathPart(t, n(x.a)), mathPart(t, n(ra))),
        d: rb,
        fact: E.eq(E.divide(n(fit.t * rb), n(rb)), n(fit.t)),
      }),
    )
  }
  steps.push({
    ...t.say('num.estimate.step.compute', {
      eq: E.eq(exprOf(x.op, ra, rb), n(compute(x.op, ra, rb))),
    }),
    uses: computeSkill(x, ra, rb),
  })
  return steps
}

/** "368 + 275 ≈ 400 + 300 = 700". */
function estimateLine(x: EstimateData, t: Toolkit): Said {
  const [ra, rb] = roundedPair(x)
  return approxSaid(
    t,
    mathPart(t, exprOf(x.op, x.a, x.b)),
    mathPart(t, E.eq(exprOf(x.op, ra, rb), n(estimateOf(x)))),
  )
}

function estimateExplain(x: EstimateData, t: Toolkit): Step[] {
  const est = estimateOf(x)
  const e = exact(x)
  const exactEq = () => E.eq(exprOf(x.op, x.a, x.b), n(e))
  switch (x.form) {
    case 'rounded':
      return [
        ...estimateSteps(x, t),
        t.say('num.estimate.step.result', { approx: estimateLine(x, t) }),
      ]
    case 'judge':
      return [...estimateSteps(x, t), t.say('num.estimate.step.judge', { est, e, eq: exactEq() })]
    case 'digits':
      return [
        ...estimateSteps(x, t),
        t.say('num.estimate.step.digits', { est, k: digitCount(est), eq: exactEq() }),
      ]
    case 'fitting': {
      const [f, d] = roundedPair(x)
      const fit = fittingDividend(x.a, d)
      return [
        t.say('num.estimate.step.fitting-choice', {
          a: x.a,
          f,
          d,
          fact: E.eq(E.divide(n(fit.t * d), n(d)), n(fit.t)),
        }),
        t.say('num.estimate.step.fitting-others', { d }),
        t.say('num.estimate.step.result', { approx: estimateLine(x, t) }),
      ]
    }
  }
}

function estimateHints(x: EstimateData, t: Toolkit): Said[] {
  const [ra, rb] = roundedPair(x)
  const rounded = exprOf(x.op, ra, rb)
  switch (x.form) {
    case 'rounded':
      return isPlain(x)
        ? [
            t.say('num.estimate.hint.round-both', { place: placeKey(sumPlace(x)) }),
            t.say('num.estimate.hint.first', {
              approx: approxSaid(t, mathPart(t, n(x.a)), mathPart(t, n(ra))),
              b: x.b,
            }),
          ]
        : [t.say('num.estimate.hint.lead'), t.say('num.estimate.hint.zeros', { expr: rounded })]
    case 'judge':
    case 'digits':
      return [
        t.say('num.estimate.hint.first-estimate'),
        t.say('num.estimate.hint.with', { expr: rounded }),
      ]
    case 'fitting':
      return [
        t.say('num.estimate.hint.fitting', { a: x.a, d: x.b }),
        t.say('num.estimate.hint.fitting-row', { d: x.b, a: x.a }),
      ]
  }
}

function estimateFeedback(tag: string, x: EstimateData, t: Toolkit): Said | undefined {
  const [ra, rb] = roundedPair(x)
  const est = estimateOf(x)
  if (tag === 'num.estimate.truncated') {
    const up = ra > x.a ? x.a : rb > x.b ? x.b : undefined
    if (up === undefined) return undefined
    const r = up === x.a ? ra : rb
    const p = isPlain(x) ? 10 ** sumPlace(x) : leadPlace(up)
    return t.say('num.estimate.feedback.truncated', { n: up, low: r - p, r })
  }
  if (tag !== 'num.estimate.zeros-miscounted') return undefined
  if (x.op === 'div') {
    return t.say('num.estimate.feedback.zeros-div', {
      eq: E.eq(E.divide(n(ra), n(rb)), n(est)),
      check: E.eq(E.mul(n(est), n(rb)), n(ra)),
    })
  }
  const zeros = (v: number) => digitCount(v) - String(v).replace(/0+$/, '').length
  const da = ra / 10 ** zeros(ra)
  const db = rb / 10 ** zeros(rb)
  return t.say('num.estimate.feedback.zeros-mul', {
    eq: E.eq(E.mul(n(ra), n(rb)), n(est)),
    digits: E.eq(E.mul(n(da), n(db)), n(da * db)),
    z: zeros(ra) + zeros(rb),
  })
}

// Levels -------------------------------------------------------------------------------

type EstStage = 'sum3' | 'sum4' | 'mul' | 'div' | 'judge'

interface EstLevel extends LevelDef {
  readonly stage: EstStage
}

const LEVELS: readonly EstLevel[] = [
  {
    b: -1.2,
    stage: 'sum3',
    names: same(
      'Plus und minus: vorgegeben runden, dann rechnen',
      `Plus et moins${NBSP}: arrondir comme demandé, puis calculer`,
      'Più e meno: arrotondare come indicato, poi calcolare',
      'Plus and minus: round as told, then compute',
      'Plus e minus: arrundar sco inditgà, lura quintar',
    ),
  },
  {
    b: -0.5,
    stage: 'sum4',
    names: same(
      'Plus und minus mit drei- und vierstelligen Zahlen',
      'Plus et moins avec des nombres à trois et quatre chiffres',
      'Più e meno con numeri di tre e quattro cifre',
      'Plus and minus with three- and four-digit numbers',
      'Plus e minus cun dumbers da trais e quatter cifras',
    ),
  },
  {
    b: 0.1,
    stage: 'mul',
    names: same(
      'Produkte überschlagen, Stellen zählen',
      'Estimer des produits, compter les chiffres',
      'Stimare prodotti, contare le cifre',
      'Estimating products, counting digits',
      'Stimar products, dumbrar las cifras',
    ),
  },
  {
    b: 0.7,
    stage: 'div',
    names: same(
      'Quotienten mit einer passenden Zahl',
      'Quotients avec un nombre adapté',
      'Quozienti con un numero adatto',
      'Quotients with a fitting number',
      'Quozients cun in dumber adattà',
    ),
  },
  {
    b: 1.3,
    stage: 'judge',
    names: same(
      'Welches Resultat kann stimmen?',
      `Quel résultat peut être juste${NNBSP}?`,
      'Quale risultato può essere giusto?',
      'Which result can be right?',
      'Tge resultat po esser endretg?',
    ),
  },
]

const leadingDigit = (v: number) => Number(String(v)[0])
/** Leading digits not both 1 or 9 (theory.md section 7). */
const lively = (a: number, b: number) =>
  !([1, 9].includes(leadingDigit(a)) && [1, 9].includes(leadingDigit(b)))

/** A whole number of `digits` digits that is not a multiple of 10. */
const anyNumber = (rng: Rng, digits: number) => {
  const v = rng.int(10 ** (digits - 1), 10 ** digits - 1)
  return v % 10 === 0 ? v + rng.int(1, 9) : v
}

function pickSum(rng: Rng, stage: 'sum3' | 'sum4' | 'judge'): EstimateData {
  const op: EstOp = rng.chance(0.5) ? 'add' : 'sub'
  const a = anyNumber(rng, stage === 'sum3' ? 3 : 4)
  const b = anyNumber(rng, stage === 'sum3' ? 3 : rng.int(3, 4))
  const [big, small] = op === 'sub' ? [Math.max(a, b), Math.min(a, b)] : [a, b]
  if (stage === 'sum3') return { form: 'rounded', op, a: big, b: small, k: rng.chance(0.7) ? 2 : 1 }
  const form: EstForm = stage === 'judge' || rng.chance(0.4) ? 'judge' : 'rounded'
  return { form, op, a: big, b: small, k: 0 }
}

function pickMul(rng: Rng, forms: readonly EstForm[], big: boolean): EstimateData {
  const form = rng.pick(forms)
  if (big) return { form, op: 'mul', a: anyNumber(rng, 3), b: anyNumber(rng, 2), k: 0 }
  return rng.chance(0.5)
    ? { form, op: 'mul', a: anyNumber(rng, rng.int(2, 3)), b: rng.int(3, 9), k: 0 }
    : { form, op: 'mul', a: anyNumber(rng, 2), b: anyNumber(rng, 2), k: 0 }
}

function pickDiv(rng: Rng, forms: readonly EstForm[], twoDigit: boolean): EstimateData {
  const form = rng.pick(forms)
  const b = twoDigit ? anyNumber(rng, 2) : rng.int(3, 9)
  if (form === 'fitting') {
    // Near, not on, a fitting dividend: 4'832 near 4'800.
    const t = rng.int(2, 9)
    const place = rng.pick([10, 100])
    const f = t * b * place
    const a = f + rng.pick([-1, 1]) * rng.int(1, Math.max(1, Math.floor(f * 0.06)))
    return { form, op: 'div', a, b, k: 0 }
  }
  const q = anyNumber(rng, twoDigit ? rng.int(2, 3) : rng.int(2, 3))
  return { form, op: 'div', a: q * b, b, k: 0 }
}

function pick(stage: EstStage, rng: Rng): EstimateData {
  switch (stage) {
    case 'sum3':
    case 'sum4':
      return pickSum(rng, stage)
    case 'mul':
      return pickMul(rng, ['rounded', 'rounded', 'digits', 'judge'], false)
    case 'div':
      return pickDiv(rng, ['fitting', 'fitting', 'digits', 'judge'], false)
    case 'judge': {
      const kind = rng.int(1, 4)
      if (kind === 1) return pickSum(rng, 'judge')
      if (kind === 2) return pickMul(rng, ['judge', 'judge', 'digits'], true)
      return pickDiv(rng, ['judge', 'judge', 'digits'], kind === 4)
    }
  }
}

function estimateProblems(x: EstimateData, level: EstLevel): string[] {
  const problems: string[] = []
  const { a, b } = x
  if (![a, b].every((v) => Number.isInteger(v) && v > 0)) return ['whole positive numbers']
  const est = estimateOf(x)
  const e = exact(x)
  if (!lively(a, b)) problems.push('leading digits all 1 or 9')
  if (x.op === 'sub' && !(a > b && est > 0)) problems.push('a difference must stay positive')
  if (isPlain(x)) {
    const p = 10 ** sumPlace(x)
    if (a % p === 0 || b % p === 0) problems.push('a number is already round')
  } else if (x.op === 'mul') {
    if ([a, b].some((v) => v >= 10 && v % leadPlace(v) === 0)) problems.push('a factor is round')
  }
  if (est === e) problems.push('the estimate is exact by chance')
  if (x.k > 0 !== (x.form === 'rounded' && isPlain(x) && level.stage === 'sum3'))
    problems.push('a prescribed place only at the first level')
  switch (x.form) {
    case 'rounded': {
      const cut = truncatedOf(x)
      if (cut === est) problems.push('nothing rounds up')
      break
    }
    case 'digits':
      if (isPlain(x)) problems.push('digits of products and quotients')
      if (!Number.isInteger(e) || digitCount(e) !== digitCount(est))
        problems.push('the estimate must have as many digits as the result')
      break
    case 'judge':
      if (!Number.isInteger(e) || e < 100) problems.push('a whole result from 100')
      else if (wrongLead(e, est) === undefined) problems.push('no clear wrong option')
      else if (Math.abs(e - est) > 0.35 * est) problems.push('the estimate is too far off')
      break
    case 'fitting':
      if (x.op !== 'div' || x.b > 9) problems.push('a one-digit divisor')
      if (fittingOptions(x).length < 3) problems.push('needs three options')
      if (a === roundedPair(x)[0]) problems.push('the dividend must not fit already')
      break
  }
  switch (level.stage) {
    case 'sum3':
      if (!isPlain(x) || x.form !== 'rounded' || a > 999 || b < 100)
        problems.push('three-digit sums')
      break
    case 'sum4':
      if (!isPlain(x) || x.form === 'digits' || x.form === 'fitting' || a < 1000 || b < 100)
        problems.push('four-digit sums')
      break
    case 'mul':
      if (x.op !== 'mul' || x.form === 'fitting' || a * b > 99_999) problems.push('products')
      break
    case 'div':
      if (x.op !== 'div' || x.b > 9 || x.form === 'rounded' || a < 100)
        problems.push('one-digit divisors, dividends from 100')
      break
    case 'judge':
      if (x.form !== 'judge' && x.form !== 'digits') problems.push('judging or digits')
      break
  }
  return problems
}

const FALLBACK: Readonly<Record<EstStage, EstimateData>> = {
  sum3: { form: 'rounded', op: 'add', a: 368, b: 275, k: 2 },
  sum4: { form: 'rounded', op: 'add', a: 2468, b: 375, k: 0 },
  mul: { form: 'rounded', op: 'mul', a: 38, b: 47, k: 0 },
  div: { form: 'fitting', op: 'div', a: 4832, b: 6, k: 0 },
  judge: { form: 'judge', op: 'mul', a: 38, b: 47, k: 0 },
}

export const estimateGenerator = defineGenerator({
  id: ESTIMATE_GENERATOR,
  skill: 'num.estimate',
  levels: LEVELS,
  generate(level, rng): EstimateData {
    for (let i = 0; i < 300; i++) {
      const x = pick(level.stage, rng)
      if (estimateProblems(x, level).length === 0) return x
    }
    return FALLBACK[level.stage]
  },
  check: estimateProblems,
  answer: estimateAnswer,
  bugs: estimateBugs,
  render: estimateRender,
  explain: estimateExplain,
  hints: estimateHints,
  feedback: estimateFeedback,
})
