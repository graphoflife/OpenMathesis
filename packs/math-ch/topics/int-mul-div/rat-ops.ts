/**
 * Rational numbers (`rat.ops`): L1 adding and subtracting; L2 multiplying and dividing; L3 mixed
 * calculations; L4 mixed numbers, fractions and decimals. Fractions and mixed numbers are answered
 * as a term, decimals as a number or a choice (see generators.ts).
 */
import {
  E,
  R,
  rat,
  type AnswerSpec,
  type AnswerValue,
  type Equation,
  type Expr,
  type Rational,
  type Rng,
} from '@openmathesis/core'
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
import type { DecAddSubData } from '../dec-add-sub/generators.ts'
import type { AddUnlikeData } from '../frac-add-sub/add-unlike.ts'
import {
  asFractions,
  br,
  chain,
  dec,
  frac,
  int,
  literals,
  mixed,
  type Node,
  numExpr,
  type Op,
  shape,
  toExpr,
  trace,
  twoNumbers,
  value,
} from './calc.ts'
import {
  ADD_MAGNITUDES,
  flip,
  fractionForm,
  isDot,
  lineOp,
  listSaid,
  type Lit,
  MINUS_WINS,
  MIXED_WHOLE,
  nz,
  resultExpr,
  sameSigns,
  SIGN_DROPPED,
  SIGN_OF_RESULT,
  SIGNED,
  signFeedback,
  type TermData,
  traceSteps,
  treeBugValues,
  treeFeedback,
  treeHints,
  valueOrUndefined,
} from './common.ts'

type RatStage = 'add' | 'muldiv' | 'mixed' | 'forms'

interface RatLevel extends LevelDef {
  readonly stage: RatStage
}

const RAT_LEVELS: readonly RatLevel[] = [
  {
    b: -0.8,
    stage: 'add',
    names: localized(
      'Addieren und subtrahieren',
      'Additionner et soustraire',
      'Addizionare e sottrarre',
      'Adding and subtracting',
      'Addir e subtrahar',
    ),
  },
  {
    b: 0,
    stage: 'muldiv',
    names: localized(
      'Multiplizieren und dividieren',
      'Multiplier et diviser',
      'Moltiplicare e dividere',
      'Multiplying and dividing',
      'Multiplitgar e divider',
    ),
  },
  {
    b: 0.6,
    stage: 'mixed',
    names: localized(
      'Gemischte Rechnungen',
      'Calculs mélangés',
      'Calcoli misti',
      'Mixed calculations',
      'Quints maschadads',
    ),
  },
  {
    b: 1.2,
    stage: 'forms',
    names: localized(
      'Gemischte Zahlen, Brüche und Dezimalzahlen',
      'Nombres mixtes, fractions et nombres décimaux',
      'Numeri misti, frazioni e numeri decimali',
      'Mixed numbers, fractions and decimals',
      'Dumbers maschadads, fracziuns e dumbers decimals',
    ),
  },
]

const DENS: readonly number[] = [2, 3, 4, 5, 6, 8, 10, 12]

/** Numerators n < d with n/d in lowest terms. */
const coprimes = (d: number): number[] =>
  Array.from({ length: d - 1 }, (_, i) => i + 1).filter((n) => R.gcd(n, d) === 1)

/** A proper fraction in lowest terms with a denominator of DENS and a random sign. */
function properFrac(rng: Rng): Node {
  const d = rng.pick(DENS)
  return frac(flip(rng, rng.pick(coprimes(d))), d)
}

/** A decimal with one place that is not whole, |x| < max, with a random sign. */
function oneDec(rng: Rng, max: number): Node {
  return dec(flip(rng, rng.int(0, max - 1) * 10 + rng.int(1, 9)), 10)
}

/** Tenths t and a whole k with t · k a multiple of 10, so (… t tenths) · k is whole. */
function tenthsPair(rng: Rng): [number, number] {
  const t = rng.pick([2, 4, 5, 6, 8])
  const k = t === 5 ? rng.pick([2, 4, 6, 8]) : 5
  return [t, flip(rng, k)]
}

