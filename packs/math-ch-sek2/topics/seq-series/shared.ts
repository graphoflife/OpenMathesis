/**
 * Shared helpers of seq.series: terms a₁, a_n and sums s_n written with a subscript (and read aloud
 * as "a 20"), lists of terms, sums with "…", the sum sign, rotated choices and exact rounding.
 */
import { E, R, rat, type Equation, type Expr, type Rational } from '@openmathesis/core'
import { mathRich, type MessageArgs, type Said, type Toolkit } from '@openmathesis/pack-sdk'

export const n = E.v('n')

/** A number or rational as a rational. */
export const toR = (v: number | Rational): Rational => (typeof v === 'number' ? rat(v) : v)

/** A number as written: decimals as decimals, other rationals as fractions. */
export const nx = (v: number | Rational): Expr => {
  const r = toR(v)
  return R.decimalPlaces(r) === undefined ? E.fractionExpr(r) : E.num(r)
}

/** A number as a factor or a power's base: negative numbers and fractions in brackets. */
export const fx = (v: number | Rational): Expr => {
  const r = toR(v)
  return r.n < 0 || R.decimalPlaces(r) === undefined ? E.group(nx(r)) : nx(r)
}

/** The term a_k (k a number or a letter). */
export const A = (k: number | string): Expr => E.v(`a_{${k}}`)

/** The partial sum s_k. */
export const S = (k: number | string): Expr => E.v(`s_{${k}}`)

/** Spoken text with a subscript read as "a 20" instead of the LaTeX name. */
const unsub = (s: string) => s.replace(/([a-zA-Z])_\{([^}]*)\}/g, '$1 $2')

/** t.say with subscripts read aloud plainly. */
export function say(t: Toolkit, key: string, args?: MessageArgs): Said {
  const s = t.say(key, args)
  return { text: s.text, spoken: unsub(s.spoken) }
}

/** One piece of math with subscripts read aloud plainly. */
export function m(t: Toolkit, e: Expr | Equation): Said {
  return {
    text: t.math(e),
    spoken: unsub(t.speak(e)).replace(/\\ldots/g, t.msg('seq.series.w.etc')),
  }
}

/** "7, 11, 15, 19, …": a list of whole numbers. */
export function list(t: Toolkit, values: readonly number[], more = true): Said {
  const latex = values.map((v) => t.latex(E.num(v))).join(',\\; ')
  const spoken = values.map((v) => t.speak(v)).join(', ')
  return {
    text: mathRich(more ? `${latex},\\; \\ldots` : latex),
    spoken: more ? `${spoken}, ${t.msg('seq.series.w.etc')}` : spoken,
  }
}

/**
 * "8 − 4 + 2 − …" or "3 + 6 + 12 + … + 768": a sum of terms with signs, the dots after the shown
 * terms (signed like the next term) and an optional last term.
 */
export function plusList(
  t: Toolkit,
  values: readonly Rational[],
  last?: Rational,
  next?: Rational,
): Said {
  const latexParts: string[] = []
  const spokenParts: string[] = []
  const put = (v: Rational, first: boolean) => {
    if (first) {
      latexParts.push(t.latex(nx(v)))
      spokenParts.push(t.speak(nx(v)))
      return
    }
    const neg = v.n < 0
    const abs = R.abs(v)
    latexParts.push(`${neg ? '-' : '+'} ${t.latex(nx(abs))}`)
    spokenParts.push(
      `${t.msg(neg ? 'seq.series.w.minus' : 'seq.series.w.plus')} ${t.speak(nx(abs))}`,
    )
  }
  values.forEach((v, i) => put(v, i === 0))
  latexParts.push(next && next.n < 0 ? '- \\ldots' : '+ \\ldots')
  spokenParts.push(t.msg('seq.series.w.etc'))
  if (last) put(last, false)
  return { text: mathRich(latexParts.join(' ')), spoken: spokenParts.join(' ') }
}

/** Σ_{k=from}^{to} (body in k). */
export function sigma(t: Toolkit, from: number, to: number, body: Expr): Said {
  const inner = body.t === 'add' ? `\\left(${t.latex(body)}\\right)` : t.latex(body)
  return {
    text: mathRich(`\\sum_{k=${from}}^{${to}} ${inner}`),
    spoken: t.say('seq.series.sigma', { from, to, body }).spoken,
  }
}

/** a·k + b in the letter k (or n). */
export function linear(a: number, b: number, letter = 'k'): Expr {
  const v = E.v(letter)
  const head = a === 1 ? v : a === -1 ? E.neg(v) : E.mul(E.num(a), v)
  return b === 0 ? head : E.add(head, E.num(b))
}

/** c · base^(n − 1) as a term in n (c = 1 is left out). */
export function geomTerm(c: number, q: Rational, shift = -1): Expr {
  const exp = shift === 0 ? n : E.add(n, E.num(shift))
  const power = E.pow(fx(q), exp)
  return c === 1 ? power : E.mul(E.num(c), power)
}

/** Rotates `items` by `rot` places, so the right option is not always first. */
export function rotate<T>(items: readonly T[], rot: number): T[] {
  const k = ((rot % items.length) + items.length) % items.length
  return [...items.slice(k), ...items.slice(0, k)]
}

/** Index of the original item `i` after `rotate(items, rot)`. */
export function rotatedIndex(i: number, count: number, rot: number): number {
  return (((i - rot) % count) + count) % count
}

/** A computed amount rounded to 2 decimals; undefined when it lies too close to a half cent. */
export function round2(v: number): Rational | undefined {
  const cents = v * 100
  const frac = cents - Math.floor(cents)
  if (Math.abs(frac - 0.5) < 0.02) return undefined
  return rat(Math.round(cents), 100)
}

/** Rounded to 2 decimals without the safety margin (for bugs). */
export const round2Loose = (v: number): Rational => rat(Math.round(v * 100), 100)

/** "left > right" or "left ≈ right": one piece of math; the relation is read in words. */
export function gt(t: Toolkit, left: Expr, right: Expr, op: 'gt' | 'approx' = 'gt'): Said {
  return {
    text: mathRich(`${t.latex(left)} ${op === 'gt' ? '>' : '\\approx'} ${t.latex(right)}`),
    spoken: `${unsub(t.speak(left))} ${t.msg(`seq.series.w.${op}`)} ${unsub(t.speak(right))}`,
  }
}
