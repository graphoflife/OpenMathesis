/**
 * Negative exponents (theory.md): stages 1–5 of `pow.negative` in section 3
 * as five levels, the bug rules of section 6, the staircase C and the
 * cancelling D of section 8. A missing exponent is a number field; a typed
 * notation only has a one-digit factor (no decimal point on the term keypad);
 * "without negative exponents" items use the core form check
 * `positiveExponents`.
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
import { distinctBugs, numberValue } from '../../src/lib.ts'
import { BOX, exponentOf, sciExpr, sciValue, shiftScene, significant } from '../pow-basics/ten.ts'
import { pw } from './generators.ts'
import { list, row, said } from './rows.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const ipow = (a: number, n: number): number => R.pow(rat(a), n).n
const TEN = rat(10)

/** A number in an exponent sum: −3 in brackets. */
const term = (k: number): Expr => (k < 0 ? E.group(E.num(k)) : E.num(k))
const expSum = (a: number, b: number): Expr => E.add(E.num(a), term(b))
const expDiff = (a: number, b: number): Expr => E.sub(E.num(a), term(b))
const expProd = (a: number, b: number): Expr => E.mul(E.num(a), term(b))

/** bᵏ for a base expression; b itself for k = 1. */
const powE = (b: Expr, k: number): Expr => (k === 1 ? b : E.pow(b, k))

// Data ---------------------------------------------------------------------------------

/** A number m · 10ⁿ in a comparison. */
export interface SciPair {
  readonly m: Rational
  readonly n: number
}

/**
 * Stage 1: value (bⁿ with n < 0 as a decimal or fraction), back (0.001 = 10^□).
 * Stage 2: to-exponent (0.00034 = 3.4 · 10^□), to-number, write (0.0003 typed
 * as 3 · 10⁻⁴). Stage 3: law-product, law-quotient, law-power with number
 * bases. Stage 4: letter-product, letter-power (one power), letter-quotient,
 * coef-quotient, rewrite (without negative exponents). Stage 5: sci-product,
 * sci-quotient, sci-normalise (missing exponent), sci-compare (choice).
 */
export type NegData =
  | { readonly form: 'value'; readonly base: number; readonly n: number }
  | { readonly form: 'back'; readonly base: number; readonly n: number }
  | { readonly form: 'to-exponent'; readonly m: Rational; readonly n: number }
  | { readonly form: 'to-number'; readonly m: Rational; readonly n: number }
  | { readonly form: 'write'; readonly m: Rational; readonly n: number }
  | { readonly form: 'law-product'; readonly base: number; readonly m: number; readonly n: number }
  | {
      readonly form: 'law-quotient'
      readonly base: number
      readonly m: number
      readonly n: number
      readonly bar: boolean
    }
  | { readonly form: 'law-power'; readonly base: number; readonly m: number; readonly n: number }
  | { readonly form: 'letter-product'; readonly v: string; readonly m: number; readonly n: number }
  | { readonly form: 'letter-power'; readonly v: string; readonly m: number; readonly n: number }
  | { readonly form: 'letter-quotient'; readonly v: string; readonly m: number; readonly n: number }
  | {
      readonly form: 'coef-quotient'
      readonly v: string
      readonly c1: number
      readonly m: number
      readonly c2: number
      readonly n: number
    }
  | { readonly form: 'rewrite'; readonly v: string; readonly n: number }
  | {
      readonly form: 'sci-product' | 'sci-quotient'
      readonly a: Rational
      readonly p: number
      readonly b: Rational
      readonly q: number
    }
  | { readonly form: 'sci-normalise'; readonly a: Rational; readonly p: number }
  | { readonly form: 'sci-compare'; readonly left: SciPair; readonly right: SciPair }

type Stage = 'meaning' | 'small' | 'laws' | 'letters' | 'calc'

interface NegLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly NegLevel[] = [
  {
    b: -0.9,
    stage: 'meaning',
    names: same(
      'Was eine negative Hochzahl heisst',
      'Ce que veut dire un exposant négatif',
      'Che cosa vuol dire un esponente negativo',
      'What a negative exponent means',
      'Tge ch’in exponent negativ vul dir',
    ),
  },
  {
    b: -0.3,
    stage: 'small',
    names: same(
      'Kleine Zahlen in wissenschaftlicher Schreibweise',
      'Petits nombres en notation scientifique',
      'Numeri piccoli in notazione scientifica',
      'Small numbers in scientific notation',
      'Pitschens dumbers en notaziun scientifica',
    ),
  },
  {
    b: 0.2,
    stage: 'laws',
    names: same(
      'Potenzgesetze mit negativen Hochzahlen',
      'Règles des puissances avec exposants négatifs',
      'Proprietà delle potenze con esponenti negativi',
      'Laws of powers with negative exponents',
      'Leschas da las potenzas cun exponents negativs',
    ),
  },
  {
    b: 0.7,
    stage: 'letters',
    names: same(
      'Negative Hochzahlen mit Variablen',
      'Exposants négatifs avec des lettres',
      'Esponenti negativi con le lettere',
      'Negative exponents with letters',
      'Exponents negativs cun variablas',
    ),
  },
  {
    b: 1.2,
    stage: 'calc',
    names: same(
      'Rechnen und Vergleichen in wissenschaftlicher Schreibweise',
      'Calculer et comparer en notation scientifique',
      'Calcolare e confrontare in notazione scientifica',
      'Calculating and comparing in scientific notation',
      'Quintar e cumparegliar en notaziun scientifica',
    ),
  },
]

const LETTERS = ['a', 'b', 'x', 'y', 'm', 'n'] as const
const okLetter = (v: string) => (LETTERS as readonly string[]).includes(v)

