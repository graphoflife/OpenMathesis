/**
 * Math of eq.exp-log that core's expressions do not write: logarithms to a base
 * (log₂(x + 1)), powers with a written exponent, solution sets. A piece of math
 * is kept as LaTeX and its spoken form together (`M`), joined with the
 * operators core speaks, and turned into a `Said` at the end. Base 10 is
 * written log, base e ln (pattern of alg-powers-logs/notation.ts).
 */
import { E, R, rat, type Equation, type Expr, type Rational } from '@openmathesis/core'
import type { Said, Toolkit } from '@openmathesis/pack-sdk'

/** Math as LaTeX (without dollars) and spoken. */
export interface M {
  readonly tex: string
  readonly sp: string
}

const between = (whole: string, left: string, right: string): string =>
  whole.slice(left.length, whole.length - right.length)

/** A core expression. */
export const ex = (t: Toolkit, e: Expr | Equation): M => ({ tex: t.latex(e), sp: t.speak(e) })

/** A rational as an expression: a terminating value as a decimal, else a fraction. */
export function numExpr(v: number | Rational): Expr {
  const r = typeof v === 'number' ? rat(v) : v
  if (r.d === 1 || terminating(r)) return E.num(r)
  const f = E.frac(E.num(Math.abs(r.n)), E.num(r.d))
  return r.n < 0 ? E.neg(f) : f
}

/** A rational written as a fraction (1/27), whole numbers plain. */
export function fracExpr(v: Rational): Expr {
  if (v.d === 1) return E.num(v)
  const f = E.frac(E.num(Math.abs(v.n)), E.num(v.d))
  return v.n < 0 ? E.neg(f) : f
}

/** A number (decimal when it terminates, else a fraction). */
export const nm = (t: Toolkit, v: number | Rational): M => ex(t, numExpr(v))

/** True if the rational has a finite decimal expansion. */
export function terminating(r: Rational): boolean {
  let d = r.d
  while (d % 2 === 0) d /= 2
  while (d % 5 === 0) d /= 5
  return d === 1
}

type Op = 'eq' | 'add' | 'sub' | 'mul' | 'approx'

function opOf(t: Toolkit, op: Op): M {
  const two = E.num(2)
  const three = E.num(3)
  switch (op) {
    case 'eq':
      return { tex: ' = ', sp: between(t.speak(E.eq(two, three)), '2', '3') }
    case 'add':
      return { tex: ' + ', sp: between(t.speak(E.add(two, three)), '2', '3') }
    case 'sub':
      return { tex: ' - ', sp: between(t.speak(E.sub(two, three)), '2', '3') }
    case 'mul':
      return {
        tex: ` ${between(t.latex(E.mul(two, three)), '2', '3').trim()} `,
        sp: between(t.speak(E.mul(two, three)), '2', '3'),
      }
    case 'approx':
      return { tex: ' \\approx ', sp: ` ${t.msg('eq.exp-log.sp.approx')} ` }
  }
}

/** Pieces joined by one operator. */
export function join(t: Toolkit, op: Op, ...parts: readonly M[]): M {
  const o = opOf(t, op)
  return { tex: parts.map((p) => p.tex).join(o.tex), sp: parts.map((p) => p.sp).join(o.sp) }
}

/** An equation chain a = b = c. */
export const chain = (t: Toolkit, ...parts: readonly M[]): M => join(t, 'eq', ...parts)

/** a ≈ b. */
export const approx = (t: Toolkit, ...parts: readonly M[]): M => join(t, 'approx', ...parts)

/** As a Said with inline math. */
export const said = (m: M): Said => ({ text: `$${m.tex}$`, spoken: m.sp })

/** A core expression or equation as a Said (math with its spoken form). */
export const mth = (t: Toolkit, e: Expr | Equation): Said => said(ex(t, e))

/** Several math pieces separated by commas. */
export function list(items: readonly M[]): Said {
  return {
    text: items.map((m) => `$${m.tex}$`).join(', '),
    spoken: items.map((m) => m.sp).join(', '),
  }
}

/** In brackets. */
export function bracket(t: Toolkit, m: M): M {
  const [open, close] = t
    .speak(E.group(E.v('q')))
    .split('q')
    .map((s) => s.trim())
  return { tex: `\\left(${m.tex}\\right)`, sp: `${open ?? ''} ${m.sp} ${close ?? ''}` }
}

