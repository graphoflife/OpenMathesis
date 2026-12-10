/**
 * Helpers shared by the generators of root-square: math pieces with a root (core has no root node,
 * so the √ is LaTeX with its own spoken form) and numbers.
 */
import { E, R, rat, type Expr, type Rational } from '@openmathesis/core'
import type { Said, Toolkit } from '@openmathesis/pack-sdk'
import { fracExpr } from '../../src/lib.ts'

/** A piece of math as LaTeX and as speech (core cannot write √, section 10). */
export interface M {
  readonly latex: string
  readonly spoken: string
}

export const said = (m: M): Said => ({ text: `$${m.latex}$`, spoken: m.spoken })
export const spokenArg = (m: M): Said => ({ text: '', spoken: m.spoken })

export const mExpr = (t: Toolkit, e: Expr): M => ({ latex: t.latex(e), spoken: t.speak(e) })
export const mNum = (t: Toolkit, x: number | Rational): M => mExpr(t, E.num(x))

export type RootSay = 'plain' | 'sum' | 'diff' | 'product'

/** √inner; the spoken form says "of the sum" where a bar covers a sum (section 7, read-aloud). */
export function mRoot(t: Toolkit, inner: M, say: RootSay = 'plain'): M {
  return {
    latex: `\\sqrt{${inner.latex}}`,
    spoken: t.say(`root.say.${say}`, { x: spokenArg(inner) }).spoken,
  }
}

export type Op = 'eq' | 'plus' | 'minus' | 'times' | 'lt' | 'approx'

/** a op b op c …, e.g. a chain of equal signs. */
export function mJoin(t: Toolkit, op: Op, ...parts: M[]): M {
  const symbol = {
    eq: ' = ',
    plus: ' + ',
    minus: ' - ',
    times: t.notation.times === '×' ? ' \\times ' : ' \\cdot ',
    lt: ' < ',
    approx: ' \\approx ',
  }[op]
  let spoken = parts[0]!.spoken
  for (const part of parts.slice(1)) {
    spoken = t.say(`root.say.${op}`, {
      a: spokenArg({ latex: '', spoken }),
      b: spokenArg(part),
    }).spoken
  }
  return { latex: parts.map((p) => p.latex).join(symbol), spoken }
}

/** √a for a number a, written as a fraction when `fraction`. */
export function rootOf(t: Toolkit, a: Rational, fraction = false): M {
  return mRoot(t, fraction ? mExpr(t, fracExpr(a.n, a.d)) : mNum(t, a))
}

export const square = (t: Toolkit, base: Rational, fraction = false): M =>
  mExpr(t, E.pow(fraction ? E.group(fracExpr(base.n, base.d)) : E.num(base), 2))

// Numbers --------------------------------------------------------------------------

/** The whole square root of n, if n is a perfect square. */
export function isqrt(n: number): number | undefined {
  if (n < 0) return undefined
  const r = Math.round(Math.sqrt(n))
  return r * r === n ? r : undefined
}

/** The exact root of a rational square. */
export function sqrtRat(a: Rational): Rational | undefined {
  const n = isqrt(a.n)
  const d = isqrt(a.d)
  return n === undefined || d === undefined ? undefined : rat(n, d)
}

/** The whole part of √a for a ≥ 0. */
export function floorRoot(a: Rational): number {
  let k = Math.floor(Math.sqrt(R.toNumber(a)))
  while (R.compare(rat((k + 1) * (k + 1)), a) <= 0) k++
  while (k > 0 && R.compare(rat(k * k), a) > 0) k--
  return k
}

/** √a rounded to `places` decimals, exactly (a is never a square of such a number). */
export function roundRoot(a: Rational, places: number): Rational {
  const scale = 10 ** places
  const k = floorRoot(R.mul(a, rat(scale * scale)))
  const mid = rat(2 * k + 1, 2 * scale)
  return R.compare(R.pow(mid, 2), a) <= 0 ? rat(k + 1, scale) : rat(k, scale)
}

/** a = N · 10^k with N whole and without trailing zeros (k may be negative). */
export function splitTens(a: Rational): { N: number; k: number } {
  const places = R.decimalPlaces(a) ?? 0
  let N = R.toNumber(R.mul(a, rat(10 ** places)))
  let k = -places
  while (N !== 0 && N % 10 === 0) {
    N /= 10
    k++
  }
  return { N: Math.round(N), k }
}

/** `root.square.place-value-kept`: √N · 10^k, keeping the zeros or places (section 6). */
export function placeValueKept(a: Rational): Rational | undefined {
  const { N, k } = splitTens(a)
  const root = isqrt(N)
  if (k === 0 || N === 1 || root === undefined) return undefined
  return R.mul(rat(root), k > 0 ? rat(10 ** k) : rat(1, 10 ** -k))
}

export const half = (a: Rational): Rational => R.div(a, rat(2))
