/**
 * Multiplying and dividing negative numbers, mixed calculations and rational numbers
 * (theory.md). `int.muldiv`: the four stages of section 3 (positive times negative, negative
 * times negative, division and the missing factor, more factors with tens and zero), "sign
 * first, then size" (section 5). `int.mixed` and `rat.ops`: calculation trees (calc.ts), one
 * operation per step in the order of section 5, the bug rules of section 6.
 *
 * Answers of `rat.ops` (fraction boxes take no minus sign): items with fractions or mixed
 * numbers are answered as a term (`expression`), so −1/4 is typed with its sign;
 * items with decimals are a number when the result is whole and a choice otherwise (no keypad
 * has both the minus key and the decimal separator yet).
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
  type InputSpec,
  type LevelDef,
  type NumberLineScene,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import type { DecAddSubData } from '../dec-add-sub/generators.ts'
import type { AddUnlikeData } from '../frac-add-sub/generators.ts'
import type { IntAddSubData } from '../int-add-sub/generators.ts'
import { factStep } from '../num-times-tables/generators.ts'
import type { PowEvalData } from '../pow-basics/generators.ts'
import {
  asFractions,
  br,
  bar,
  chain,
  dec,
  dotAfterLine,
  frac,
  int,
  literals,
  minusBracketValue,
  mixed,
  negpow,
  numExpr,
  opp,
  pow,
  shape,
  toExpr,
  trace,
  twoNumbers,
  value,
  type Done,
  type Mode,
  type Node,
  type Op,
} from './calc.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

type Lit = Extract<Node, { t: 'n' }>

const SIGNED: InputSpec = { kind: 'number', keypad: 'signed' }

// Bug tags (theory.md section 6).
const MINUS_WINS = 'int.muldiv.minus-wins'
const SIGN_DROPPED = 'int.muldiv.sign-dropped'
const LEFT_TO_RIGHT = 'int.mixed.left-to-right'
const SIGN_LOST = 'int.mixed.product-sign-lost'
const MINUS_BRACKET = 'int.mixed.minus-before-bracket'
const POW_INTO = 'pow.eval.minus-taken-into-base'
const ADD_MAGNITUDES = 'rat.ops.add-magnitudes'
const SIGN_OF_RESULT = 'rat.ops.sign-of-result'
const MIXED_WHOLE = 'rat.ops.mixed-minus-whole-only'

/** A number after an operation sign (and at the start of a product): negative ones in brackets. */
const signed = (n: number): Expr => (n < 0 ? E.group(E.num(n)) : E.num(n))

export const productExpr = (factors: readonly number[]): Expr => E.mul(...factors.map(signed))
export const quotientExpr = (a: number, b: number): Expr => E.divide(signed(a), signed(b))

/** m with a random sign. */
const flip = (rng: Rng, m: number): number => (rng.chance(0.5) ? -m : m)

/** A nonzero integer with lo ≤ |n| ≤ hi and a random sign. */
const nz = (rng: Rng, lo: number, hi: number): number => flip(rng, rng.int(lo, hi))

/** Signs of two numbers, at least one negative. */
const twoSigns = (rng: Rng): readonly [number, number] =>
  rng.pick([
    [-1, 1],
    [1, -1],
    [-1, -1],
  ] as const)

const lineOp = (rng: Rng): Op => (rng.chance(0.5) ? '+' : '-')
const isDot = (op: Op): boolean => op === '*' || op === ':'

const sameSigns = (a: number, b: number): 'same' | 'different' =>
  Math.sign(a) === Math.sign(b) ? 'same' : 'different'

/** Equations joined by commas, as text and speech. */
function listSaid(t: Toolkit, items: readonly Equation[]): Said {
  return {
    text: items.map((e) => t.math(e)).join(', '),
    spoken: items.map((e) => t.speak(e)).join(', '),
  }
}

// ===================================================================================
// int.muldiv
// ===================================================================================

/**
 * - `product`: two to four factors. `quotient`: a : b.
 * - `missing`: known · □ = product (`side` 'right') or □ · known = product ('left').
 * - `sign`: is the product positive, negative or zero (choice)?
 */
export type IntMulDivData =
  | { readonly form: 'product'; readonly factors: readonly number[] }
  | { readonly form: 'quotient'; readonly a: number; readonly b: number }
  | {
      readonly form: 'missing'
      readonly known: number
      readonly product: number
      readonly side: 'left' | 'right'
    }
  | { readonly form: 'sign'; readonly factors: readonly number[] }

type MulStage = 'pos-neg' | 'neg-neg' | 'divide' | 'more'

interface MulLevel extends LevelDef {
  readonly stage: MulStage
}

