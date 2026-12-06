/**
 * Math of fn.exp-log that core's expressions do not write: logarithms to a
 * base (log₂, log with base 1/2), a constant added after a log, f(x) and
 * rounded decimals. A piece of math is kept as LaTeX and its spoken form
 * together (`M`). Base 10 is written log, base e ln (core's functions).
 */
import { E, EULER, R, rat, type Expr, type Rational } from '@openmathesis/core'
import {
  distinctBugs,
  numberValue,
  type BugDef,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'

/** Math as LaTeX (without dollars) and spoken. */
export interface M {
  readonly tex: string
  readonly sp: string
}

/** A base of an exponential or log function: a whole number, Euler's e, 1/2 or 1/3. */
export type Base = number | 'e' | 'half' | 'third'

export const x = E.v('x')

/** A core expression as M. */
export const ex = (t: Toolkit, e: Expr): M => ({ tex: t.latex(e), sp: t.speak(e) })

/** As a Said with inline math. */
export const said = (m: M): Said => ({ text: `$${m.tex}$`, spoken: m.sp })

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
export function logOf(t: Toolkit, b: Base, arg: Expr): M {
  if (b === 'e') return ex(t, E.fn('ln', arg))
  if (b === 10) return ex(t, E.fn('log', arg))
  const inner = ex(t, E.group(arg))
  return {
    tex: `\\log_{${t.latex(baseExpr(b))}}${inner.tex}`,
    sp: t.say('fn.exp-log.sp.log', {
      b: t.speak(baseExpr(b)),
      a: arg.t === 'var' ? t.speak(arg) : inner.sp,
    }).spoken,
  }
}

/** m + k (m − |k| for negative k, m for 0). */
export function plus(t: Toolkit, m: M, k: number): M {
  if (k === 0) return m
  const tail = t.latex(E.add(E.v('Q'), E.num(k))).slice(1)
  return { tex: `${m.tex}${tail}`, sp: `${m.sp}${t.speak(E.add(E.v('Q'), E.num(k))).slice(1)}` }
}

/** left = m. */
export function eqM(t: Toolkit, left: Expr, m: M): M {
  const sp = t.speak(E.eq(left, E.v('Q')))
  return { tex: `${t.latex(left)} = ${m.tex}`, sp: `${sp.slice(0, -1)}${m.sp}` }
}

/** f(x), written as the function's name applied to x. */
export const fx = E.mul(E.v('f'), E.group(x))
/** f(value) for a number, as one symbol: f(3), f(−2). */
export const fAt = (t: Toolkit, value: number | Rational, name = 'f'): Expr =>
  E.v(`${name}(${t.latex(E.num(typeof value === 'number' ? rat(value) : value))})`)
/** f⁻¹(x). */
export const finvX = E.mul(E.pow(E.v('f'), E.num(-1)), E.group(x))

/** A value rounded to `places` decimals, as a rational. */
export function rounded(value: number, places = 2): Rational {
  const f = 10 ** places
  return rat(Math.round(value * f), f)
}

/** "≈" in LaTeX. */
export const APPROX = ' \\approx '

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
