/**
 * Helpers shared by the generators of int.mul-div: bug tags, signed numbers and products, random
 * signs, and the calculation trees (calc.ts) of int.mixed and rat.ops: rendering, steps and bugs.
 */
import { E, R, type Equation, type Expr, type Rational, type Rng } from '@openmathesis/core'
import type { InputSpec, Said, Step, Toolkit } from '@openmathesis/pack-sdk'
import type { IntAddSubData } from '../int-add-sub/generators.ts'
import type { PowEvalData } from '../pow-basics/generators.ts'
import {
  type Done,
  dotAfterLine,
  literals,
  minusBracketValue,
  type Mode,
  type Node,
  numExpr,
  type Op,
  shape,
  toExpr,
  trace,
  value,
} from './calc.ts'

export type Lit = Extract<Node, { t: 'n' }>

export const SIGNED: InputSpec = { kind: 'number', keypad: 'signed' }

// Bug tags (theory.md section 6).
export const MINUS_WINS = 'int.muldiv.minus-wins'
export const SIGN_DROPPED = 'int.muldiv.sign-dropped'
const LEFT_TO_RIGHT = 'int.mixed.left-to-right'
const SIGN_LOST = 'int.mixed.product-sign-lost'
const MINUS_BRACKET = 'int.mixed.minus-before-bracket'
const POW_INTO = 'pow.eval.minus-taken-into-base'
export const ADD_MAGNITUDES = 'rat.ops.add-magnitudes'
export const SIGN_OF_RESULT = 'rat.ops.sign-of-result'
export const MIXED_WHOLE = 'rat.ops.mixed-minus-whole-only'

/** A number after an operation sign (and at the start of a product): negative ones in brackets. */
export const signed = (n: number): Expr => (n < 0 ? E.group(E.num(n)) : E.num(n))

export const productExpr = (factors: readonly number[]): Expr => E.mul(...factors.map(signed))
export const quotientExpr = (a: number, b: number): Expr => E.divide(signed(a), signed(b))

/** m with a random sign. */
export const flip = (rng: Rng, m: number): number => (rng.chance(0.5) ? -m : m)

/** A nonzero integer with lo ≤ |n| ≤ hi and a random sign. */
export const nz = (rng: Rng, lo: number, hi: number): number => flip(rng, rng.int(lo, hi))

/** Signs of two numbers, at least one negative. */
export const twoSigns = (rng: Rng): readonly [number, number] =>
  rng.pick([
    [-1, 1],
    [1, -1],
    [-1, -1],
  ] as const)

export const lineOp = (rng: Rng): Op => (rng.chance(0.5) ? '+' : '-')
export const isDot = (op: Op): boolean => op === '*' || op === ':'

export const sameSigns = (a: number, b: number): 'same' | 'different' =>
  Math.sign(a) === Math.sign(b) ? 'same' : 'different'

/** Equations joined by commas, as text and speech. */
export function listSaid(t: Toolkit, items: readonly Equation[]): Said {
  return {
    text: items.map((e) => t.math(e)).join(', '),
    spoken: items.map((e) => t.speak(e)).join(', '),
  }
}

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

/** Feedback for the sign mistakes of products and quotients (also used by rat.ops). */
export function signFeedback(tag: string, negatives: number, t: Toolkit): Said | undefined {
  if (tag === MINUS_WINS) return t.say('int.muldiv.feedback.minus-wins', { n: negatives })
  if (tag === SIGN_DROPPED) return t.say('int.muldiv.feedback.sign-dropped', { n: negatives })
  return undefined
}

// ===================================================================================
// Calculation trees: shared by int.mixed and rat.ops
// ===================================================================================

/** A term as written (calc.ts). */
export interface TermData {
  readonly term: Node
}

export const valueOrUndefined = (term: Node, mode: Mode = {}): Rational | undefined => {
  try {
    return value(term, mode)
  } catch {
    return undefined
  }
}

export function hasNegpow(node: Node): boolean {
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
export function treeBugValues(term: Node): { tag: string; v: Rational | undefined }[] {
  const list: { tag: string; v: Rational | undefined }[] = []
  if (dotAfterLine(term))
    list.push({ tag: LEFT_TO_RIGHT, v: valueOrUndefined(term, { ltr: true }) })
  list.push({ tag: SIGN_LOST, v: valueOrUndefined(term, { signLost: true }) })
  list.push({ tag: MINUS_BRACKET, v: valueOrUndefined(term, { minusBracket: true }) })
  if (hasNegpow(term)) list.push({ tag: POW_INTO, v: valueOrUndefined(term, { powInto: true }) })
  return list
}

/** Fractions or mixed numbers in the term: the result is written as a fraction. */
export const fractionForm = (term: Node): boolean =>
  literals(term).some((l) => l.shown === 'frac' || l.shown === 'mixed')

export const resultExpr = (term: Node, r: Rational): Expr =>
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
export function traceSteps(t: Toolkit, term: Node): Step[] {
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

export function treeHints(term: Node, t: Toolkit): Said[] {
  const first = trace(term)[0]
  return [
    t.say(shape(term).powers > 0 ? 'int.mixed.hint.order-powers' : 'int.mixed.hint.order'),
    ...(first ? [t.say('int.mixed.hint.first', { calc: first.done.left })] : []),
  ]
}

export function treeFeedback(tag: string, term: Node, t: Toolkit): Said | undefined {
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
