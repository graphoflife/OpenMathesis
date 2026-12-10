/**
 * Solution sets of inequalities (theory.md section 1) as plain JSON, and how
 * they are written. An inequality is a chain of expressions and relation signs
 * (the data's `Rel`), written and read as core's relation `E.rel`. There is no
 * set or interval answer kind (theory.md section 7): items offer the solution
 * sets as a choice, with the note's typical mistakes as the wrong options.
 */
import { E, fractionExpr, R, rat, type Expr, type Rational, type RelOp } from '@openmathesis/core'
import { mathRich, type BugDef, type Said, type Toolkit } from '@openmathesis/pack-sdk'

export type Rel = 'lt' | 'le' | 'gt' | 'ge'
export const RELS: readonly Rel[] = ['lt', 'le', 'gt', 'ge']

export const x = E.v('x')

const OP: Record<Rel, RelOp> = { lt: '<', le: '≤', gt: '>', ge: '≥' }
const LATEX: Record<Rel, string> = { lt: '<', le: '\\le', gt: '>', ge: '\\ge' }
const FLIP: Record<Rel, Rel> = { lt: 'gt', le: 'ge', gt: 'lt', ge: 'le' }
const TOGGLE: Record<Rel, Rel> = { lt: 'le', le: 'lt', gt: 'ge', ge: 'gt' }

/** The reversed sign: < ↔ >, ≤ ↔ ≥. */
export const flip = (r: Rel): Rel => FLIP[r]
/** Strictness changed: < ↔ ≤, > ↔ ≥. */
export const toggle = (r: Rel): Rel => TOGGLE[r]
export const isStrict = (r: Rel): boolean => r === 'lt' || r === 'gt'
/** True for < and ≤ ("the left side is below"). */
export const isBelow = (r: Rel): boolean => r === 'lt' || r === 'le'

/** True if `cmp` (the sign of left − right) satisfies the relation. */
export function holds(rel: Rel, cmp: number): boolean {
  switch (rel) {
    case 'lt':
      return cmp < 0
    case 'le':
      return cmp <= 0
    case 'gt':
      return cmp > 0
    case 'ge':
      return cmp >= 0
  }
}

/** A boundary v + s·√q (just v when q is absent). */
export interface Bd {
  readonly v: Rational
  readonly q?: number
  readonly s?: 1 | -1
}

export const bd = (n: number, d = 1): Bd => ({ v: rat(n, d) })
export const bdOf = (v: Rational): Bd => ({ v })

export function bdValue(b: Bd): number {
  return R.toNumber(b.v) + (b.q ? (b.s ?? 1) * Math.sqrt(b.q) : 0)
}

/** The boundary as math: 4, −7/2, 1 + √2, −√3. */
export function bdExpr(b: Bd): Expr {
  if (!b.q) return fractionExpr(b.v)
  const root = E.fn('sqrt', E.num(b.q))
  if (b.v.n === 0) return b.s === -1 ? E.neg(root) : root
  return b.s === -1 ? E.sub(fractionExpr(b.v), root) : E.add(fractionExpr(b.v), root)
}

export const isExactInteger = (b: Bd): boolean => !b.q && R.isInteger(b.v)

/** A solution set of one variable. */
export type IneqSet =
  | { readonly k: 'ray'; readonly rel: Rel; readonly r: Bd }
  | { readonly k: 'in' | 'out'; readonly lo: Bd; readonly hi: Bd; readonly strict: boolean }
  | { readonly k: 'all' | 'none' }
  | { readonly k: 'only' | 'except'; readonly r: Bd }

export const ray = (rel: Rel, r: Bd): IneqSet => ({ k: 'ray', rel, r })
export const between = (lo: Bd, hi: Bd, strict: boolean): IneqSet => ({ k: 'in', lo, hi, strict })
export const outside = (lo: Bd, hi: Bd, strict: boolean): IneqSet => ({ k: 'out', lo, hi, strict })

const key = (s: IneqSet): string => JSON.stringify(s)
export const sameSet = (a: IneqSet, b: IneqSet): boolean => key(a) === key(b)

