/**
 * Math of alg.powers-logs that core's expressions do not write: n-th roots
 * (³√x) and logarithms to a base (log₂ 32). A piece of math is kept as LaTeX
 * and its spoken form together (`M`), joined with the operators core speaks,
 * and turned into a `Said` at the end. Base 10 is written log without a base
 * (theory.md section 1, notation).
 */
import { E, R, rat, type Expr, type Rational } from '@openmathesis/core'
import type { Said, Toolkit } from '@openmathesis/pack-sdk'

/** Math as LaTeX (without dollars) and spoken. */
export interface M {
  readonly tex: string
  readonly sp: string
}

const between = (whole: string, left: string, right: string): string =>
  whole.slice(left.length, whole.length - right.length)

/** A core expression. */
export const ex = (t: Toolkit, e: Expr): M => ({ tex: t.latex(e), sp: t.speak(e) })

/** A number (a rational as a fraction). */
export const nm = (t: Toolkit, v: number | Rational): M => ex(t, numExpr(v))

/** A rational as an expression: an integer, a decimal for powers of ten below one, else a fraction. */
export function numExpr(v: number | Rational, decimal = false): Expr {
  const r = typeof v === 'number' ? rat(v) : v
  if (r.d === 1 || decimal) return E.num(r)
  const f = E.frac(E.num(Math.abs(r.n)), E.num(r.d))
  return r.n < 0 ? E.neg(f) : f
}

type Op = 'eq' | 'add' | 'sub' | 'mul' | 'div' | 'approx'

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
    case 'div':
      return {
        tex: ` ${between(t.latex(E.divide(two, three)), '2', '3').trim()} `,
        sp: between(t.speak(E.divide(two, three)), '2', '3'),
      }
    case 'approx':
      return { tex: ' \\approx ', sp: ` ${t.msg('alg.powers-logs.sp.approx')} ` }
  }
}

/** Pieces joined by one operator. */
export function join(t: Toolkit, op: Op, ...parts: readonly M[]): M {
  const o = opOf(t, op)
  return { tex: parts.map((p) => p.tex).join(o.tex), sp: parts.map((p) => p.sp).join(o.sp) }
}

/** An equation chain a = b = c. */
export const chain = (t: Toolkit, ...parts: readonly M[]): M => join(t, 'eq', ...parts)

/** As a Said with inline math. */
export const said = (m: M): Said => ({ text: `$${m.tex}$`, spoken: m.sp })

/** In brackets. */
export function bracket(t: Toolkit, m: M): M {
  const [open, close] = t
    .speak(E.group(E.v('q')))
    .split('q')
    .map((s) => s.trim())
  return { tex: `\\left(${m.tex}\\right)`, sp: `${open ?? ''} ${m.sp} ${close ?? ''}` }
}

/** The answer box. */
export const box = (t: Toolkit): M => ({ tex: '\\square', sp: t.msg('alg.powers-logs.sp.box') })

/** The n-th root of `arg` (n = 2: square root). */
export function root(t: Toolkit, n: number, arg: M): M {
  return {
    tex: n === 2 ? `\\sqrt{${arg.tex}}` : `\\sqrt[${n}]{${arg.tex}}`,
    sp: t.say('alg.powers-logs.sp.root', { n: `r${n}`, a: arg.sp }).spoken,
  }
}

/** x to the power of an M (as exponent). */
export function power(t: Toolkit, base: M, exp: M, baseBracket = false): M {
  const b = baseBracket ? bracket(t, base) : base
  return {
    tex: `{${b.tex}}^{${exp.tex}}`,
    sp: t.say('alg.powers-logs.sp.power', { b: b.sp, e: exp.sp }).spoken,
  }
}

/** True if the LaTeX is a plain number or letter (no bracket needed after log). */
const simple = (tex: string): boolean =>
  /^(?:[\d.]+|[a-z]|\\square)$/.test(tex.replace(/\\text\{[’']\}|\{,\}|\\,|\s/g, ''))

/** log_b(arg); base 10 as log. `b` is a number or a letter. */
export function lg(t: Toolkit, b: number | string, arg: M): M {
  const a = simple(arg.tex) ? arg : bracket(t, arg)
  const head = b === 10 ? '\\log' : `\\log_{${typeof b === 'number' ? t.latex(E.num(b)) : b}}`
  return {
    tex: `${head} ${a.tex}`,
    sp:
      b === 10
        ? t.say('alg.powers-logs.sp.log10', { a: arg.sp }).spoken
        : t.say('alg.powers-logs.sp.log', {
            b: typeof b === 'number' ? t.speak(b) : b,
            a: arg.sp,
          }).spoken,
  }
}

/** c · log_b(arg) (c = 1: the log alone). */
export function times(t: Toolkit, c: M | number, m: M): M {
  if (c === 1) return m
  return join(t, 'mul', typeof c === 'number' ? nm(t, c) : c, m)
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

/** 1 over m, as a fraction. */
export const recip = (t: Toolkit, m: M): M => ({
  tex: `\\frac{1}{${m.tex}}`,
  sp: t.say('alg.powers-logs.sp.one-over', { a: m.sp }).spoken,
})

/** Math for a short literal piece of LaTeX that reads as written (letters, signs). */
export const lit = (tex: string, sp: string): M => ({ tex, sp })
