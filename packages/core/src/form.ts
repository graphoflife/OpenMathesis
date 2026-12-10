/**
 * Form checks for answers (PLAN.md 7.4): whether a term is collected, factored, one power, in
 * scientific notation or free of negative exponents. `checkAnswer` asks these once the value is right.
 */
import type { Expr } from './expr.ts'
import { evaluate, monomialKey, parseKey, polyConstant, toPoly, type Poly } from './poly.ts'
import * as R from './rational.ts'
import { gcd, type Rational } from './rational.ts'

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
