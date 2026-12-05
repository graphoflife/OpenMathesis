/**
 * Equations (theory.md, skills eq.onestep and eq.linear). Both generators
 * explain with equivalence transformations in the bar notation of section 1
 * and end with the check (Probe). The last one or two lines of every linear
 * equation are a one-step equation, so those steps expand into eq.onestep;
 * a side that needs collecting expands into term.collect. The shared
 * machinery is in equation.ts.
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
import {
  allNatural,
  balance,
  barMath,
  bracketExpr,
  eqOf,
  expandParts,
  linearMoves,
  needsCollect,
  normal,
  nPart,
  opLatex,
  opSaid,
  sideExpr,
  solutionOf,
  solveSteps,
  valueFactor,
  x,
  X,
  xPart,
  xTerm,
  type BracketPart,
  type Move,
  type OneStepData,
  type Op,
  type Part,
  type Sides,
} from './equation.ts'

export type { OneStepData, Part, Sides } from './equation.ts'

export const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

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

export const ONESTEP_TAG = {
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

export const LINEAR_TAG = {
  constantSignKept: 'eq.linear.constant-sign-kept',
  variableSignKept: 'eq.linear.variable-sign-kept',
  bracketPartial: 'eq.linear.bracket-partial',
  negativeDivisorSign: 'eq.linear.negative-divisor-sign',
} as const

/** Every bracket k(p·x + m) written as k·p·x + m (eq.linear.bracket-partial). */
function partialSides(s: Sides): Sides {
  const partial = (parts: readonly Part[]) =>
    parts.flatMap((p) => (p.t === 'b' ? [xPart(p.k * (p.p ?? 1)), nPart(p.m)] : [p]))
  return { l: partial(s.l), r: partial(s.r) }
}

/** The solution of a·x + b = c·x + d as an exact number, if there is exactly one. */
export function solveNormal(n: { a: number; b: number; c: number; d: number }) {
  return n.a === n.c ? undefined : rat(n.d - n.b, n.a - n.c)
}

/** The eq.linear bugs of section 6, computed on the expanded and collected form. */
export function linearBugList(data: Sides): (BugDef | undefined)[] {
  const s = solutionOf(data) ?? 0
  const { a, b, c, d } = normal(data)
  const bugs: (BugDef | undefined)[] = [
    a !== c
      ? { tag: LINEAR_TAG.constantSignKept, answer: numberValue(rat(d + b, a - c)) }
      : undefined,
    a + c !== 0
      ? { tag: LINEAR_TAG.variableSignKept, answer: numberValue(rat(d - b, a + c)) }
      : undefined,
  ]
  if ([...data.l, ...data.r].some((p) => p.t === 'b')) {
    const wrong = solveNormal(normal(partialSides(data)))
    if (wrong) bugs.push({ tag: LINEAR_TAG.bracketPartial, answer: numberValue(wrong) })
  }
  if (a < c) bugs.push({ tag: LINEAR_TAG.negativeDivisorSign, answer: numberValue(-s) })
  if (Math.abs(a - c) >= 2) {
    bugs.push({
      tag: ONESTEP_TAG.coefficientSubtracted,
      answer: numberValue(d - b - (a - c)),
    })
  }
  return bugs
}

function linearBugs(data: Sides): BugDef[] {
  return distinctBugs(numberValue(solutionOf(data) ?? 0), linearBugList(data))
}

/** Feedback for the eq.linear bugs (and eq.onestep.coefficient-subtracted) of any linear equation. */
export function linearFeedback(tag: string, data: Sides, t: Toolkit): Said | undefined {
  const moves = linearMoves(data)
  const s = solutionOf(data) ?? 0
  const { a, b, c, d } = normal(data)
  // Without a matching move (the summand is not moved in the standard order), the general rule.
  const moveFeedback = (key: string, move: Move | undefined) =>
    move
      ? t.say(key, {
          x,
          op: opSaid(move.op, t),
          before: eqOf(move.before),
          after: eqOf(move.after),
        })
      : t.say('eq.linear.feedback.sign-kept-general')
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
      const bracket = [...data.l, ...data.r].find((p): p is BracketPart => p.t === 'b' && p.k !== 1)
      if (!bracket) return undefined
      return t.say('eq.linear.feedback.bracket-partial', {
        k: bracket.k,
        eq: E.eq(bracketExpr(bracket, true), sideExpr(expandParts([bracket]))),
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

/** The number keypad for an equation: signed when a negative number appears or is the answer. */
export function keypadFor(data: Sides, solution: number): 'signed' | 'digits' {
  const negative = [...data.l, ...data.r].some((p) =>
    p.t === 'b' ? p.m < 0 || p.k < 0 || (p.p ?? 1) < 0 : p.t === 'f' ? p.m < 0 || p.s < 0 : p.c < 0,
  )
  return negative || solution < 0 ? 'signed' : 'digits'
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
    return {
      ...t.say('eq.prompt', { eq: eqOf(data) }),
      ...(scene ? { scenes: [scene] } : {}),
      input: {
        kind: 'number',
        keypad: keypadFor(data, solutionOf(data) ?? 0),
        before: `${t.math(x)} =`,
      },
    }
  },
  explain: (data, t) => solveSteps(data, t),
  hints: (data, t) => {
    const [first] = linearMoves(data)
    return [
      t.say('eq.linear.hint.goal', { x }),
      ...(first ? [t.say('eq.hint.op', { op: opSaid(first.op, t) })] : []),
    ]
  },
  feedback: linearFeedback,
})
