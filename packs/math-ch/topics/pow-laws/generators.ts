/**
 * Laws of powers (theory.md): stages 1–5 of `pow.laws` in section 3 as five
 * levels, the bug rules of section 6 and the explanations A (count the
 * factors) and D (cancel) of section 8. Answers are one power per base (core
 * form check `onePower`), a missing exponent (number field) or, for equal
 * exponents, a number.
 */
import {
  E,
  R,
  rat,
  type AnswerSpec,
  type AnswerValue,
  type Expr,
  type Rational,
  type Rng,
} from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs } from '../../src/lib.ts'
import { BOX } from '../pow-basics/ten.ts'
import { list, row, said, type Side } from './rows.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** A letter or a whole number as the base of a power. */
export type Base = string | number

const baseExpr = (b: Base): Expr => (typeof b === 'string' ? E.v(b) : E.num(b))

/** bᵏ as written: b for k = 1, 1 for k = 0. */
export function pw(b: Base, k: number | Expr): Expr {
  if (typeof k === 'number') {
    if (k === 0) return E.num(1)
    if (k === 1) return baseExpr(b)
  }
  return E.pow(baseExpr(b), k)
}

/** c · vᵏ (c = 1: vᵏ). */
const mono = (c: number, v: string, k: number): Expr =>
  c === 1 ? pw(v, k) : E.mul(E.num(c), pw(v, k))

const ipow = (a: number, n: number): number => R.pow(rat(a), n).n

/** b · b · … · b (k factors). */
const writtenOut = (b: Base, k: number): Expr =>
  k === 1 ? baseExpr(b) : E.mul(...Array.from({ length: k }, () => baseExpr(b)))

/** (b · b · … · b) in brackets; a single b without. */
const groupedOut = (b: Base, k: number): Expr => (k === 1 ? baseExpr(b) : E.group(writtenOut(b, k)))

// Data ---------------------------------------------------------------------------------

/**
 * - product: bᵐ · bⁿ; quotient: bᵐ : bⁿ or as a fraction. `ask: 'exponent'`
 *   leaves n as a box (a³ · a^□ = a¹⁰).
 * - power: (bᵐ)ⁿ; scaled: (c · vᵐ)ⁿ.
 * - same-exp: aⁿ · bⁿ or aⁿ : bⁿ with a simple product or quotient, as a number.
 * - coef-product: c₁vᵐ · c₂vⁿ; two-power: (c · xᵐ · y)ⁿ; coef-quotient:
 *   c₁vᵐw : (c₂vⁿw); sum: vᵐ + vⁿ, already as simple as possible.
 */
export type LawsData =
  | {
      readonly form: 'product'
      readonly base: Base
      readonly m: number
      readonly n: number
      readonly ask: 'power' | 'exponent'
    }
  | {
      readonly form: 'quotient'
      readonly base: Base
      readonly m: number
      readonly n: number
      readonly bar: boolean
      readonly ask: 'power' | 'exponent'
    }
  | { readonly form: 'power'; readonly base: Base; readonly m: number; readonly n: number }
  | {
      readonly form: 'scaled'
      readonly c: number
      readonly v: string
      readonly m: number
      readonly n: number
    }
  | {
      readonly form: 'same-exp'
      readonly a: Rational
      readonly b: Rational
      readonly n: number
      readonly op: 'mul' | 'div'
      readonly bar: boolean
    }
  | {
      readonly form: 'coef-product'
      readonly v: string
      readonly c1: number
      readonly m: number
      readonly c2: number
      readonly n: number
    }
  | {
      readonly form: 'two-power'
      readonly c: number
      readonly x: string
      readonly m: number
      readonly y: string
      readonly n: number
    }
  | {
      readonly form: 'coef-quotient'
      readonly v: string
      readonly w: string
      readonly c1: number
      readonly m: number
      readonly c2: number
      readonly n: number
    }
  | { readonly form: 'sum'; readonly v: string; readonly m: number; readonly n: number }

type Stage = 'multiply' | 'divide' | 'power' | 'same-exp' | 'mixed'