/** Largest n for bⁿ in stage 1: 10⁶, 2⁶ = 64, 3⁴ = 81, 5³ = 125. */
const MAX_N: Readonly<Record<number, number>> = { 10: 6, 2: 6, 3: 4, 5: 3 }

const isFactor = (m: Rational) => R.compare(m, R.ONE) >= 0 && R.compare(m, TEN) < 0

/** Normalised m · 10ᵏ of a factor product: 15 → 1.5 and one more. */
function normalise(x: Rational): { m: Rational; shift: number } {
  const shift = exponentOf(x)
  return { m: R.div(x, R.pow(TEN, shift)), shift }
}

const sciCalc = (d: Extract<NegData, { form: 'sci-product' | 'sci-quotient' }>) => {
  const raw = d.form === 'sci-product' ? R.mul(d.a, d.b) : R.div(d.a, d.b)
  const k = d.form === 'sci-product' ? d.p + d.q : d.p - d.q
  const { m, shift } = normalise(raw)
  return { raw, k, m, shift, exponent: k + shift }
}

function problems(d: NegData, level: NegLevel): string[] {
  const out: string[] = []
  const allowed: Readonly<Record<Stage, readonly NegData['form'][]>> = {
    meaning: ['value', 'back'],
    small: ['to-exponent', 'to-number', 'write'],
    laws: ['law-product', 'law-quotient', 'law-power'],
    letters: ['letter-product', 'letter-power', 'letter-quotient', 'coef-quotient', 'rewrite'],
    calc: ['sci-product', 'sci-quotient', 'sci-normalise', 'sci-compare'],
  }
  if (!allowed[level.stage].includes(d.form)) out.push(`form ${d.form} not at this level`)
  const range = (k: number, lo: number, hi: number, what: string) => {
    if (!Number.isInteger(k) || k < lo || k > hi) out.push(`${what} outside ${lo}–${hi}`)
  }
  const nonzero = (k: number, hi: number, what: string) => {
    if (!Number.isInteger(k) || k === 0 || Math.abs(k) > hi) out.push(`${what} not ±1–${hi}`)
  }
  const factorOk = (m: Rational, sig: number) => {
    if (!isFactor(m) || R.eq(m, R.ONE)) out.push('factor not between 1 and 10 (and not 1)')
    if (significant(m) > sig) out.push(`factor has more than ${sig} significant digits`)
  }
  switch (d.form) {
    case 'value':
    case 'back': {
      const hi = MAX_N[d.base]
      if (hi === undefined) out.push('base not 2, 3, 5 or 10')
      else range(d.n, d.form === 'back' && d.base !== 10 ? 2 : 1, hi, 'exponent')
      break
    }
    case 'to-exponent':
    case 'to-number':
      factorOk(d.m, 2)
      range(d.n, 2, 6, 'exponent')
      if (d.n + significant(d.m) - 1 > 6)
        out.push('digits beyond the millionths (place-value table)')
      break
    case 'write':
      factorOk(d.m, 1)
      range(d.n, 2, 6, 'exponent')
      break
    case 'law-product':
    case 'law-quotient': {
      if (![2, 3, 5, 10].includes(d.base)) out.push('base not 2, 3, 5 or 10')
      nonzero(d.m, 9, 'first exponent')
      nonzero(d.n, 9, 'second exponent')
      const k = d.form === 'law-product' ? d.m + d.n : d.m - d.n
      if (k === 0 || Math.abs(k) > 12) out.push('result exponent 0 or beyond ±12')
      const negative = d.m < 0 || d.n < 0
      if (d.form === 'law-product' && !negative) out.push('no negative exponent')
      // The sign-dropped bug b^(|m|+|n|) must stay a safe integer for the exact check.
      if (d.base ** (Math.abs(d.m) + Math.abs(d.n)) > Number.MAX_SAFE_INTEGER)
        out.push('bug value too large to check exactly')
      if (d.form === 'law-quotient' && !negative && d.m > d.n) out.push('no negative exponent')
      break
    }
    case 'law-power':
      if (![2, 3, 5, 10].includes(d.base)) out.push('base not 2, 3, 5 or 10')
      nonzero(d.m, 5, 'inner exponent')
      nonzero(d.n, 3, 'outer exponent')
      if (d.m > 0 && d.n > 0) out.push('no negative exponent')
      if (Math.abs(d.m) === 1 || Math.abs(d.n) === 1) out.push('exponent ±1 hides the law')
      if (Math.abs(d.m * d.n) > 12) out.push('result exponent beyond ±12')
      break
    case 'letter-product': {
      if (!okLetter(d.v)) out.push('letter not in the pool')
      nonzero(d.m, 9, 'first exponent')
      nonzero(d.n, 9, 'second exponent')
      if (d.m > 0 && d.n > 0) out.push('no negative exponent')
      const k = d.m + d.n
      if (k === 0 || Math.abs(k) > 12) out.push('result exponent 0 or beyond ±12')
      break
    }
    case 'letter-power':
      if (!okLetter(d.v)) out.push('letter not in the pool')
      range(d.m, -4, -1, 'inner exponent')
      range(d.n, 2, 3, 'outer exponent')
      break
    case 'letter-quotient':
      if (!okLetter(d.v)) out.push('letter not in the pool')
      range(d.m, 1, 8, 'first exponent')
      range(d.n, d.m + 1, 9, 'second exponent')
      break
    case 'coef-quotient':
      if (!okLetter(d.v)) out.push('letter not in the pool')
      range(d.c2, 2, 6, 'divisor')
      if (d.c1 % d.c2 !== 0 || d.c1 / d.c2 < 2 || d.c1 / d.c2 > 6)
        out.push('number quotient not 2–6')
      range(d.m, 1, 8, 'first exponent')
      range(d.n, d.m + 1, 9, 'second exponent')
      break
    case 'rewrite':
      if (!okLetter(d.v)) out.push('letter not in the pool')
      range(d.n, 2, 6, 'exponent')
      break
    case 'sci-product':
    case 'sci-quotient': {
      factorOk(d.a, 2)
      factorOk(d.b, 2)
      nonzero(d.p, 9, 'first exponent')
      nonzero(d.q, 9, 'second exponent')
      if (d.p > 0 && d.q > 0) out.push('no negative exponent')
      const c = sciCalc(d)
      if (R.decimalPlaces(c.raw) === undefined) out.push('quotient is not a terminating decimal')
      else if (significant(c.m) > 2) out.push('result factor has more than two significant digits')
      if (c.exponent === 0 || Math.abs(c.exponent) > 12) out.push('result exponent 0 or beyond ±12')
      break
    }
    case 'sci-normalise': {
      if (isFactor(d.a)) out.push('already in scientific notation')
      if (significant(d.a) > 2) out.push('more than two significant digits')
      range(d.p, -9, -2, 'exponent')
      const k = d.p + exponentOf(d.a)
      if (k === 0 || k > -1 || k < -12) out.push('result exponent not −1 to −12')
      break
    }
    case 'sci-compare':
      for (const x of [d.left, d.right]) {
        factorOk(x.m, 2)
        nonzero(x.n, 9, 'exponent')
      }
      if (d.left.n > 0 && d.right.n > 0) out.push('no negative exponent')
      break
  }
  return out
}