const MUL_LEVELS: readonly MulLevel[] = [
  {
    b: -1.2,
    stage: 'pos-neg',
    names: same(
      'Positiv mal negativ',
      'Positif fois négatif',
      'Positivo per negativo',
      'Positive times negative',
      'Positiv giada negativ',
    ),
  },
  {
    b: -0.4,
    stage: 'neg-neg',
    names: same(
      'Negativ mal negativ',
      'Négatif fois négatif',
      'Negativo per negativo',
      'Negative times negative',
      'Negativ giada negativ',
    ),
  },
  {
    b: 0.4,
    stage: 'divide',
    names: same(
      'Dividieren und fehlender Faktor',
      'Diviser et facteur manquant',
      'Dividere e fattore mancante',
      'Dividing and the missing factor',
      'Divider ed il factur che manca',
    ),
  },
  {
    b: 1.1,
    stage: 'more',
    names: same(
      'Mehrere Faktoren, Zehner und null',
      'Plusieurs facteurs, dizaines et zéro',
      'Più fattori, decine e zero',
      'More factors, tens and zero',
      'Plirs facturs, diesch e nulla',
    ),
  },
]

const productOf = (fs: readonly number[]): number => fs.reduce((p, f) => p * f, 1) + 0

function numbersOf(d: IntMulDivData): number[] {
  switch (d.form) {
    case 'product':
    case 'sign':
      return [...d.factors]
    case 'quotient':
      return [d.a, d.b]
    case 'missing':
      return [d.known, d.product]
  }
}

function mulResult(d: IntMulDivData): number {
  switch (d.form) {
    case 'product':
    case 'sign':
      return productOf(d.factors)
    case 'quotient':
      return d.a / d.b + 0
    case 'missing':
      return d.product / d.known + 0
  }
}

const negativesOf = (nums: readonly number[]): number => nums.filter((n) => n < 0).length

/** Choice index of a sign item: positive, negative, zero. */
const signIndex = (v: number): number => (v > 0 ? 0 : v < 0 ? 1 : 2)
const SIGN_NAMES = ['positive', 'negative', 'zero'] as const

function mulProblems(d: IntMulDivData, level: MulLevel): string[] {
  const out: string[] = []
  const nums = numbersOf(d)
  if (nums.some((n) => !Number.isInteger(n))) return ['a number is not whole']
  if (negativesOf(nums) === 0) out.push('no negative number')
  const stage = level.stage
  const small = (m: number) => m >= 2 && m <= 10
  switch (d.form) {
    case 'product': {
      const f = d.factors
      const mags = f.map(Math.abs)
      const r = productOf(f)
      if (stage === 'pos-neg' || stage === 'neg-neg') {
        if (f.length !== 2) out.push('two factors expected')
        if (!mags.every(small)) out.push('factors 2 to 10 without the sign')
        if (stage === 'pos-neg' && negativesOf(f) !== 1) out.push('exactly one negative factor')
        if (stage === 'neg-neg' && negativesOf(f) === 2 && mags[0] === mags[1]) {
          out.push('no square (−a) · (−a)')
        }
      } else if (stage === 'more') {
        const zeros = f.filter((n) => n === 0).length
        const tens = mags.filter((m) => m >= 20 && m % 10 === 0).length
        if (zeros > 0) {
          if (zeros !== 1 || f.length > 3 || !mags.every((m) => m === 0 || small(m))) {
            out.push('a zero product: one 0 and factors 2 to 10')
          }
        } else if (tens > 0) {
          const ok = (m: number) => (m >= 2 && m <= 9) || (m >= 20 && m <= 90 && m % 10 === 0)
          if (f.length !== 2 || !mags.every(ok) || Math.abs(r) > 900) {
            out.push('tens: two factors, product up to 900')
          }
        } else {
          if (f.length < 3 || f.length > 4) out.push('three or four factors')
          if (mags.some((m) => m < 1 || m > 10)) out.push('factors up to 10')
          if (mags.filter((m) => m === 1).length > 1) out.push('at most one factor ±1')
          if (Math.abs(r) > 200) out.push('product above 200')
        }
      } else out.push('no products at this level')
      break
    }
    case 'quotient': {
      if (d.b === 0 || d.a % d.b !== 0) return [...out, 'not a whole-number quotient']
      const q = Math.abs(d.a / d.b)
      const m = Math.abs(d.b)
      if (stage === 'divide') {
        if (!small(q) || !small(m)) out.push('quotient and divisor 2 to 10')
      } else if (stage === 'more') {
        if (q < 11 || q > 30 || m < 2 || m > 9 || Math.abs(d.a) > 200) {
          out.push('a two-digit quotient, a one-digit divisor')
        }
      } else out.push('no quotients at this level')
      break
    }
    case 'missing': {
      if (stage !== 'divide') out.push('missing factors belong to level 2')
      if (d.known === 0 || d.product % d.known !== 0) return [...out, 'not a whole-number factor']
      if (!small(Math.abs(d.known)) || !small(Math.abs(d.product / d.known))) {
        out.push('factors 2 to 10')
      }
      break
    }
    case 'sign': {
      if (stage !== 'more') out.push('sign items belong to level 3')
      if (d.factors.length < 4 || d.factors.length > 5) out.push('four or five factors')
      if (d.factors.filter((n) => n === 0).length > 1) out.push('at most one 0')
      if (!d.factors.every((n) => n === 0 || small(Math.abs(n)))) out.push('factors 2 to 10')
      break
    }
  }
  return out
}

