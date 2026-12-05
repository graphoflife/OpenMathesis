/**
 * Linear equations in one unknown as written (theory.md sections 1 and 5):
 * sides made of summands, their rendering, and the standard order of
 * equivalence transformations in the bar notation, ending with the check
 * (Probe). Shared by every generator of the topic and by eq.systems.
 */
import { E, type Equation, type Expr } from '@openmathesis/core'
import type { BalanceScaleScene, Said, Step, Toolkit } from '@openmathesis/pack-sdk'
import type { CollectData, Summand } from '../term-simplify/generators.ts'

/** The unknown is always x. */
export const X = 'x'
export const x = E.v(X)

// Writing equations --------------------------------------------------------------------

/**
 * A summand of one side as written:
 * - `x`: c·x; `n`: the number c;
 * - `b`: k(p·x + m), p = 1 when absent; `rev` writes the number first, k(m + p·x);
 *   k = 1 is a bracket without a factor, k = −1 a minus before a bracket;
 * - `f`: s·(p·x + m)/n, a fraction with x in the numerator; m = 0 writes p·x/n.
 */
export type Part =
  | { readonly t: 'x'; readonly c: number }
  | { readonly t: 'n'; readonly c: number }
  | {
      readonly t: 'b'
      readonly k: number
      readonly m: number
      readonly p?: number
      readonly rev?: boolean
    }
  | {
      readonly t: 'f'
      readonly s: 1 | -1
      readonly p: number
      readonly m: number
      readonly n: number
    }

export type BracketPart = Extract<Part, { t: 'b' }>
export type FractionPart = Extract<Part, { t: 'f' }>

/** An equation as written. */
export interface Sides {
  readonly l: readonly Part[]
  readonly r: readonly Part[]
}

/** A collected side: x·X + n. */
export interface Side {
  readonly x: number
  readonly n: number
}

export const xPart = (c: number): Part => ({ t: 'x', c })
export const nPart = (c: number): Part => ({ t: 'n', c })
export const bPart = (k: number, m: number, p = 1, rev = false): BracketPart => ({
  t: 'b',
  k,
  m,
  ...(p !== 1 ? { p } : {}),
  ...(rev ? { rev } : {}),
})

/** c·x in collected form; a minus is written into the number when it comes first. */
export function xTerm(c: number, first: boolean): Expr {
  const abs = Math.abs(c)
  const positive = abs === 1 ? x : E.mul(E.num(abs), x)
  if (c > 0) return positive
  if (!first) return E.neg(positive)
  return abs === 1 ? E.neg(x) : E.mul(E.num(c), x)
}

/** A value put in for x: in brackets when negative (theory.md: "brackets keep the minus"). */
export const valueFactor = (s: number) => (s < 0 ? E.group(E.num(s)) : E.num(s))

/** c·x with the value s in place of x: 3 · 7, 3(−9), (−9). */
export function xAt(c: number, s: number, first: boolean): Expr {
  const abs = Math.abs(c)
  const positive = abs === 1 ? valueFactor(s) : E.mul(E.num(abs), valueFactor(s))
  if (c > 0) return positive
  if (!first) return E.neg(positive)
  return abs === 1 ? E.neg(valueFactor(s)) : E.mul(E.num(c), valueFactor(s))
}

/** p·x + m (or m + p·x), optionally with a value in place of x. */
function innerExpr(p: number, m: number, rev: boolean, value?: number): Expr {
  if (value !== undefined && p === 1 && !rev) return E.add(E.num(value), E.num(m))
  const xs = (first: boolean) => (value === undefined ? xTerm(p, first) : xAt(p, value, first))
  return rev ? E.add(E.num(m), xs(false)) : E.add(xs(true), E.num(m))
}

/** k(p·x + m) as written in place `first` of its side, or with a value in place of x. */
export function bracketExpr(b: BracketPart, first: boolean, value?: number): Expr {
  const inner = E.group(innerExpr(b.p ?? 1, b.m, b.rev ?? false, value))
  if (b.k === 1) return inner
  if (b.k === -1) return E.neg(inner)
  if (b.k > 0 || first) return E.mul(E.num(b.k), inner)
  return E.neg(E.mul(E.num(-b.k), inner))
}

/** s·(p·x + m)/n, or with a value in place of x. */
export function fractionPartExpr(f: FractionPart, value?: number): Expr {
  const top = value === undefined ? xTerm(f.p, true) : xAt(f.p, value, true)
  const num = f.m === 0 ? top : E.add(top, E.num(f.m))
  const frac = E.frac(num, E.num(f.n))
  return f.s < 0 ? E.neg(frac) : frac
}