/** A factor 2…9.9 with one or two significant digits (the last not 0). */
function factor(rng: Rng, sig: number): Rational {
  if (sig === 1) return rat(rng.int(2, 9))
  const x = rng.int(11, 99)
  return rat(x % 10 === 0 ? x + 1 : x, 10)
}

const signed = (rng: Rng, lo: number, hi: number) => (rng.chance(0.5) ? -1 : 1) * rng.int(lo, hi)

function candidate(level: NegLevel, rng: Rng): NegData {
  switch (level.stage) {
    case 'meaning': {
      const base = rng.weighted([
        [10, 4],
        [2, 3],
        [3, 1],
        [5, 1.5],
      ] as const)
      const form = rng.chance(0.65) ? 'value' : 'back'
      return { form, base, n: rng.int(form === 'back' && base !== 10 ? 2 : 1, MAX_N[base]!) }
    }
    case 'small': {
      const form = rng.weighted([
        ['to-exponent', 3],
        ['to-number', 3],
        ['write', 1.5],
      ] as const)
      return { form, m: factor(rng, form === 'write' ? 1 : rng.int(1, 2)), n: rng.int(2, 6) }
    }
    case 'laws': {
      const base = rng.weighted([
        [10, 5],
        [2, 2],
        [3, 1],
        [5, 1],
      ] as const)
      const form = rng.weighted([
        ['law-product', 3],
        ['law-quotient', 3],
        ['law-power', 2],
      ] as const)
      if (form === 'law-power') return { form, base, m: signed(rng, 2, 5), n: signed(rng, 2, 3) }
      if (form === 'law-quotient' && rng.chance(0.3)) {
        const m = rng.int(1, 6)
        return { form, base, m, n: rng.int(m + 1, 9), bar: rng.chance(0.4) }
      }
      const m = signed(rng, 1, 9)
      const n = m > 0 ? -rng.int(1, 9) : signed(rng, 1, 9)
      return form === 'law-product'
        ? { form, base, m, n }
        : { form, base, m, n, bar: rng.chance(0.4) }
    }
    case 'letters': {
      const v = rng.pick(LETTERS)
      const form = rng.weighted([
        ['letter-product', 3],
        ['letter-power', 2],
        ['letter-quotient', 2.5],
        ['coef-quotient', 2],
        ['rewrite', 1.5],
      ] as const)
      switch (form) {
        case 'letter-product': {
          const m = signed(rng, 1, 7)
          return { form, v, m, n: m > 0 ? -rng.int(1, 7) : rng.int(2, 9) }
        }
        case 'letter-power':
          return { form, v, m: -rng.int(1, 4), n: rng.int(2, 3) }
        case 'letter-quotient': {
          const m = rng.int(1, 6)
          return { form, v, m, n: rng.int(m + 1, 9) }
        }
        case 'coef-quotient': {
          const c2 = rng.int(2, 6)
          const m = rng.int(1, 6)
          return { form, v, c1: c2 * rng.int(2, 6), m, c2, n: rng.int(m + 1, 9) }
        }
        case 'rewrite':
          return { form, v, n: rng.int(2, 6) }
      }
      break
    }
    case 'calc': {
      const form = rng.weighted([
        ['sci-product', 3],
        ['sci-quotient', 2.5],
        ['sci-normalise', 2],
        ['sci-compare', 2],
      ] as const)
      switch (form) {
        case 'sci-product':
        case 'sci-quotient': {
          const p = signed(rng, 2, 8)
          const q = p > 0 ? -rng.int(2, 8) : signed(rng, 2, 8)
          return { form, a: factor(rng, rng.int(1, 2)), p, b: rat(rng.int(2, 9)), q }
        }
        case 'sci-normalise': {
          const a = rng.chance(0.65)
            ? rat(rng.int(11, 99) * (rng.chance(0.3) ? 10 : 1))
            : rat(rng.int(1, 9), rng.chance(0.7) ? 10 : 100)
          return { form, a, p: -rng.int(2, 8) }
        }
        case 'sci-compare': {
          const n = -rng.int(2, 8)
          const other = rng.chance(0.2) ? n : n + (rng.chance(0.5) ? 1 : -1) * rng.int(1, 2)
          // Mostly the larger exponent gets the smaller factor (section 6).
          const big = factor(rng, rng.int(1, 2))
          const small = factor(rng, 1)
          const [mn, mo] =
            other > n ? (R.compare(big, small) > 0 ? [big, small] : [small, big]) : [small, big]
          const left = { m: mn, n }
          const right = { m: mo, n: other === 0 ? -1 : other }
          return rng.chance(0.5) ? { form, left, right } : { form, left: right, right: left }
        }
      }
    }
  }
  return FALLBACK[level.stage]
}

