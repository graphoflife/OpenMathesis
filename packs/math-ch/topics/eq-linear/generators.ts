/**
 * Equations (theory.md, skills eq.onestep and eq.linear). Both generators
 * explain with equivalence transformations in the bar notation of section 1
 * and end with the check (Probe). The last one or two lines of every linear
 * equation are a one-step equation, so those steps expand into eq.onestep;
 * a side that needs collecting expands into term.collect.
 */
import { E, rat, type Equation, type Expr, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BalanceScaleScene,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import type { CollectData, Summand } from '../term-simplify/generators.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** The unknown is always x. */
const X = 'x'
const x = E.v(X)

// Writing equations --------------------------------------------------------------------

/** A summand of one side as written: c·x, a number c, or k(x + m). */
export type Part =
  | { readonly t: 'x'; readonly c: number }
  | { readonly t: 'n'; readonly c: number }
  | { readonly t: 'b'; readonly k: number; readonly m: number }

/** An equation as written. */
export interface Sides {
  readonly l: readonly Part[]
  readonly r: readonly Part[]
}

/** A collected side: x·X + n. */
interface Side {
  readonly x: number
  readonly n: number
}

const xPart = (c: number): Part => ({ t: 'x', c })
const nPart = (c: number): Part => ({ t: 'n', c })

/** c·x in collected form; a minus is written into the number when it comes first. */
function xTerm(c: number, first: boolean): Expr {
  const abs = Math.abs(c)
  const positive = abs === 1 ? x : E.mul(E.num(abs), x)
  if (c > 0) return positive
  if (!first) return E.neg(positive)
  return abs === 1 ? E.neg(x) : E.mul(E.num(c), x)
}

/** k(x + m), or with a value in place of x. */
function bracketExpr(k: number, m: number, value?: number): Expr {
  const inner = value === undefined ? x : E.num(value)
  return E.mul(E.num(k), E.group(E.add(inner, E.num(m))))
}

/** A value put in for x: in brackets when negative (theory.md: "brackets keep the minus"). */
const valueFactor = (s: number) => (s < 0 ? E.group(E.num(s)) : E.num(s))

/** c·x with the value s in place of x: 3 · 7, 3(−9), (−9). */
function xAt(c: number, s: number, first: boolean): Expr {
  const abs = Math.abs(c)
  const positive = abs === 1 ? valueFactor(s) : E.mul(E.num(abs), valueFactor(s))
  if (c > 0) return positive
  if (!first) return E.neg(positive)
  return abs === 1 ? E.neg(valueFactor(s)) : E.mul(E.num(c), valueFactor(s))
}

function sideExpr(parts: readonly Part[], at?: number): Expr {
  if (parts.length === 0) return E.num(0)
  const terms = parts.map((p, i): Expr => {
    const first = i === 0
    switch (p.t) {
      case 'x':
        return at === undefined ? xTerm(p.c, first) : xAt(p.c, at, first)
      case 'n':
        return E.num(p.c)
      case 'b':
        return bracketExpr(p.k, p.m, at)
    }
  })
  return terms.length === 1 ? terms[0]! : E.add(...terms)
}

const eqOf = (s: Sides, at?: number): Equation => E.eq(sideExpr(s.l, at), sideExpr(s.r, at))

/** x·X + n as parts, the x-term first; 0 if both are 0. */
function partsOf(side: Side): Part[] {
  const out: Part[] = []
  if (side.x !== 0) out.push(xPart(side.x))
  if (side.n !== 0 || side.x === 0) out.push(nPart(side.n))
  return out
}

function collectSide(parts: readonly Part[]): Side {
  let xs = 0
  let n = 0
  for (const p of parts) {
    if (p.t === 'x') xs += p.c
    else if (p.t === 'n') n += p.c
    else {
      xs += p.k
      n += p.k * p.m
    }
  }
  return { x: xs, n }
}

function valueAt(parts: readonly Part[], s: number): number {
  const side = collectSide(parts)
  return side.x * s + side.n
}

/** a·x + b = c·x + d after expanding and collecting. */
interface Normal {
  readonly a: number
  readonly b: number
  readonly c: number
  readonly d: number
}

function normal(s: Sides): Normal {
  const l = collectSide(s.l)
  const r = collectSide(s.r)
  return { a: l.x, b: l.n, c: r.x, d: r.n }
}

/** The solution, if there is exactly one and it is an integer. */
function solutionOf(s: Sides): number | undefined {
  const { a, b, c, d } = normal(s)
  if (a === c || (d - b) % (a - c) !== 0) return undefined
  return (d - b) / (a - c) + 0
}

const needsCollect = (parts: readonly Part[]) =>
  parts.filter((p) => p.t === 'x').length > 1 || parts.filter((p) => p.t === 'n').length > 1

/** The written side as term.collect data (for the expandable collecting step). */
function collectData(parts: readonly Part[]): CollectData {
  const items: Summand[] = parts.map((p) => {
    const c = p.t === 'b' ? 0 : p.c
    return { s: c < 0 ? -1 : 1, f: [{ c: Math.abs(c), v: p.t === 'x' ? X : '' }] }
  })
  return { items }
}

/** Balance scale for an equation with natural numbers only. */
function balance(s: Sides): BalanceScaleScene | undefined {
  if ([...s.l, ...s.r].some((p) => p.t === 'b' || p.c < 0)) return undefined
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
  | { readonly kind: 'expand' | 'collect' }

interface Move {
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
 * subtract the smaller x-term, move the number, divide by the coefficient.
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
  if (L.x !== 0 && R.x !== 0) {
    const smaller = Math.min(L.x, R.x)
    push(
      { kind: 'sub', x: true, n: smaller },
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

/** True if the equation is k(x + m) = r with r a multiple of k: divide first. */
function divideFirst(s: Sides): boolean {
  const [b] = s.l
  const [r] = s.r
  return s.l.length === 1 && s.r.length === 1 && b?.t === 'b' && r?.t === 'n' && r.c % b.k === 0
}

function linearMoves(data: Sides): Move[] {
  const moves: Move[] = []
  let cur: Sides = data
  if (divideFirst(data)) {
    const b = data.l[0] as Part & { t: 'b' }
    const r = data.r[0] as Part & { t: 'n' }
    const after = { l: [xPart(1), nPart(b.m)], r: [nPart(r.c / b.k)] }
    moves.push({ op: { kind: 'div', n: b.k }, before: cur, after })
    cur = after
  } else if ([...cur.l, ...cur.r].some((p) => p.t === 'b')) {
    const expand = (parts: readonly Part[]) =>
      parts.flatMap((p) => (p.t === 'b' ? [xPart(p.k), nPart(p.k * p.m)] : [p]))
    const after = { l: expand(cur.l), r: expand(cur.r) }
    moves.push({ op: { kind: 'expand' }, before: cur, after })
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

function opSaid(op: Op, t: Toolkit): Said {
  switch (op.kind) {
    case 'add':
    case 'sub':
      return t.say(`eq.op.${op.kind}`, { n: op.x ? xTerm(op.n, true) : op.n })
    case 'mul':
    case 'div':
      return t.say(`eq.op.${op.kind}`, { n: op.n })
    case 'expand':
    case 'collect':
      return t.say(`eq.op.${op.kind}`)
  }
}

/** What is written after the bar: −2x, +5, :3, ·4 (÷ and × in the en notation). */
function opLatex(op: Op, t: Toolkit): string | undefined {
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
function barMath(t: Toolkit, before: Equation, after: Equation, op: string | undefined): string {
  const line = (e: Equation) => `${t.latex(e.left)} &= ${t.latex(e.right)}`
  const bar = op ? ` &&\\vert\\; ${op}` : ''
  return `\\begin{aligned}${line(before)}${bar}\\\\${line(after)}\\end{aligned}`
}

function moveStep(move: Move, t: Toolkit, scenes: boolean): Step {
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
function checkStep(s: Sides, solution: number, t: Toolkit): Step {
  const sol = E.eq(x, E.num(solution))
  const value = valueAt(s.l, solution)
  const hasX = (parts: readonly Part[]) => parts.some((p) => p.t !== 'n')
  if (!hasX(s.r) || !hasX(s.l)) {
    const side = hasX(s.l) ? s.l : s.r
    return t.say('eq.step.check-one', { check: E.eq(sideExpr(side, solution), E.num(value)), sol })
  }
  return t.say('eq.step.check-two', {
    left: E.eq(sideExpr(s.l, solution), E.num(value)),
    right: E.eq(sideExpr(s.r, solution), E.num(valueAt(s.r, solution))),
    sol,
  })
}

/** True if every line of the solution can be shown on a balance (natural numbers only). */
function allNatural(moves: readonly Move[], start: Sides): boolean {
  return [start, ...moves.map((m) => m.after)].every((s) => balance(s) !== undefined)
}

// One-step equations ----------------------------------------------------------------------

/** The x side of a one-step equation, optionally with a value in place of x. */
function onestepX(d: OneStepData, at?: number): Expr {
  const v = at === undefined ? x : valueFactor(at)
  switch (d.op) {
    case 'add':
      return E.add(v, E.num(d.a))
    case 'sub':
      return E.add(v, E.num(-d.a))
    case 'mul':
      return E.mul(E.num(d.a), v)
    case 'div':
      return E.divide(v, E.num(d.a))
  }
}

function onestepEq(d: OneStepData): Equation {
  return d.flip ? E.eq(E.num(d.b), onestepX(d)) : E.eq(onestepX(d), E.num(d.b))
}

function onestepSolution(d: OneStepData): number {
  switch (d.op) {
    case 'add':
      return d.b - d.a
    case 'sub':
      return d.b + d.a
    case 'mul':
      return d.b / d.a
    case 'div':
      return d.b * d.a
  }
}

/** The inverse operation: + by −, − by +, · by :, : by ·. */
function onestepOp(d: OneStepData): Op {
  switch (d.op) {
    case 'add':
      return { kind: 'sub', x: false, n: d.a }
    case 'sub':
      return { kind: 'add', x: false, n: d.a }
    case 'mul':
      return { kind: 'div', n: d.a }
    case 'div':
      return { kind: 'mul', n: d.a }
  }
}

function onestepBalance(d: OneStepData): BalanceScaleScene | undefined {
  if (onestepSolution(d) <= 0) return undefined
  if (d.op === 'add' && d.b > 0) {
    const xs = { x: 1, units: d.a }
    const n = { x: 0, units: d.b }
    return { type: 'balance-scale', variable: X, left: d.flip ? n : xs, right: d.flip ? xs : n }
  }
  if (d.op === 'mul' && d.b > 0) {
    const xs = { x: d.a, units: 0 }
    const n = { x: 0, units: d.b }
    return { type: 'balance-scale', variable: X, left: d.flip ? n : xs, right: d.flip ? xs : n }
  }
  return undefined
}

function solvedBalance(s: number, flip: boolean): BalanceScaleScene {
  const xs = { x: 1, units: 0 }
  const n = { x: 0, units: s }
  return { type: 'balance-scale', variable: X, left: flip ? n : xs, right: flip ? xs : n }
}

type OneStepKind = 'add-sub' | 'mul-div' | 'mixed'

interface OneStepLevel extends LevelDef {
  readonly kind: OneStepKind
}

const ONESTEP_LEVELS: readonly OneStepLevel[] = [
  {
    b: -1,
    kind: 'add-sub',
    names: same(
      'Plus und Minus, natürliche Zahlen',
      'Addition et soustraction, nombres naturels',
      'Addizione e sottrazione, numeri naturali',
      'Plus and minus, whole numbers',
      'Plus e minus, dumbers natirals',
    ),
  },
  {
    b: -0.5,
    kind: 'mul-div',
    names: same(
      'Mal und durch, Einmaleins',
      'Multiplication et division, livrets',
      'Moltiplicazione e divisione, tabelline',
      'Times and divide, times tables',
      'Giada e dividì, pitschen multiplicaziun',
    ),
  },
  {
    b: 0.3,
    kind: 'mixed',
    names: same(
      'x rechts und negative Zahlen',
      'x à droite et nombres négatifs',
      'x a destra e numeri negativi',
      'x on the right and negative numbers',
      'x a dretga e dumbers negativs',
    ),
  },
]

function onestepFits(d: OneStepData, level: OneStepLevel): string[] {
  const problems: string[] = []
  const s = onestepSolution(d)
  if (!Number.isInteger(s)) problems.push('solution is not an integer')
  if (d.a < 1) problems.push('a must be positive')
  if (s === d.a || s === d.b) problems.push('the solution appears in the equation')
  if ((d.op === 'add' || d.op === 'sub') && d.a === d.b) problems.push('a = b')
  switch (level.kind) {
    case 'add-sub':
      if (d.op !== 'add' && d.op !== 'sub') problems.push('plus or minus')
      if (d.flip) problems.push('x on the left')
      if (s < 2 || s > 50 || d.b < 1 || d.b > 100 || d.a > 50) problems.push('numbers to 100')
      break
    case 'mul-div':
      if (d.op !== 'mul' && d.op !== 'div') problems.push('times or divide')
      if (d.flip) problems.push('x on the left')
      if (d.a < 2 || d.a > 9) problems.push('times tables')
      if (d.op === 'mul' && (s < 2 || s > 10)) problems.push('times tables')
      if (d.op === 'div' && (d.b < 2 || d.b > 10)) problems.push('times tables')
      break
    case 'mixed':
      if (Math.abs(s) > 20 || Math.abs(d.b) > 20 || Math.abs(s) < 2) problems.push('−20 to 20')
      if (s > 0 && d.b > 0) problems.push('a negative number')
      break
  }
  return problems
}

function generateOnestep(level: OneStepLevel, rng: Rng): OneStepData {
  for (let attempt = 0; attempt < 200; attempt++) {
    let d: OneStepData
    if (level.kind === 'add-sub') {
      if (rng.chance(0.5)) {
        const s = rng.int(2, 50)
        const a = rng.int(2, 50)
        d = { op: 'add', a, b: s + a, flip: false }
      } else {
        // x − a = b with x = a + b up to 50.
        const s = rng.int(4, 50)
        const a = rng.int(2, s - 2)
        d = { op: 'sub', a, b: s - a, flip: false }
      }
    } else if (level.kind === 'mul-div') {
      const a = rng.int(2, 9)
      const k = rng.int(2, 10)
      d = rng.chance(0.6)
        ? { op: 'mul', a, b: a * k, flip: false }
        : { op: 'div', a, b: k, flip: false }
    } else {
      const flip = rng.chance(0.5)
      const op = rng.weighted([
        ['add', 0.4],
        ['sub', 0.35],
        ['mul', 0.15],
        ['div', 0.1],
      ] as const)
      const sign = () => (rng.chance(0.5) ? -1 : 1)
      if (op === 'add' || op === 'sub') {
        const s = sign() * rng.int(2, 20)
        const a = rng.int(2, 20)
        d = { op, a, b: op === 'add' ? s + a : s - a, flip }
      } else {
        const a = rng.int(2, 9)
        const k = -rng.int(2, 10)
        d = op === 'mul' ? { op, a, b: a * k, flip } : { op, a, b: k, flip }
      }
    }
    if (onestepFits(d, level).length === 0) return d
  }
  return level.kind === 'add-sub'
    ? { op: 'add', a: 7, b: 12, flip: false }
    : level.kind === 'mul-div'
      ? { op: 'mul', a: 3, b: 21, flip: false }
      : { op: 'sub', a: 7, b: -2, flip: false }
}

const ONESTEP_TAG = {
  sameOperation: 'eq.onestep.same-operation',
  coefficientSubtracted: 'eq.onestep.coefficient-subtracted',
} as const

function sameOperationValue(d: OneStepData): number | Rational {
  switch (d.op) {
    case 'add':
      return d.b + d.a
    case 'sub':
      return d.b - d.a
    case 'mul':
      return d.a * d.b
    case 'div':
      return rat(d.b, d.a)
  }
}

export const onestepGenerator = defineGenerator({
  id: 'eq.onestep.basic',
  skill: 'eq.onestep',
  levels: ONESTEP_LEVELS,
  generate: (level, rng): OneStepData => generateOnestep(level, rng),
  check: (d, level) => onestepFits(d, level),
  answer: (d) => ({ kind: 'number', value: rat(onestepSolution(d)) }),
  bugs: (d) =>
    distinctBugs(numberValue(onestepSolution(d)), [
      { tag: ONESTEP_TAG.sameOperation, answer: numberValue(sameOperationValue(d)) },
      d.op === 'mul'
        ? { tag: ONESTEP_TAG.coefficientSubtracted, answer: numberValue(d.b - d.a) }
        : undefined,
    ]),
  render(d, t) {
    const scene = onestepBalance(d)
    return {
      ...t.say('eq.prompt', { eq: onestepEq(d) }),
      ...(scene ? { scenes: [scene] } : {}),
      input: {
        kind: 'number',
        keypad: onestepSolution(d) < 0 || d.b < 0 ? 'signed' : 'digits',
        before: `${t.math(x)} =`,
      },
    }
  },
  explain(d, t) {
    const s = onestepSolution(d)
    const after = d.flip ? E.eq(E.num(s), x) : E.eq(x, E.num(s))
    const op = onestepOp(d)
    const scene = onestepBalance(d) ? solvedBalance(s, d.flip) : undefined
    const steps: Step[] = [
      {
        ...t.say('eq.step', { op: opSaid(op, t), eq: after }),
        math: barMath(t, onestepEq(d), after, opLatex(op, t)),
        ...(scene ? { scene } : {}),
      },
    ]
    const sol = E.eq(x, E.num(s))
    steps.push(t.say('eq.step.check-one', { check: E.eq(onestepX(d, s), E.num(d.b)), sol }))
    return steps
  },
  hints: (d, t) => [
    t.say('eq.onestep.hint.undo', { x }),
    t.say('eq.hint.op', { op: opSaid(onestepOp(d), t) }),
  ],
  feedback(tag, d, t) {
    if (tag === ONESTEP_TAG.sameOperation) {
      const wrong = sameOperationValue(d)
      // x : a = b gives b : a, often not a whole number: no check with it.
      if (typeof wrong !== 'number' || d.op === 'div') {
        return t.say('eq.onestep.feedback.same-operation-divide', {
          x,
          a: d.a,
          op: opSaid(onestepOp(d), t),
        })
      }
      return t.say('eq.onestep.feedback.same-operation', {
        wrong,
        check: E.eq(onestepX(d, wrong), E.num(onestepValue(d, wrong))),
        target: d.b,
        op: opSaid(onestepOp(d), t),
      })
    }
    if (tag === ONESTEP_TAG.coefficientSubtracted && d.op === 'mul') {
      return t.say('eq.onestep.feedback.coefficient-subtracted', {
        ax: E.mul(E.num(d.a), x),
        a: d.a,
        x,
        op: opSaid(onestepOp(d), t),
      })
    }
    return undefined
  },
})

/** Value of the x side of a one-step equation at x = v (integer results only). */
function onestepValue(d: OneStepData, v: number): number {
  switch (d.op) {
    case 'add':
      return v + d.a
    case 'sub':
      return v - d.a
    case 'mul':
      return d.a * v
    case 'div':
      return v / d.a
  }
}

// Linear equations -------------------------------------------------------------------------

type Stage = 1 | 2 | 3 | 4 | 5

interface LinearLevel extends LevelDef {
  readonly stage: Stage
}

const LINEAR_LEVELS: readonly LinearLevel[] = [
  {
    b: -1,
    stage: 1,
    names: same(
      'Zwei Schritte, x auf einer Seite',
      'Deux étapes, x d’un seul côté',
      'Due passaggi, x da una parte sola',
      'Two steps, x on one side',
      'Dus pass, x sin ina vart',
    ),
  },
  {
    b: -0.2,
    stage: 2,
    names: same(
      'x auf beiden Seiten',
      'x dans les deux membres',
      'x in entrambi i membri',
      'x on both sides',
      'x sin omaduas varts',
    ),
  },
  {
    b: 0.4,
    stage: 3,
    names: same(
      'Mit negativen Zahlen',
      'Avec des nombres négatifs',
      'Con numeri negativi',
      'With negative numbers',
      'Cun dumbers negativs',
    ),
  },
  {
    b: 1,
    stage: 4,
    names: same(
      'Zuerst Klammer auflösen oder zusammenfassen',
      'D’abord développer ou réduire',
      'Prima togliere le parentesi o ridurre',
      'Expand or collect first',
      'L’emprim dissolver la parantesa u resumar',
    ),
  },
  {
    b: 1.5,
    stage: 5,
    names: same(
      'Mehr x auf der rechten Seite',
      'Plus de x dans le membre de droite',
      'Più x nel membro di destra',
      'More x on the right side',
      'Dapli x sin la vart dretga',
    ),
  },
]

const sign = (rng: Rng) => (rng.chance(0.5) ? -1 : 1)

function linearCandidate(stage: Stage, rng: Rng): Sides {
  switch (stage) {
    case 1: {
      const s = rng.int(2, 12)
      const a = rng.int(2, 9)
      const b = rng.chance(0.7) ? rng.int(1, 30) : -rng.int(1, 30)
      return { l: [xPart(a), nPart(b)], r: [nPart(a * s + b)] }
    }
    case 2: {
      const s = rng.int(2, 12)
      const a = rng.int(3, 9)
      const diff = rng.chance(0.1) ? 1 : rng.int(2, Math.min(6, a - 1))
      const b = rng.int(1, 30)
      return { l: [xPart(a), nPart(b)], r: [xPart(a - diff), nPart(diff * s + b)] }
    }
    case 3: {
      const s = sign(rng) * rng.int(2, 12)
      const a = rng.int(2, 9)
      const diff = rng.int(1, Math.min(6, a - 1))
      const b = sign(rng) * rng.int(1, 30)
      return { l: [xPart(a), nPart(b)], r: [xPart(a - diff), nPart(diff * s + b)] }
    }
    case 4: {
      const s = sign(rng) * rng.int(2, 12)
      const form = rng.weighted([
        ['divide', 0.3],
        ['expand', 0.35],
        ['collect', 0.35],
      ] as const)
      if (form === 'divide') {
        const k = rng.int(2, 6)
        const m = sign(rng) * rng.int(1, 9)
        return { l: [{ t: 'b', k, m }], r: [nPart(k * (s + m))] }
      }
      if (form === 'expand') {
        const k = rng.int(2, 6)
        const c = rng.int(1, k - 1)
        const m = sign(rng) * rng.int(1, 9)
        return { l: [{ t: 'b', k, m }], r: [xPart(c), nPart((k - c) * s + k * m)] }
      }
      const a1 = rng.int(3, 9)
      const a2 = sign(rng) * rng.int(1, 6)
      const a = a1 + a2
      const c = rng.int(1, Math.max(1, a - 1))
      const b = sign(rng) * rng.int(1, 20)
      return {
        l: [xPart(a1), nPart(b), xPart(a2)],
        r: [xPart(c), nPart((a - c) * s + b)],
      }
    }
    case 5: {
      const s = sign(rng) * rng.int(2, 12)
      const a = rng.int(1, 7)
      const c = rng.int(a + 2, Math.min(9, a + 6))
      const d = sign(rng) * rng.int(1, 30)
      return { l: [xPart(a), nPart((c - a) * s + d)], r: [xPart(c), nPart(d)] }
    }
  }
}

function linearFits(data: Sides, level: LinearLevel): string[] {
  const problems: string[] = []
  const s = solutionOf(data)
  if (s === undefined) return ['no integer solution']
  const { a, b, c, d } = normal(data)
  const parts = [...data.l, ...data.r]
  const numbers = parts.flatMap((p) => (p.t === 'n' ? [p.c] : p.t === 'b' ? [p.m] : []))
  if (parts.some((p) => p.t === 'n' && p.c === 0)) problems.push('a zero summand')
  if (parts.some((p) => p.t === 'x' && p.c === 0)) problems.push('a zero x-term')
  if (b === d) problems.push('the same number on both sides')
  if (s === 0 || Math.abs(s) === 1 || Math.abs(s) > 12) problems.push('solution 2–12 in size')
  if (numbers.includes(s)) problems.push('the solution appears in the equation')
  if (numbers.some((n) => Math.abs(n) > 80)) problems.push('numbers up to 80')
  const hasBracket = parts.some((p) => p.t === 'b')
  const negative = s < 0 || numbers.some((n) => n < 0) || parts.some((p) => p.t === 'x' && p.c < 0)
  switch (level.stage) {
    case 1:
      if (data.l.length !== 2 || data.r.length !== 1 || c !== 0) problems.push('a·x + b = d')
      if (a < 2 || s < 2) problems.push('positive solution, coefficient 2–9')
      if (d < 1) problems.push('positive numbers')
      break
    case 2:
      if (c < 1 || a <= c || hasBracket) problems.push('a·x + b = c·x + d with a > c')
      if (negative) problems.push('positive numbers')
      if (d < 12 || d - b < 8) problems.push('the solution must not be seen at a glance')
      break
    case 3:
      if (c < 1 || a <= c || hasBracket) problems.push('a·x + b = c·x + d with a > c')
      if (!negative) problems.push('a negative number')
      break
    case 4:
      if (!hasBracket && !needsCollect(data.l) && !needsCollect(data.r))
        problems.push('a bracket or like terms')
      if (a <= c) problems.push('a > c')
      break
    case 5:
      if (a < 1 || c <= a + 1 || hasBracket) problems.push('a·x + b = c·x + d with a < c')
      break
  }
  return problems
}

const LINEAR_FALLBACK: Record<Stage, Sides> = {
  1: { l: [xPart(3), nPart(4)], r: [nPart(25)] },
  2: { l: [xPart(5), nPart(3)], r: [xPart(2), nPart(21)] },
  3: { l: [xPart(3), nPart(5)], r: [xPart(2), nPart(-4)] },
  4: { l: [{ t: 'b', k: 4, m: -2 }], r: [nPart(12)] },
  5: { l: [xPart(2), nPart(1)], r: [xPart(5), nPart(-8)] },
}

function generateLinear(level: LinearLevel, rng: Rng): Sides {
  for (let attempt = 0; attempt < 300; attempt++) {
    const data = linearCandidate(level.stage, rng)
    if (linearFits(data, level).length === 0) return data
  }
  return LINEAR_FALLBACK[level.stage]
}

const LINEAR_TAG = {
  constantSignKept: 'eq.linear.constant-sign-kept',
  variableSignKept: 'eq.linear.variable-sign-kept',
  bracketPartial: 'eq.linear.bracket-partial',
  negativeDivisorSign: 'eq.linear.negative-divisor-sign',
} as const

function linearBugs(data: Sides): BugDef[] {
  const s = solutionOf(data) ?? 0
  const { a, b, c, d } = normal(data)
  const bugs: (BugDef | undefined)[] = [
    { tag: LINEAR_TAG.constantSignKept, answer: numberValue(rat(d + b, a - c)) },
    a + c !== 0
      ? { tag: LINEAR_TAG.variableSignKept, answer: numberValue(rat(d - b, a + c)) }
      : undefined,
  ]
  const [bracket] = data.l
  if (data.l.length === 1 && bracket?.t === 'b' && bracket.k !== c) {
    bugs.push({
      tag: LINEAR_TAG.bracketPartial,
      answer: numberValue(rat(d - bracket.m, bracket.k - c)),
    })
  }
  if (a < c) bugs.push({ tag: LINEAR_TAG.negativeDivisorSign, answer: numberValue(-s) })
  if (Math.abs(a - c) >= 2) {
    bugs.push({
      tag: ONESTEP_TAG.coefficientSubtracted,
      answer: numberValue(d - b - (a - c)),
    })
  }
  return distinctBugs(numberValue(s), bugs)
}

function linearFeedback(tag: string, data: Sides, t: Toolkit): Said | undefined {
  const moves = linearMoves(data)
  const s = solutionOf(data) ?? 0
  const { a, b, c, d } = normal(data)
  const moveFeedback = (key: string, move: Move | undefined) =>
    move
      ? t.say(key, {
          x,
          op: opSaid(move.op, t),
          before: eqOf(move.before),
          after: eqOf(move.after),
        })
      : undefined
  switch (tag) {
    case LINEAR_TAG.constantSignKept:
      return moveFeedback(
        'eq.linear.feedback.constant-sign-kept',
        moves.find((m) => (m.op.kind === 'add' || m.op.kind === 'sub') && !m.op.x),
      )
    case LINEAR_TAG.variableSignKept:
      return moveFeedback(
        'eq.linear.feedback.variable-sign-kept',
        moves.find((m) => (m.op.kind === 'add' || m.op.kind === 'sub') && m.op.x),
      )
    case LINEAR_TAG.bracketPartial: {
      const [bracket] = data.l
      if (bracket?.t !== 'b') return undefined
      return t.say('eq.linear.feedback.bracket-partial', {
        k: bracket.k,
        eq: E.eq(
          bracketExpr(bracket.k, bracket.m),
          E.add(E.mul(E.num(bracket.k), x), E.num(bracket.k * bracket.m)),
        ),
      })
    }
    case LINEAR_TAG.negativeDivisorSign:
      return t.say('eq.linear.feedback.negative-divisor-sign', {
        x,
        before: E.eq(xTerm(a - c, true), E.num(d - b)),
        after: E.eq(x, E.num(s)),
      })
    case ONESTEP_TAG.coefficientSubtracted: {
      const divide = moves.find((m) => m.op.kind === 'div')
      if (!divide || divide.op.kind !== 'div') return undefined
      return t.say('eq.onestep.feedback.coefficient-subtracted', {
        ax: xTerm(divide.op.n, true),
        a: divide.op.n,
        x,
        op: opSaid(divide.op, t),
      })
    }
    default:
      return undefined
  }
}

export const linearGenerator = defineGenerator({
  id: 'eq.linear.basic',
  skill: 'eq.linear',
  levels: LINEAR_LEVELS,
  generate: (level, rng): Sides => generateLinear(level, rng),
  check: (data, level) => linearFits(data, level),
  answer: (data) => ({ kind: 'number', value: rat(solutionOf(data) ?? 0) }),
  bugs: linearBugs,
  render(data, t) {
    const moves = linearMoves(data)
    const scene = allNatural(moves, data) ? balance(data) : undefined
    const negative = [...data.l, ...data.r].some((p) => (p.t === 'b' ? p.m < 0 : p.c < 0))
    return {
      ...t.say('eq.prompt', { eq: eqOf(data) }),
      ...(scene ? { scenes: [scene] } : {}),
      input: {
        kind: 'number',
        keypad: negative || (solutionOf(data) ?? 0) < 0 ? 'signed' : 'digits',
        before: `${t.math(x)} =`,
      },
    }
  },
  explain(data, t) {
    const moves = linearMoves(data)
    const scenes = allNatural(moves, data)
    return [...moves.map((m) => moveStep(m, t, scenes)), checkStep(data, solutionOf(data) ?? 0, t)]
  },
  hints: (data, t) => {
    const [first] = linearMoves(data)
    return [
      t.say('eq.linear.hint.goal', { x }),
      ...(first ? [t.say('eq.hint.op', { op: opSaid(first.op, t) })] : []),
    ]
  },
  feedback: linearFeedback,
})