/** Decimals that are friendly fractions: 0.5, 0.25, 0.75, fifths, 1.5, 1.25, 2.5. */
const FRIENDLY_HUNDREDTHS: readonly number[] = [50, 25, 75, 20, 40, 60, 80, 150, 125, 250]

function ratCandidate(level: RatLevel, rng: Rng): Node {
  const op = lineOp(rng)
  switch (level.stage) {
    case 'add':
      return rng.chance(0.55)
        ? chain(properFrac(rng), [op, properFrac(rng)])
        : chain(oneDec(rng, 5), [op, oneDec(rng, 5)])
    case 'muldiv': {
      const k = rng.int(0, 4)
      if (k === 0) {
        return chain(properFrac(rng), [
          '*',
          rng.chance(0.75) ? properFrac(rng) : int(nz(rng, 2, 12)),
        ])
      }
      if (k === 1) {
        return chain(properFrac(rng), [
          ':',
          rng.chance(0.75) ? properFrac(rng) : int(nz(rng, 2, 6)),
        ])
      }
      if (k === 2) {
        return chain(oneDec(rng, 3), ['*', rng.chance(0.6) ? oneDec(rng, 2) : int(nz(rng, 2, 9))])
      }
      if (k === 3) {
        // (−1.2) : 0.3 = −4
        const b = flip(rng, rng.int(1, 9))
        return chain(dec(nz(rng, 2, 9) * b, 10), [':', dec(b, 10)])
      }
      // (−2.4) : 3 = −0.8
      const b = nz(rng, 2, 9)
      return chain(dec(flip(rng, rng.int(1, 9)) * b, 10), [':', int(b)])
    }
    case 'mixed': {
      if (rng.chance(0.5)) {
        const k = rng.int(0, 2)
        // 1/2 − 3/4 · 2; −2/3 + (−1/2) : 3; (1/2 − 3/4) · 4
        if (k === 0) return chain(properFrac(rng), [op, properFrac(rng)], ['*', int(nz(rng, 2, 6))])
        if (k === 1) return chain(properFrac(rng), [op, properFrac(rng)], [':', int(nz(rng, 2, 4))])
        return chain(br(chain(properFrac(rng), [op, properFrac(rng)])), ['*', int(nz(rng, 2, 12))])
      }
      const [tenths, k] = tenthsPair(rng)
      const x = dec(flip(rng, rng.int(0, 4) * 10 + tenths), 10)
      if (rng.chance(0.5)) {
        // (−0.5 + 2) · (−4): the bracket keeps the tenths of x
        return chain(br(chain(x, [op, int(nz(rng, 1, 9))])), ['*', int(k)])
      }
      // (−1.5) · 4 − 0.5 · 6
      const [tenths2, k2] = tenthsPair(rng)
      const y = dec(flip(rng, rng.int(0, 2) * 10 + tenths2), 10)
      return chain(x, ['*', int(k)], [op, y], ['*', int(k2)])
    }
    case 'forms': {
      const k = rng.int(0, 3)
      if (k <= 1) {
        const d = rng.pick([2, 3, 4, 5, 6, 8])
        const m = mixed(-(rng.int(1, 3) * d + rng.pick(coprimes(d))), d)
        // −1 1/2 + 2; (−2 1/4) · 4
        if (k === 0) {
          return chain(m, [op, rng.chance(0.5) ? int(nz(rng, 1, 5)) : properFrac(rng)])
        }
        return chain(m, [rng.chance(0.6) ? '*' : ':', int(nz(rng, 2, 8))])
      }
      const x = dec(flip(rng, rng.pick(FRIENDLY_HUNDREDTHS)), 100)
      const ops: readonly Op[] = ['+', '-', '*', ':']
      // (−0.25) · 4/5; 3/4 − (−0.5)
      return k === 2
        ? chain(x, [rng.pick(ops), properFrac(rng)])
        : chain(properFrac(rng), [rng.pick(ops), x])
    }
  }
}

