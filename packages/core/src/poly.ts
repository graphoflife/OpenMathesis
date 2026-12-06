/**
 * Polynomial normal form and equivalence of expressions.
 *
 * Every expression of school algebra up to year 9 without variables in a
 * denominator is a polynomial with rational coefficients. Two such expressions
 * are equivalent exactly when their normal forms are equal, so this check is a
 * proof, not a guess. Anything else (variables in a denominator, fractional
 * exponents) falls back to exact evaluation at fixed rational points
 * (PLAN.md 7.4: "never a bare symbolic verdict").
 */
import type { Equation, Expr, FnName } from './expr.ts'
import { variablesOf } from './expr.ts'
import * as R from './rational.ts'
import { gcd, type Rational } from './rational.ts'

/** Monomial key such as "", "x", "x^2", "x*y^3" (variables sorted). */
export type Poly = ReadonlyMap<string, Rational>

const MAX_DEGREE = 32

function monomialKey(powers: ReadonlyMap<string, number>): string {
  return [...powers.entries()]
    .filter(([, p]) => p !== 0)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([name, p]) => (p === 1 ? name : `${name}^${p}`))
    .join('*')
}

function parseKey(key: string): Map<string, number> {
  const powers = new Map<string, number>()
  if (key === '') return powers
  for (const part of key.split('*')) {
    const [name, p] = part.split('^')
    powers.set(name!, p === undefined ? 1 : Number(p))
  }
  return powers
}

function constant(value: Rational): Poly {
  return value.n === 0 ? new Map() : new Map([['', value]])
}

function polyAdd(a: Poly, b: Poly): Poly {
  const out = new Map(a)
  for (const [key, c] of b) {
    const sum = R.add(out.get(key) ?? R.ZERO, c)
    if (sum.n === 0) out.delete(key)
    else out.set(key, sum)
  }
  return out
}

function polyScale(a: Poly, k: Rational): Poly {
  if (k.n === 0) return new Map()
  return new Map([...a].map(([key, c]) => [key, R.mul(c, k)]))
}

function polyMul(a: Poly, b: Poly): Poly {
  let out: Poly = new Map()
  for (const [ka, ca] of a) {
    for (const [kb, cb] of b) {
      const powers = parseKey(ka)
      for (const [name, p] of parseKey(kb)) {
        const total = (powers.get(name) ?? 0) + p
        if (total > MAX_DEGREE) throw new RangeError('degree too high')
        powers.set(name, total)
      }
      out = polyAdd(out, new Map([[monomialKey(powers), R.mul(ca, cb)]]))
    }
  }
  return out
}

/** The constant value if the polynomial has no variables. */
export function polyConstant(p: Poly): Rational | undefined {
  if (p.size === 0) return R.ZERO
  if (p.size === 1 && p.has('')) return p.get('')
  return undefined
}

/** Normal form, or undefined if the expression is not a polynomial. */
export function toPoly(e: Expr): Poly | undefined {
  try {
    return polyOf(e)
  } catch (error) {
    if (error instanceof NotPolynomial || error instanceof RangeError) return undefined
    throw error
  }
}

class NotPolynomial extends Error {}

function polyOf(e: Expr): Poly {
  switch (e.t) {
    case 'num':
      return constant(e.v)
    case 'var':
      return new Map([[e.name, R.ONE]])
    case 'group':
      return polyOf(e.arg)
    case 'mixed':
      return constant(R.add(R.rat(e.whole), R.rat(e.n, e.d)))
    case 'neg':
      return polyScale(polyOf(e.arg), R.rat(-1))
    case 'add':
      return e.args.reduce<Poly>((acc, arg) => polyAdd(acc, polyOf(arg)), new Map())
    case 'mul':
      return e.args.reduce<Poly>((acc, arg) => polyMul(acc, polyOf(arg)), constant(R.ONE))
    case 'div': {
      const den = polyConstant(polyOf(e.den))
      if (den === undefined) throw new NotPolynomial()
      if (den.n === 0) throw new RangeError('division by 0')
      return polyScale(polyOf(e.num), R.inv(den))
    }
    case 'pow': {
      const exp = polyConstant(polyOf(e.exp))
      if (exp === undefined || !R.isInteger(exp)) throw new NotPolynomial()
      const base = polyOf(e.base)
      const baseConst = polyConstant(base)
      if (baseConst !== undefined) {
        if (baseConst.n === 0 && exp.n < 0) throw new RangeError('division by 0')
        return constant(R.pow(baseConst, exp.n))
      }
      if (exp.n < 0) throw new NotPolynomial()
      if (exp.n > MAX_DEGREE) throw new RangeError('degree too high')
      let out: Poly = constant(R.ONE)
      for (let i = 0; i < exp.n; i++) out = polyMul(out, base)
      return out
    }
    case 'fn':
    case 'const':
      throw new NotPolynomial()
  }
}