function mulCandidate(level: MulLevel, rng: Rng): IntMulDivData {
  switch (level.stage) {
    case 'pos-neg': {
      const a = rng.int(2, 10)
      const b = rng.int(2, 10)
      return { form: 'product', factors: rng.chance(0.5) ? [a, -b] : [-a, b] }
    }
    case 'neg-neg': {
      const [s1, s2] = rng.chance(0.5) ? [-1, -1] : twoSigns(rng)
      return { form: 'product', factors: [s1 * rng.int(2, 10), s2 * rng.int(2, 10)] }
    }
    case 'divide': {
      const [s1, s2] = twoSigns(rng)
      const b = rng.int(2, 10)
      const q = rng.int(2, 10)
      if (rng.chance(0.6)) return { form: 'quotient', a: s1 * q * b, b: s2 * b }
      const known = s1 * b
      return {
        form: 'missing',
        known,
        product: known * s2 * q,
        side: rng.chance(0.5) ? 'left' : 'right',
      }
    }
    case 'more': {
      const roll = rng.int(1, 20)
      if (roll <= 6) {
        const count = rng.chance(0.7) ? 3 : 4
        const max = count === 3 ? 7 : 5
        return {
          form: 'product',
          factors: Array.from({ length: count }, () => nz(rng, 1, max)),
        }
      }
      if (roll <= 9) {
        const [s1, s2] = twoSigns(rng)
        const a = 10 * rng.int(2, 9)
        const b = rng.chance(0.5) ? 10 * rng.int(2, 4) : rng.int(2, 9)
        return { form: 'product', factors: [s1 * a, s2 * b] }
      }
      if (roll <= 13) {
        const [s1, s2] = twoSigns(rng)
        const b = rng.int(2, 9)
        return { form: 'quotient', a: s1 * rng.int(11, 30) * b, b: s2 * b }
      }
      if (roll <= 17) {
        const count = rng.int(4, 5)
        const factors = Array.from({ length: count }, () => nz(rng, 2, 10))
        if (rng.chance(0.15)) factors[rng.int(0, count - 1)] = 0
        return { form: 'sign', factors }
      }
      const count = rng.int(2, 3)
      const factors = Array.from({ length: count }, () => nz(rng, 2, 10))
      factors[rng.int(0, count - 1)] = 0
      return { form: 'product', factors }
    }
  }
}

const MUL_FALLBACK: Readonly<Record<MulStage, IntMulDivData>> = {
  'pos-neg': { form: 'product', factors: [3, -4] },
  'neg-neg': { form: 'product', factors: [-3, -4] },
  divide: { form: 'quotient', a: -24, b: -6 },
  more: { form: 'product', factors: [-2, 3, -5] },
}

function mulBugs(d: IntMulDivData): BugDef[] {
  const r = mulResult(d)
  const anyNegative = negativesOf(numbersOf(d)) > 0
  if (d.form === 'sign') {
    return distinctBugs({ kind: 'choice', index: signIndex(r) }, [
      anyNegative && r > 0
        ? { tag: MINUS_WINS, answer: { kind: 'choice', index: signIndex(-1) } }
        : undefined,
      r < 0 ? { tag: SIGN_DROPPED, answer: { kind: 'choice', index: signIndex(1) } } : undefined,
    ])
  }
  return distinctBugs(numberValue(r), [
    anyNegative && r > 0 ? { tag: MINUS_WINS, answer: numberValue(-r) } : undefined,
    r < 0 ? { tag: SIGN_DROPPED, answer: numberValue(-r) } : undefined,
  ])
}

/** "(−3) · □ = 15" with the locale's multiplication sign. */
function boxedProduct(t: Toolkit, d: Extract<IntMulDivData, { form: 'missing' }>): Said {
  const sample = t.latex(E.mul(E.num(2), E.num(3)))
  const op = sample.slice(1, -1)
  const k = t.latex(signed(d.known))
  const left = d.side === 'left' ? `\\square${op}${k}` : `${k}${op}\\square`
  return { text: `$${left} = ${t.latex(E.num(d.product))}$`, spoken: '' }
}

function missingProduct(d: Extract<IntMulDivData, { form: 'missing' }>, m: number): Expr {
  return productExpr(d.side === 'left' ? [m, d.known] : [d.known, m])
}

/** p jumps of n from 0 on the number line: p · n as repeated addition. */
export function jumpScene(t: Toolkit, p: number, n: number): NumberLineScene {
  const r = p * n
  return {
    type: 'number-line',
    min: Math.floor((r - 1) / 5) * 5,
    max: 5,
    tick: 1,
    labelEvery: 5,
    marks: [
      { at: 0, tone: 'a' },
      { at: r, tone: 'c' },
    ],
    jumps: Array.from({ length: p }, (_, i) => ({
      from: i * n,
      to: (i + 1) * n,
      label: t.num(n),
    })),
  }
}