interface LawsLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly LawsLevel[] = [
  {
    b: -1,
    stage: 'multiply',
    names: same(
      'Gleiche Basis multiplizieren',
      'Multiplier des puissances de même base',
      'Moltiplicare potenze con la stessa base',
      'Multiplying powers with the same base',
      'Multiplitgar potenzas cun la medema basa',
    ),
  },
  {
    b: -0.4,
    stage: 'divide',
    names: same(
      'Gleiche Basis dividieren',
      'Diviser des puissances de même base',
      'Dividere potenze con la stessa base',
      'Dividing powers with the same base',
      'Divider potenzas cun la medema basa',
    ),
  },
  {
    b: 0.2,
    stage: 'power',
    names: same(
      'Potenz einer Potenz und eines Produkts',
      'Puissance d’une puissance et d’un produit',
      'Potenza di una potenza e di un prodotto',
      'Power of a power and of a product',
      'Potenza d’ina potenza e d’in product',
    ),
  },
  {
    b: 0.7,
    stage: 'same-exp',
    names: same(
      'Gleiche Hochzahl',
      'Même exposant',
      'Stesso esponente',
      'Same exponent',
      'Medem exponent',
    ),
  },
  {
    b: 1.3,
    stage: 'mixed',
    names: same(
      'Zahlen, zwei Variablen und Summen',
      'Coefficients, deux variables et sommes',
      'Coefficienti, due variabili e somme',
      'Coefficients, two variables and sums',
      'Coefficients, duas variablas e summas',
    ),
  },
]

const NUM_BASES = [2, 3, 5, 10] as const
const LETTERS = ['a', 'b', 'x', 'y', 'm', 'n'] as const
const LETTER_PAIRS = [
  ['x', 'y'],
  ['a', 'b'],
  ['m', 'n'],
] as const

/** aⁿ · bⁿ or aⁿ : bⁿ with a simple result: a, b, exponents, op. */
type SamePair = readonly [Rational, Rational, number, number, 'mul' | 'div']
const SAME_PAIRS: readonly SamePair[] = [
  [rat(2), rat(5), 2, 6, 'mul'],
  [rat(5), rat(2), 2, 6, 'mul'],
  [rat(4), rat(25), 2, 3, 'mul'],
  [rat(25), rat(4), 2, 3, 'mul'],
  [rat(20), rat(5), 2, 3, 'mul'],
  [rat(5, 2), rat(4), 2, 4, 'mul'],
  [rat(1, 2), rat(2), 2, 6, 'mul'],
  [rat(2), rat(1, 2), 2, 6, 'mul'],
  [rat(1, 5), rat(5), 2, 5, 'mul'],
  [rat(1, 4), rat(4), 2, 4, 'mul'],
  [rat(3, 2), rat(2), 2, 6, 'mul'],
  [rat(4), rat(1, 2), 2, 9, 'mul'],
  [rat(1, 2), rat(6), 2, 6, 'mul'],
  [rat(15), rat(5), 2, 6, 'div'],
  [rat(12), rat(4), 2, 6, 'div'],
  [rat(14), rat(7), 2, 9, 'div'],
  [rat(18), rat(6), 2, 6, 'div'],
  [rat(35), rat(7), 2, 4, 'div'],
  [rat(40), rat(8), 2, 4, 'div'],
  [rat(60), rat(20), 2, 6, 'div'],
  [rat(100), rat(50), 2, 9, 'div'],
  [rat(20), rat(2), 2, 6, 'div'],
  [rat(50), rat(5), 2, 6, 'div'],
  [rat(30), rat(10), 2, 6, 'div'],
]

const isLetter = (b: Base): b is string => typeof b === 'string'
const okBase = (b: Base) =>
  isLetter(b)
    ? (LETTERS as readonly string[]).includes(b)
    : (NUM_BASES as readonly number[]).includes(b)
const okLetter = (v: string) => (LETTERS as readonly string[]).includes(v)

/**
 * The answer checker compares exactly: a letter power must stay within the
 * polynomial normal form (degree 32), a number power within safe integers.
 * Applies to the answer and to every bug value, or a bug would be judged wrong.
 */
const MAX_LETTER_EXPONENT = 32
const fits = (b: Base, k: number): boolean =>
  isLetter(b) ? k <= MAX_LETTER_EXPONENT : b ** k <= Number.MAX_SAFE_INTEGER