const FALLBACK: Readonly<Record<Stage, NegData>> = {
  meaning: { form: 'value', base: 10, n: 3 },
  small: { form: 'to-exponent', m: rat(34, 10), n: 4 },
  laws: { form: 'law-product', base: 10, m: 5, n: -3 },
  letters: { form: 'letter-quotient', v: 'a', m: 2, n: 5 },
  calc: { form: 'sci-product', a: rat(3), p: -4, b: rat(5), q: 6 },
}

// Values and expressions ------------------------------------------------------------------

/** The decimal number of m · 10⁻ⁿ. */
const smallValue = (m: Rational, n: number): Rational => sciValue(m, -n)

const lawResult = (d: Extract<NegData, { form: `law-${string}` }>): number =>
  d.form === 'law-product' ? d.m + d.n : d.form === 'law-quotient' ? d.m - d.n : d.m * d.n

const quotientExpr = (num: Expr, den: Expr, bar: boolean): Expr =>
  bar ? E.frac(num, den) : E.divide(num, den)

function givenExpr(d: NegData): Expr | readonly Expr[] {
  switch (d.form) {
    case 'value':
    case 'rewrite':
      return d.form === 'value' ? pw(d.base, -d.n) : pw(d.v, -d.n)
    case 'law-product':
      return [pw(d.base, d.m), pw(d.base, d.n)]
    case 'law-quotient':
      return quotientExpr(pw(d.base, d.m), pw(d.base, d.n), d.bar)
    case 'law-power':
      return E.pow(E.group(pw(d.base, d.m)), d.n)
    case 'letter-product':
      return [pw(d.v, d.m), pw(d.v, d.n)]
    case 'letter-power':
      return E.pow(E.group(pw(d.v, d.m)), d.n)
    case 'letter-quotient':
      return E.divide(pw(d.v, d.m), pw(d.v, d.n))
    case 'coef-quotient':
      return E.divide(E.mul(E.num(d.c1), pw(d.v, d.m)), E.group(E.mul(E.num(d.c2), pw(d.v, d.n))))
    case 'sci-product':
      return [E.group(sciExpr(d.a, d.p)), E.group(sciExpr(d.b, d.q))]
    case 'sci-quotient':
      return E.divide(E.group(sciExpr(d.a, d.p)), E.group(sciExpr(d.b, d.q)))
    case 'sci-normalise':
      return sciExpr(d.a, d.p)
    default:
      return E.num(0)
  }
}

/** Without negative exponents: k / vʲ. */
const overPower = (k: number, v: string, j: number): Expr => E.frac(E.num(k), pw(v, j))

function answerOf(d: NegData): AnswerSpec {
  switch (d.form) {
    case 'value':
      return d.base === 10
        ? { kind: 'number', value: R.pow(TEN, -d.n) }
        : { kind: 'fraction', value: rat(1, ipow(d.base, d.n)) }
    case 'back':
      return { kind: 'number', value: rat(-d.n) }
    case 'to-exponent':
      return { kind: 'number', value: rat(-d.n) }
    case 'to-number':
      return { kind: 'number', value: smallValue(d.m, d.n) }
    case 'write':
      return { kind: 'expression', value: sciExpr(d.m, -d.n), scientific: true }
    case 'law-product':
    case 'law-quotient':
    case 'law-power':
      return { kind: 'expression', value: pw(d.base, lawResult(d)), onePower: true }
    case 'letter-product':
      return { kind: 'expression', value: pw(d.v, d.m + d.n), onePower: true }
    case 'letter-power':
      return { kind: 'expression', value: pw(d.v, d.m * d.n), onePower: true }
    case 'letter-quotient':
      return {
        kind: 'expression',
        value: overPower(1, d.v, d.n - d.m),
        onePower: true,
        positiveExponents: true,
      }
    case 'coef-quotient':
      return {
        kind: 'expression',
        value: overPower(d.c1 / d.c2, d.v, d.n - d.m),
        onePower: true,
        positiveExponents: true,
      }
    case 'rewrite':
      return {
        kind: 'expression',
        value: overPower(1, d.v, d.n),
        onePower: true,
        positiveExponents: true,
      }
    case 'sci-product':
    case 'sci-quotient':
      return { kind: 'number', value: rat(sciCalc(d).exponent) }
    case 'sci-normalise':
      return { kind: 'number', value: rat(d.p + exponentOf(d.a)) }
    case 'sci-compare':
      return { kind: 'choice', count: 3, correct: relationIndex(d.left, d.right) }
  }
}

const pairValue = (x: SciPair): Rational => sciValue(x.m, x.n)
const relationIndex = (l: SciPair, r: SciPair): number => R.compare(pairValue(l), pairValue(r)) + 1
const RELATIONS = ['<', '=', '>'] as const
const RELATION_WORDS = { '<': 'less', '=': 'equal', '>': 'greater' } as const