/** The sign step for two numbers: same signs give plus, different signs minus. */
function signStep(t: Toolkit, kind: 'mul' | 'div', a: number, b: number): Said {
  const s = sameSigns(a, b)
  return t.say(kind === 'mul' ? 'int.muldiv.step.sign-two' : 'int.muldiv.step.sign-divide', {
    same: s,
    sign: s === 'same' ? 'positive' : 'negative',
  })
}

function explainMul(d: IntMulDivData, t: Toolkit): Step[] {
  const r = mulResult(d)
  switch (d.form) {
    case 'product': {
      const expr = productExpr(d.factors)
      const result = t.say('common.result', { result: E.eq(expr, E.num(r)) })
      if (d.factors.includes(0)) return [t.say('int.muldiv.step.zero'), result]
      const mags = d.factors.map(Math.abs)
      if (d.factors.length === 2) {
        const [a, b] = d.factors as [number, number]
        const p = Math.max(a, b)
        const n = Math.min(a, b)
        const jumps = n < 0 && p > 0 && p <= 5 && Math.abs(r) <= 50
        const sign: Step = jumps
          ? { ...t.say('int.muldiv.step.sign-jumps', { p, n }), scene: jumpScene(t, p, n) }
          : signStep(t, 'mul', a, b)
        const size = t.say('int.muldiv.step.size', {
          eq: E.eq(E.mul(E.num(mags[0]!), E.num(mags[1]!)), E.num(Math.abs(r))),
        })
        const fact = mags.every((m) => m <= 10)
          ? factStep(size, { a: mags[0]!, b: mags[1]!, missing: 'none' })
          : size
        return [sign, fact, result]
      }
      const n = negativesOf(d.factors)
      const running: Equation[] = []
      let acc = mags[0]!
      for (const m of mags.slice(1)) {
        running.push(E.eq(E.mul(E.num(acc), E.num(m)), E.num(acc * m)))
        acc *= m
      }
      return [
        t.say('int.muldiv.step.sign-count', { n, parity: n % 2 === 0 ? 'even' : 'odd' }),
        t.say('int.muldiv.step.size-chain', { list: listSaid(t, running) }),
        result,
      ]
    }
    case 'quotient': {
      const q = Math.abs(r)
      const m = Math.abs(d.b)
      const size = t.say('int.muldiv.step.size-divide', {
        eq: E.eq(E.divide(E.num(Math.abs(d.a)), E.num(m)), E.num(q)),
      })
      return [
        signStep(t, 'div', d.a, d.b),
        q <= 10 ? factStep(size, { a: q, b: m, missing: 'a' }) : size,
        t.say('int.muldiv.step.check', { eq: E.eq(productExpr([r, d.b]), E.num(d.a)) }),
        t.say('common.result', { result: E.eq(quotientExpr(d.a, d.b), E.num(r)) }),
      ]
    }
    case 'missing': {
      const m = Math.abs(r)
      const k = Math.abs(d.known)
      const size = t.say('int.muldiv.step.size-divide', {
        eq: E.eq(E.divide(E.num(Math.abs(d.product)), E.num(k)), E.num(m)),
      })
      return [
        t.say('int.muldiv.step.missing', { expr: quotientExpr(d.product, d.known) }),
        signStep(t, 'div', d.product, d.known),
        factStep(size, { a: m, b: k, missing: 'a' }),
        t.say('int.muldiv.step.missing-result', {
          m: r,
          eq: E.eq(missingProduct(d, r), E.num(d.product)),
        }),
      ]
    }
    case 'sign': {
      if (d.factors.includes(0)) {
        return [
          t.say('int.muldiv.step.zero-sign'),
          t.say('int.muldiv.step.sign-answer', { sign: 'zero' }),
        ]
      }
      const n = negativesOf(d.factors)
      return [
        t.say('int.muldiv.step.count', { n }),
        t.say('int.muldiv.step.sign-answer', { sign: SIGN_NAMES[signIndex(r)]! }),
      ]
    }
  }
}

function renderMul(d: IntMulDivData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'product':
      return { ...t.say('common.calculate', { expr: productExpr(d.factors) }), input: SIGNED }
    case 'quotient':
      return { ...t.say('common.calculate', { expr: quotientExpr(d.a, d.b) }), input: SIGNED }
    case 'missing':
      return {
        ...t.say('int.muldiv.prompt.missing', {
          eq: boxedProduct(t, d),
          k: d.known,
          p: d.product,
          side: d.side,
        }),
        input: SIGNED,
      }
    case 'sign':
      return {
        ...t.say('int.muldiv.prompt.sign', { expr: productExpr(d.factors) }),
        input: {
          kind: 'choice',
          options: SIGN_NAMES.map((s) => t.msg('int.muldiv.option', { sign: s })),
        },
      }
  }
}

function hintsMul(d: IntMulDivData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'product':
      if (d.factors.includes(0))
        return [t.say('int.muldiv.hint.sign-first'), t.say('int.muldiv.hint.zero')]
      return [
        t.say('int.muldiv.hint.sign-first'),
        t.say(d.factors.length === 2 ? 'int.muldiv.hint.rule' : 'int.muldiv.hint.count'),
      ]
    case 'quotient':
      return [t.say('int.muldiv.hint.sign-first'), t.say('int.muldiv.hint.rule-divide')]
    case 'missing':
      return [
        t.say('int.muldiv.hint.missing'),
        t.say('int.muldiv.hint.missing-calc', { expr: quotientExpr(d.product, d.known) }),
      ]
    case 'sign':
      return [t.say('int.muldiv.hint.no-calc'), t.say('int.muldiv.hint.count')]
  }
}