function problems(d: LawsData, level: LawsLevel): string[] {
  const out: string[] = []
  const allowed: Readonly<Record<Stage, readonly LawsData['form'][]>> = {
    multiply: ['product'],
    divide: ['quotient'],
    power: ['power', 'scaled'],
    'same-exp': ['same-exp'],
    mixed: ['coef-product', 'two-power', 'coef-quotient', 'sum'],
  }
  if (!allowed[level.stage].includes(d.form)) out.push(`form ${d.form} not at this level`)
  const range = (k: number, lo: number, hi: number, what: string) => {
    if (!Number.isInteger(k) || k < lo || k > hi) out.push(`${what} outside ${lo}–${hi}`)
  }
  switch (d.form) {
    case 'product':
      if (!okBase(d.base)) out.push('base not in the pool')
      range(d.m, isLetter(d.base) && d.ask === 'power' ? 1 : 2, 9, 'first exponent')
      range(d.n, 2, 9, 'second exponent')
      if (d.m === 2 && d.n === 2) out.push('a²·a² (the bug equals the answer)')
      if (!fits(d.base, d.m + d.n)) out.push('result too large to check exactly')
      if (d.ask === 'power' && !fits(d.base, d.m * d.n)) out.push('bug bᵐⁿ too large')
      if (d.ask === 'power' && !isLetter(d.base) && !fits(d.base, 2 * (d.m + d.n)))
        out.push('bug (b·b)ᵐ⁺ⁿ too large')
      break
    case 'quotient':
      if (!okBase(d.base)) out.push('base not in the pool')
      range(d.m, 3, 12, 'first exponent')
      range(d.n, 2, d.m, 'second exponent')
      if (d.m === 4 && d.n === 2) out.push('a⁴ : a² (4 : 2 = 4 − 2)')
      if (d.m === d.n && d.ask === 'exponent') out.push('no missing exponent with equal exponents')
      break
    case 'power':
      if (!okBase(d.base)) out.push('base not in the pool')
      range(d.m, 2, 5, 'inner exponent')
      range(d.n, 2, 5, 'outer exponent')
      if (d.m === 2 && d.n === 2) out.push('(a²)² (the bug equals the answer)')
      if (d.m * d.n > 20) out.push('result exponent above 20')
      if (!fits(d.base, d.m * d.n)) out.push('result too large to check exactly')
      break
    case 'scaled':
      if (!okLetter(d.v)) out.push('letter not in the pool')
      range(d.c, 2, 5, 'number')
      range(d.m, 1, 4, 'inner exponent')
      range(d.n, 2, 3, 'outer exponent')
      if (ipow(d.c, d.n) > 125) out.push('number to the power above 125')
      break
    case 'same-exp': {
      const pair = SAME_PAIRS.find(([a, b, , , op]) => R.eq(a, d.a) && R.eq(b, d.b) && op === d.op)
      if (!pair) out.push('pair not in the list')
      else range(d.n, pair[2], pair[3], 'exponent')
      if (d.op === 'mul' && d.bar) out.push('fraction bar only for a quotient')
      break
    }
    case 'coef-product':
      if (!okLetter(d.v)) out.push('letter not in the pool')
      range(d.c1, 2, 6, 'first number')
      range(d.c2, 2, 6, 'second number')
      range(d.m, 1, 6, 'first exponent')
      range(d.n, 2, 6, 'second exponent')
      if (d.m === 2 && d.n === 2) out.push('a²·a² (the bug equals the answer)')
      if (!fits(d.v, d.m * d.n)) out.push('bug exponent m·n too large')
      break
    case 'two-power':
      if (!LETTER_PAIRS.some(([x, y]) => x === d.x && y === d.y)) out.push('letters not a pair')
      range(d.c, 2, 3, 'number')
      range(d.m, 2, 3, 'inner exponent')
      range(d.n, 2, 3, 'outer exponent')
      break
    case 'coef-quotient':
      if (!LETTER_PAIRS.some(([x, y]) => x === d.v && y === d.w)) out.push('letters not a pair')
      range(d.c2, 2, 6, 'divisor')
      if (d.c1 % d.c2 !== 0 || d.c1 / d.c2 < 2 || d.c1 > 36) out.push('number quotient not 2–6')
      range(d.m, 3, 9, 'first exponent')
      range(d.n, 2, d.m - 1, 'second exponent')
      if (d.m === 4 && d.n === 2) out.push('a⁴ : a² (4 : 2 = 4 − 2)')
      break
    case 'sum':
      if (!okLetter(d.v)) out.push('letter not in the pool')
      range(d.m, 2, 5, 'first exponent')
      range(d.n, 2, 5, 'second exponent')
      if (d.m === d.n) out.push('equal exponents can be collected')
      break
  }
  return out
}

function anyBase(rng: Rng, letters: number): Base {
  return rng.chance(letters) ? rng.pick(LETTERS) : rng.pick(NUM_BASES)
}

