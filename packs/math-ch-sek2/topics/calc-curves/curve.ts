/**
 * Notation and polynomials shared by the generators of calc.curves: integer
 * polynomials (coefficients, constant first), f, f′ and f″ written with primes
 * and spoken, the value of a polynomial at a number, and number bugs.
 */
import { E, R, rat, type AnswerValue, type Expr, type Rational } from '@openmathesis/core'
import {
  distinctBugs,
  numberValue,
  type BugDef,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'

export const x = E.v('x')

/** A polynomial with integer coefficients, constant first: [1, 9, −6, 1] is x³ − 6x² + 9x + 1. */
export type Poly = readonly number[]

/** −0 as 0. */
const z = (n: number): number => (n === 0 ? 0 : n)

export const num = (v: number | Rational): Expr => (typeof v === 'number' ? E.num(z(v)) : E.num(v))

/** A number in place of x: in brackets when negative. */
export const valueOf = (v: number): Expr => (v < 0 ? E.group(E.num(v)) : E.num(z(v)))

export const polyAt = (p: Poly, at: number): number =>
  z(p.reduce((sum, c, i) => sum + c * at ** i, 0))

export const polyDiff = (p: Poly): number[] => p.slice(1).map((c, i) => c * (i + 1))

/** The degree (highest power with a nonzero coefficient), −1 for 0. */
export function degree(p: Poly): number {
  for (let i = p.length - 1; i >= 0; i--) if (p[i] !== 0) return i
  return -1
}

function termOf(k: number, i: number): Expr | undefined {
  if (k === 0) return undefined
  const abs = Math.abs(k)
  const base = i === 0 ? undefined : i === 1 ? x : E.pow(x, i)
  const e = base === undefined ? E.num(abs) : abs === 1 ? base : E.mul(E.num(abs), base)
  return k < 0 ? E.neg(e) : e
}

function sum(parts: readonly (Expr | undefined)[]): Expr {
  const kept = parts.filter((p): p is Expr => p !== undefined)
  if (kept.length === 0) return E.num(0)
  return kept.length === 1 ? kept[0]! : E.add(...kept)
}

/** The polynomial as a term, highest power first. */
export function polyExpr(p: Poly): Expr {
  const parts: (Expr | undefined)[] = []
  for (let i = p.length - 1; i >= 0; i--) parts.push(termOf(p[i] ?? 0, i))
  return sum(parts)
}

/** The polynomial with a number in place of x: 3 · 2² − 3. */
export function polyAtExpr(p: Poly, at: number): Expr {
  const parts: (Expr | undefined)[] = []
  for (let i = p.length - 1; i >= 0; i--) {
    const k = p[i] ?? 0
    if (k === 0) continue
    const abs = Math.abs(k)
    const base = i === 0 ? undefined : i === 1 ? valueOf(at) : E.pow(valueOf(at), i)
    const e = base === undefined ? E.num(abs) : abs === 1 ? base : E.mul(E.num(abs), base)
    parts.push(k < 0 ? E.neg(e) : e)
  }
  return sum(parts)
}

/** x − r (x + 3 for r = −3, x for r = 0). */
export const bracketOf = (r: number): Expr =>
  r === 0 ? x : r > 0 ? E.sub(x, E.num(r)) : E.add(x, E.num(-r))

/** k(x − r₁)(x − r₂)…, a factor x without brackets and first. */
export function factoredExpr(k: number, roots: readonly number[]): Expr {
  const sorted = [...roots].sort((a, b) => (a === 0 ? -1 : b === 0 ? 1 : a - b))
  const factors = sorted.map((r) => (r === 0 ? x : E.group(bracketOf(r))))
  const abs = Math.abs(k)
  const body =
    abs === 1
      ? factors.length === 1
        ? factors[0]!
        : E.mul(...factors)
      : E.mul(E.num(abs), ...factors)
  return k < 0 ? E.neg(body) : body
}

/** a(x − u)ⁿ + c. */
export function powerExpr(a: number, u: number, n: number, c: number): Expr {
  const p = E.pow(u === 0 ? x : E.group(bracketOf(u)), n)
  const abs = Math.abs(a)
  const t = abs === 1 ? p : E.mul(E.num(abs), p)
  return sum([a < 0 ? E.neg(t) : t, c === 0 ? undefined : E.num(c)])
}

/** The integer zeros of a polynomial (−60 … 60), smallest first. */
export function intRoots(p: Poly): number[] {
  if (degree(p) <= 0) return []
  const out: number[] = []
  for (let v = -60; v <= 60; v++) if (polyAt(p, v) === 0) out.push(v)
  return out
}

const PRIMES = ['', "'", "''"]

/** f(x), f′(2), V(x): a function's name with primes applied to an argument, as math and spoken. */
export function fnOf(t: Toolkit, at: Expr | number, order = 0, name = 'f'): Said {
  const arg = typeof at === 'number' ? num(at) : at
  return {
    text: `$${name}${PRIMES[order] ?? ''}(${t.latex(arg)})$`,
    spoken: t.say('calc.curves.sp.fn', { name, order: `d${order}`, at: t.speak(arg) }).spoken,
  }
}

/** left = right, as one piece of math. */
export function eqOf(t: Toolkit, left: Said, right: Expr | number): Said {
  const r = typeof right === 'number' ? num(right) : right
  const tail = t.speak(E.eq(E.v('Q'), r)).replace(/^Q\s*/, '')
  return { text: `${left.text.slice(0, -1)} = ${t.latex(r)}$`, spoken: `${left.spoken} ${tail}` }
}

/** "f(x) = …" for a polynomial. */
export const fEq = (t: Toolkit, p: Poly, order = 0, name = 'f'): Said =>
  eqOf(t, fnOf(t, x, order, name), polyExpr(p))

/** LaTeX of name′(at) for Step.math. */
export const fnTex = (t: Toolkit, at: Expr | number, order = 0, name = 'f'): string =>
  `${name}${PRIMES[order] ?? ''}(${t.latex(typeof at === 'number' ? num(at) : at)})`

/** A value rounded to `places` decimals, as a rational. */
export function rounded(value: number, places: number): Rational {
  const f = 10 ** places
  return rat(Math.round(value * f), f)
}

/** A point answer value. */
export const pointValue = (px: number, py: number): AnswerValue => ({
  kind: 'point',
  x: z(px),
  y: z(py),
})

/** A candidate number bug: a tag and its value (undefined: does not apply). */
export interface NumBug {
  readonly tag: string
  readonly value: Rational | number | undefined
}

/** Number bugs without those that do not apply or lie within the tolerance of the answer. */
export function numberBugs(
  correct: Rational,
  tolerance: Rational | undefined,
  list: readonly NumBug[],
): BugDef[] {
  const kept: BugDef[] = []
  for (const b of list) {
    if (b.value === undefined) continue
    const value = typeof b.value === 'number' ? rat(b.value) : b.value
    if (tolerance && R.compare(R.abs(R.sub(value, correct)), tolerance) <= 0) continue
    kept.push({ tag: b.tag, answer: numberValue(value) })
  }
  return distinctBugs(numberValue(correct), kept)
}

/** A rotation of options: shown[i] = options[(i + rot) % n]; the shown index of option j. */
export const shownIndex = (j: number, rot: number, n: number): number => (j - rot + n) % n
export const rotate = <T>(options: readonly T[], rot: number): T[] =>
  options.map((_, i) => options[(i + rot) % options.length]!)

/** A cubic with stationary points m − h and m + h: a(x³ − 3mx² + 3(m² − h²)x) + c. */
export function cubicOf(a: number, m: number, h: number, c: number): number[] {
  return [c, z(3 * a * (m - h) * (m + h)), z(-3 * a * m), a]
}

/** a(x − u)² + v as coefficients. */
export const quadOf = (a: number, u: number, v: number): number[] => [
  z(a * u * u + v),
  z(-2 * a * u),
  a,
]

/** a(x − u)ⁿ + c expanded. */
export function powerPoly(a: number, u: number, n: number, c: number): number[] {
  const out: number[] = []
  let binom = 1
  for (let k = 0; k <= n; k++) {
    // coefficient of x^k: a · C(n, k) · (−u)^(n−k)
    out.push(z(a * binom * (-u) ** (n - k)))
    binom = (binom * (n - k)) / (k + 1)
  }
  out[0] = z(out[0]! + c)
  return out
}

export const maxAbs = (p: Poly): number => Math.max(...p.map((c) => Math.abs(c)))