/** Feedback for the sign mistakes of products and quotients (also used by rat.ops). */
function signFeedback(tag: string, negatives: number, t: Toolkit): Said | undefined {
  if (tag === MINUS_WINS) return t.say('int.muldiv.feedback.minus-wins', { n: negatives })
  if (tag === SIGN_DROPPED) return t.say('int.muldiv.feedback.sign-dropped', { n: negatives })
  return undefined
}

function feedbackMul(tag: string, d: IntMulDivData, t: Toolkit): Said | undefined {
  if (tag !== MINUS_WINS && tag !== SIGN_DROPPED) return undefined
  switch (d.form) {
    case 'sign': {
      const n = negativesOf(d.factors)
      return t.say('int.muldiv.feedback.count', { n, parity: n % 2 === 0 ? 'even' : 'odd' })
    }
    case 'missing': {
      const wrong = -mulResult(d)
      return t.say('int.muldiv.feedback.missing', {
        eq: E.eq(missingProduct(d, wrong), E.num(d.known * wrong)),
        p: d.product,
      })
    }
    default:
      return signFeedback(tag, negativesOf(numbersOf(d)), t)
  }
}

export const intMulDivGenerator = defineGenerator({
  id: 'int.muldiv.basic',
  skill: 'int.muldiv',
  levels: MUL_LEVELS,
  generate(level, rng): IntMulDivData {
    for (let i = 0; i < 300; i++) {
      const data = mulCandidate(level, rng)
      if (mulProblems(data, level).length === 0) return data
    }
    return MUL_FALLBACK[level.stage]
  },
  check: mulProblems,
  answer(d) {
    const r = mulResult(d)
    return d.form === 'sign'
      ? { kind: 'choice', count: 3, correct: signIndex(r) }
      : { kind: 'number', value: rat(r) }
  },
  bugs: mulBugs,
  render: renderMul,
  explain: explainMul,
  hints: hintsMul,
  feedback: feedbackMul,
})

// ===================================================================================
// Calculation trees: shared by int.mixed and rat.ops
// ===================================================================================

/** A term as written (calc.ts). */
export interface TermData {
  readonly term: Node
}

const valueOrUndefined = (term: Node, mode: Mode = {}): Rational | undefined => {
  try {
    return value(term, mode)
  } catch {
    return undefined
  }
}

function hasNegpow(node: Node): boolean {
  switch (node.t) {
    case 'negpow':
      return true
    case 'n':
      return false
    case 'br':
    case 'opp':
      return hasNegpow(node.x)
    case 'frac':
      return hasNegpow(node.num) || hasNegpow(node.den)
    case 'pow':
      return hasNegpow(node.base)
    case 'chain':
      return hasNegpow(node.first) || node.rest.some((l) => hasNegpow(l.x))
  }
}

function firstNegpow(node: Node): { a: number; exp: number } | undefined {
  switch (node.t) {
    case 'negpow':
      return { a: node.a, exp: node.exp }
    case 'n':
      return undefined
    case 'br':
    case 'opp':
      return firstNegpow(node.x)
    case 'frac':
      return firstNegpow(node.num) ?? firstNegpow(node.den)
    case 'pow':
      return firstNegpow(node.base)
    case 'chain':
      for (const x of [node.first, ...node.rest.map((l) => l.x)]) {
        const found = firstNegpow(x)
        if (found) return found
      }
      return undefined
  }
}

/** The order-of-operations mistakes of section 6 (`int.mixed` rules and `pow.eval`). */
function treeBugValues(term: Node): { tag: string; v: Rational | undefined }[] {
  const list: { tag: string; v: Rational | undefined }[] = []
  if (dotAfterLine(term))
    list.push({ tag: LEFT_TO_RIGHT, v: valueOrUndefined(term, { ltr: true }) })
  list.push({ tag: SIGN_LOST, v: valueOrUndefined(term, { signLost: true }) })
  list.push({ tag: MINUS_BRACKET, v: valueOrUndefined(term, { minusBracket: true }) })
  if (hasNegpow(term)) list.push({ tag: POW_INTO, v: valueOrUndefined(term, { powInto: true }) })
  return list
}

/** Fractions or mixed numbers in the term: the result is written as a fraction. */
const fractionForm = (term: Node): boolean =>
  literals(term).some((l) => l.shown === 'frac' || l.shown === 'mixed')

const resultExpr = (term: Node, r: Rational): Expr =>
  fractionForm(term) ? E.fractionExpr(r) : numExpr(r, 'dec')