export function polyEquals(a: Poly, b: Poly): boolean {
  if (a.size !== b.size) return false
  for (const [key, c] of a) {
    const other = b.get(key)
    if (!other || !R.eq(c, other)) return false
  }
  return true
}

/** Exact value of an expression with the given variable values (throws on division by 0). */
export function evaluate(e: Expr, values: Readonly<Record<string, Rational>> = {}): Rational {
  switch (e.t) {
    case 'num':
      return e.v
    case 'var': {
      const value = values[e.name]
      if (!value) throw new RangeError(`no value for ${e.name}`)
      return value
    }
    case 'group':
      return evaluate(e.arg, values)
    case 'mixed':
      return R.add(R.rat(e.whole), R.rat(e.n, e.d))
    case 'neg':
      return R.neg(evaluate(e.arg, values))
    case 'add':
      return e.args.reduce((acc, arg) => R.add(acc, evaluate(arg, values)), R.ZERO)
    case 'mul':
      return e.args.reduce((acc, arg) => R.mul(acc, evaluate(arg, values)), R.ONE)
    case 'div':
      return R.div(evaluate(e.num, values), evaluate(e.den, values))
    case 'pow': {
      const exp = evaluate(e.exp, values)
      if (!R.isInteger(exp)) throw new RangeError('non-integer exponent')
      return R.pow(evaluate(e.base, values), exp.n)
    }
    case 'fn':
    case 'const':
      throw new RangeError('not a rational value')
  }
}

/** Fixed evaluation points for the fallback check: small, distinct, unlikely roots. */
const SAMPLE_VALUES: readonly Rational[] = [
  R.rat(7, 3),
  R.rat(-5, 4),
  R.rat(11, 7),
  R.rat(3, 11),
  R.rat(-13, 5),
  R.rat(17, 6),
  R.rat(2, 13),
  R.rat(-19, 9),
]

/**
 * True if `a` and `b` are equal for all values of their variables. Polynomials
 * are compared exactly; other rational expressions at eight rational points per
 * variable set (points where either side is undefined are skipped; at least
 * five must remain). Expressions with functions, π, e or non-integer exponents
 * are compared in floating point at the same points (`equivalentNumerically`).
 */
export function equivalent(a: Expr, b: Expr): boolean {
  const pa = toPoly(a)
  const pb = toPoly(b)
  if (pa && pb) return polyEquals(pa, pb)
  if (!isRationalExpr(a) || !isRationalExpr(b)) return equivalentNumerically(a, b)
  const names = [...new Set([...variablesOf(a), ...variablesOf(b)])]
  let checked = 0
  for (let i = 0; i < SAMPLE_VALUES.length; i++) {
    const values = samplePoint(names, i)
    let va: Rational
    let vb: Rational
    try {
      va = evaluate(a, values)
      vb = evaluate(b, values)
    } catch {
      continue
    }
    if (!R.eq(va, vb)) return false
    checked++
  }
  return checked >= 5
}

function samplePoint(names: readonly string[], i: number): Record<string, Rational> {
  const values: Record<string, Rational> = {}
  names.forEach((name, j) => {
    values[name] = SAMPLE_VALUES[(i + 3 * j) % SAMPLE_VALUES.length]!
  })
  return values
}

/** True if the expression has no function, constant or non-integer literal exponent. */
export function isRationalExpr(e: Expr): boolean {
  switch (e.t) {
    case 'fn':
    case 'const':
      return false
    case 'num':
    case 'var':
    case 'mixed':
      return true
    case 'neg':
    case 'group':
      return isRationalExpr(e.arg)
    case 'add':
    case 'mul':
      return e.args.every(isRationalExpr)
    case 'div':
      return isRationalExpr(e.num) && isRationalExpr(e.den)
    case 'pow': {
      if (!isRationalExpr(e.base) || !isRationalExpr(e.exp)) return false
      const exp = toPoly(e.exp)
      const value = exp && polyConstant(exp)
      // A letter in the exponent (2^x) is not rational in general.
      return value !== undefined && R.isInteger(value)
    }
  }
}

