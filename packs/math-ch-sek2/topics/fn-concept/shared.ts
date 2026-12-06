/**
 * Shared helpers of fn.concept: function rules as plain JSON (polynomials up to degree 2, k/(mx − n),
 * √(px + s) + k), their terms with any input put in for x, their values, and how to write f(a),
 * f⁻¹ and relations such as x ≥ 3 in every locale.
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

/** c · arg as written: arg, −arg, 3arg, −2 · (−3); undefined for c = 0. */
export function coefTerm(c: number | Rational, arg: Expr): Expr | undefined {
  const r = toR(c)
  if (r.n === 0) return undefined
  const abs = R.abs(r)
  const body = R.eq(abs, R.ONE) ? arg : E.mul(E.fractionExpr(abs), arg)
  return r.n < 0 ? E.neg(body) : body
}

/** A sum of terms; a negative number at the end is written as a subtraction. */
export function sum(terms: readonly (Expr | undefined)[], constant: number | Rational = 0): Expr {
  const c = toR(constant)
  const list = terms.filter((e): e is Expr => e !== undefined)
  if (c.n !== 0) list.push(E.fractionExpr(c))
  if (list.length === 0) return E.num(0)
  if (list.length === 1) return list[0]!
  return E.add(...list)
}

/** c2·v² + c1·v + c0 collected, in the variable v. */
export function polyTerm(c: Poly, v: Expr = x): Expr {
  return sum([coefTerm(c[2], E.pow(v, 2)), coefTerm(c[1], v)], c[0])
}

/** m·v + q with rational m and q. */
export function linTerm(m: Rational, q: Rational, v: Expr = x): Expr {
  return sum([coefTerm(m, v)], q)
}

/** The rule's term with `arg` put in for every x (in brackets where needed). */
export function termOf(rule: Rule, arg: Expr = x): Expr {
  switch (rule.t) {
    case 'poly':
      return sum(
        [coefTerm(rule.c[2], E.pow(wrap(arg), 2)), coefTerm(rule.c[1], wrap(arg))],
        rule.c[0],
      )
    case 'frac':
      return E.frac(E.num(rule.k), sum([coefTerm(rule.m, wrap(arg))], -rule.n))
    case 'root': {
      const inner = rule.p === 1 && rule.s === 0 ? arg : sum([coefTerm(rule.p, wrap(arg))], rule.s)
      return sum([E.fn('sqrt', inner)], rule.k)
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

/**
 * A whole number as the argument of f: written as a name, so that f(−3) is set without a dot
 * (core sets a dot before a bracket of numbers, as in 2 · (−3)). Other arguments stay as they are.
 */
function argument(arg: Expr): Expr {
  if (arg.t === 'num' && arg.v.d === 1) return E.v(String(arg.v.n))
  if (arg.t === 'neg' && arg.arg.t === 'num' && arg.arg.v.d === 1) return E.v(String(-arg.arg.v.n))
  return arg
}

/** f(arg) as written: the name, then the input in brackets. */
export const call = (name: string, arg: Expr): Expr => E.mul(E.v(name), E.group(argument(arg)))

/** f⁻¹(arg). */
export const callInverse = (name: string, arg: Expr): Expr =>
  E.mul(E.pow(E.v(name), E.num(-1)), E.group(argument(arg)))

/** "f(x) = 2x + 1". */
export const ruleEq = (name: string, rule: Rule, v: Expr = x) =>
  E.eq(call(name, v), termOf(rule, v))

/** A whole number as an expression, negative in brackets (an input put in for x). */
export const input = (a: number): Expr => wrap(E.num(a))

/** A relation such as x ≥ 3 or x ≠ −2, as display text with a spoken form. */
export type Rel = 'geq' | 'gt' | 'leq' | 'lt' | 'neq'

const REL_LATEX: Record<Rel, string> = {
  geq: '\\geq',
  gt: '>',
  leq: '\\leq',
  lt: '<',
  neq: '\\neq',
}

const asExpr = (v: string | number | Rational | Expr): Expr =>
  typeof v === 'string'
    ? E.v(v)
    : typeof v === 'number' || R.isRational(v)
      ? E.fractionExpr(toR(v))
      : v

/** "x ≥ 3": one piece of math; the spoken form reads the relation in words. */
export function rel(
  t: Toolkit,
  left: string | Expr,
  op: Rel,
  right: number | Rational | Expr,
): Said {
  const l = asExpr(left)
  const r = asExpr(right)
  return {
    text: `$${t.latex(l)} ${REL_LATEX[op]} ${t.latex(r)}$`,
    spoken: `${t.speak(l)} ${t.msg(`fn.concept.rel.${op}`)} ${t.speak(r)}`,
  }
}

/** Two conditions at once: "x ≥ 2 and x ≠ 5". */
export function both(t: Toolkit, a: Said, b: Said): Said {
  return t.say('fn.concept.both', { a, b })
}

/** A point (a | b) in the locale's notation, (a, b) in English: one piece of math. */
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