function stepKey(done: Done): string {
  switch (done.kind) {
    case 'power':
      return done.left.t === 'neg' ? 'int.mixed.step.power-neg' : 'int.mixed.step.power'
    case 'opposite':
      return 'int.mixed.step.opposite'
    case 'fraction':
      return 'int.mixed.step.fraction'
    case 'dot':
    case 'line':
      if (done.place === 'bracket') return 'int.mixed.step.bracket'
      if (done.place === 'numerator') return 'int.mixed.step.numerator'
      if (done.place === 'denominator') return 'int.mixed.step.denominator'
      return done.kind === 'dot' ? 'int.mixed.step.dot' : 'int.mixed.step.line'
  }
}

/** The prerequisite a step practises, opened as a sub-explanation where a generator exists. */
function stepSub(done: Done): Pick<Step, 'uses' | 'sub'> {
  const { a, b, op, r } = done
  if (done.kind === 'power') {
    if (!a || !R.isInteger(a) || done.exp === undefined) return { uses: 'pow.eval' }
    const data: PowEvalData =
      done.left.t === 'neg'
        ? { form: 'neg-power', a: R.toNumber(a), exp: done.exp }
        : { form: 'power', base: a, exp: done.exp, shown: 'integer' }
    return { uses: 'pow.eval', sub: { skill: 'pow.eval', generator: 'pow.eval.basic', data } }
  }
  if (!a || !b || !op) return {}
  const whole = R.isInteger(a) && R.isInteger(b) && R.isInteger(r)
  const negative = R.sign(a) < 0 || R.sign(b) < 0 || R.sign(r) < 0
  const x = R.toNumber(a)
  const y = R.toNumber(b)
  if ((done.kind === 'dot' || done.kind === 'fraction') && whole) {
    if (!negative) return {}
    const data: IntMulDivData =
      op === '*' ? { form: 'product', factors: [x, y] } : { form: 'quotient', a: x, b: y }
    return { uses: 'int.muldiv', sub: { skill: 'int.muldiv', generator: 'int.muldiv.basic', data } }
  }
  if (done.kind === 'line' && whole) {
    if (!negative || x === 0 || y === 0 || R.sign(r) === 0) return {}
    const data: IntAddSubData = { first: x, moves: [{ op: op === '+' ? 'add' : 'sub', n: y }] }
    return { uses: 'int.addsub', sub: { skill: 'int.addsub', generator: 'int.addsub.basic', data } }
  }
  const fractions = done.shown === 'frac' || done.shown === 'mixed'
  if (done.kind === 'line') return { uses: fractions ? 'frac.add.unlike' : 'dec.addsub' }
  if (op === ':') return { uses: fractions ? 'frac.div' : 'dec.div' }
  return { uses: fractions ? 'frac.mul' : 'dec.mul' }
}

/** One step per operation; the term after it as displayed math. */
function traceSteps(t: Toolkit, term: Node): Step[] {
  const steps: Step[] = []
  let before = term
  let previous = ''
  for (const { done, after } of trace(term)) {
    const key = stepKey(done)
    // The same kind of step again ("Punkt vor Strich" twice) is a plain "Then".
    const repeated = key === previous && (done.kind === 'dot' || done.kind === 'line')
    previous = key
    steps.push({
      ...t.say(repeated ? 'int.mixed.step.next' : key, { calc: E.eq(done.left, done.right) }),
      ...(after.t === 'n'
        ? {}
        : { math: `${t.latex(toExpr(before))} = ${t.latex(toExpr(after))}` }),
      ...stepSub(done),
    })
    before = after
  }
  return steps
}

function treeHints(term: Node, t: Toolkit): Said[] {
  const first = trace(term)[0]
  return [
    t.say(shape(term).powers > 0 ? 'int.mixed.hint.order-powers' : 'int.mixed.hint.order'),
    ...(first ? [t.say('int.mixed.hint.first', { calc: first.done.left })] : []),
  ]
}

function treeFeedback(tag: string, term: Node, t: Toolkit): Said | undefined {
  const steps = trace(term)
  const shown = fractionForm(term) ? 'frac' : 'dec'
  switch (tag) {
    case LEFT_TO_RIGHT: {
      const dot = steps.find((s) => s.done.kind === 'dot')
      return dot && t.say('int.mixed.feedback.left-to-right', { calc: dot.done.left })
    }
    case SIGN_LOST: {
      const negative = steps.find(
        (s) => (s.done.kind === 'dot' || s.done.kind === 'fraction') && R.sign(s.done.r) < 0,
      )
      return (
        negative &&
        t.say('int.mixed.feedback.product-sign-lost', {
          calc: E.eq(negative.done.left, negative.done.right),
        })
      )
    }
    case MINUS_BRACKET: {
      const b = minusBracketValue(term)
      return (
        b &&
        t.say('int.mixed.feedback.minus-before-bracket', {
          b: numExpr(b, shown),
          eq: E.eq(E.neg(E.group(numExpr(b, shown))), numExpr(R.neg(b), shown)),
        })
      )
    }
    case POW_INTO: {
      const p = firstNegpow(term)
      if (!p) return undefined
      const power = E.pow(E.num(p.a), p.exp)
      return t.say('int.mixed.feedback.pow-minus', {
        a: p.a,
        eq: E.eq(E.neg(power), E.neg(E.group(power))),
      })
    }
    default:
      return undefined
  }
}