const RAT_FALLBACK: Readonly<Record<RatStage, Node>> = {
  add: chain(frac(-3, 4), ['+', frac(1, 2)]),
  muldiv: chain(frac(-2, 3), ['*', frac(3, 4)]),
  mixed: chain(frac(1, 2), ['-', frac(3, 4)], ['*', int(2)]),
  forms: chain(mixed(-3, 2), ['+', int(2)]),
}

const abs = (v: Rational): number => Math.abs(R.toNumber(v))

function ratProblems(d: TermData, level: RatLevel): string[] {
  const out: string[] = []
  const term = d.term
  const lits = literals(term)
  const fracs = lits.filter((l) => l.shown === 'frac' || l.shown === 'mixed')
  const decs = lits.filter((l) => l.shown === 'dec')
  const r = valueOrUndefined(term)
  if (!r) return ['division by 0']
  if (lits.some((l) => R.sign(l.v) === 0)) out.push('a number is 0')
  if (lits.some((l) => abs(l.v) > 20)) out.push('a number is outside −20 … 20')
  if (fracs.some((l) => !DENS.includes(l.v.d)))
    out.push('a denominator outside 2, 3, 4, 5, 6, 8, 10, 12')
  if (fracs.some((l) => l.shown === 'frac' && abs(l.v) >= 1)) out.push('fractions are proper')
  if (fracs.some((l) => l.shown === 'mixed' && (abs(l.v) <= 1 || R.isInteger(l.v)))) {
    out.push('a mixed number lies above 1')
  }
  const places = level.stage === 'forms' ? 2 : 1
  if (decs.some((l) => R.isInteger(l.v) || (R.decimalPlaces(l.v) ?? 9) > places)) {
    out.push(`decimals have up to ${places} places and are not whole`)
  }
  if (lits.some((l) => l.shown === 'int' && abs(l.v) > 12)) out.push('whole numbers up to 12')
  if (R.sign(r) === 0 || abs(r) > 10) out.push('the result is 0 or outside −10 … 10')
  const negative = lits.some((l) => R.sign(l.v) < 0)
  if (!negative && !(level.stage === 'mixed' && R.sign(r) < 0)) out.push('no negative number')
  if (decs.length > 0 && fracs.length > 0 && level.stage !== 'forms') {
    out.push('fractions and decimals meet only at level 3')
  }
  const fractions = fracs.length > 0
  for (const { done } of trace(term)) {
    if (abs(done.r) > 20) out.push('an intermediate result is outside −20 … 20')
    if (fractions && done.r.d > 24) out.push('an intermediate denominator above 24')
    if (!fractions && (R.decimalPlaces(done.r) ?? 9) > 2) out.push('more than two decimal places')
  }
  const two = twoNumbers(term)
  switch (level.stage) {
    case 'add': {
      if (!two || isDot(two.op)) {
        out.push('one sum or difference of two numbers')
        break
      }
      if (fracs.length !== 2 && decs.length !== 2) out.push('two fractions or two decimals')
      if (fractions && R.lcm(two.x.v.d, two.y.v.d) > 24) out.push('common denominator above 24')
      if (R.eq(R.abs(two.x.v), R.abs(two.y.v))) out.push('two numbers of the same size')
      break
    }
    case 'muldiv': {
      if (!two || !isDot(two.op)) {
        out.push('one product or quotient of two numbers')
        break
      }
      if (fractions && r.d > 12) out.push('result denominator above 12')
      if (!fractions && !R.isInteger(r) && R.eq(R.abs(two.x.v), R.abs(two.y.v))) {
        out.push('two numbers of the same size')
      }
      break
    }
    case 'mixed': {
      const s = shape(term)
      if (s.ops < 2 || s.ops > 3 || s.dots === 0 || s.lines === 0) {
        out.push('two or three operations with · or : and + or −')
      }
      if (!fractions && !R.isInteger(r)) out.push('decimal items have a whole result')
      break
    }
    case 'forms': {
      if (!two) {
        out.push('two numbers expected')
        break
      }
      const mixedLits = lits.filter((l) => l.shown === 'mixed')
      const oneMixed = mixedLits.length === 1 && R.sign(mixedLits[0]!.v) < 0
      if (!oneMixed && !(decs.length === 1 && fracs.length === 1)) {
        out.push('a negative mixed number, or a decimal and a fraction')
      }
      break
    }
  }
  return [...new Set(out)]
}