/** Extra sample points for the numeric check: more of them, all positive, so ln and √ are defined. */
const FLOAT_SAMPLES: readonly number[] = [
  7 / 3,
  11 / 7,
  3 / 11,
  17 / 6,
  2 / 13,
  5 / 4,
  13 / 5,
  19 / 9,
  -5 / 4,
  -13 / 5,
  -2 / 7,
  -19 / 9,
]

/**
 * True if `a` and `b` agree in floating point at twelve points per variable
 * set, to a relative 1e-9. Points where either side is not a finite real
 * number (ln of a negative, a pole of tan) are skipped; at least six must
 * remain (further points far from 0 are tried when the near ones leave too
 * few). A numeric check, not a proof: generators keep their answers away
 * from coincidences such as sin(πx) and 0 at integers.
 */
export function equivalentNumerically(a: Expr, b: Expr): boolean {
  const names = [...new Set([...variablesOf(a), ...variablesOf(b)])]
  let checked = 0
  // The wide points only count when the near ones leave too few: ln(x − 7) is
  // defined at none of the near points.
  for (const samples of [FLOAT_SAMPLES, WIDE_SAMPLES]) {
    for (let i = 0; i < samples.length; i++) {
      const values: Record<string, number> = {}
      names.forEach((name, j) => {
        values[name] = samples[(i + 5 * j) % samples.length]!
      })
      const va = evaluateFloat(a, values)
      const vb = evaluateFloat(b, values)
      if (!Number.isFinite(va) || !Number.isFinite(vb)) continue
      if (Math.abs(va - vb) > 1e-9 * Math.max(1, Math.abs(va), Math.abs(vb))) return false
      checked++
    }
    if (checked >= 6) return true
  }
  return false
}

/** Further points from −40 to 40, for terms defined only far from 0. */
const WIDE_SAMPLES: readonly number[] = [
  37 / 3,
  61 / 7,
  101 / 11,
  113 / 6,
  59 / 13,
  29 / 4,
  73 / 5,
  151 / 9,
  271 / 11,
  211 / 7,
  239 / 6,
  307 / 12,
  331 / 9,
  353 / 13,
  383 / 11,
  157 / 4,
  -37 / 3,
  -61 / 7,
  -101 / 11,
  -113 / 6,
  -59 / 13,
  -29 / 4,
  -271 / 11,
  -211 / 7,
  -239 / 6,
]

/** Value in floating point; NaN where undefined (ln of a negative, division by 0). */
export function evaluateFloat(e: Expr, values: Readonly<Record<string, number>> = {}): number {
  switch (e.t) {
    case 'num':
      return e.v.n / e.v.d
    case 'var':
      return values[e.name] ?? Number.NaN
    case 'const':
      return e.name === 'pi' ? Math.PI : Math.E
    case 'group':
      return evaluateFloat(e.arg, values)
    case 'mixed':
      return e.whole + e.n / e.d
    case 'neg':
      return -evaluateFloat(e.arg, values)
    case 'add':
      return e.args.reduce((acc, arg) => acc + evaluateFloat(arg, values), 0)
    case 'mul':
      return e.args.reduce((acc, arg) => acc * evaluateFloat(arg, values), 1)
    case 'div': {
      const den = evaluateFloat(e.den, values)
      return den === 0 ? Number.NaN : evaluateFloat(e.num, values) / den
    }
    case 'pow':
      return realPower(evaluateFloat(e.base, values), evaluateFloat(e.exp, values))
    case 'fn':
      return applyFn(e.name, evaluateFloat(e.arg, values))
  }
}

/** x^y over the reals: odd roots of negatives are real (∛−8 = −2), as students expect. */
function realPower(x: number, y: number): number {
  if (x >= 0 || Number.isInteger(y)) return x ** y
  for (const q of [3, 5, 7]) {
    const p = y * q
    if (Math.abs(p - Math.round(p)) < 1e-12) {
      const root = -((-x) ** (1 / q))
      return root ** Math.round(p)
    }
  }
  return Number.NaN
}