export function sideExpr(parts: readonly Part[], at?: number): Expr {
  if (parts.length === 0) return E.num(0)
  const terms = parts.map((p, i): Expr => {
    const first = i === 0
    switch (p.t) {
      case 'x':
        return at === undefined ? xTerm(p.c, first) : xAt(p.c, at, first)
      case 'n':
        return E.num(p.c)
      case 'b':
        return bracketExpr(p, first, at)
      case 'f':
        return fractionPartExpr(p, at)
    }
  })
  return terms.length === 1 ? terms[0]! : E.add(...terms)
}

export const eqOf = (s: Sides, at?: number): Equation => E.eq(sideExpr(s.l, at), sideExpr(s.r, at))

/** x·X + n as parts, the x-term first; 0 if both are 0. */
export function partsOf(side: Side): Part[] {
  const out: Part[] = []
  if (side.x !== 0) out.push(xPart(side.x))
  if (side.n !== 0 || side.x === 0) out.push(nPart(side.n))
  return out
}

/** Collected side; fractions count with their exact value only where it is whole. */
export function collectSide(parts: readonly Part[]): Side {
  let xs = 0
  let n = 0
  for (const p of parts) {
    if (p.t === 'x') xs += p.c
    else if (p.t === 'n') n += p.c
    else if (p.t === 'b') {
      xs += p.k * (p.p ?? 1)
      n += p.k * p.m
    } else {
      xs += (p.s * p.p) / p.n
      n += (p.s * p.m) / p.n
    }
  }
  return { x: xs, n }
}

/** Value of a side at x = s (whole for the data the generators build). */
export function valueAt(parts: readonly Part[], s: number): number {
  let sum = 0
  for (const p of parts) {
    if (p.t === 'x') sum += p.c * s
    else if (p.t === 'n') sum += p.c
    else if (p.t === 'b') sum += p.k * ((p.p ?? 1) * s + p.m)
    else sum += (p.s * (p.p * s + p.m)) / p.n
  }
  return sum
}

/** a·x + b = c·x + d after expanding and collecting. */
export interface Normal {
  readonly a: number
  readonly b: number
  readonly c: number
  readonly d: number
}

export function normal(s: Sides): Normal {
  const l = collectSide(s.l)
  const r = collectSide(s.r)
  return { a: l.x, b: l.n, c: r.x, d: r.n }
}

/** The solution, if there is exactly one and it is an integer. */
export function solutionOf(s: Sides): number | undefined {
  const { a, b, c, d } = normal(s)
  if (a === c || (d - b) % (a - c) !== 0) return undefined
  return (d - b) / (a - c) + 0
}

export const needsCollect = (parts: readonly Part[]) =>
  parts.filter((p) => p.t === 'x').length > 1 || parts.filter((p) => p.t === 'n').length > 1

/** The written side as term.collect data (for the expandable collecting step). */
function collectData(parts: readonly Part[]): CollectData {
  const items: Summand[] = parts.map((p) => {
    const c = p.t === 'x' || p.t === 'n' ? p.c : 0
    return { s: c < 0 ? -1 : 1, f: [{ c: Math.abs(c), v: p.t === 'x' ? X : '' }] }
  })
  return { items }
}

/** Balance scale for an equation with natural numbers only. */
export function balance(s: Sides): BalanceScaleScene | undefined {
  if ([...s.l, ...s.r].some((p) => p.t === 'b' || p.t === 'f' || p.c < 0)) return undefined
  const l = collectSide(s.l)
  const r = collectSide(s.r)
  return {
    type: 'balance-scale',
    variable: X,
    left: { x: l.x, units: l.n },
    right: { x: r.x, units: r.n },
  }
}

// Solving --------------------------------------------------------------------------------

/** One equivalence transformation, as written after the bar. */
export type Op =
  | { readonly kind: 'add' | 'sub'; readonly x: boolean; readonly n: number }
  | { readonly kind: 'mul' | 'div'; readonly n: number }
  | { readonly kind: 'expand'; readonly many?: boolean }
  | { readonly kind: 'collect' }

export interface Move {
  readonly op: Op
  readonly before: Sides
  readonly after: Sides
  readonly sub?: Step['sub']
  readonly uses?: string
}