/**
 * Options of a decimal item with a non-whole result: the size and a second size, each with both
 * signs. Sums: the sum and the difference of the sizes; products: the decimal point one place
 * off; quotients: the divisor not shifted.
 */
function decimalOptions(term: Node): Rational[] {
  const r = value(term)
  const size = R.abs(r)
  const two = twoNumbers(term)
  let other: Rational
  if (two && !isDot(two.op)) {
    const a = R.abs(two.x.v)
    const b = R.abs(two.y.v)
    other = R.eq(size, R.add(a, b)) ? R.abs(R.sub(a, b)) : R.add(a, b)
  } else {
    other = two?.op === ':' ? R.div(size, rat(10)) : R.mul(size, rat(10))
  }
  return [size, R.neg(size), other, R.neg(other)].sort(R.compare)
}

function ratAnswer(term: Node): AnswerSpec {
  const r = value(term)
  // No `collected`: core writes −1/4 as "−(1/4)" in text, which the collected check rejects.
  if (fractionForm(term)) return { kind: 'expression', value: E.fractionExpr(r) }
  if (R.isInteger(r)) return { kind: 'number', value: r }
  const options = decimalOptions(term)
  return { kind: 'choice', count: options.length, correct: options.findIndex((o) => R.eq(o, r)) }
}

function answerValue(term: Node, spec: AnswerSpec, v: Rational): AnswerValue | undefined {
  switch (spec.kind) {
    case 'number':
      return numberValue(v)
    case 'expression':
      return { kind: 'expression', value: E.fractionExpr(v) }
    case 'choice': {
      const index = decimalOptions(term).findIndex((o) => R.eq(o, v))
      return index < 0 ? undefined : { kind: 'choice', index }
    }
    default:
      return undefined
  }
}

/** −w n/d: the negative mixed number of an item. */
const negativeMixed = (term: Node): Lit | undefined =>
  literals(term).find((l) => l.shown === 'mixed' && R.sign(l.v) < 0)

/** x op y with op + or −, as x + s: the second number with the sign of its operation. */
function asSum(two: NonNullable<ReturnType<typeof twoNumbers>>): { x: Rational; s: Rational } {
  return { x: two.x.v, s: two.op === '+' ? two.y.v : R.neg(two.y.v) }
}

function ratBugs(d: TermData): BugDef[] {
  const term = d.term
  const r = value(term)
  const spec = ratAnswer(term)
  const two = twoNumbers(term)
  const list: { tag: string; v: Rational | undefined }[] = []
  if (two && !isDot(two.op)) {
    const { x, s } = asSum(two)
    if (R.sign(x) < 0 && R.sign(s) > 0) {
      list.push({ tag: ADD_MAGNITUDES, v: R.neg(R.add(R.abs(x), s)) })
    }
    list.push({ tag: SIGN_OF_RESULT, v: R.neg(r) })
  } else if (two) {
    const anyNegative = R.sign(two.x.v) < 0 || R.sign(two.y.v) < 0
    if (anyNegative && R.sign(r) > 0) list.push({ tag: MINUS_WINS, v: R.neg(r) })
    if (R.sign(r) < 0) list.push({ tag: SIGN_DROPPED, v: R.neg(r) })
  } else list.push(...treeBugValues(term))
  if (negativeMixed(term))
    list.push({ tag: MIXED_WHOLE, v: valueOrUndefined(term, { mixedWhole: true }) })
  const correct =
    spec.kind === 'choice'
      ? { kind: 'choice' as const, index: spec.correct }
      : answerValue(term, spec, r)!
  return distinctBugs(
    correct,
    list.map(({ tag, v }) => {
      const answer = v && answerValue(term, spec, v)
      return answer ? { tag, answer } : undefined
    }),
  )
}

