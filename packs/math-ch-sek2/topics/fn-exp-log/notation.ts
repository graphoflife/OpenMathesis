/**
 * Shared pieces of fn.exp-log: the bases of its functions (1/2 and 1/3 included), f(x) and
 * f⁻¹(x), rounding, and the number bugs. The math is built with core's expressions
 * (`E.log`, `E.apply`, `E.rel`).
 */
import { E, EULER, R, rat, type Expr, type Rational } from '@openmathesis/core'
import { distinctBugs, numberValue, type BugDef } from '@openmathesis/pack-sdk'

/** A base of an exponential or log function: a whole number, Euler's e, 1/2 or 1/3. */
export type Base = number | 'e' | 'half' | 'third'

export const x = E.v('x')

/** The base as an expression. */
export function baseExpr(b: Base): Expr {
  if (b === 'e') return EULER
  if (b === 'half') return E.frac(E.num(1), E.num(2))
  if (b === 'third') return E.frac(E.num(1), E.num(3))
  return E.num(b)
}

/** b^e, the bases 1/2 and 1/3 in brackets. */
export const powOf = (b: Base, exp: Expr): Expr =>
  E.pow(b === 'half' || b === 'third' ? E.group(baseExpr(b)) : baseExpr(b), exp)

/** log_b(arg): ln for e, log for 10. */
export const logOf = (b: Base, arg: Expr): Expr => E.log(baseExpr(b), arg)

/** f(x). */
export const fx = E.apply('f', x)
/** f(value) for a number: f(3), f(−2). */
export const fAt = (value: number | Rational): Expr => E.apply('f', E.num(value))
/** f⁻¹(x). */
export const finvX = E.apply('f', x, { inverse: true })

/** A value rounded to `places` decimals, as a rational. */
export function rounded(value: number, places = 2): Rational {
  const f = 10 ** places
  return rat(Math.round(value * f), f)
}

/** A candidate bug: a tag and its value (undefined: does not apply). */
export interface NumBug {
  readonly tag: string
  readonly value: Rational | undefined
}

/**
 * Number bugs: drops those that do not apply, round to 0 or below, or lie within
 * the tolerance of the correct answer, then distinctBugs.
 */
export function numberBugs(
  correct: Rational,
  tolerance: Rational | undefined,
  list: readonly NumBug[],
): BugDef[] {
  const kept: BugDef[] = []
  for (const b of list) {
    if (!b.value) continue
    if (R.sign(b.value) <= 0) continue
    const gap = R.abs(R.sub(b.value, correct))
    if (tolerance && R.compare(gap, tolerance) <= 0) continue
    kept.push({ tag: b.tag, answer: numberValue(b.value) })
  }
  return distinctBugs(numberValue(correct), kept)
}

/** Signed number bugs (a negative bug value is allowed). */
export function signedBugs(correct: Rational, list: readonly NumBug[]): BugDef[] {
  const kept: BugDef[] = []
  for (const b of list) if (b.value) kept.push({ tag: b.tag, answer: numberValue(b.value) })
  return distinctBugs(numberValue(correct), kept)
}

/** A rotation of options: shown[i] = options[(i + rot) % n]; the shown index of option j. */
export const shownIndex = (j: number, rot: number, n: number): number => (j - rot + n) % n
export const rotate = <T>(options: readonly T[], rot: number): T[] =>
  options.map((_, i) => options[(i + rot) % options.length]!)
