/**
 * Polynomial normal form and exact values of expressions (equivalence: evaluate.ts; form checks:
 * form.ts).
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
import { type Rational } from './rational.ts'

/** Monomial key such as "", "x", "x^2", "x*y^3" (variables sorted). */
export type Poly = ReadonlyMap<string, Rational>

const MAX_DEGREE = 32

export function monomialKey(powers: ReadonlyMap<string, number>): string {
  return [...powers.entries()]
    .filter(([, p]) => p !== 0)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([name, p]) => (p === 1 ? name : `${name}^${p}`))
    .join('*')
}

export function parseKey(key: string): Map<string, number> {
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
    default:
      // Functions, constants and notation (roots, logarithms, f(x), integrals, …).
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
    default:
      throw new RangeError('not a rational value')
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
