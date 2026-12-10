/**
 * Helpers of alg.powers-logs that are about its data, not about notation:
 * the number format of the items, whole powers, which bug values a student
 * can enter, and a list of formulas. All math is written by core's
 * expressions (E.root, E.log, E.pow, E.chain, …).
 */
import { E, R, rat, type Expr, type Rational } from '@openmathesis/core'
import type { Said, Toolkit } from '@openmathesis/pack-sdk'

/** A rational as an expression: an integer, a decimal with `decimal`, else a fraction. */
export function numExpr(v: number | Rational, decimal = false): Expr {
  const r = typeof v === 'number' ? rat(v) : v
  if (r.d === 1 || decimal) return E.num(r)
  const f = E.frac(E.num(Math.abs(r.n)), E.num(r.d))
  return r.n < 0 ? E.neg(f) : f
}

/** Several formulas separated by commas. */
export function mathList(t: Toolkit, items: readonly Expr[]): Said {
  const said = items.map((e) => t.mathSaid(e))
  return {
    text: said.map((m) => m.text).join(', '),
    spoken: said.map((m) => m.spoken).join(', '),
  }
}

/**
 * True if a student can enter the value in the answer's input: the validator
 * writes a negative fraction for a fraction box as −(1/9), which core does not
 * read back, so such bug values are left out (a negative whole number is fine).
 */
export const enterable = (kind: string, v: Rational): boolean =>
  kind !== 'fraction' || v.n >= 0 || v.d === 1

/** bᵏ for integers. */
export const ipow = (b: number, k: number): Rational => R.pow(rat(b), k)
