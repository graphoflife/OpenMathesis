/**
 * Shared helpers of calc.limits: polynomials with integer coefficients (highest power first) as
 * terms, limits written with \lim and read as "limit as x approaches 2 of …", piecewise functions,
 * and answers that are whole numbers or fractions. Core has no limit engine: every generator builds
 * its function from chosen factors and knows the limit by construction (theory.md section 10).
 */
import { E, R, rat, type AnswerValue, type Expr, type Rational, type Rng } from '@openmathesis/core'
import { mathRich, type BugDef, type Said, type Toolkit } from '@openmathesis/pack-sdk'

export const x = E.v('x')
/** f(x) as one symbol, so that no multiplication is read aloud. */
export const fx = E.v('f(x)')

/** A polynomial: integer coefficients, highest power first ([1, −4] is x − 4). */
export type Coeffs = readonly number[]

/** k·xᵖ with k > 0 (k = 1 left out). */
function monomial(k: number, p: number): Expr {
  if (p === 0) return E.num(k)
  const base = p === 1 ? x : E.pow(x, p)
  return k === 1 ? base : E.mul(E.num(k), base)
}

/** The polynomial as a term, zero coefficients left out (0 for the zero polynomial). */
export function poly(c: Coeffs): Expr {
  const deg = c.length - 1
  const parts: Expr[] = []
  c.forEach((k, i) => {
    if (k === 0) return
    const p = deg - i
    if (p === 0) parts.push(E.num(k))
    else parts.push(k < 0 ? E.neg(monomial(-k, p)) : monomial(k, p))
  })
  if (parts.length === 0) return E.num(0)
  return parts.length === 1 ? parts[0]! : E.add(...parts)
}

/** The value at v. */
export function polyAt(c: Coeffs, v: number): number {
  return c.reduce((acc, k) => acc * v + k, 0)
}

/** The product of two polynomials. */
export function mulPoly(a: Coeffs, b: Coeffs): number[] {
  const out = new Array<number>(a.length + b.length - 1).fill(0)
  a.forEach((p, i) => b.forEach((q, j) => (out[i + j]! += p * q)))
  return out
}

/** k times the polynomial. */
export const scalePoly = (c: Coeffs, k: number): number[] => c.map((v) => v * k)

/** x − r as coefficients. */
export const root = (r: number): Coeffs => [1, -r]

/** x − r as a term (x + 3 for r = −3, x for r = 0). */
export const linExpr = (r: number): Expr => poly(root(r))

/** (x − r) in brackets, x alone for r = 0. */
export const factor = (r: number): Expr => (r === 0 ? x : E.group(linExpr(r)))

/** A number in place of x: in brackets when negative. */
export const valueOf = (v: number): Expr => (v < 0 ? E.group(E.num(v)) : E.num(v))

/** n·v: v, −v or n·v. */
export function times(n: number, v: Expr): Expr {
  if (n === 1) return v
  if (n === -1) return E.neg(v)
  return n < 0 ? E.neg(E.mul(E.num(-n), v)) : E.mul(E.num(n), v)
}

/** k times the factors: 2(x − 1)(x + 2), −(x − 3), −2(x + 4). */
export function scaled(k: number, ...factors: Expr[]): Expr {
  const body = factors.length === 1 ? factors[0]! : E.mul(...factors)
  if (k === 1) return body
  if (k === -1) return E.neg(body)
  const abs = E.mul(E.num(Math.abs(k)), ...factors)
  return k < 0 ? E.neg(abs) : abs
}

/** f(3) or f(−2) as one symbol. */
export const fAt = (t: Toolkit, v: number): Expr => E.v(`f(${t.latex(E.num(v))})`)

/** A random nonzero integer in −max…max. */
export const nonzero = (rng: Rng, max: number): number =>
  rng.int(1, max) * (rng.chance(0.5) ? -1 : 1)

/** Where x goes: a number, +∞ or −∞. */
export type To = number | 'inf' | '-inf'
export type Side = 'both' | 'left' | 'right'

/** Math as LaTeX with its spoken form. */
export interface Spoken {
  readonly latex: string
  readonly spoken: string
}

export const said = (s: Spoken): Said => ({ text: mathRich(s.latex), spoken: s.spoken })