function candidate(level: LawsLevel, rng: Rng): LawsData {
  switch (level.stage) {
    case 'multiply': {
      const base = anyBase(rng, 0.6)
      const ask = rng.chance(0.3) ? 'exponent' : 'power'
      const hidden = ask === 'power' && isLetter(base) && rng.chance(0.15)
      return { form: 'product', base, m: hidden ? 1 : rng.int(2, 9), n: rng.int(2, 9), ask }
    }
    case 'divide': {
      const base = anyBase(rng, 0.6)
      const m = rng.int(3, 12)
      const n = rng.chance(0.08) ? m : rng.int(2, m - 1)
      return {
        form: 'quotient',
        base,
        m,
        n,
        bar: rng.chance(0.4),
        ask: m !== n && rng.chance(0.25) ? 'exponent' : 'power',
      }
    }
    case 'power':
      return rng.chance(0.5)
        ? { form: 'power', base: anyBase(rng, 0.6), m: rng.int(2, 5), n: rng.int(2, 5) }
        : {
            form: 'scaled',
            c: rng.int(2, 5),
            v: rng.pick(LETTERS),
            m: rng.int(1, 4),
            n: rng.int(2, 3),
          }
    case 'same-exp': {
      const [a, b, lo, hi, op] = rng.pick(SAME_PAIRS)
      return {
        form: 'same-exp',
        a,
        b,
        n: rng.int(lo, hi),
        op,
        bar: op === 'div' && rng.chance(0.4),
      }
    }
    case 'mixed': {
      const form = rng.weighted([
        ['coef-product', 3],
        ['two-power', 2.5],
        ['coef-quotient', 2.5],
        ['sum', 1],
      ] as const)
      switch (form) {
        case 'coef-product':
          return {
            form,
            v: rng.pick(LETTERS),
            c1: rng.int(2, 6),
            m: rng.int(1, 6),
            c2: rng.int(2, 6),
            n: rng.int(2, 6),
          }
        case 'two-power': {
          const [x, y] = rng.pick(LETTER_PAIRS)
          return { form, c: rng.int(2, 3), x, m: rng.int(2, 3), y, n: rng.int(2, 3) }
        }
        case 'coef-quotient': {
          const [v, w] = rng.pick(LETTER_PAIRS)
          const c2 = rng.int(2, 6)
          const m = rng.int(3, 9)
          return { form, v, w, c1: c2 * rng.int(2, 6), m, c2, n: rng.int(2, m - 1) }
        }
        case 'sum':
          return { form, v: rng.pick(LETTERS), m: rng.int(2, 5), n: rng.int(2, 5) }
      }
    }
  }
}

const FALLBACK: Readonly<Record<Stage, LawsData>> = {
  multiply: { form: 'product', base: 'a', m: 3, n: 4, ask: 'power' },
  divide: { form: 'quotient', base: 'a', m: 7, n: 3, bar: false, ask: 'power' },
  power: { form: 'power', base: 'a', m: 2, n: 3 },
  'same-exp': { form: 'same-exp', a: rat(2), b: rat(5), n: 3, op: 'mul', bar: false },
  mixed: { form: 'coef-product', v: 'a', c1: 3, m: 2, c2: 4, n: 3 },
}

// Expressions ----------------------------------------------------------------------------

const quotientExpr = (num: Expr, den: Expr, bar: boolean): Expr =>
  bar ? E.frac(num, den) : E.divide(num, den)

/** The item as written; a product of powers of one base is a list of factors (a³ · a⁴). */
export function givenSide(d: LawsData): Side {
  switch (d.form) {
    case 'product':
      return [pw(d.base, d.m), pw(d.base, d.ask === 'exponent' ? BOX : d.n)]
    case 'quotient':
      return quotientExpr(pw(d.base, d.m), pw(d.base, d.ask === 'exponent' ? BOX : d.n), d.bar)
    case 'power':
      return E.pow(E.group(pw(d.base, d.m)), d.n)
    case 'scaled':
      return E.pow(E.group(mono(d.c, d.v, d.m)), d.n)
    case 'same-exp': {
      const [a, b] = [E.pow(E.num(d.a), d.n), E.pow(E.num(d.b), d.n)]
      return d.op === 'mul' ? [a, b] : quotientExpr(a, b, d.bar)
    }
    case 'coef-product':
      return E.mul(mono(d.c1, d.v, d.m), mono(d.c2, d.v, d.n))
    case 'two-power':
      return E.pow(E.group(E.mul(E.num(d.c), pw(d.x, d.m), E.v(d.y))), d.n)
    case 'coef-quotient':
      return E.divide(
        E.mul(E.num(d.c1), pw(d.v, d.m), E.v(d.w)),
        E.group(E.mul(E.num(d.c2), pw(d.v, d.n), E.v(d.w))),
      )
    case 'sum':
      return E.add(pw(d.v, d.m), pw(d.v, d.n))
  }
}

/** The simplified result as an expression (same-exp: its value). */
export function resultExpr(d: LawsData): Expr {
  switch (d.form) {
    case 'product':
      return pw(d.base, d.m + d.n)
    case 'quotient':
      return pw(d.base, d.m - d.n)
    case 'power':
      return pw(d.base, d.m * d.n)
    case 'scaled':
      return mono(ipow(d.c, d.n), d.v, d.m * d.n)
    case 'same-exp':
      return E.num(sameValue(d))
    case 'coef-product':
      return mono(d.c1 * d.c2, d.v, d.m + d.n)
    case 'two-power':
      return E.mul(E.num(ipow(d.c, d.n)), pw(d.x, d.m * d.n), pw(d.y, d.n))
    case 'coef-quotient':
      return mono(d.c1 / d.c2, d.v, d.m - d.n)
    case 'sum':
      return E.add(pw(d.v, d.m), pw(d.v, d.n))
  }
}

