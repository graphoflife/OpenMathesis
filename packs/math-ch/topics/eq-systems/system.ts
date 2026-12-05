/**
 * Systems of two linear equations (theory.md section 1): how an equation is
 * written, its standard form a·x + b·y = c, the solution by Cramer's rule
 * (for checking only; the explanations use the school methods) and the
 * elimination plan of section 5.
 */
import { E, R, gcd, rat, type Equation, type Expr, type Rational } from '@openmathesis/core'
import type { Said, Toolkit } from '@openmathesis/pack-sdk'

export type Q = Rational
export type Var = 'x' | 'y'

/** How an equation is written. */
export type Line =
  /** a·x + b·y = c */
  | { readonly t: 'std'; readonly a: number; readonly b: number; readonly c: number }
  /** v = m·(other) + q: y = m·x + q, or x = m·y + q */
  | { readonly t: 'solved'; readonly v: Var; readonly m: number; readonly q: number }
  /** a·x = b·y + c (not in standard form) */
  | { readonly t: 'moved'; readonly a: number; readonly b: number; readonly c: number }

export interface Std {
  readonly a: number
  readonly b: number
  readonly c: number
}

export const X = E.v('x')
export const Y = E.v('y')
export const varExpr = (v: Var) => (v === 'x' ? X : Y)
export const other = (v: Var): Var => (v === 'x' ? 'y' : 'x')

export function stdOf(l: Line): Std {
  switch (l.t) {
    case 'std':
      return l
    case 'solved':
      return l.v === 'y' ? { a: -l.m, b: 1, c: l.q } : { a: 1, b: -l.m, c: l.q }
    case 'moved':
      return { a: l.a, b: -l.b, c: l.c }
  }
}

export const det = (p: Std, q: Std) => p.a * q.b - q.a * p.b

/** The solution of two standard-form equations, or undefined if there is no single one. */
export function solveStd(p: Std, q: Std): [Q, Q] | undefined {
  const D = det(p, q)
  if (D === 0) return undefined
  return [rat(p.c * q.b - q.c * p.b, D), rat(p.a * q.c - q.a * p.c, D)]
}

export const coef = (s: Std, v: Var) => (v === 'x' ? s.a : s.b)

/** Terminating decimals only (they can be typed and shown). */
export function terminating(q: Q): boolean {
  let d = q.d
  while (d % 2 === 0) d /= 2
  while (d % 5 === 0) d /= 5
  return d === 1
}

export const num = (v: Q | number): Expr => (typeof v === 'number' ? E.num(v) : E.num(v.n, v.d))

/** The value put in for a variable, in brackets when negative. */
const valueOf = (v: Q | number): Expr => {
  const q = typeof v === 'number' ? rat(v) : v
  return R.sign(q) < 0 ? E.group(num(q)) : num(q)
}

/** k·v, with k = 1 as v and k = −1 as −v; `at` puts a value in for v. */
function termOf(k: number, v: Var, at?: Q | number): Expr {
  if (at !== undefined) return k === 1 ? valueOf(at) : E.mul(E.num(k), valueOf(at))
  const ve = varExpr(v)
  if (k === 1) return ve
  if (k === -1) return E.neg(ve)
  return E.mul(E.num(k), ve)
}

/** Values put in for the variables (one or both). */
export type At = { readonly x?: Q; readonly y?: Q }

export const atPair = (p: readonly [Q, Q]): At => ({ x: p[0], y: p[1] })

/** A sum of terms, written with minus signs where a term is negative. */
export function sumOf(parts: readonly (readonly [number, Var | undefined])[], at?: At): Expr {
  const terms: Expr[] = []
  for (const [k, v] of parts) {
    if (k === 0) continue
    const value = v === undefined ? undefined : at?.[v]
    const abs = Math.abs(k)
    const body = v === undefined ? E.num(abs) : termOf(abs, v, value)
    if (terms.length === 0) terms.push(k < 0 ? (v === undefined ? E.num(k) : negate(body)) : body)
    else terms.push(k < 0 ? negate(body) : body)
  }
  if (terms.length === 0) return E.num(0)
  return terms.length === 1 ? terms[0]! : E.add(...terms)
}

/** −body: a number turns negative, a product keeps its dot ("−2 · 3"). */
const negate = (body: Expr): Expr => (body.t === 'num' ? E.num(-body.v.n, body.v.d) : E.neg(body))

/** The equation as written; `at` puts values in (checks, putting back). */
export function lineEq(l: Line, at?: At): Equation {
  switch (l.t) {
    case 'std':
      return E.eq(
        sumOf(
          [
            [l.a, 'x'],
            [l.b, 'y'],
          ],
          at,
        ),
        E.num(l.c),
      )
    case 'solved': {
      const o = other(l.v)
      const own = at?.[l.v]
      const left = own === undefined ? varExpr(l.v) : valueOf(own)
      return E.eq(
        left,
        sumOf(
          [
            [l.m, o],
            [l.q, undefined],
          ],
          at,
        ),
      )
    }
    case 'moved':
      return E.eq(
        sumOf([[l.a, 'x']], at),
        sumOf(
          [
            [l.b, 'y'],
            [l.c, undefined],
          ],
          at,
        ),
      )
  }
}