/** The numbers of the item rewritten as fractions (mixed numbers; decimals next to fractions). */
function conversions(term: Node): Equation[] {
  const lits = literals(term)
  const withFractions = lits.some((l) => l.shown === 'frac' || l.shown === 'mixed')
  return lits
    .filter((l) => l.shown === 'mixed' || (l.shown === 'dec' && withFractions))
    .map((l) => E.eq(numExpr(l.v, l.shown), E.fractionExpr(l.v)))
}

/** "3/4 > 1/2" as text and speech. */
function greaterSaid(t: Toolkit, big: Expr, small: Expr): Said {
  return {
    text: `$${t.latex(big)} > ${t.latex(small)}$`,
    spoken: `${t.speak(big)} ${t.msg('rat.ops.word.greater')} ${t.speak(small)}`,
  }
}

/** A decimal as m · 10^−p (dec.addsub data). */
function decOf(v: Rational): { m: number; p: number } {
  const p = R.decimalPlaces(v) ?? 0
  return { m: Math.round(R.toNumber(v) * 10 ** p), p }
}

/** The number line of a fraction sum: from x the jump s to the result (theory.md section 4). */
export function sumScene(x: Rational, s: Rational, r: Rational): NumberLineScene | undefined {
  const den = R.lcm(R.lcm(x.d, s.d), r.d)
  const lo = Math.floor(Math.min(R.toNumber(x), R.toNumber(r), 0))
  const hi = Math.ceil(Math.max(R.toNumber(x), R.toNumber(r), 0))
  if (den > 12 || hi - lo > 3 || hi === lo) return undefined
  const size = R.abs(s)
  const text = size.d === 1 ? `${size.n}` : `${size.n}/${size.d}`
  return {
    type: 'number-line',
    min: lo,
    max: hi,
    tick: 1,
    labelEvery: 1,
    fractions: { den },
    marks: [
      { at: R.toNumber(x), tone: 'a' },
      { at: R.toNumber(r), tone: 'c' },
    ],
    jumps: [
      { from: R.toNumber(x), to: R.toNumber(r), label: `${R.sign(s) > 0 ? '+' : '−'}${text}` },
    ],
  }
}

