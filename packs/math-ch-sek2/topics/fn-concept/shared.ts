/**
 * Shared helpers of fn.concept: function rules as plain JSON (polynomials up to degree 2, k/(mx − n),
 * √(px + s) + k), their terms with any input put in for x, their values, and points (a | b) in
 * every locale. f(a), f⁻¹(a), sums and relations are core's (E.apply, E.sum, E.term, E.rel).
 */
import { E, R, rat, type Expr, type Rational } from '@openmathesis/core'
import type { Said, Toolkit } from '@openmathesis/pack-sdk'

export const x = E.v('x')

/** A number or rational as a rational. */
export const toR = (v: number | Rational): Rational => (typeof v === 'number' ? rat(v) : v)

/** c2·x² + c1·x + c0 as [c0, c1, c2]. */
export type Poly = readonly [number, number, number]

export type Rule =
  /** c2·x² + c1·x + c0. */
  | { readonly t: 'poly'; readonly c: Poly }
  /** k / (m·x − n). */
  | { readonly t: 'frac'; readonly k: number; readonly m: number; readonly n: number }
  /** √(p·x + s) + k. */
  | { readonly t: 'root'; readonly p: number; readonly s: number; readonly k: number }

export const poly = (c0: number, c1: number, c2 = 0): Rule => ({ t: 'poly', c: [c0, c1, c2] })
export const line = (m: number, q: number): Rule => poly(q, m)

const isAtom = (e: Expr) => e.t === 'var' || (e.t === 'num' && e.v.n >= 0)

/** The input as it is put in for x: in brackets unless it is a letter or a positive number. */
export const wrap = (arg: Expr): Expr => (isAtom(arg) ? arg : E.group(arg))

/**
 * The constant summand of a term (E.sum leaves it out for 0). Written as E.fractionExpr does
 * (−3 as the negation of 3), the shape the answer terms of this topic have always had.
 */
export const constant = (c: number | Rational): Expr | undefined =>
  toR(c).n === 0 ? undefined : E.fractionExpr(toR(c))

/** The rule's term with `arg` put in for every x (in brackets where needed). */
export function termOf(rule: Rule, arg: Expr = x): Expr {
  switch (rule.t) {
    case 'poly':
      return E.sum([
        E.term(rule.c[2], E.pow(wrap(arg), 2)),
        E.term(rule.c[1], wrap(arg)),
        constant(rule.c[0]),
      ])
    case 'frac':
      return E.frac(E.num(rule.k), E.sum([E.term(rule.m, wrap(arg)), constant(-rule.n)]))
    case 'root': {
      const inner =
        rule.p === 1 && rule.s === 0 ? arg : E.sum([E.term(rule.p, wrap(arg)), constant(rule.s)])
      return E.sum([E.fn('sqrt', inner), constant(rule.k)])
    }
  }
}

/** The value of the rule at a whole number (undefined outside the domain or if not whole for roots). */
export function valueAt(rule: Rule, a: number): Rational | undefined {
  switch (rule.t) {
    case 'poly':
      return rat(rule.c[2] * a * a + rule.c[1] * a + rule.c[0])
    case 'frac': {
      const den = rule.m * a - rule.n
      return den === 0 ? undefined : rat(rule.k, den)
    }
    case 'root': {
      const radicand = rule.p * a + rule.s
      const root = Math.round(Math.sqrt(Math.max(radicand, 0)))
      return radicand < 0 || root * root !== radicand ? undefined : rat(root + rule.k)
    }
  }
}

/** valueAt as a number (NaN outside the domain). */
export const valueNum = (rule: Rule, a: number) => {
  const v = valueAt(rule, a)
  return v === undefined ? NaN : R.toNumber(v)
}

/** "f(x) = 2x + 1". */
export const ruleEq = (name: string, rule: Rule, v: Expr = x) =>
  E.eq(E.apply(name, v), termOf(rule, v))

/** A whole number as an expression, negative in brackets (an input put in for x). */
export const input = (a: number): Expr => wrap(E.num(a))

/** Two conditions at once: "x ≥ 2 and x ≠ 5". */
export function both(t: Toolkit, a: Expr, b: Expr): Said {
  return t.say('fn.concept.both', { a, b })
}

/**
 * A point (a | b) in the locale's notation, (a, b) in English: one piece of math. Core has no
 * node for a point.
 */
export function point(t: Toolkit, a: number | Rational, b: number | Rational): Said {
  const [la, lb] = [a, b].map((v) => t.latex(E.fractionExpr(toR(v))))
  const sep = t.locale === 'en' ? ',' : ' \\mid'
  return {
    text: `$\\left(${la}${sep} ${lb}\\right)$`,
    spoken: t.say('fn.concept.pt', { x: E.fractionExpr(toR(a)), y: E.fractionExpr(toR(b)) }).spoken,
  }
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