function lettersOf(d: NegData): string[] {
  return 'v' in d ? [d.v] : []
}

// Bugs (theory.md section 6) ------------------------------------------------------------

const TAG = {
  negative: 'pow.negative.negative-value',
  sign: 'pow.negative.sign-dropped',
  zeros: 'pow.negative.zeros-counted',
  smaller: 'pow.negative.smaller-from-larger',
  wrongWay: 'pow.sci.exponent-wrong-way',
  byFactor: 'pow.sci.compare-by-factor',
} as const

const exprBug = (tag: string, value: Expr): BugDef => ({
  tag,
  answer: { kind: 'expression', value },
})
const numBug = (tag: string, value: Rational | number): BugDef => ({
  tag,
  answer: numberValue(typeof value === 'number' ? rat(value) : value),
})

function bugsOf(d: NegData): BugDef[] {
  const out: (BugDef | undefined)[] = []
  switch (d.form) {
    case 'value': {
      const minus = rat(-ipow(d.base, d.n))
      out.push(
        d.base === 10
          ? numBug(TAG.negative, minus)
          : { tag: TAG.negative, answer: { kind: 'fraction', value: minus } },
      )
      break
    }
    case 'back':
      out.push(numBug(TAG.sign, d.n))
      if (d.base === 10 && d.n >= 2) out.push(numBug(TAG.zeros, -(d.n - 1)))
      break
    case 'to-exponent':
      out.push(numBug(TAG.sign, d.n))
      out.push(numBug(TAG.zeros, -(d.n - 1)))
      break
    case 'to-number':
      out.push(numBug(TAG.sign, sciValue(d.m, d.n)))
      out.push(numBug(TAG.zeros, smallValue(d.m, d.n + 1)))
      break
    case 'write':
      out.push(exprBug(TAG.sign, sciExpr(d.m, d.n)))
      out.push(exprBug(TAG.zeros, sciExpr(d.m, -(d.n - 1))))
      break
    case 'law-product':
      out.push(exprBug(TAG.sign, pw(d.base, Math.abs(d.m) + Math.abs(d.n))))
      break
    case 'law-quotient':
      if (d.m < 0 || d.n < 0) out.push(exprBug(TAG.sign, pw(d.base, Math.abs(d.m) - Math.abs(d.n))))
      else if (d.m < d.n) out.push(exprBug(TAG.smaller, pw(d.base, d.n - d.m)))
      break
    case 'law-power':
      out.push(exprBug(TAG.sign, pw(d.base, Math.abs(d.m * d.n))))
      break
    case 'letter-product':
      out.push(exprBug(TAG.sign, pw(d.v, Math.abs(d.m) + Math.abs(d.n))))
      break
    case 'letter-power':
      out.push(exprBug(TAG.sign, pw(d.v, Math.abs(d.m * d.n))))
      break
    case 'letter-quotient':
      out.push(exprBug(TAG.smaller, pw(d.v, d.n - d.m)))
      break
    case 'coef-quotient': {
      const k = d.c1 / d.c2
      out.push(exprBug(TAG.smaller, E.mul(E.num(k), pw(d.v, d.n - d.m))))
      break
    }
    case 'rewrite':
      out.push(exprBug(TAG.negative, E.neg(pw(d.v, d.n))))
      break
    case 'sci-product':
    case 'sci-quotient': {
      const c = sciCalc(d)
      const k =
        d.form === 'sci-product' ? Math.abs(d.p) + Math.abs(d.q) : Math.abs(d.p) - Math.abs(d.q)
      out.push(numBug(TAG.sign, k + c.shift))
      break
    }
    case 'sci-normalise':
      out.push(numBug(TAG.wrongWay, d.p - exponentOf(d.a)))
      break
    case 'sci-compare': {
      const { left: l, right: r } = d
      if (l.n !== r.n) {
        out.push({
          tag: TAG.byFactor,
          answer: { kind: 'choice', index: R.compare(l.m, r.m) + 1 },
        })
        const abs = (x: SciPair) => sciValue(x.m, Math.abs(x.n))
        out.push({
          tag: TAG.sign,
          answer: { kind: 'choice', index: R.compare(abs(l), abs(r)) + 1 },
        })
      }
      break
    }
  }
  return distinctBugs(correctValue(d), out)
}

function correctValue(d: NegData): AnswerValue {
  const spec = answerOf(d)
  switch (spec.kind) {
    case 'number':
      return { kind: 'number', value: spec.value }
    case 'fraction':
      return { kind: 'fraction', value: spec.value }
    case 'expression':
      return { kind: 'expression', value: spec.value }
    case 'choice':
      return { kind: 'choice', index: spec.correct }
    default:
      throw new Error('unexpected answer kind')
  }
}

// Texts ---------------------------------------------------------------------------------

const DECIMAL = { kind: 'number', keypad: 'decimal' } as const
const SIGNED = { kind: 'number', keypad: 'signed' } as const