function applyFn(name: FnName, x: number): number {
  switch (name) {
    case 'sin':
      return Math.sin(x)
    case 'cos':
      return Math.cos(x)
    case 'tan':
      // Near a pole the value is meaningless for comparison.
      return Math.abs(Math.cos(x)) < 1e-9 ? Number.NaN : Math.tan(x)
    case 'arcsin':
      return Math.asin(x)
    case 'arccos':
      return Math.acos(x)
    case 'arctan':
      return Math.atan(x)
    case 'ln':
      return x > 0 ? Math.log(x) : Number.NaN
    case 'log':
      return x > 0 ? Math.log10(x) : Number.NaN
    case 'sqrt':
      return x >= 0 ? Math.sqrt(x) : Number.NaN
    case 'abs':
      return Math.abs(x)
  }
}

/** Solution of a linear equation in one variable, if it has exactly one. */
export function solveLinear(e: Equation): { variable: string; value: Rational } | undefined {
  const diff = toPoly({ t: 'add', args: [e.left, { t: 'neg', arg: e.right }] })
  if (!diff) return undefined
  const names = variablesOf(e)
  if (names.length !== 1) return undefined
  const name = names[0]!
  for (const key of diff.keys()) if (key !== '' && key !== name) return undefined
  const a = diff.get(name)
  if (!a) return undefined
  const b = diff.get('') ?? R.ZERO
  return { variable: name, value: R.div(R.neg(b), a) }
}

// Form checks --------------------------------------------------------------------

/** Monomial of a term in collected form, e.g. 3x², −y, x/2; undefined if not a single monomial. */
const isFractionLiteral = (e: Expr): boolean =>
  e.t === 'mixed' || (e.t === 'div' && e.num.t === 'num' && e.den.t === 'num' && e.num.v.n >= 0)

function termMonomial(e: Expr): { key: string; coefficient: Rational } | undefined {
  let node = e
  let sign = 1
  if (node.t === 'neg') {
    sign = -1
    node = node.arg
  }
  // x/2 or 3x/4: a monomial divided by a number.
  if (node.t === 'div' && !node.inline) {
    const den = node.den.t === 'num' ? node.den.v : undefined
    const inner = termMonomial(node.num)
    if (!den || !inner || node.num.t === 'neg') return undefined
    return { key: inner.key, coefficient: R.mul(R.rat(sign), R.div(inner.coefficient, den)) }
  }
  const factors = node.t === 'mul' ? node.args : [node]
  let coefficient: Rational | undefined
  const powers = new Map<string, number>()
  for (const [i, raw] of factors.entries()) {
    // A fraction in brackets is still one coefficient: −(1/4), as plain text writes it.
    const f = raw.t === 'group' && isFractionLiteral(raw.arg) ? raw.arg : raw
    if (
      f.t === 'num' ||
      f.t === 'mixed' ||
      (f.t === 'div' && f.num.t === 'num' && f.den.t === 'num')
    ) {
      // One numeric coefficient, written first.
      if (i !== 0 || coefficient) return undefined
      coefficient = evaluate(f)
    } else if (f.t === 'var') {
      if (powers.has(f.name)) return undefined
      powers.set(f.name, 1)
    } else if (
      f.t === 'pow' &&
      f.base.t === 'var' &&
      f.exp.t === 'num' &&
      R.isInteger(f.exp.v) &&
      f.exp.v.n >= 2
    ) {
      if (powers.has(f.base.name)) return undefined
      powers.set(f.base.name, f.exp.v.n)
    } else return undefined
  }
  const c = R.mul(R.rat(sign), coefficient ?? R.ONE)
  if (c.n === 0) return undefined
  return { key: monomialKey(powers), coefficient: c }
}

/**
 * True if the expression is fully collected: a sum of monomials with one
 * numeric coefficient each, every monomial at most once, no brackets, and no
 * zero terms. Order does not matter ("2 + 3x" counts as collected).
 */
export function isCollected(e: Expr): boolean {
  const terms = e.t === 'add' ? e.args : [e]
  const seen = new Set<string>()
  for (const term of terms) {
    if (term.t === 'num' && term.v.n === 0 && terms.length > 1) return false
    if (term.t === 'num' && term.v.n === 0) continue
    const m = termMonomial(term)
    if (!m || seen.has(m.key)) return false
    seen.add(m.key)
  }
  return true
}

