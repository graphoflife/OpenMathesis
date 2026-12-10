/**
 * Collected forms for showing results (the Rechenblatt, PLAN.md section 12):
 * a polynomial written back as an expression in school order, known values
 * put in for letters, and the full solution set of a linear equation in one
 * variable ("one value", "no solution", "every number").
 *
 * Built on `toPoly` (poly.ts), so a collected form is exact: it is the
 * polynomial normal form, never a guess.
 */
import type { Equation, Expr } from './expr.ts'
import { frac, fractionExpr, mapChildren, mul, neg, num, pow, v, variablesOf } from './expr.ts'
import { toPoly, type Poly } from './poly.ts'
import * as R from './rational.ts'
import type { Rational } from './rational.ts'

export interface CollectOptions {
  /**
   * Coefficients that have a finite decimal form are written as decimals
   * (0.75x, 2.5) instead of fractions (3x/4, 5/2). Others stay fractions.
   */
  readonly decimals?: boolean
  /** A fraction coefficient is written in front of the letters (½x², \frac{3}{4}x) instead of x²/2. */
  readonly fractionFactor?: boolean
}

/** Variable powers of a monomial key such as "x^2*y" (poly.ts), in key order. */
function powersOf(key: string): [string, number][] {
  if (key === '') return []
  return key.split('*').map((part) => {
    const [name = '', p] = part.split('^')
    return [name, p === undefined ? 1 : Number(p)]
  })
}

function degreeOf(powers: readonly [string, number][]): number {
  return powers.reduce((sum, [, p]) => sum + p, 0)
}

/**
 * School order: higher total degree first; within a degree, the alphabetically
 * first letter with the higher power first (x² + 2xy + y², then x, then y);
 * the number last.
 */
function compareKeys(a: string, b: string, names: readonly string[]): number {
  const pa = new Map(powersOf(a))
  const pb = new Map(powersOf(b))
  const da = degreeOf([...pa])
  const db = degreeOf([...pb])
  if (da !== db) return db - da
  for (const name of names) {
    const diff = (pb.get(name) ?? 0) - (pa.get(name) ?? 0)
    if (diff !== 0) return diff
  }
  return 0
}

function terminates(value: Rational): boolean {
  return R.decimalPlaces(value) !== undefined
}

const product = (factors: readonly Expr[]): Expr =>
  factors.length === 1 ? factors[0]! : mul(...factors)

/** One term: the coefficient's size with the letters, the sign in front. */
function termExpr(coefficient: Rational, key: string, options: CollectOptions): Expr {
  const letters = powersOf(key).map(([name, p]) => (p === 1 ? v(name) : pow(v(name), p)))
  const size = R.abs(coefficient)
  let body: Expr
  if (letters.length === 0) {
    body = options.decimals && terminates(size) ? num(size) : fractionExpr(size)
  } else if (R.eq(size, R.ONE)) {
    body = product(letters)
  } else if (options.fractionFactor) {
    body = mul(fractionExpr(size), ...letters)
  } else if (size.d === 1 || options.decimals) {
    // 3x; with decimals 0.75x, and a non-decimal coefficient as \frac{1}{3}x.
    body = mul(num(size), ...letters)
  } else {
    // x/2, 3x/4: the form isCollected accepts and school writes.
    body = frac(size.n === 1 ? product(letters) : mul(num(size.n), ...letters), num(size.d))
  }
  return coefficient.n < 0 ? neg(body) : body
}

/**
 * The polynomial as an expression in collected form and school order, e.g.
 * 2x + 7, x² − 3x + 2, x/2 − 1/3. The zero polynomial is 0. The result
 * satisfies `isCollected` and has the same normal form.
 */