function render(d: NegData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'value':
      return {
        ...t.say(d.base === 10 ? 'pow.negative.prompt.decimal' : 'pow.negative.prompt.fraction', {
          expr: said(t, pw(d.base, -d.n)),
        }),
        input: d.base === 10 ? DECIMAL : { kind: 'fraction' },
      }
    case 'back': {
      const left =
        d.base === 10 ? E.num(R.pow(TEN, -d.n)) : E.frac(E.num(1), E.num(ipow(d.base, d.n)))
      return {
        ...t.say('pow.negative.prompt.exponent', { eq: row(t, left, pw(d.base, BOX)) }),
        input: SIGNED,
      }
    }
    case 'to-exponent':
      return {
        ...t.say('pow.negative.prompt.exponent', {
          eq: row(t, E.num(smallValue(d.m, d.n)), sciExpr(d.m, BOX)),
        }),
        input: SIGNED,
      }
    case 'to-number':
      return {
        ...t.say('pow.negative.prompt.decimal', { expr: said(t, sciExpr(d.m, -d.n)) }),
        input: DECIMAL,
      }
    case 'write':
      return {
        ...t.say('pow.negative.prompt.write', { x: smallValue(d.m, d.n) }),
        input: { kind: 'expression', variables: [] },
      }
    case 'law-product':
    case 'law-quotient':
    case 'law-power':
    case 'letter-product':
    case 'letter-power':
      return {
        ...t.say('pow.negative.prompt.power', { expr: row(t, givenExpr(d)) }),
        input: { kind: 'expression', variables: lettersOf(d) },
      }
    case 'letter-quotient':
    case 'coef-quotient':
    case 'rewrite':
      return {
        ...t.say('pow.negative.prompt.positive', { expr: row(t, givenExpr(d)) }),
        input: { kind: 'expression', variables: lettersOf(d) },
      }
    case 'sci-product':
    case 'sci-quotient': {
      const c = sciCalc(d)
      return {
        ...t.say('pow.negative.prompt.exponent', {
          eq: row(t, givenExpr(d), sciExpr(c.m, BOX)),
        }),
        input: SIGNED,
      }
    }
    case 'sci-normalise': {
      const { m } = normalise(d.a)
      return {
        ...t.say('pow.negative.prompt.normalise', {
          eq: row(t, sciExpr(d.a, d.p), sciExpr(m, BOX)),
        }),
        input: SIGNED,
      }
    }
    case 'sci-compare':
      return {
        ...t.say('pow.sci.prompt.compare', {
          pair: {
            text: `$${t.latex(sciExpr(d.left.m, d.left.n))} \\quad \\square \\quad ${t.latex(sciExpr(d.right.m, d.right.n))}$`,
            spoken: `${said(t, sciExpr(d.left.m, d.left.n)).spoken}, ${said(t, sciExpr(d.right.m, d.right.n)).spoken}`,
          },
        }),
        input: { kind: 'choice', options: RELATIONS.map((r) => `$${r}$`) },
      }
  }
}

/** bᵏ for k = 2 down to −n: the staircase of section 8 C. */
function stairs(t: Toolkit, base: number, n: number): Said {
  const ks = Array.from({ length: Math.min(n, 3) + 3 }, (_, i) => 2 - i)
  return list(
    t,
    ks.map((k) =>
      row(t, E.pow(E.num(base), k), k >= 0 ? E.num(ipow(base, k)) : stairValue(base, -k)),
    ),
  )
}

/** 10⁻² = 0.01; 2⁻² = 1/4. */
const stairValue = (base: number, n: number): Expr =>
  base === 10 ? E.num(R.pow(TEN, -n)) : E.frac(E.num(1), E.num(ipow(base, n)))

function explainMeaning(d: Extract<NegData, { form: 'value' | 'back' }>, t: Toolkit): Step[] {
  const power = pw(d.base, -d.n)
  const recip = E.frac(E.num(1), pw(d.base, d.n))
  const frac = E.frac(E.num(1), E.num(ipow(d.base, d.n)))
  const value = stairValue(d.base, d.n)
  if (d.form === 'value') {
    return [
      t.say('pow.negative.step.stairs', { list: stairs(t, d.base, d.n), a: d.base }),
      t.say('pow.negative.step.reciprocal', {
        eq:
          d.n === 1
            ? row(t, power, value)
            : d.base === 10
              ? row(t, power, recip, frac, value)
              : row(t, power, recip, frac),
      }),
      t.say('common.result', { result: row(t, power, value) }),
    ]
  }
  return [
    t.say('pow.negative.step.as-fraction', {
      eq: d.base === 10 ? row(t, value, frac, recip) : row(t, frac, recip),
    }),
    t.say('pow.negative.step.reciprocal-back', { eq: row(t, recip, power) }),
    t.say('common.result', { result: row(t, d.base === 10 ? value : frac, power) }),
  ]
}

function explainSmall(
  d: Extract<NegData, { form: 'to-exponent' | 'to-number' | 'write' }>,
  t: Toolkit,
): Step[] {
  const x = smallValue(d.m, d.n)
  const notation = sciExpr(d.m, -d.n)
  if (d.form === 'to-number') {
    return [
      {
        ...t.say('pow.negative.step.shift', {
          p: said(t, E.pow(E.num(10), -d.n)),
          m: d.m,
          n: d.n,
        }),
        scene: shiftScene(d.m, x),
        uses: 'dec.pow10',
      },
      t.say('pow.negative.step.fill'),
      t.say('common.result', { result: row(t, notation, E.num(x)) }),
    ]
  }
  return [
    t.say('pow.sci.step.point', { m: d.m }),
    {
      ...t.say('pow.negative.step.jumps', { x, m: d.m, n: d.n, k: -d.n }),
      scene: shiftScene(d.m, x),
    },
    t.say('common.result', { result: row(t, E.num(x), notation) }),
  ]
}

/** Laws with negative exponents: one row with the exponent calculation. */
function lawStep(
  t: Toolkit,
  key: string,
  given: Expr | readonly Expr[],
  exp: Expr,
  result: Expr,
): Step {
  const base = result.t === 'pow' ? result.base : result
  return t.say(key, { eq: row(t, given, E.pow(base, exp), result) })
}

