/**
 * Shared by the generators of calc.derivative: x, h, f(x) and f'(x), numbers
 * shown in place of x (in brackets when negative), the two term shapes core's
 * E.term does not write (c/base and x to a fractional power), and number bugs
 * with a tolerance.
 */
import { E, R, rat, replaceVariable, type Expr, type Rational, type Rng } from '@openmathesis/core'
import { distinctBugs, numberValue, type BugDef } from '@openmathesis/pack-sdk'

export const x = E.v('x')
export const h = E.v('h')

/** f(x) and f'(x). */
export const fx = E.apply('f', x)
export const dfx = E.apply('f', x, { primes: 1 })

/** A number (integer or rational) as an expression; a fraction for non-integers. */
export const num = (v: number | Rational): Expr => E.term(v) ?? E.num(0)

/** A value written in place of x: in brackets when negative or not a plain number. */
export function shown(v: Expr): Expr {
  if (v.t === 'num' && v.v.n >= 0 && v.v.d === 1) return v
  if (v.t === 'const') return v
  return E.group(v)
}

/** e with every x replaced by `v` (shown in brackets where needed). */
export const put = (e: Expr, v: Expr): Expr => replaceVariable(e, 'x', shown(v))

/**
 * c/base with the sign in front (6/x², −1/(2√x)); undefined for c = 0. A
 * fraction c = n/d puts d into the denominator. Core's E.term writes k·base only.
 */
export function over(c: number | Rational, base: Expr): Expr | undefined {
  const q = typeof c === 'number' ? rat(c) : c
  if (q.n === 0) return undefined
  return E.term(Math.sign(q.n), E.frac(E.num(Math.abs(q.n)), E.term(q.d, base)!))
}

/**
 * xⁿ for a whole or fractional n: x for n = 1, nothing (undefined) for n = 0,
 * so E.term(c, xPow(0)) is the number c. Core's UP.xPow takes whole n ≥ 1.
 */
export function xPow(n: number | Rational): Expr | undefined {
  const q = typeof n === 'number' ? rat(n) : n
  if (q.n === 0) return undefined
  return R.eq(q, rat(1)) ? x : E.pow(x, num(q))
}

/** e^arg. */
export const expOf = (arg: Expr): Expr => E.pow(E.EULER, arg)

/** A value rounded to `places` decimals, as a rational. */
export function rounded(value: number, places = 2): Rational {
  const f = 10 ** places
  return rat(Math.round(value * f), f)
}

/** A candidate number bug: a tag and its value (undefined: does not apply). */
export interface NumBug {
  readonly tag: string
  readonly value: Rational | undefined
}

/**
 * Number bugs: drops those that do not apply or lie within the tolerance of the
 * correct answer or of an earlier bug, then distinctBugs.
 */
export function numberBugs(
  correct: Rational,
  tolerance: Rational | undefined,
  list: readonly NumBug[],
): BugDef[] {
  const kept: BugDef[] = []
  const values: Rational[] = [correct]
  for (const b of list) {
    if (!b.value) continue
    const near = values.some((v) => {
      const gap = R.abs(R.sub(b.value!, v))
      return tolerance ? R.compare(gap, tolerance) <= 0 : gap.n === 0
    })
    if (near) continue
    values.push(b.value)
    kept.push({ tag: b.tag, answer: numberValue(b.value) })
  }
  return distinctBugs(numberValue(correct), kept)
}

/** An expression bug, undefined when the bug expression is missing. */
export const exprBug = (tag: string, value: Expr | undefined): BugDef | undefined =>
  value ? { tag, answer: { kind: 'expression', value } } : undefined

/** A rotation of options: shown[i] = options[(i + rot) % n]; the shown index of option j. */
export const shownIndex = (j: number, rot: number, n: number): number => (j - rot + n) % n
export const rotate = <T>(options: readonly T[], rot: number): T[] =>
  options.map((_, i) => options[(i + rot) % options.length]!)

/** A random nonzero integer in −max…max. */
export const nonzero = (rng: Rng, max: number): number =>
  rng.int(1, max) * (rng.chance(0.5) ? -1 : 1)
