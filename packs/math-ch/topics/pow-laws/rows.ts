/**
 * Math for the laws of powers as a Said. Core writes a product of powers of one
 * letter without a dot (a³a⁴); the laws are about exactly these factors, so a
 * row writes them with a dot (a³ · a⁴). Core reads 10⁻³ as "10 hoch Klammer
 * auf minus 3 Klammer zu"; the spoken form here drops the bracket after the
 * power word ("10 hoch minus 3"). Both are derived from the toolkit, so they
 * follow the locale.
 */
import { E, type Equation, type Expr } from '@openmathesis/core'
import type { Said, Toolkit } from '@openmathesis/pack-sdk'

/** One side of a row: an expression, or factors joined by a written dot. */
export type Side = Expr | readonly Expr[]

const isFactors = (s: Side): s is readonly Expr[] => Array.isArray(s)

function between(whole: string, left: string, right: string): string {
  return whole.slice(left.length, whole.length - right.length)
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** "10 hoch Klammer auf minus 3 Klammer zu" → "10 hoch minus 3". */
export function fixSpoken(t: Toolkit, spoken: string): string {
  const q = E.v('q')
  const r = E.v('r')
  const power = between(t.speak(E.pow(q, r)), 'q', 'r')
  const [open, close] = t
    .speak(E.group(q))
    .split('q')
    .map((s) => s.trim())
  const minus = between(t.speak(E.neg(r)), '', 'r').trim()
  if (!open || !close || !minus) return spoken
  const pattern = new RegExp(
    `${escape(power)}${escape(open)} (${escape(minus)} \\d+) ${escape(close)}`,
    'g',
  )
  return spoken.replace(pattern, `${power}$1`)
}

function hasLetters(factors: readonly Expr[]): boolean {
  const visit = (e: Expr): boolean => {
    switch (e.t) {
      case 'var':
        return e.name !== '□'
      case 'num':
      case 'mixed':
        return false
      case 'neg':
      case 'group':
        return visit(e.arg)
      case 'pow':
        return visit(e.base) || visit(e.exp)
      case 'add':
      case 'mul':
        return e.args.some(visit)
      case 'div':
        return visit(e.num) || visit(e.den)
      default:
        return false
    }
  }
  return factors.some(visit)
}

const box = (t: Toolkit) => ({
  text: (s: string) => s.replaceAll('□', '\\square'),
  spoken: (s: string) => s.replaceAll('□', t.msg('pow.box')),
})

/** Sides joined by "=", each an expression or factors with a written dot. */
export function row(t: Toolkit, ...sides: readonly Side[]): Said {
  const times = {
    latex: between(t.latex(E.mul(E.num(2), E.num(3))), '2', '3'),
    spoken: between(t.speak(E.mul(E.num(2), E.num(3))), '2', '3'),
  }
  const equals = between(t.speak(E.eq(E.num(2), E.num(3))), '2', '3')
  const latexOf = (s: Side) =>
    isFactors(s)
      ? s.map((f) => t.latex(f)).join(hasLetters(s) ? ' \\cdot ' : times.latex)
      : t.latex(s)
  const spokenOf = (s: Side) =>
    isFactors(s) ? s.map((f) => t.speak(f)).join(times.spoken) : t.speak(s)
  const b = box(t)
  return {
    text: b.text(`$${sides.map(latexOf).join(' = ')}$`),
    spoken: b.spoken(fixSpoken(t, sides.map(spokenOf).join(equals))),
  }
}

/** One expression or equation as a Said, with the spoken form of `row`. */
export function said(t: Toolkit, e: Expr | Equation): Said {
  const b = box(t)
  return {
    text: b.text(t.math(e)),
    spoken: b.spoken(fixSpoken(t, t.speak(e))),
  }
}

/** Several rows, separated by commas. */
export function list(t: Toolkit, items: readonly Said[]): Said {
  return {
    text: items.map((s) => s.text).join(', '),
    spoken: items.map((s) => s.spoken).join(', '),
  }
}