function explainLaw(d: NegData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'law-product':
    case 'letter-product': {
      const b = d.form === 'law-product' ? d.base : d.v
      const result = pw(b, d.m + d.n)
      const given = givenExpr(d)
      return [
        t.say('pow.negative.step.product', {
          eq: row(t, given, E.pow(pw(b, 1), expSum(d.m, d.n)), result),
        }),
        ...(d.m + d.n < 0 && typeof b === 'number'
          ? [t.say('pow.negative.step.check-small', { r: said(t, result) })]
          : []),
        t.say('common.result', { result: row(t, given, result) }),
      ]
    }
    case 'law-quotient': {
      const k = d.m - d.n
      const result = pw(d.base, k)
      const given = givenExpr(d)
      return [
        t.say('pow.negative.step.quotient', {
          eq: row(t, given, E.pow(E.num(d.base), expDiff(d.m, d.n)), result),
        }),
        ...(k < 0 ? [t.say('pow.negative.step.check-small', { r: said(t, result) })] : []),
        t.say('common.result', { result: row(t, given, result) }),
      ]
    }
    case 'law-power':
    case 'letter-power': {
      const b = d.form === 'law-power' ? d.base : d.v
      const result = pw(b, d.m * d.n)
      const given = givenExpr(d)
      return [
        lawStep(t, 'pow.negative.step.power', given, expProd(d.m, d.n), result),
        t.say('common.result', { result: row(t, given, result) }),
      ]
    }
    default:
      return []
  }
}

function explainLetters(d: NegData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'letter-quotient': {
      const r = d.n - d.m
      const given = givenExpr(d) as Expr
      const answer = overPower(1, d.v, r)
      return [
        t.say('pow.negative.step.cancel', {
          eq: row(t, given, E.frac(writtenOut(d.v, d.m), writtenOut(d.v, d.n)), answer),
          r,
          v: said(t, E.v(d.v)),
        }),
        t.say('pow.negative.step.law-agrees', {
          eq: row(t, E.pow(E.v(d.v), expDiff(d.m, d.n)), pw(d.v, -r), answer),
        }),
        t.say('common.result', { result: row(t, given, answer) }),
      ]
    }
    case 'coef-quotient': {
      const r = d.n - d.m
      const k = d.c1 / d.c2
      const given = givenExpr(d) as Expr
      const answer = overPower(k, d.v, r)
      return [
        t.say('pow.negative.step.sort-div', {
          nums: row(t, E.divide(E.num(d.c1), E.num(d.c2)), E.num(k)),
          pows: row(t, E.divide(pw(d.v, d.m), pw(d.v, d.n)), overPower(1, d.v, r)),
        }),
        t.say('common.result', { result: row(t, given, answer) }),
      ]
    }
    case 'rewrite': {
      const given = pw(d.v, -d.n)
      const answer = overPower(1, d.v, d.n)
      return [
        t.say('pow.negative.step.reciprocal', { eq: row(t, given, answer) }),
        t.say('common.result', { result: row(t, given, answer) }),
      ]
    }
    default:
      return explainLaw(d, t)
  }
}

/** a · a · … · a (k factors). */
const writtenOut = (v: string, k: number): Expr =>
  k === 1 ? E.v(v) : E.mul(...Array.from({ length: k }, () => E.v(v)))

function explainCalc(d: NegData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'sci-product':
    case 'sci-quotient': {
      const c = sciCalc(d)
      const given = givenExpr(d)
      const exp = d.form === 'sci-product' ? expSum(d.p, d.q) : expDiff(d.p, d.q)
      const numbers =
        d.form === 'sci-product' ? E.mul(E.num(d.a), E.num(d.b)) : E.divide(E.num(d.a), E.num(d.b))
      const steps: Step[] = [
        t.say(
          d.form === 'sci-product'
            ? 'pow.negative.step.sci-product'
            : 'pow.negative.step.sci-quotient',
          {
            eq: row(t, given, E.mul(E.group(numbers), E.pow(E.num(10), exp)), sciExpr(c.raw, c.k)),
          },
        ),
      ]
      if (c.shift !== 0)
        steps.push(
          t.say('pow.negative.step.sci-normalise', {
            a: c.raw,
            eq: row(t, sciExpr(c.raw, c.k), sciExpr(c.m, c.exponent)),
          }),
        )
      steps.push(t.say('common.result', { result: row(t, given, sciExpr(c.m, c.exponent)) }))
      return steps
    }
    case 'sci-normalise': {
      const { m, shift } = normalise(d.a)
      const k = d.p + shift
      return [
        t.say('pow.sci.step.split', { eq: row(t, E.num(d.a), sciExpr(m, shift)) }),
        t.say('pow.negative.step.sci-add', {
          eq: row(
            t,
            [E.num(m), E.pow(E.num(10), shift), E.pow(E.num(10), d.p)],
            E.mul(E.num(m), E.pow(E.num(10), expSum(shift, d.p))),
            sciExpr(m, k),
          ),
        }),
        t.say('common.result', { result: row(t, sciExpr(d.a, d.p), sciExpr(m, k)) }),
      ]
    }
    case 'sci-compare': {
      const { left: l, right: r } = d
      const rel = RELATIONS[relationIndex(l, r)]!
      const ls = said(t, sciExpr(l.m, l.n))
      const rs = said(t, sciExpr(r.m, r.n))
      return [
        l.n === r.n
          ? t.say('pow.sci.step.same-rung', { n: l.n, a: l.m, b: r.m })
          : t.say('pow.sci.step.rung', { a: l.n, b: r.n }),
        ...(l.n !== r.n
          ? [t.say('pow.negative.step.larger-exponent', { a: Math.max(l.n, r.n) })]
          : []),
        t.say('pow.sci.step.relation', {
          pair: {
            text: `$${t.latex(sciExpr(l.m, l.n))} ${rel} ${t.latex(sciExpr(r.m, r.n))}$`,
            spoken: `${ls.spoken}, ${t.msg(`pow.sci.word.${RELATION_WORDS[rel]}`)}, ${rs.spoken}`,
          },
        }),
      ]
    }
    default:
      return []
  }
}