/** A sum whose terms still share a factor: a whole number above 1, or a variable in every term. */
function hasCommonFactor(p: Poly): boolean {
  const entries = [...p.entries()]
  if (entries.length < 2) return false
  let g = 0
  for (const [, c] of entries) {
    if (c.d !== 1) {
      g = 1
      break
    }
    g = gcd(g, Math.abs(c.n))
  }
  if (g > 1) return true
  const powers = entries.map(([key]) => parseKey(key))
  return [...powers[0]!.keys()].some((name) => powers.every((m) => (m.get(name) ?? 0) > 0))
}

/**
 * True if the expression is written as a product with at least one bracketed
 * sum, and no bracketed sum still has a common factor (a whole number above 1,
 * or a variable in every term): "3(2x + 3)", "(x + 3)(x − 3)", "−2a(b − 4)",
 * "(x + 1)²". Not "3(2x + 4)", "6x + 9" or "x(x)".
 */
export function isFactored(e: Expr): boolean {
  const node = e.t === 'neg' ? e.arg : e
  const factors = node.t === 'mul' ? node.args : [node]
  let sums = 0
  for (const factor of factors) {
    const base = factor.t === 'pow' ? factor.base : factor
    const inner = base.t === 'group' ? base.arg : base
    if (inner.t !== 'add') continue
    const p = toPoly(inner)
    if (!p || p.size < 2 || hasCommonFactor(p)) return false
    sums++
  }
  return sums > 0 && (node.t === 'mul' || node.t === 'pow')
}

// Powers (pow.laws, pow.negative, pow.sci) ----------------------------------------------

/** An integer exponent as written: 7, −3, (−3), {−3}. */
function integerExponent(e: Expr): number | undefined {
  switch (e.t) {
    case 'num':
      return R.isInteger(e.v) ? e.v.n : undefined
    case 'neg': {
      const k = integerExponent(e.arg)
      return k === undefined ? undefined : -k
    }
    case 'group':
      return integerExponent(e.arg)
    default:
      return undefined
  }
}

/** A number as written: 2, −2, 3/4, 1 1/2 (no calculation). */
function numericLiteral(e: Expr): Rational | undefined {
  switch (e.t) {
    case 'num':
      return e.v
    case 'mixed':
      return R.add(R.rat(e.whole), R.rat(e.n, e.d))
    case 'neg': {
      const v = numericLiteral(e.arg)
      return v && R.neg(v)
    }
    case 'div':
      if (e.num.t !== 'num' || e.den.t !== 'num' || e.den.v.n === 0) return undefined
      return R.div(e.num.v, e.den.v)
    default:
      return undefined
  }
}

/** The base of a power as a key: a letter ("a") or a number ("#2", "#-2", "#1/2"). */
function baseKey(e: Expr): string | undefined {
  const inner = e.t === 'group' ? e.arg : e
  if (inner.t === 'var') return inner.name
  const v = numericLiteral(inner)
  return v ? `#${R.ratToString(v)}` : undefined
}

/**
 * A term written as one number times powers of distinct bases: 2⁷, 12a⁵, −8x⁶y³,
 * 2x⁻³, 2/x³. `bar` says whether a power or letter stands below a fraction bar.
 * Undefined when a base appears twice (a³·a⁴, a⁵/a², 2·2⁶ counts 2 as a number,
 * so it is read but differs from 2⁷) or a factor is not a power of a number or
 * letter ((2x)³, (a²)³, a sum).
 */
function readPowerTerm(
  e: Expr,
): { coefficient: Rational; powers: Map<string, number>; bar: boolean } | undefined {
  let coefficient = R.ONE
  let bar = false
  const powers = new Map<string, number>()
  const seen = new Set<string>()
  const addPower = (key: string, k: number): boolean => {
    if (seen.has(key)) return false
    seen.add(key)
    if (k !== 0) powers.set(key, k)
    return true
  }
  const visit = (x: Expr, sign: 1 | -1): boolean => {
    switch (x.t) {
      case 'neg':
        coefficient = R.neg(coefficient)
        return visit(x.arg, sign)
      case 'group':
        return visit(x.arg, sign)
      case 'mul':
        return x.args.every((arg) => visit(arg, sign))
      case 'div':
        if (numericLiteral(x.den) === undefined) bar = true
        return visit(x.num, sign) && visit(x.den, sign === 1 ? -1 : 1)
      case 'num':
      case 'mixed': {
        const v = numericLiteral(x)!
        if (v.n === 0 && sign < 0) return false
        coefficient = R.mul(coefficient, sign > 0 ? v : R.inv(v))
        return true
      }
      case 'var':
        return addPower(x.name, sign)
      case 'pow': {
        const k = integerExponent(x.exp)
        const key = baseKey(x.base)
        return k !== undefined && key !== undefined && addPower(key, sign * k)
      }
      default:
        return false
    }
  }
  return visit(e, 1) ? { coefficient, powers, bar } : undefined
}