// ===================================================================================
// int.mixed
// ===================================================================================

type MixedStage = 'dot-line' | 'brackets' | 'longer' | 'powers'

interface MixedLevel extends LevelDef {
  readonly stage: MixedStage
}

const MIXED_LEVELS: readonly MixedLevel[] = [
  {
    b: -0.9,
    stage: 'dot-line',
    names: same(
      'Punkt vor Strich',
      'Multiplier et diviser d’abord',
      'Prima moltiplicare e dividere',
      'Multiplying and dividing first',
      'Multiplitgar e divider avant',
    ),
  },
  {
    b: -0.2,
    stage: 'brackets',
    names: same(
      'Klammern und Minus vor der Klammer',
      'Parenthèses et signe moins devant',
      'Parentesi e meno davanti',
      'Brackets and a minus in front',
      'Parantesas e minus davant',
    ),
  },
  {
    b: 0.5,
    stage: 'longer',
    names: same(
      'Längere Rechnungen und Bruchstrich',
      'Calculs plus longs et trait de fraction',
      'Calcoli più lunghi e linea di frazione',
      'Longer calculations and the fraction bar',
      'Quints pli lungs e stritg da fracziun',
    ),
  },
  {
    b: 1.2,
    stage: 'powers',
    // Powers before · and : is MA.1.A.4.l, a step after the Grundanspruch (theory.md section 2).
    extended: true,
    names: same(
      'Mit Potenzen',
      'Avec des puissances',
      'Con potenze',
      'With powers',
      'Cun potenzas',
    ),
  },
]

/** A divisor c and a dividend q · c with |q · c| ≤ max, both with random signs. */
function quotientPair(rng: Rng, max: number): [number, number] {
  const c = rng.int(2, 10)
  const q = rng.int(2, Math.max(2, Math.floor(max / c)))
  return [flip(rng, q * c), flip(rng, c)]
}

/** (a ± b) with the given value s: a is chosen, b follows. */
function sumWithValue(rng: Rng, s: number): Node {
  const a = nz(rng, 1, 20)
  const op = lineOp(rng)
  return chain(int(a), [op, int(op === '+' ? s - a : a - s)])
}

function mixedCandidate(level: MixedLevel, rng: Rng): Node {
  const op = lineOp(rng)
  const a = int(nz(rng, 1, 20))
  switch (level.stage) {
    case 'dot-line': {
      const k = rng.int(0, 3)
      if (k === 0) return chain(a, [op, int(nz(rng, 2, 10))], ['*', int(nz(rng, 2, 10))])
      if (k === 2) return chain(int(nz(rng, 2, 10)), ['*', int(nz(rng, 2, 10))], [op, a])
      const [dividend, divisor] = quotientPair(rng, 20)
      if (k === 1) return chain(a, [op, int(dividend)], [':', int(divisor)])
      return chain(int(dividend), [':', int(divisor)], [op, a])
    }
    case 'brackets': {
      const inner = chain(int(nz(rng, 1, 20)), [lineOp(rng), int(nz(rng, 1, 20))])
      const k = rng.int(0, 4)
      if (k === 0) return chain(br(inner), ['*', int(nz(rng, 2, 10))])
      if (k === 1) return chain(int(nz(rng, 2, 10)), ['*', br(inner)])
      if (k === 2) return chain(a, [rng.chance(0.8) ? '-' : '+', br(inner)])
      if (k === 3) return rng.chance(0.4) ? opp(inner) : chain(opp(inner), [op, a])
      const [dividend, divisor] = quotientPair(rng, 40)
      return chain(br(sumWithValue(rng, dividend)), [':', int(divisor)])
    }
    case 'longer': {
      const k = rng.int(0, 4)
      if (k === 0) {
        // The bar groups the numerator, (a ± b) / c, or the denominator, q · c / (a ± b).
        const c = nz(rng, 2, 9)
        const q = nz(rng, 2, 10)
        return rng.chance(0.6)
          ? bar(sumWithValue(rng, c * q), int(c))
          : bar(int(c * q), sumWithValue(rng, c))
      }
      if (k === 1) {
        return chain(
          int(nz(rng, 2, 10)),
          ['*', int(nz(rng, 2, 10))],
          [op, int(nz(rng, 2, 10))],
          ['*', int(nz(rng, 2, 10))],
        )
      }
      if (k === 2) {
        // 2 · (−3) − (−4) · 5 + (−8) : 2
        const [dividend, divisor] = quotientPair(rng, 20)
        return chain(
          int(nz(rng, 2, 10)),
          ['*', int(nz(rng, 2, 10))],
          [op, int(nz(rng, 2, 10))],
          ['*', int(nz(rng, 2, 10))],
          [lineOp(rng), int(dividend)],
          [':', int(divisor)],
        )
      }
      if (k === 3) {
        return chain(
          a,
          [op, int(nz(rng, 2, 10))],
          ['*', int(nz(rng, 2, 10))],
          [lineOp(rng), int(nz(rng, 1, 20))],
        )
      }
      return chain(
        br(chain(int(nz(rng, 1, 20)), [lineOp(rng), int(nz(rng, 1, 20))])),
        ['*', int(nz(rng, 2, 10))],
        [op, int(nz(rng, 1, 20))],
      )
    }
    case 'powers': {
      const k = rng.int(0, 4)
      if (k === 0) return chain(negpow(rng.int(2, 5), 2), [op, a])
      if (k === 1) {
        return chain(
          pow(int(-rng.int(2, 4)), 3),
          [op, int(nz(rng, 2, 10))],
          ['*', int(nz(rng, 2, 10))],
        )
      }
      if (k === 2) {
        return chain(pow(int(-1), rng.int(2, 5)), ['*', int(nz(rng, 2, 20))], [op, a])
      }
      if (k === 3) return chain(negpow(rng.int(2, 5), 2), [op, pow(int(-rng.int(2, 5)), 2)])
      return chain(
        pow(int(-rng.int(2, 9)), 2),
        [op, int(nz(rng, 2, 10))],
        ['*', int(nz(rng, 2, 10))],
      )
    }
  }
}

