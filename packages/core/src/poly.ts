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
import type { Equation, Expr } from './expr.ts'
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
 * are compared exactly; other expressions at eight rational points per variable
 * set (points where either side is undefined are skipped; at least five must remain).
 */
export function equivalent(a: Expr, b: Expr): boolean {
  const pa = toPoly(a)
  const pb = toPoly(b)
  if (pa && pb) return polyEquals(pa, pb)
  const names = [...new Set([...variablesOf(a), ...variablesOf(b)])]
  let checked = 0
  for (let i = 0; i < SAMPLE_VALUES.length; i++) {
    const values: Record<string, Rational> = {}
    names.forEach((name, j) => {
      values[name] = SAMPLE_VALUES[(i + 3 * j) % SAMPLE_VALUES.length]!
    })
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