export const stdEq = (s: Std): Equation => lineEq({ t: 'std', ...s })

/** A one-variable equation k·v + n = r (n may be 0). */
export const oneVarEq = (k: number, v: Var, n: number, r: number | Q): Equation =>
  E.eq(
    sumOf([
      [k, v],
      [n, undefined],
    ]),
    num(r),
  )

/** (5 | 3) as LaTeX. */
export const pairLatex = (t: Toolkit, p: readonly [Q, Q]) =>
  `\\left(${t.latex(num(p[0]))} \\mid ${t.latex(num(p[1]))}\\right)`

/** A pair as shown and read aloud. */
export function pairSaid(t: Toolkit, p: readonly [Q, Q]): Said {
  return {
    text: `$${pairLatex(t, p)}$`,
    spoken: t.say('eq.system.pair.read', { x: p[0], y: p[1] }).spoken,
  }
}

/** L = {(5 | 3)}. */
export function setSaid(t: Toolkit, p: readonly [Q, Q]): Said {
  const letter = t.msg('eq.system.set.letter')
  return {
    text: `$${letter} = \\{${pairLatex(t, p)}\\}$`,
    spoken: t.say('eq.system.set.read', { x: p[0], y: p[1] }).spoken,
  }
}

/** The system one equation under the other, with I and II in front. */
export function systemSaid(t: Toolkit, one: Line, two: Line): Said {
  const row = (label: string, l: Line) => {
    const e = lineEq(l)
    return `\\text{${label}}\\quad & ${t.latex(e.left)} = ${t.latex(e.right)}`
  }
  return {
    text: `$\\begin{array}{ll}${row('I', one)}\\\\${row('II', two)}\\end{array}$`,
    spoken: t.say('eq.system.read', { one: lineEq(one), two: lineEq(two) }).spoken,
  }
}

export const samePair = (p: readonly [Q, Q], q: readonly [Q, Q]) =>
  R.eq(p[0], q[0]) && R.eq(p[1], q[1])

// The elimination plan ---------------------------------------------------------------

export interface Plan {
  /** The variable that drops out. */
  readonly v: Var
  /** Multipliers of I and II (1 = unchanged). */
  readonly k1: number
  readonly k2: number
  /** Add the equations, or subtract II from I (equal coefficients). */
  readonly op: 'add' | 'sub'
}

const lcm = (a: number, b: number) => (a / gcd(a, b)) * b

function planFor(p: Std, q: Std, v: Var): { plan: Plan; cost: number } {
  const c1 = coef(p, v)
  const c2 = coef(q, v)
  if (c1 === -c2) return { plan: { v, k1: 1, k2: 1, op: 'add' }, cost: 0 }
  if (c1 === c2) return { plan: { v, k1: 1, k2: 1, op: 'sub' }, cost: 0.5 }
  if (c2 % c1 === 0) return { plan: { v, k1: -c2 / c1, k2: 1, op: 'add' }, cost: 1 }
  if (c1 % c2 === 0) return { plan: { v, k1: 1, k2: -c1 / c2, op: 'add' }, cost: 1 }
  const L = lcm(Math.abs(c1), Math.abs(c2))
  const k1 = L / Math.abs(c1)
  const k2 = (c1 * c2 > 0 ? -1 : 1) * (L / Math.abs(c2))
  return { plan: { v, k1, k2, op: 'add' }, cost: 2 + L / 100 }
}

/** Section 5: opposite or equal coefficients first, then one multiplied, then both. */
export function planOf(p: Std, q: Std): Plan {
  // A negative multiplier costs a little more: II · 3 before II · (−2).
  const cost = (c: { plan: Plan; cost: number }) =>
    c.cost +
    (c.plan.k1 < 0 || c.plan.k2 < 0 ? 0.1 : 0) +
    (Math.abs(c.plan.k1) + Math.abs(c.plan.k2)) / 1000
  const px = planFor(p, q, 'x')
  const py = planFor(p, q, 'y')
  return cost(py) < cost(px) ? py.plan : px.plan
}

export const scaled = (s: Std, k: number): Std => ({ a: k * s.a, b: k * s.b, c: k * s.c })

/** The one-variable equation after the elimination: coefficient and right side. */
export function eliminated(p: Std, q: Std, plan: Plan): { k: number; r: number } {
  const P = scaled(p, plan.k1)
  const Qs = scaled(q, plan.op === 'sub' ? -plan.k2 : plan.k2)
  const keep = other(plan.v)
  return { k: coef(P, keep) + coef(Qs, keep), r: P.c + Qs.c }
}