const inner = (d: Extract<LawsData, { form: 'same-exp' }>): Rational =>
  d.op === 'mul' ? R.mul(d.a, d.b) : R.div(d.a, d.b)

const sameValue = (d: Extract<LawsData, { form: 'same-exp' }>): Rational => R.pow(inner(d), d.n)

const asksExponent = (d: LawsData): boolean =>
  (d.form === 'product' || d.form === 'quotient') && d.ask === 'exponent'

function answerOf(d: LawsData): AnswerSpec {
  if (asksExponent(d)) return { kind: 'number', value: rat((d as { n: number }).n) }
  if (d.form === 'same-exp') return { kind: 'number', value: sameValue(d) }
  return { kind: 'expression', value: resultExpr(d), onePower: true }
}

function lettersOf(d: LawsData): string[] {
  switch (d.form) {
    case 'product':
    case 'quotient':
    case 'power':
      return isLetter(d.base) ? [d.base] : []
    case 'same-exp':
      return []
    case 'two-power':
      return [d.x, d.y]
    case 'coef-quotient':
      return [d.v, d.w]
    default:
      return [d.v]
  }
}

// Bugs (theory.md section 6) ------------------------------------------------------------

const TAG = {
  multiplied: 'pow.laws.exponents-multiplied',
  bases: 'pow.laws.bases-multiplied',
  added: 'pow.laws.power-of-power-added',
  coefficient: 'pow.laws.coefficient-not-raised',
  sum: 'pow.laws.sum-combined',
} as const

const exprBug = (tag: string, value: Expr): BugDef => ({
  tag,
  answer: { kind: 'expression', value },
})
const numberBug = (tag: string, value: number): BugDef => ({
  tag,
  answer: { kind: 'number', value: rat(value) },
})

function bugsOf(d: LawsData): BugDef[] {
  const out: (BugDef | undefined)[] = []
  switch (d.form) {
    case 'product':
      if (d.ask === 'exponent') {
        const k = d.m + d.n
        if (k % d.m === 0) out.push(numberBug(TAG.multiplied, k / d.m))
      } else {
        out.push(exprBug(TAG.multiplied, pw(d.base, d.m * d.n)))
        if (!isLetter(d.base))
          out.push(exprBug(TAG.bases, E.pow(E.num(d.base * d.base), d.m + d.n)))
      }
      break
    case 'power':
      out.push(exprBug(TAG.added, pw(d.base, d.m + d.n)))
      break
    case 'scaled':
      out.push(exprBug(TAG.coefficient, mono(d.c, d.v, d.m * d.n)))
      if (d.m >= 2) out.push(exprBug(TAG.added, mono(ipow(d.c, d.n), d.v, d.m + d.n)))
      break
    case 'coef-product':
      out.push(exprBug(TAG.multiplied, mono(d.c1 * d.c2, d.v, d.m * d.n)))
      break
    case 'two-power':
      out.push(exprBug(TAG.coefficient, E.mul(E.num(d.c), pw(d.x, d.m * d.n), pw(d.y, d.n))))
      out.push(exprBug(TAG.added, E.mul(E.num(ipow(d.c, d.n)), pw(d.x, d.m + d.n), pw(d.y, d.n))))
      break
    case 'sum':
      out.push(exprBug(TAG.sum, pw(d.v, d.m + d.n)))
      break
    default:
      break
  }
  const spec = answerOf(d)
  const correct: AnswerValue =
    spec.kind === 'expression'
      ? { kind: 'expression', value: spec.value }
      : { kind: 'number', value: (spec as { value: Rational }).value }
  return distinctBugs(correct, out)
}

// Texts ---------------------------------------------------------------------------------

function render(d: LawsData, t: Toolkit): Prompt {
  if (asksExponent(d)) {
    const k =
      d.form === 'product' ? d.m + d.n : (d as { m: number; n: number }).m - (d as { n: number }).n
    const base = (d as { base: Base }).base
    return {
      ...t.say('pow.laws.prompt.exponent', { eq: row(t, givenSide(d), pw(base, k)) }),
      input: { kind: 'number', keypad: 'digits' },
    }
  }
  if (d.form === 'same-exp')
    return {
      ...t.say('pow.laws.prompt.value', { expr: row(t, givenSide(d)) }),
      input: { kind: 'number', keypad: 'digits' },
    }
  const key =
    d.form === 'product' || d.form === 'quotient' || d.form === 'power'
      ? 'pow.laws.prompt.power'
      : 'pow.laws.prompt.simplify'
  return {
    ...t.say(key, { expr: row(t, givenSide(d)) }),
    input: { kind: 'expression', variables: lettersOf(d) },
  }
}