export const spokenOf = (t: Toolkit, e: Expr): Spoken => ({ latex: t.latex(e), spoken: t.speak(e) })

/** "lim_{x→2⁻} body", read as "the limit from the left as x approaches 2 of body". */
export function lim(t: Toolkit, body: Expr, to: To, side: Side = 'both'): Spoken {
  const toLatex =
    to === 'inf'
      ? '\\infty'
      : to === '-inf'
        ? '-\\infty'
        : `${t.latex(E.num(to))}${side === 'left' ? '^{-}' : side === 'right' ? '^{+}' : ''}`
  const toSpoken =
    to === 'inf'
      ? t.msg('calc.limits.w.inf')
      : to === '-inf'
        ? t.msg('calc.limits.w.minus-inf')
        : t.speak(to)
  const bodyLatex = body.t === 'add' ? `\\left(${t.latex(body)}\\right)` : t.latex(body)
  return {
    latex: `\\lim_{x \\to ${toLatex}} ${bodyLatex}`,
    spoken: t.say(`calc.limits.w.lim-${side}`, {
      to: { text: '', spoken: toSpoken },
      body: { text: '', spoken: t.speak(body) },
    }).spoken,
  }
}

/** left = right, read with "equals". */
export function equals(t: Toolkit, left: Spoken, right: Spoken | Expr): Said {
  const r = 'latex' in right ? right : spokenOf(t, right)
  return {
    text: mathRich(`${left.latex} = ${r.latex}`),
    spoken: `${left.spoken} ${t.msg('calc.limits.w.equals')} ${r.spoken}`,
  }
}

/** +∞, −∞ as an answer value. */
export const infinity = (t: Toolkit, sign: 1 | -1): Spoken => ({
  latex: sign > 0 ? '+\\infty' : '-\\infty',
  spoken: t.msg(sign > 0 ? 'calc.limits.w.plus-inf' : 'calc.limits.w.minus-inf'),
})

/** A condition of a piece: x < a, x = a, x > a, x ≥ a or lo ≤ x ≤ hi. */
export type Cond =
  | { readonly op: 'lt' | 'eq' | 'gt' | 'ge'; readonly at: number }
  | { readonly op: 'between'; readonly lo: number; readonly hi: number }

function condLatex(t: Toolkit, c: Cond): string {
  const n = (v: number) => t.latex(E.num(v))
  switch (c.op) {
    case 'lt':
      return `x < ${n(c.at)}`
    case 'eq':
      return `x = ${n(c.at)}`
    case 'gt':
      return `x > ${n(c.at)}`
    case 'ge':
      return `x \\geq ${n(c.at)}`
    case 'between':
      return `${n(c.lo)} \\leq x \\leq ${n(c.hi)}`
  }
}

function condSpoken(t: Toolkit, c: Cond): string {
  return c.op === 'between'
    ? t.say('calc.limits.w.cond.between', { lo: c.lo, hi: c.hi }).spoken
    : t.say(`calc.limits.w.cond.${c.op}`, { a: c.at }).spoken
}

/** f(x) = { piece if condition, … } as a cases block. */
export function piecewise(
  t: Toolkit,
  pieces: readonly { readonly e: Expr; readonly cond: Cond }[],
): Said {
  const rows = pieces.map((p) => `${t.latex(p.e)} & ${condLatex(t, p.cond)}`).join(' \\\\ ')
  const parts = pieces.map((p) => `${t.speak(p.e)} ${condSpoken(t, p.cond)}`).join('; ')
  return {
    text: mathRich(`f(x) = \\begin{cases} ${rows} \\end{cases}`),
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

/** A rational as a term: 3, −2, 3/2 or −3/2. */
export const rx = (v: Rational): Expr => E.fractionExpr(v)

/** Rotates `items` by `rot` places, so the right option is not always first. */
export function rotate<T>(items: readonly T[], rot: number): T[] {
  const k = ((rot % items.length) + items.length) % items.length
  return [...items.slice(k), ...items.slice(0, k)]
}

/** Index of the original item `i` after `rotate(items, rot)`. */
export function rotatedIndex(i: number, count: number, rot: number): number {
  return (((i - rot) % count) + count) % count
}