function sumSteps(t: Toolkit, work: Node): Step[] {
  const two = twoNumbers(work)!
  const fractions = fractionForm(work)
  const ex = (v: Rational): Expr => numExpr(v, fractions ? 'frac' : 'dec')
  const { x, s } = asSum(two)
  const r = R.add(x, s)
  const a = R.abs(x)
  const b = R.abs(s)
  const size = R.abs(r)
  const steps: Step[] = []
  if (R.sign(two.y.v) < 0) {
    const second = R.sign(s) < 0 ? E.neg(ex(b)) : ex(s)
    steps.push(t.say('rat.ops.step.simplify', { eq: E.eq(toExpr(work), E.add(ex(x), second)) }))
  }
  if (R.sign(x) === R.sign(s)) {
    const said = t.say('rat.ops.step.same-signs', {
      sign: R.sign(x) < 0 ? 'negative' : 'positive',
      eq: E.eq(E.add(ex(a), ex(b)), ex(size)),
    })
    if (!fractions) {
      const data: DecAddSubData = { terms: [decOf(a), decOf(b)], op: 'add' }
      steps.push({
        ...said,
        uses: 'dec.addsub',
        sub: { skill: 'dec.addsub', generator: 'dec.addsub.basic', data },
      })
    } else if (a.d !== b.d && R.compare(a, R.ONE) < 0 && R.compare(b, R.ONE) < 0) {
      const data: AddUnlikeData = { a: a.n, b: a.d, c: b.n, d: b.d }
      steps.push({
        ...said,
        uses: 'frac.add.unlike',
        sub: { skill: 'frac.add.unlike', generator: 'frac.add.unlike.basic', data },
      })
    } else steps.push({ ...said, uses: 'frac.add.unlike' })
  } else {
    const xBigger = R.compare(a, b) > 0
    const [big, small] = xBigger ? [a, b] : [b, a]
    const bigNegative = R.sign(xBigger ? x : s) < 0
    const scene = fractions ? sumScene(x, s, r) : undefined
    steps.push({
      ...t.say('rat.ops.step.compare', {
        ineq: greaterSaid(t, ex(big), ex(small)),
        sign: bigNegative ? 'negative' : 'positive',
      }),
      ...(scene ? { scene } : {}),
    })
    const said = t.say('rat.ops.step.size-diff', {
      eq: E.eq(E.add(ex(big), E.neg(ex(small))), ex(size)),
    })
    if (fractions) steps.push({ ...said, uses: 'frac.add.unlike' })
    else {
      const data: DecAddSubData = { terms: [decOf(big), decOf(small)], op: 'sub' }
      steps.push({
        ...said,
        uses: 'dec.addsub',
        sub: { skill: 'dec.addsub', generator: 'dec.addsub.basic', data },
      })
    }
  }
  return steps
}

function productSteps(t: Toolkit, work: Node): Step[] {
  const two = twoNumbers(work)!
  const fractions = fractionForm(work)
  const ex = (v: Rational): Expr => numExpr(v, fractions ? 'frac' : 'dec')
  const r = value(work)
  const a = R.abs(two.x.v)
  const b = R.abs(two.y.v)
  const size = R.abs(r)
  const s = sameSigns(R.sign(two.x.v), R.sign(two.y.v))
  const steps: Step[] = [
    {
      ...t.say(two.op === '*' ? 'int.muldiv.step.sign-two' : 'int.muldiv.step.sign-divide', {
        same: s,
        sign: s === 'same' ? 'positive' : 'negative',
      }),
      uses: 'int.muldiv',
    },
  ]
  if (two.op === '*') {
    steps.push({
      ...t.say('rat.ops.step.size-mul', { eq: E.eq(E.mul(ex(a), ex(b)), ex(size)) }),
      uses: fractions ? 'frac.mul' : 'dec.mul',
    })
  } else if (fractions) {
    const times = E.mul(ex(a), E.fractionExpr(R.inv(b)))
    steps.push({
      ...t.say('rat.ops.step.size-div-frac', {
        eq1: E.eq(E.divide(ex(a), ex(b)), times),
        eq2: E.eq(times, ex(size)),
      }),
      uses: 'frac.div',
    })
  } else if (!R.isInteger(b)) {
    const k = rat(10 ** (R.decimalPlaces(b) ?? 1))
    const shifted = E.divide(ex(R.mul(a, k)), ex(R.mul(b, k)))
    steps.push({
      ...t.say('rat.ops.step.size-div-dec', {
        k,
        eq1: E.eq(E.divide(ex(a), ex(b)), shifted),
        eq2: E.eq(shifted, ex(size)),
      }),
      uses: 'dec.div',
    })
  } else {
    steps.push({
      ...t.say('rat.ops.step.size-div', { eq: E.eq(E.divide(ex(a), ex(b)), ex(size)) }),
      uses: 'dec.div',
    })
  }
  return steps
}