/** A base in running text: a letter as math, a number as a number. */
const baseSaid = (t: Toolkit, b: Base): Said =>
  isLetter(b) ? said(t, baseExpr(b)) : { text: t.num(b), spoken: t.speak(b) }

function explainProduct(d: Extract<LawsData, { form: 'product' }>, t: Toolkit): Step[] {
  const steps: Step[] = []
  const k = d.m + d.n
  const given: Side = [pw(d.base, d.m), pw(d.base, d.n)]
  if (d.ask === 'exponent') {
    steps.push(
      t.say('pow.laws.step.missing-add', {
        eq: row(t, E.add(E.num(d.m), BOX), E.num(k)),
        res: row(t, BOX, E.sub(E.num(k), E.num(d.m)), E.num(d.n)),
      }),
    )
    steps.push(t.say('common.result', { result: row(t, given, pw(d.base, k)) }))
    return steps
  }
  if (d.m === 1)
    steps.push(
      t.say('pow.laws.step.hidden-one', {
        v: baseSaid(t, d.base),
        eq: row(t, baseExpr(d.base), E.pow(baseExpr(d.base), 1)),
      }),
    )
  if (k <= 8)
    steps.push(
      t.say('pow.laws.step.write-out', {
        eq: row(t, given, [groupedOut(d.base, d.m), groupedOut(d.base, d.n)]),
      }),
    )
  steps.push(
    t.say('pow.laws.step.count-product', {
      m: d.m,
      n: d.n,
      b: baseSaid(t, d.base),
      eq: row(t, E.add(E.num(d.m), E.num(d.n)), E.num(k)),
    }),
  )
  steps.push(
    t.say('pow.laws.step.add', {
      eq: row(t, given, E.pow(baseExpr(d.base), E.add(E.num(d.m), E.num(d.n))), pw(d.base, k)),
    }),
  )
  steps.push(t.say('common.result', { result: row(t, given, pw(d.base, k)) }))
  return steps
}

function explainQuotient(d: Extract<LawsData, { form: 'quotient' }>, t: Toolkit): Step[] {
  const steps: Step[] = []
  const r = d.m - d.n
  const given = quotientExpr(pw(d.base, d.m), pw(d.base, d.n), d.bar)
  if (d.ask === 'exponent') {
    steps.push(
      t.say('pow.laws.step.missing-sub', {
        eq: row(t, E.sub(E.num(d.m), BOX), E.num(r)),
        res: row(t, BOX, E.sub(E.num(d.m), E.num(r)), E.num(d.n)),
      }),
    )
    steps.push(t.say('common.result', { result: row(t, given, pw(d.base, r)) }))
    return steps
  }
  steps.push(
    d.m <= 7
      ? t.say('pow.laws.step.cancel', {
          eq: row(t, given, E.frac(writtenOut(d.base, d.m), writtenOut(d.base, d.n))),
          n: d.n,
          b: baseSaid(t, d.base),
        })
      : t.say('pow.laws.step.count-quotient', { m: d.m, n: d.n, b: baseSaid(t, d.base) }),
  )
  if (r === 0) {
    steps.push(
      t.say('pow.laws.step.all-cancel', {
        eq: row(t, E.pow(baseExpr(d.base), E.sub(E.num(d.m), E.num(d.n))), pw(d.base, 0)),
      }),
    )
  } else {
    steps.push(t.say('pow.laws.step.remain', { r, b: baseSaid(t, d.base) }))
    steps.push(
      t.say('pow.laws.step.subtract', {
        eq: row(t, given, E.pow(baseExpr(d.base), E.sub(E.num(d.m), E.num(d.n))), pw(d.base, r)),
      }),
    )
  }
  steps.push(t.say('common.result', { result: row(t, given, pw(d.base, r)) }))
  return steps
}

function explainPower(d: Extract<LawsData, { form: 'power' }>, t: Toolkit): Step[] {
  const inner = pw(d.base, d.m)
  const given = E.pow(E.group(inner), d.n)
  const result = pw(d.base, d.m * d.n)
  return [
    t.say('pow.laws.step.groups', {
      p: said(t, given),
      n: d.n,
      q: said(t, inner),
      eq: row(
        t,
        given,
        Array.from({ length: d.n }, () => inner),
      ),
    }),
    t.say('pow.laws.step.multiply', {
      n: d.n,
      m: d.m,
      b: baseSaid(t, d.base),
      eq: row(t, given, E.pow(baseExpr(d.base), E.mul(E.num(d.m), E.num(d.n))), result),
    }),
    t.say('common.result', { result: row(t, given, result) }),
  ]
}

