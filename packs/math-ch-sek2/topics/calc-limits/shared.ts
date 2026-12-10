/**
 * Shared helpers of calc.limits: polynomial data with integer coefficients (highest power first,
 * read through core's UP), limits as core `limit` expressions, piecewise functions, and answers
 * that are whole numbers or fractions. Core has no limit engine: every generator builds its
 * function from chosen factors and knows the limit by construction (theory.md section 10).
 */
import {
  E,
  R,
  rat,
  UP,
  type AnswerValue,
  type Expr,
  type Rational,
  type Rng,
} from '@openmathesis/core'
import { mathRich, type BugDef, type Said, type Toolkit } from '@openmathesis/pack-sdk'

export const x = E.v('x')
export const fx = E.apply('f', x)

/** A polynomial in the data: integer coefficients, highest power first ([1, −4] is x − 4). */
export type Coeffs = readonly number[]

/** The data's polynomial as a term, zero coefficients left out (0 for none). */
export const poly = (c: Coeffs): Expr => UP.toExpr(UP.fromHighest(c))

/** The value of the data's polynomial at v (a whole number). */
export const polyAt = (c: Coeffs, v: number): number => R.toNumber(UP.at(UP.fromHighest(c), v))

/** x − r as a term (x + 3 for r = −3, x for r = 0). */
export const linExpr = (r: number): Expr => E.sum([x, E.term(-r)])

/** (x − r) in brackets, x alone for r = 0. */
export const factor = (r: number): Expr => (r === 0 ? x : E.group(linExpr(r)))

/** A number in place of x: in brackets when negative. */
export const valueOf = (v: number): Expr => (v < 0 ? E.group(E.num(v)) : E.num(v))

/** f(3) or f(−2). */
export const fAt = (v: number): Expr => E.apply('f', E.num(v))

/** A random nonzero integer in −max…max. */
export const nonzero = (rng: Rng, max: number): number =>
  rng.int(1, max) * (rng.chance(0.5) ? -1 : 1)

/** Where x goes: a number, +∞ or −∞. */
export type To = number | 'inf' | '-inf'
export type Side = 'both' | 'left' | 'right'

/** "lim_{x→2⁻} body": x goes to a number, +∞ or −∞, from one side or from both. */
export const lim = (body: Expr, to: To, side: Side = 'both'): Expr =>
  E.limit(
    body,
    'x',
    to === 'inf' ? E.INF : to === '-inf' ? E.neg(E.INF) : E.num(to),
    side === 'both' ? undefined : side,
  )

/**
 * The value of a limit: an expression (a number, −∞) or +∞. Core writes ∞ without a sign; a
 * limit's +∞ keeps its sign so that it stands against −∞ (shown +∞, read "plus unendlich" with
 * calc.limits.w.plus-inf).
 */
export type LimitValue = Expr | 'plus-inf'

/** +∞ or −∞ as a limit's value. */
export const infinity = (sign: 1 | -1): LimitValue => (sign > 0 ? 'plus-inf' : E.neg(E.INF))

/** Math around a limit's value (`build` places it); +∞ is shown and read with its sign. */
export function withValue(
  t: Toolkit,
  v: LimitValue,
  build: (value: Expr) => Expr = (value) => value,
): Said {
  if (v !== 'plus-inf') return t.mathSaid(build(v))
  return {
    text: t.math(build(E.v('+\\infty'))),
    spoken: t.speak(build(E.v(t.msg('calc.limits.w.plus-inf')))),
  }
}

/** left = value. */
export const equals = (t: Toolkit, left: Expr, v: LimitValue): Said =>
  withValue(t, v, (value) => E.chain('=', left, value))

/** A condition of a piece: x < a, x = a, x > a, x ≥ a or lo ≤ x ≤ hi. */
export type Cond =
  | { readonly op: '<' | '=' | '>' | '≥'; readonly at: number }
  | { readonly op: 'between'; readonly lo: number; readonly hi: number }

const condExpr = (c: Cond): Expr =>
  c.op === 'between' ? E.rel(E.num(c.lo), '≤', x, '≤', E.num(c.hi)) : E.rel(x, c.op, E.num(c.at))

/**
 * "für x kleiner als 3"; x = a ("for x equal to 3") and lo ≤ x ≤ hi ("für x von lo bis hi") have
 * their own wording, which reads better after "für" than the relation's.
 */
function condSpoken(t: Toolkit, c: Cond): string {
  if (c.op === 'between') return t.say('calc.limits.w.cond.between', { lo: c.lo, hi: c.hi }).spoken
  if (c.op === '=') return t.say('calc.limits.w.cond.eq', { a: c.at }).spoken
  return t.say('calc.limits.w.cond', { cond: condExpr(c) }).spoken
}

/** f(x) = { piece if condition, … } as a cases block (core has no node for it). */
export function piecewise(
  t: Toolkit,
  pieces: readonly { readonly e: Expr; readonly cond: Cond }[],
): Said {
  const rows = pieces.map((p) => `${t.latex(p.e)} & ${t.latex(condExpr(p.cond))}`).join(' \\\\ ')
  const parts = pieces.map((p) => `${t.speak(p.e)} ${condSpoken(t, p.cond)}`).join('; ')
  return {
    text: mathRich(`${t.latex(fx)} = \\begin{cases} ${rows} \\end{cases}`),
    spoken: t.say('calc.limits.w.piecewise', { parts: { text: '', spoken: parts } }).spoken,
  }
}

/** A whole number as a number answer, other rationals as a fraction answer. */
export const value = (v: Rational): AnswerValue =>
  R.isInteger(v) ? { kind: 'number', value: v } : { kind: 'fraction', value: v }

/**
 * A bug with a rational value, left out when it is a negative non-whole fraction (the validator's
 * round trip) or undefined.
 */
export function bug(tag: string, v: Rational | undefined): BugDef | undefined {
  if (v === undefined) return undefined
  if (R.sign(v) < 0 && !R.isInteger(v)) return undefined
  return { tag, answer: value(v) }
}

/** n / d as a rational, undefined for d = 0. */
export const ratio = (n: number, d: number): Rational | undefined =>
  d === 0 ? undefined : rat(n, d)

/** Rotates `items` by `rot` places, so the right option is not always first. */
export function rotate<T>(items: readonly T[], rot: number): T[] {
  const k = ((rot % items.length) + items.length) % items.length
  return [...items.slice(k), ...items.slice(0, k)]
}

/** Index of the original item `i` after `rotate(items, rot)`. */
export function rotatedIndex(i: number, count: number, rot: number): number {
  return (((i - rot) % count) + count) % count
}