/** Between ↔ outside with the same boundaries and strictness; other sets unchanged. */
export function swapped(s: IneqSet): IneqSet {
  if (s.k === 'in') return outside(s.lo, s.hi, s.strict)
  if (s.k === 'out') return between(s.lo, s.hi, s.strict)
  return s
}

/** The set with < ↔ ≤ (boundaries in or out). */
export function toggled(s: IneqSet): IneqSet {
  if (s.k === 'ray') return ray(toggle(s.rel), s.r)
  if (s.k === 'in' || s.k === 'out') return { ...s, strict: !s.strict }
  return s
}

/** A chain of expressions and signs as one relation: "x ≤ 3", "−2 < x < 3", "7 − 2x ≥ 1". */
export const relExpr = ([first, ...rest]: readonly [Expr, ...(Expr | Rel)[]]): Expr =>
  E.rel(first, ...rest.map((p) => (typeof p === 'string' ? OP[p] : p)))

/** The chain shown and read aloud. */
export const relSaid = (t: Toolkit, pieces: readonly [Expr, ...(Expr | Rel)[]]): Said =>
  t.mathSaid(relExpr(pieces))

/** The same chain as LaTeX without dollars, for `math` of steps and rules. */
export const relLatex = (t: Toolkit, pieces: readonly [Expr, ...(Expr | Rel)[]]): string =>
  t.latex(relExpr(pieces))

/**
 * The sign alone as inline math, for "the sign ≤". Core has no expression for a bare
 * relation sign, so its words stay in the messages (`eq.ineq.rel.*`).
 */
export const relSign = (t: Toolkit, rel: Rel): Said => ({
  text: mathRich(LATEX[rel]),
  spoken: t.msg(`eq.ineq.rel.${rel}`),
})

/** A solution set as the student reads it in the choices. */
export function setSaid(t: Toolkit, s: IneqSet, v: Expr = x): Said {
  switch (s.k) {
    case 'ray':
      return relSaid(t, [v, s.rel, bdExpr(s.r)])
    case 'in': {
      const r = s.strict ? 'lt' : 'le'
      return relSaid(t, [bdExpr(s.lo), r, v, r, bdExpr(s.hi)])
    }
    case 'out':
      return t.say('eq.ineq.set.out', {
        left: relSaid(t, [v, s.strict ? 'lt' : 'le', bdExpr(s.lo)]),
        right: relSaid(t, [v, s.strict ? 'gt' : 'ge', bdExpr(s.hi)]),
      })
    case 'all':
      return t.say('eq.ineq.set.all', { x: v })
    case 'none':
      return t.say('eq.ineq.set.none', { x: v })
    case 'only':
      return t.say('eq.ineq.set.only', { eq: E.eq(v, bdExpr(s.r)) })
    case 'except':
      return t.say('eq.ineq.set.except', { x: v, r: bdExpr(s.r) })
  }
}

/** One option of a set choice; `tag` when it is a known mistake. */
export interface SetOption {
  readonly set: IneqSet
  readonly tag?: string
}

/**
 * The options of a set choice: the right set, then the candidates (bug sets
 * first) without repeats, at most `max`, turned by `rot` so the right one is
 * not always first.
 */
export function setOptions(
  right: IneqSet,
  candidates: readonly (SetOption | undefined)[],
  rot: number,
  max = 4,
): SetOption[] {
  const out: SetOption[] = [{ set: right }]
  for (const c of candidates) {
    if (out.length >= max) break
    if (c && !out.some((o) => sameSet(o.set, c.set))) out.push(c)
  }
  const k = rot % out.length
  return [...out.slice(k), ...out.slice(0, k)]
}

export const rightIndex = (options: readonly SetOption[], right: IneqSet): number =>
  options.findIndex((o) => sameSet(o.set, right))

/** The tagged options as choice bugs. */
export const optionBugs = (options: readonly SetOption[]): BugDef[] =>
  options.flatMap((o, index) =>
    o.tag ? [{ tag: o.tag, answer: { kind: 'choice' as const, index } }] : [],
  )

/** A rational value as math: 4, −7/2. */
export const valueExpr = (v: Rational): Expr => fractionExpr(v)