/** One-step equation: x + a = b, x − a = b, a·x = b or x : a = b; `flip` puts x on the right. */
export interface OneStepData {
  readonly op: 'add' | 'sub' | 'mul' | 'div'
  readonly a: number
  readonly b: number
  readonly flip: boolean
}

const onestepSub = (data: OneStepData): Step['sub'] => ({
  skill: 'eq.onestep',
  generator: 'eq.onestep.basic',
  data,
})

/**
 * Moves from the collected sides L and R to x = s (theory.md section 5):
 * bring the x-terms to one side by subtracting the smaller one (adding it
 * when it is negative), so the coefficient stays positive; move the number;
 * divide by the coefficient.
 */
function finishMoves(start: Sides, L0: Side, R0: Side): Move[] {
  const moves: Move[] = []
  let L = L0
  let R = R0
  let cur = start
  const push = (op: Op, l: Side, r: Side, sub?: Step['sub']) => {
    const after = { l: partsOf(l), r: partsOf(r) }
    moves.push({ op, before: cur, after, ...(sub ? { sub, uses: 'eq.onestep' } : {}) })
    cur = after
    L = l
    R = r
  }
  const smaller = Math.min(L.x, R.x)
  if ((L.x !== 0 && R.x !== 0) || smaller < 0) {
    push(
      smaller > 0 ? { kind: 'sub', x: true, n: smaller } : { kind: 'add', x: true, n: -smaller },
      { x: L.x - smaller, n: L.n },
      { x: R.x - smaller, n: R.n },
    )
  }
  const left = L.x !== 0
  const xs = left ? L : R
  const other = left ? R : L
  if (xs.n !== 0) {
    const k = xs.n
    const sub =
      xs.x === 1
        ? onestepSub({ op: k > 0 ? 'add' : 'sub', a: Math.abs(k), b: other.n, flip: !left })
        : undefined
    const newX = { x: xs.x, n: 0 }
    const newOther = { x: 0, n: other.n - k }
    push(
      { kind: k > 0 ? 'sub' : 'add', x: false, n: Math.abs(k) },
      left ? newX : newOther,
      left ? newOther : newX,
      sub,
    )
  }
  const xs2 = left ? L : R
  const other2 = left ? R : L
  if (xs2.x !== 1) {
    const sub = onestepSub({ op: 'mul', a: xs2.x, b: other2.n, flip: !left })
    const newX = { x: 1, n: 0 }
    const newOther = { x: 0, n: other2.n / xs2.x }
    push({ kind: 'div', n: xs2.x }, left ? newX : newOther, left ? newOther : newX, sub)
  }
  return moves
}

/** True if the equation is k(x + m) = r with k ≥ 2 and r a multiple of k: divide first. */
function divideFirst(s: Sides): boolean {
  const [b] = s.l
  const [r] = s.r
  return (
    s.l.length === 1 &&
    s.r.length === 1 &&
    b?.t === 'b' &&
    (b.p ?? 1) === 1 &&
    !b.rev &&
    b.k >= 2 &&
    r?.t === 'n' &&
    r.c % b.k === 0
  )
}

/** Brackets expanded in place: k(p·x + m) becomes k·p·x + k·m. */
export function expandParts(parts: readonly Part[]): Part[] {
  return parts.flatMap((p) => {
    if (p.t !== 'b') return [p]
    const xs = xPart(p.k * (p.p ?? 1))
    const n = nPart(p.k * p.m)
    return p.rev ? [n, xs] : [xs, n]
  })
}

/** The moves of the standard order for an equation without fractions. */
export function linearMoves(data: Sides): Move[] {
  const moves: Move[] = []
  let cur: Sides = data
  const brackets = [...cur.l, ...cur.r].filter((p) => p.t === 'b').length
  if (divideFirst(data)) {
    const b = data.l[0] as BracketPart
    const r = data.r[0] as Part & { t: 'n' }
    const after = { l: [xPart(1), nPart(b.m)], r: [nPart(r.c / b.k)] }
    moves.push({ op: { kind: 'div', n: b.k }, before: cur, after })
    cur = after
  } else if (brackets > 0) {
    const after = { l: expandParts(cur.l), r: expandParts(cur.r) }
    moves.push({
      op: brackets > 1 ? { kind: 'expand', many: true } : { kind: 'expand' },
      before: cur,
      after,
      uses: 'term.expand',
    })
    cur = after
  }
  const lc = needsCollect(cur.l)
  const rc = needsCollect(cur.r)
  if (lc || rc) {
    const after = { l: partsOf(collectSide(cur.l)), r: partsOf(collectSide(cur.r)) }
    const sub =
      lc !== rc
        ? {
            skill: 'term.collect',
            generator: 'term.collect.basic',
            data: collectData(lc ? cur.l : cur.r),
          }
        : undefined
    moves.push({
      op: { kind: 'collect' },
      before: cur,
      after,
      uses: 'term.collect',
      ...(sub ? { sub } : {}),
    })
    cur = after
  }
  return [...moves, ...finishMoves(cur, collectSide(cur.l), collectSide(cur.r))]
}