export function polyToExpr(p: Poly, options: CollectOptions = {}): Expr {
  if (p.size === 0) return num(0)
  const names = [...new Set([...p.keys()].flatMap((key) => powersOf(key).map(([n]) => n)))].sort()
  const keys = [...p.keys()].sort((a, b) => compareKeys(a, b, names))
  const terms = keys.map((key) => termExpr(p.get(key)!, key, options))
  return terms.length === 1 ? terms[0]! : { t: 'add', args: terms }
}

/**
 * The collected form of an expression ("3x + 2 − x + 5" → "2x + 7"), or
 * undefined when it is not a polynomial (a letter in a denominator, a
 * fractional power) or its numbers grow too large.
 */
export function simplify(e: Expr, options: CollectOptions = {}): Expr | undefined {
  const p = toPoly(e)
  return p ? polyToExpr(p, options) : undefined
}

/** The expression with the given letters replaced by their values; other letters stay. */
export function substitute(e: Expr, values: Readonly<Record<string, Rational>>): Expr {
  switch (e.t) {
    case 'var': {
      const value = values[e.name]
      return value ? num(value) : e
    }
    case 'num':
    case 'mixed':
    case 'const':
      return e
    case 'neg':
    case 'group':
    case 'fn':
      return { ...e, arg: substitute(e.arg, values) }
    case 'add':
    case 'mul':
      return { ...e, args: e.args.map((arg) => substitute(arg, values)) }
    case 'div':
      return { ...e, num: substitute(e.num, values), den: substitute(e.den, values) }
    case 'pow':
      return { ...e, base: substitute(e.base, values), exp: substitute(e.exp, values) }
    case 'integral':
    case 'limit': {
      // The variable of integration or of the limit is bound: it stays.
      const free = Object.fromEntries(Object.entries(values).filter(([name]) => name !== e.var))
      return mapChildren(e, (child) => substitute(child, child === e.body ? free : values))
    }
    default:
      return mapChildren(e, (child) => substitute(child, values))
  }
}

/**
 * The expression with every free `name` replaced by `by`, as written (no
 * brackets added: pass a group where the value needs them, 2 · (−3)).
 */
export function replaceVariable(e: Expr, name: string, by: Expr): Expr {
  if (e.t === 'var') return e.name === name ? by : e
  if ((e.t === 'integral' || e.t === 'limit') && e.var === name) {
    return mapChildren(e, (child) => (child === e.body ? child : replaceVariable(child, name, by)))
  }
  return mapChildren(e, (child) => replaceVariable(child, name, by))
}

/** The same substitution on both sides of an equation. */
export function substituteEquation(
  e: Equation,
  values: Readonly<Record<string, Rational>>,
): Equation {
  return { t: 'eq', left: substitute(e.left, values), right: substitute(e.right, values) }
}

/** Solution set of a linear equation in one variable. */
export type LinearSolution =
  /** Exactly one value: 2x + 3 = 11 → x = 4. */
  | { readonly kind: 'one'; readonly variable: string; readonly value: Rational }
  /** No value fits: x + 1 = x + 2. */
  | { readonly kind: 'none'; readonly variable: string }
  /** Every number fits: 2(x + 1) = 2x + 2. */
  | { readonly kind: 'all'; readonly variable: string }

/**
 * The solution set of an equation that is linear in exactly one variable
 * (after collecting both sides; x² − x² + x = 3 counts). Undefined for no or
 * several variables, a higher degree, or a letter in a denominator.
 */
export function linearSolutions(e: Equation): LinearSolution | undefined {
  const names = variablesOf(e)
  if (names.length !== 1) return undefined
  const variable = names[0]!
  const diff = toPoly({ t: 'add', args: [e.left, { t: 'neg', arg: e.right }] })
  if (!diff) return undefined
  for (const key of diff.keys()) if (key !== '' && key !== variable) return undefined
  const a = diff.get(variable)
  const b = diff.get('') ?? R.ZERO
  if (a) return { kind: 'one', variable, value: R.div(R.neg(b), a) }
  return b.n === 0 ? { kind: 'all', variable } : { kind: 'none', variable }
}
