/**
 * Equivalence of expressions and their values in floating point. Polynomials are compared by their
 * normal form (poly.ts), other rational terms exactly at fixed points, terms with functions, π, e or
 * non-integer exponents in floating point.
 */
import type { Expr, FnName } from './expr.ts'
import { variablesOf } from './expr.ts'
import { evaluate, polyConstant, polyEquals, toPoly } from './poly.ts'
import * as R from './rational.ts'
import { type Rational } from './rational.ts'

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
    case 'root':
    case 'log':
    case 'apply':
    case 'deg':
    case 'integral':
    case 'limit':
    case 'eval':
    case 'set':
    case 'rel':
    case 'box':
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
      return e.name === 'pi' ? Math.PI : e.name === 'e' ? Math.E : Infinity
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
    case 'root':
      return realPower(evaluateFloat(e.arg, values), 1 / e.index)
    case 'log': {
      const x = evaluateFloat(e.arg, values)
      const b = evaluateFloat(e.base, values)
      return x > 0 && b > 0 && b !== 1 ? Math.log(x) / Math.log(b) : Number.NaN
    }
    case 'deg':
      // An angle in degrees is its value in radians, as sin needs it.
      return (evaluateFloat(e.arg, values) * Math.PI) / 180
    default:
      // Notation without one value: f(x), integrals, limits, sets, relations, the box.
      return Number.NaN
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