// Rendering moves ------------------------------------------------------------------------

export function opSaid(op: Op, t: Toolkit): Said {
  switch (op.kind) {
    case 'add':
    case 'sub':
      return t.say(`eq.op.${op.kind}`, { n: op.x ? xTerm(op.n, true) : op.n })
    case 'mul':
    case 'div':
      return t.say(`eq.op.${op.kind}`, { n: op.n })
    case 'expand':
      return t.say(op.many ? 'eq.op.expand-all' : 'eq.op.expand')
    case 'collect':
      return t.say('eq.op.collect')
  }
}

/** What is written after the bar: −2x, +5, :3, ·4 (÷ and × in the en notation). */
export function opLatex(op: Op, t: Toolkit): string | undefined {
  switch (op.kind) {
    case 'add':
    case 'sub': {
      const n = t.latex(op.x ? xTerm(op.n, true) : E.num(op.n))
      return `${op.kind === 'add' ? '+' : '-'}${n}`
    }
    case 'mul':
      return `${t.notation.times === '×' ? '\\times' : '\\cdot'}${t.latex(E.num(op.n))}`
    case 'div':
      return `${t.notation.divide === '÷' ? '\\div' : '{:}\\,'}${t.latex(E.num(op.n))}`
    default:
      return undefined
  }
}

/** Two lines of the written solution, the operation after the bar. */
export function barMath(
  t: Toolkit,
  before: Equation,
  after: Equation,
  op: string | undefined,
): string {
  const line = (e: Equation) => `${t.latex(e.left)} &= ${t.latex(e.right)}`
  const bar = op ? ` &&\\vert\\; ${op}` : ''
  return `\\begin{aligned}${line(before)}${bar}\\\\${line(after)}\\end{aligned}`
}

export function moveStep(move: Move, t: Toolkit, scenes: boolean): Step {
  const after = eqOf(move.after)
  const scene = scenes ? balance(move.after) : undefined
  return {
    ...t.say('eq.step', { op: opSaid(move.op, t), eq: after }),
    math: barMath(t, eqOf(move.before), after, opLatex(move.op, t)),
    ...(scene ? { scene } : {}),
    ...(move.uses ? { uses: move.uses } : {}),
    ...(move.sub ? { sub: move.sub } : {}),
  }
}

/** The check in the original equation, then the solution (last step). */
export function checkStep(s: Sides, solution: number, t: Toolkit): Step {
  const sol = E.eq(x, E.num(solution))
  const value = valueAt(s.l, solution)
  const hasX = (parts: readonly Part[]) => parts.some((p) => p.t !== 'n')
  if (!hasX(s.r) || !hasX(s.l)) {
    const side = hasX(s.l) ? s.l : s.r
    const v = hasX(s.l) ? value : valueAt(s.r, solution)
    return t.say('eq.step.check-one', { check: E.eq(sideExpr(side, solution), E.num(v)), sol })
  }
  return t.say('eq.step.check-two', {
    left: E.eq(sideExpr(s.l, solution), E.num(value)),
    right: E.eq(sideExpr(s.r, solution), E.num(valueAt(s.r, solution))),
    sol,
  })
}

/** True if every line of the solution can be shown on a balance (natural numbers only). */
export function allNatural(moves: readonly Move[], start: Sides): boolean {
  return [start, ...moves.map((m) => m.after)].every((s) => balance(s) !== undefined)
}

/** The worked solution of a linear equation: the moves, then the check. */
export function solveSteps(data: Sides, t: Toolkit, scenes = true): Step[] {
  const moves = linearMoves(data)
  const shown = scenes && allNatural(moves, data)
  return [...moves.map((m) => moveStep(m, t, shown)), checkStep(data, solutionOf(data) ?? 0, t)]
}

/** The exact solution of a·x + b = c·x + d as a fraction (for bug values), if there is one. */
export function exactSolution(n: Normal): { n: number; d: number } | undefined {
  if (n.a === n.c) return undefined
  return { n: n.d - n.b, d: n.a - n.c }
}