const MIXED_FALLBACK: Readonly<Record<MixedStage, Node>> = {
  'dot-line': chain(int(-3), ['+', int(4)], ['*', int(-2)]),
  brackets: chain(int(5), ['-', br(chain(int(3), ['-', int(7)]))]),
  longer: bar(chain(int(-18), ['+', int(6)]), int(-4)),
  powers: chain(negpow(2, 2), ['+', int(5)]),
}

function mixedProblems(d: TermData, level: MixedLevel): string[] {
  const out: string[] = []
  const term = d.term
  const lits = literals(term)
  if (lits.some((l) => !R.isInteger(l.v))) return ['a number is not whole']
  if (lits.some((l) => R.sign(l.v) === 0)) out.push('a number is 0')
  if (lits.some((l) => Math.abs(R.toNumber(l.v)) > 20)) out.push('a number is outside −20 … 20')
  if (!lits.some((l) => R.sign(l.v) < 0) && !hasNegpow(term)) out.push('no negative number')
  let steps: ReturnType<typeof trace>
  try {
    steps = trace(term)
  } catch {
    return [...out, 'division by 0']
  }
  if (steps.some((s) => !R.isInteger(s.done.r) || Math.abs(R.toNumber(s.done.r)) > 100)) {
    out.push('an intermediate result is not a whole number from −100 to 100')
  }
  if (steps.slice(0, -1).some((s) => R.sign(s.done.r) === 0))
    out.push('an intermediate result is 0')
  const s = shape(term)
  switch (level.stage) {
    case 'dot-line':
      if (s.ops !== 2 || s.dots !== 1 || s.brackets + s.opposites + s.bars + s.powers > 0) {
        out.push('two operations: one · or : and one + or −')
      }
      break
    case 'brackets':
      if (s.brackets + s.opposites === 0 || s.bars + s.powers > 0 || s.ops > 3) {
        out.push('a bracket or a minus before a bracket, up to three operations')
      }
      break
    case 'longer':
      if ((s.ops < 3 && s.bars === 0) || s.powers > 0) {
        out.push('three or more operations or a fraction bar, no powers')
      }
      break
    case 'powers':
      if (s.powers === 0) out.push('a power expected')
      break
  }
  return out
}

function mixedBugs(d: TermData): BugDef[] {
  const r = value(d.term)
  return distinctBugs(
    numberValue(r),
    treeBugValues(d.term).map(({ tag, v }) => (v ? { tag, answer: numberValue(v) } : undefined)),
  )
}

export const intMixedGenerator = defineGenerator({
  id: 'int.mixed.basic',
  skill: 'int.mixed',
  levels: MIXED_LEVELS,
  generate(level, rng): TermData {
    for (let i = 0; i < 300; i++) {
      const data = { term: mixedCandidate(level, rng) }
      if (mixedProblems(data, level).length === 0) return data
    }
    return { term: MIXED_FALLBACK[level.stage] }
  },
  check: mixedProblems,
  answer: (d) => ({ kind: 'number', value: value(d.term) }),
  bugs: mixedBugs,
  render: (d, t) => ({
    ...t.say('common.calculate', { expr: toExpr(d.term) }),
    input: SIGNED,
  }),
  explain: (d, t) => [
    ...traceSteps(t, d.term),
    t.say('common.result', { result: E.eq(toExpr(d.term), E.num(value(d.term))) }),
  ],
  hints: (d, t) => treeHints(d.term, t),
  feedback: (tag, d, t) => treeFeedback(tag, d.term, t),
})

// ===================================================================================
// rat.ops
// ===================================================================================

type RatStage = 'add' | 'muldiv' | 'mixed' | 'forms'

interface RatLevel extends LevelDef {
  readonly stage: RatStage
}

const RAT_LEVELS: readonly RatLevel[] = [
  {
    b: -0.8,
    stage: 'add',
    names: same(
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
    names: same(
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
    names: same(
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
    names: same(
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