/** base to the power of exp. */
export function power(t: Toolkit, base: M, exp: M, baseBracket = false): M {
  const b = baseBracket ? bracket(t, base) : base
  return {
    tex: `{${b.tex}}^{${exp.tex}}`,
    sp: t.say('eq.exp-log.sp.power', { b: b.sp, e: exp.sp }).spoken,
  }
}

/** True if the LaTeX is a plain number or letter (no bracket needed after log). */
const simple = (tex: string): boolean =>
  /^(?:[\d.]+|[a-z])$/.test(tex.replace(/\\text\{[’']\}|\{,\}|\\,|\s/g, ''))

/** A logarithm base: a number, or a letter ('e' is written ln). */
export type Base = number | string

/** log_b(arg); base 10 as log, base e as ln. */
export function lg(t: Toolkit, b: Base, arg: M): M {
  const a = simple(arg.tex) ? arg : bracket(t, arg)
  if (b === 'e') return { tex: `\\ln ${a.tex}`, sp: t.say('eq.exp-log.sp.ln', { a: a.sp }).spoken }
  if (b === 10)
    return { tex: `\\log ${a.tex}`, sp: t.say('eq.exp-log.sp.log10', { a: a.sp }).spoken }
  return {
    tex: `\\log_{${typeof b === 'number' ? t.latex(E.num(b)) : b}} ${a.tex}`,
    sp: t.say('eq.exp-log.sp.log', {
      b: typeof b === 'number' ? t.speak(b) : b,
      a: a.sp,
    }).spoken,
  }
}

/** c · m (c = 1: m alone). */
export function times(t: Toolkit, c: M | number, m: M): M {
  if (c === 1) return m
  return join(t, 'mul', typeof c === 'number' ? nm(t, c) : c, m)
}

/** Math for a short literal piece of LaTeX that reads as written (letters, signs). */
export const lit = (tex: string, sp: string): M => ({ tex, sp })

/** The unknown x. */
export const X: M = lit('x', 'x')

/** The base as an expression: a number or Euler's e. */
export const baseExpr = (b: number | 'e'): Expr => (b === 'e' ? E.EULER : E.num(b))

/** Natural logarithm as a core expression. */
export const lnOf = (v: Expr | number | Rational): Expr =>
  E.fn('ln', typeof v === 'object' && 't' in v ? v : numExpr(v))

/** bᵏ for integers. */
export const ipow = (b: number, k: number): Rational => R.pow(rat(b), k)

/** A number rounded to two decimals, as a rational. */
export const round2 = (v: number): Rational => rat(Math.round(v * 100), 100)

/** True if v·100 lies within 0.02 of a rounding boundary (rounding would be ambiguous). */
export const nearBoundary = (v: number): boolean =>
  Math.abs(v * 100 - Math.floor(v * 100) - 0.5) < 0.02

/** The tolerance of rounded answers (calculator results). */
export const TOLERANCE = rat(1, 100)

/** A solution set L = {a; b}, sorted; the letter from the messages. */
export function setSaid(t: Toolkit, values: readonly Rational[]): Said {
  const sorted = [...values].sort((a, b) => R.compare(a, b))
  const letter = t.msg('eq.exp-log.set.letter')
  const tex =
    sorted.length === 0
      ? `${letter} = \\{\\,\\}`
      : `${letter} = \\{${sorted.map((v) => t.latex(numExpr(v))).join(';\\ ')}\\}`
  const size = sorted.length === 0 ? 'none' : sorted.length === 1 ? 'one' : 'two'
  const spoken = t.say('eq.exp-log.set.read', {
    size,
    a: sorted[0] ? numExpr(sorted[0]) : 0,
    b: sorted[1] ? numExpr(sorted[1]) : 0,
  }).spoken
  return { text: `$${tex}$`, spoken }
}

/** Two sets are equal (as sets of rationals). */
export function sameSet(a: readonly Rational[], b: readonly Rational[]): boolean {
  const key = (s: readonly Rational[]) =>
    [...new Set(s.map((v) => `${v.n}/${v.d}`))].sort().join(',')
  return key(a) === key(b)
}