/** (c · vᵐ)ⁿ = cⁿ · (vᵐ)ⁿ, then each part. */
function explainScaled(
  t: Toolkit,
  given: Expr,
  parts: readonly { power: Expr; value: Expr }[],
  result: Expr,
): Step[] {
  return [
    t.say('pow.laws.step.each-factor', {
      eq: row(
        t,
        given,
        parts.map((p) => p.power),
      ),
    }),
    t.say('pow.laws.step.parts', {
      list: list(
        t,
        parts
          .filter((p) => t.latex(p.power) !== t.latex(p.value))
          .map((p) => row(t, p.power, p.value)),
      ),
    }),
    t.say('common.result', { result: row(t, given, result) }),
  ]
}

function explainSame(d: Extract<LawsData, { form: 'same-exp' }>, t: Toolkit): Step[] {
  const given = givenSide(d)
  const pairExpr =
    d.op === 'mul'
      ? E.pow(E.group(E.mul(E.num(d.a), E.num(d.b))), d.n)
      : E.pow(E.group(quotientExpr(E.num(d.a), E.num(d.b), d.bar)), d.n)
  const base = inner(d)
  const steps: Step[] = [
    t.say(d.op === 'mul' ? 'pow.laws.step.pair' : 'pow.laws.step.pair-div', {
      eq: row(t, given, pairExpr),
    }),
    t.say('pow.laws.step.inside', { eq: row(t, pairExpr, E.pow(E.num(base), d.n)) }),
  ]
  const value = sameValue(d)
  const powerStep = t.say('pow.laws.step.then', {
    eq: row(t, E.pow(E.num(base), d.n), E.num(value)),
  })
  steps.push(
    R.isInteger(base) && base.n >= 2 && base.n !== 10
      ? {
          ...powerStep,
          sub: {
            skill: 'pow.eval',
            generator: 'pow.eval.basic',
            data: { form: 'power', base, exp: d.n, shown: 'integer' },
          },
        }
      : powerStep,
  )
  steps.push(t.say('common.result', { result: row(t, given, E.num(value)) }))
  return steps
}

function explainMixed(d: LawsData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'coef-product': {
      const given = givenSide(d)
      return [
        t.say('pow.laws.step.sort', {
          nums: row(t, E.mul(E.num(d.c1), E.num(d.c2)), E.num(d.c1 * d.c2)),
          pows: row(t, [pw(d.v, d.m), pw(d.v, d.n)], pw(d.v, d.m + d.n)),
        }),
        t.say('common.result', { result: row(t, given, resultExpr(d)) }),
      ]
    }
    case 'two-power': {
      const given = givenSide(d) as Expr
      return explainScaled(
        t,
        given,
        [
          { power: E.pow(E.num(d.c), d.n), value: E.num(ipow(d.c, d.n)) },
          { power: E.pow(E.group(pw(d.x, d.m)), d.n), value: pw(d.x, d.m * d.n) },
          { power: E.pow(E.v(d.y), d.n), value: pw(d.y, d.n) },
        ],
        resultExpr(d),
      )
    }
    case 'coef-quotient': {
      const given = givenSide(d)
      return [
        t.say('pow.laws.step.fraction', {
          eq: row(
            t,
            given,
            E.frac(
              E.mul(E.num(d.c1), pw(d.v, d.m), E.v(d.w)),
              E.mul(E.num(d.c2), pw(d.v, d.n), E.v(d.w)),
            ),
          ),
        }),
        t.say('pow.laws.step.sort-div', {
          nums: row(t, E.divide(E.num(d.c1), E.num(d.c2)), E.num(d.c1 / d.c2)),
          pows: row(t, E.divide(pw(d.v, d.m), pw(d.v, d.n)), pw(d.v, d.m - d.n)),
          w: said(t, E.v(d.w)),
          ww: row(t, E.divide(E.v(d.w), E.v(d.w)), E.num(1)),
        }),
        t.say('common.result', { result: row(t, given, resultExpr(d)) }),
      ]
    }
    case 'sum': {
      const given = givenSide(d) as Expr
      return [
        t.say('pow.laws.step.sum-stays', {
          a: said(t, pw(d.v, d.m)),
          b: said(t, pw(d.v, d.n)),
        }),
        t.say('common.result', { result: said(t, given) }),
      ]
    }
    default:
      return []
  }
}

function explain(d: LawsData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'product':
      return explainProduct(d, t)
    case 'quotient':
      return explainQuotient(d, t)
    case 'power':
      return explainPower(d, t)
    case 'scaled': {
      const given = givenSide(d) as Expr
      return explainScaled(
        t,
        given,
        [
          { power: E.pow(E.num(d.c), d.n), value: E.num(ipow(d.c, d.n)) },
          d.m === 1
            ? { power: E.pow(E.v(d.v), d.n), value: pw(d.v, d.n) }
            : { power: E.pow(E.group(pw(d.v, d.m)), d.n), value: pw(d.v, d.m * d.n) },
        ],
        resultExpr(d),
      )
    }
    case 'same-exp':
      return explainSame(d, t)
    default:
      return explainMixed(d, t)
  }
}