function powerTermKeys(e: Expr): string[] | undefined {
  const keys: string[] = []
  for (const term of e.t === 'add' ? e.args : [e]) {
    const read = readPowerTerm(term)
    if (!read) return undefined
    const powers = [...read.powers.entries()]
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
      .map(([key, k]) => `${key}^${k}`)
      .join('*')
    keys.push(`${R.ratToString(read.coefficient)}|${powers}|${read.bar ? '/' : ''}`)
  }
  return keys.sort()
}

/**
 * True if `e` is written with powers the way `expected` is: each term one number
 * times one power per base, with the same number, bases and exponents, and a
 * fraction bar only where `expected` has one. So for 2⁷: not 128, 2³·2⁴, 4^3.5 or
 * 2·2⁶; for a⁷: not a³·a⁴; for 8x³: not 2³x³; for a⁻³: not 1/a³ (and the
 * reverse). Exponents 0 count as the number 1 (10⁰ for 1). Terms of a sum may
 * come in any order (a² + a³). When `expected` itself is not written that way,
 * any such form is accepted.
 */
export function hasPowerForm(e: Expr, expected: Expr): boolean {
  const mine = powerTermKeys(e)
  if (!mine) return false
  const target = powerTermKeys(expected)
  if (!target) return true
  return mine.length === target.length && mine.every((key, i) => key === target[i])
}

/**
 * True if `e` is a number in scientific notation: m · 10ᵏ with 1 ≤ m < 10 and an
 * integer k (4.8 · 10⁷, 3.4 · 10⁻⁴, also 10⁵ and, for k = 0, a plain m), with an
 * optional minus in front. Not 48 · 10⁶, 0.48 · 10⁸ or 48'000'000.
 */
export function isScientific(e: Expr): boolean {
  const node = e.t === 'neg' ? e.arg : e
  const ten = R.rat(10)
  const mantissa = (x: Expr) =>
    x.t === 'num' && R.compare(x.v, R.ONE) >= 0 && R.compare(x.v, ten) < 0
  const tenPower = (x: Expr) =>
    x.t === 'pow' &&
    x.base.t === 'num' &&
    R.eq(x.base.v, ten) &&
    integerExponent(x.exp) !== undefined
  if (mantissa(node) || tenPower(node)) return true
  return (
    node.t === 'mul' && node.args.length === 2 && mantissa(node.args[0]!) && tenPower(node.args[1]!)
  )
}

/** True if a power in `e` has a negative exponent: a⁻³, 10^(−2), x²·y⁻¹. */
export function hasNegativeExponent(e: Expr): boolean {
  switch (e.t) {
    case 'pow': {
      const p = toPoly(e.exp)
      const k = p && polyConstant(p)
      return (
        (k !== undefined && k.n < 0) || hasNegativeExponent(e.base) || hasNegativeExponent(e.exp)
      )
    }
    case 'add':
    case 'mul':
      return e.args.some(hasNegativeExponent)
    case 'neg':
    case 'group':
      return hasNegativeExponent(e.arg)
    case 'div':
      return hasNegativeExponent(e.num) || hasNegativeExponent(e.den)
    default:
      return false
  }
}

/**
 * The value for a display such as a "Wozu?" slider: exact where the fractions
 * stay small, otherwise from floating point, rounded to 9 places. 1.02^30 and
 * 62^10 overflow the exact arithmetic but are fine to show. Throws only where
 * the term is undefined (division by 0, ln of a negative).
 */
export function evaluateForDisplay(
  e: Expr,
  values: Readonly<Record<string, Rational>> = {},
): Rational {
  try {
    return evaluate(e, values)
  } catch (error) {
    const floats: Record<string, number> = {}
    for (const [name, v] of Object.entries(values)) floats[name] = v.n / v.d
    const x = evaluateFloat(e, floats)
    if (!Number.isFinite(x)) throw error
    if (Math.abs(x) >= 1e6) return R.fromNumber(Math.round(x))
    return R.fromNumber(Math.round(x * 1e9) / 1e9)
  }
}