function explain(d: NegData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'value':
    case 'back':
      return explainMeaning(d, t)
    case 'to-exponent':
    case 'to-number':
    case 'write':
      return explainSmall(d, t)
    case 'sci-product':
    case 'sci-quotient':
    case 'sci-normalise':
    case 'sci-compare':
      return explainCalc(d, t)
    default:
      return explainLetters(d, t)
  }
}

function hints(d: NegData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'value':
      return [
        t.say('pow.negative.hint.stairs', { a: d.base }),
        t.say('pow.negative.hint.reciprocal'),
      ]
    case 'back':
      return [t.say('pow.negative.hint.as-power'), t.say('pow.negative.hint.reciprocal')]
    case 'to-exponent':
    case 'write':
      return [t.say('pow.sci.hint.point'), t.say('pow.negative.hint.jumps')]
    case 'to-number':
      return [
        t.say('pow.negative.hint.table', { p: said(t, E.pow(E.num(10), -1)) }),
        t.say('pow.negative.hint.smaller'),
      ]
    case 'law-product':
    case 'letter-product':
      return [t.say('pow.negative.hint.law-product'), t.say('pow.negative.hint.signs')]
    case 'law-quotient':
      return [t.say('pow.negative.hint.law-quotient'), t.say('pow.negative.hint.signs')]
    case 'law-power':
    case 'letter-power':
      return [t.say('pow.negative.hint.law-power'), t.say('pow.negative.hint.signs')]
    case 'letter-quotient':
    case 'coef-quotient':
      return [t.say('pow.negative.hint.cancel'), t.say('pow.negative.hint.below')]
    case 'rewrite':
      return [t.say('pow.negative.hint.reciprocal'), t.say('pow.negative.hint.below')]
    case 'sci-product':
      return [t.say('pow.negative.hint.sci-product'), t.say('pow.negative.hint.normalise')]
    case 'sci-quotient':
      return [t.say('pow.negative.hint.sci-quotient'), t.say('pow.negative.hint.normalise')]
    case 'sci-normalise':
      return [
        t.say('pow.sci.hint.split', { a: d.a, b: normalise(d.a).m }),
        t.say('pow.negative.hint.law-product'),
      ]
    case 'sci-compare':
      return [t.say('pow.sci.hint.rung'), t.say('pow.negative.hint.larger-exponent')]
  }
}

function feedback(tag: string, d: NegData, t: Toolkit): Said | undefined {
  switch (tag) {
    case TAG.negative: {
      const [b, n] =
        d.form === 'value' ? [pw(d.base, 1), d.n] : d.form === 'rewrite' ? [E.v(d.v), d.n] : []
      if (!b || n === undefined) return undefined
      return t.say('pow.negative.feedback.negative-value', {
        eq: row(t, E.pow(b, -n), E.frac(E.num(1), powE(b, n))),
      })
    }
    case TAG.sign:
      switch (d.form) {
        case 'back':
        case 'to-exponent':
        case 'to-number':
        case 'write':
          return t.say('pow.negative.feedback.sign-dropped-number', {
            x: d.form === 'back' ? R.pow(rat(d.base), -d.n) : smallValue(d.m, d.n),
          })
        case 'sci-compare':
          return t.say('pow.negative.feedback.sign-dropped-compare', {
            a: Math.max(d.left.n, d.right.n),
            b: Math.min(d.left.n, d.right.n),
          })
        default:
          return t.say('pow.negative.feedback.sign-dropped')
      }
    case TAG.zeros: {
      if (d.form === 'back')
        return t.say('pow.negative.feedback.zeros-counted', { x: R.pow(TEN, -d.n), m: 1, n: d.n })
      if (d.form !== 'to-exponent' && d.form !== 'to-number' && d.form !== 'write') return undefined
      return t.say('pow.negative.feedback.zeros-counted', {
        x: smallValue(d.m, d.n),
        m: d.m,
        n: d.n,
      })
    }
    case TAG.smaller: {
      const [v, m, n] =
        d.form === 'letter-quotient' || d.form === 'coef-quotient'
          ? [E.v(d.v), d.m, d.n]
          : d.form === 'law-quotient'
            ? [E.num(d.base), d.m, d.n]
            : []
      if (!v || m === undefined || n === undefined) return undefined
      return t.say('pow.negative.feedback.smaller-from-larger', {
        eq: row(t, E.divide(powE(v, m), powE(v, n)), E.pow(v, expDiff(m, n)), powE(v, m - n)),
      })
    }
    case TAG.wrongWay:
      if (d.form !== 'sci-normalise') return undefined
      return t.say('pow.sci.feedback.wrong-way', {
        x: sciValue(d.a, d.p),
        side: R.compare(d.a, TEN) >= 0 ? 'big' : 'small',
      })
    case TAG.byFactor:
      return t.say('pow.sci.feedback.compare-by-factor')
    default:
      return undefined
  }
}

export const powNegativeGenerator = defineGenerator({
  id: 'pow.negative.basic',
  skill: 'pow.negative',
  levels: LEVELS,
  generate(level, rng): NegData {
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