function explainRat(d: TermData, t: Toolkit): Step[] {
  const term = d.term
  const steps: Step[] = []
  const changed = conversions(term)
  const work = changed.length > 0 ? asFractions(term) : term
  if (changed.length > 0) {
    steps.push(
      t.say(negativeMixed(term) ? 'rat.ops.step.unmix' : 'rat.ops.step.dec-to-frac', {
        list: listSaid(t, changed),
      }),
    )
  }
  const two = twoNumbers(work)
  if (two) steps.push(...(isDot(two.op) ? productSteps(t, work) : sumSteps(t, work)))
  else steps.push(...traceSteps(t, work))
  steps.push(t.say('common.result', { result: E.eq(toExpr(term), resultExpr(term, value(term))) }))
  return steps
}

function renderRat(d: TermData, t: Toolkit): Prompt {
  const spec = ratAnswer(d.term)
  const expr = toExpr(d.term)
  switch (spec.kind) {
    case 'expression':
      return {
        ...t.say('rat.ops.prompt.fraction', { expr }),
        input: { kind: 'expression', variables: [] },
      }
    case 'choice':
      return {
        ...t.say('common.calculate', { expr }),
        input: { kind: 'choice', options: decimalOptions(d.term).map((v) => t.num(v)) },
      }
    default:
      return { ...t.say('common.calculate', { expr }), input: SIGNED }
  }
}

function hintsRat(d: TermData, t: Toolkit): Said[] {
  const term = d.term
  const two = twoNumbers(term)
  if (!two) return treeHints(term, t)
  const first = t.say('rat.ops.hint.sign-first')
  const changed = conversions(term)
  if (changed.length > 0 && negativeMixed(term)) {
    return [first, t.say('rat.ops.hint.mixed', { eq: changed[0]! })]
  }
  if (isDot(two.op)) return [first, t.say('int.muldiv.hint.rule')]
  const { x, s } = asSum(two)
  return [
    first,
    t.say(R.sign(x) === R.sign(s) ? 'rat.ops.hint.same-signs' : 'rat.ops.hint.compare'),
  ]
}

function feedbackRat(tag: string, d: TermData, t: Toolkit): Said | undefined {
  const term = d.term
  const two = twoNumbers(term)
  const ex = (v: Rational): Expr => numExpr(v, fractionForm(term) ? 'frac' : 'dec')
  switch (tag) {
    case ADD_MAGNITUDES: {
      if (!two) return undefined
      const { x, s } = asSum(two)
      return t.say('rat.ops.feedback.add-magnitudes', { x: ex(x), s: ex(s) })
    }
    case SIGN_OF_RESULT: {
      if (!two) return undefined
      const { x, s } = asSum(two)
      return t.say('rat.ops.feedback.sign-of-result', {
        kind: R.sign(x) === R.sign(s) ? 'same' : 'different',
      })
    }
    case MIXED_WHOLE: {
      const m = negativeMixed(term)
      if (!m) return undefined
      const { whole, n, d: den } = R.toMixed(m.v)
      return t.say('rat.ops.feedback.mixed-minus', {
        eq: E.eq(
          E.mixedExpr(m.v),
          E.neg(E.group(E.add(E.num(whole), E.frac(E.num(n), E.num(den))))),
        ),
      })
    }
    case MINUS_WINS:
    case SIGN_DROPPED:
      return signFeedback(tag, literals(term).filter((l) => R.sign(l.v) < 0).length, t)
    default:
      return treeFeedback(tag, term, t)
  }
}

export const ratOpsGenerator = defineGenerator({
  id: 'rat.ops.basic',
  skill: 'rat.ops',
  levels: RAT_LEVELS,
  generate(level, rng): TermData {
    for (let i = 0; i < 400; i++) {
      const data = { term: ratCandidate(level, rng) }
      if (ratProblems(data, level).length === 0) return data
    }
    return { term: RAT_FALLBACK[level.stage] }
  },
  check: ratProblems,
  answer: (d) => ratAnswer(d.term),
  bugs: ratBugs,
  render: renderRat,
  explain: explainRat,
  hints: hintsRat,
  feedback: feedbackRat,
})