/** a and b as letters for the general laws in hints. */
const A = E.v('a')
const B = E.v('b')

function hints(d: LawsData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'product':
      return [
        t.say('pow.laws.hint.count', { b: baseSaid(t, d.base) }),
        t.say('pow.laws.hint.product'),
      ]
    case 'quotient':
      return [t.say('pow.laws.hint.cancel'), t.say('pow.laws.hint.quotient')]
    case 'power':
      return [
        t.say('pow.laws.hint.groups', {
          p: said(t, givenSide(d) as Expr),
          n: d.n,
        }),
        t.say('pow.laws.hint.power'),
      ]
    case 'scaled':
    case 'two-power':
      return [t.say('pow.laws.hint.each'), t.say('pow.laws.hint.power')]
    case 'same-exp':
      return [
        t.say('pow.laws.hint.same-exp'),
        t.say('pow.laws.hint.pair', {
          eq:
            d.op === 'mul'
              ? row(
                  t,
                  [E.pow(A, E.v('n')), E.pow(B, E.v('n'))],
                  E.pow(E.group(E.mul(A, B)), E.v('n')),
                )
              : row(
                  t,
                  E.divide(E.pow(A, E.v('n')), E.pow(B, E.v('n'))),
                  E.pow(E.group(E.divide(A, B)), E.v('n')),
                ),
        }),
      ]
    case 'coef-product':
      return [t.say('pow.laws.hint.sort'), t.say('pow.laws.hint.product')]
    case 'coef-quotient':
      return [t.say('pow.laws.hint.sort-div'), t.say('pow.laws.hint.quotient')]
    case 'sum':
      return [t.say('pow.laws.hint.sum'), t.say('pow.laws.hint.sum-law')]
  }
}

function feedback(tag: string, d: LawsData, t: Toolkit): Said | undefined {
  switch (tag) {
    case TAG.multiplied: {
      const [m, n, b] =
        d.form === 'product' ? [d.m, d.n, d.base] : d.form === 'coef-product' ? [d.m, d.n, d.v] : []
      if (m === undefined || n === undefined || b === undefined) return undefined
      return t.say('pow.laws.feedback.exponents-multiplied', {
        m,
        n,
        b: baseSaid(t, b),
        eq: row(t, E.add(E.num(m), E.num(n)), E.num(m + n)),
      })
    }
    case TAG.bases:
      if (d.form !== 'product' || isLetter(d.base)) return undefined
      return t.say('pow.laws.feedback.bases-multiplied', {
        b: d.base,
        bb: d.base * d.base,
        eq: row(t, [pw(d.base, d.m), pw(d.base, d.n)], pw(d.base, d.m + d.n)),
      })
    case TAG.added: {
      const [inner, n] =
        d.form === 'power'
          ? [pw(d.base, d.m), d.n]
          : d.form === 'scaled'
            ? [pw(d.v, d.m), d.n]
            : d.form === 'two-power'
              ? [pw(d.x, d.m), d.n]
              : []
      if (!inner || n === undefined) return undefined
      return t.say('pow.laws.feedback.power-of-power-added', {
        p: said(t, E.pow(E.group(inner), n)),
        eq: row(
          t,
          E.pow(E.group(inner), n),
          Array.from({ length: n }, () => inner),
        ),
      })
    }
    case TAG.coefficient: {
      const c = d.form === 'scaled' || d.form === 'two-power' ? d.c : undefined
      if (c === undefined) return undefined
      return t.say('pow.laws.feedback.coefficient-not-raised', {
        c,
        eq: row(t, E.pow(E.num(c), d.n), E.num(ipow(c, d.n))),
      })
    }
    case TAG.sum: {
      if (d.form !== 'sum') return undefined
      const three = rat(3)
      const [x, y] = [ipow(3, d.m), ipow(3, d.n)]
      return t.say('pow.laws.feedback.sum-combined', {
        v: said(t, E.eq(E.v(d.v), E.num(three))),
        eq1: row(t, E.add(pw(3, d.m), pw(3, d.n)), E.add(E.num(x), E.num(y)), E.num(x + y)),
        eq2: row(t, pw(3, d.m + d.n), E.num(ipow(3, d.m + d.n))),
      })
    }
    default:
      return undefined
  }
}

export const powLawsGenerator = defineGenerator({
  id: 'pow.laws.basic',
  skill: 'pow.laws',
  levels: LEVELS,
  generate(level, rng): LawsData {
    for (let i = 0; i < 200; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length === 0) return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer: answerOf,
  bugs: bugsOf,
  render,
  explain,
  hints,
  feedback,
})
