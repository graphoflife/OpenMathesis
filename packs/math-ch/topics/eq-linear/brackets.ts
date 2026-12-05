/**
 * Equations with brackets (theory.md, skill eq.brackets, year 8): a minus
 * before a bracket, negative factors, two or more brackets. Method of
 * section 5: remove every bracket (a minus is a −1), then the standard order.
 * Every line is an integer; solutions −12 to 12 without 0 and ±1. No picture:
 * the rectangle breaks down at a minus before a bracket (section 4).
 */
import { E, rat, type Rng } from '@openmathesis/core'
import { defineGenerator, type BugDef, type LevelDef, localized } from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  bPart,
  bracketExpr,
  eqOf,
  expandParts,
  linearMoves,
  normal,
  nPart,
  opSaid,
  sideExpr,
  solutionOf,
  solveSteps,
  x,
  xPart,
  type BracketPart,
  type Part,
  type Sides,
} from './equation.ts'
import { keypadFor, linearBugList, linearFeedback, solveNormal } from './generators.ts'

type Stage = 1 | 2 | 3 | 4

interface BracketsLevel extends LevelDef {
  readonly stage: Stage
}

const BRACKETS_LEVELS: readonly BracketsLevel[] = [
  {
    b: -1,
    stage: 1,
    names: localized(
      'Minus vor der Klammer',
      'Signe moins devant la parenthèse',
      'Segno meno davanti alla parentesi',
      'Minus before a bracket',
      'Minus davant la parantesa',
    ),
  },
  {
    b: -0.2,
    stage: 2,
    names: localized(
      'Negativer Faktor vor der Klammer',
      'Facteur négatif devant la parenthèse',
      'Fattore negativo davanti alla parentesi',
      'Negative factor before a bracket',
      'Factur negativ davant la parantesa',
    ),
  },
  {
    b: 0.5,
    stage: 3,
    names: localized(
      'Zwei Klammern',
      'Deux parenthèses',
      'Due parentesi',
      'Two brackets',
      'Duas parantesas',
    ),
  },
  {
    b: 1.2,
    stage: 4,
    names: localized(
      'Klammern auf beiden Seiten',
      'Parenthèses dans les deux membres',
      'Parentesi in entrambi i membri',
      'Brackets on both sides',
      'Parantesas sin omaduas varts',
    ),
  },
]

const TAG = {
  signSecondKept: 'eq.brackets.sign-second-kept',
  differenceTimesBracket: 'eq.brackets.difference-times-bracket',
} as const

const sign = (rng: Rng) => (rng.chance(0.5) ? -1 : 1)
const nonZero = (rng: Rng, max: number) => sign(rng) * rng.int(1, max)

/** The right side c·x + d (or d alone) that makes s the solution of left = right. */
function rightFor(left: readonly Part[], s: number, c: number): Part[] {
  const l = normal({ l: left, r: [] })
  const d = (l.a - c) * s + l.b
  return c === 0 ? [nPart(d)] : [xPart(c), nPart(d)]
}

function candidate(stage: Stage, rng: Rng): Sides {
  switch (stage) {
    case 1: {
      // 10 − (x − 2) = 2x + 3; 3x − (x + 4) = 10; 5x − (2x − 3) = x + 13.
      const s = rng.int(2, 12)
      const m = nonZero(rng, 9)
      const p = rng.chance(0.7) ? 1 : rng.int(2, 3)
      if (rng.chance(0.4)) {
        const l = [nPart(rng.int(5, 30)), bPart(-1, m, p)]
        return { l, r: rightFor(l, s, rng.int(1, 3)) }
      }
      const l = [xPart(p + rng.int(2, 5)), bPart(-1, m, p)]
      return { l, r: rightFor(l, s, rng.chance(0.5) ? 0 : 1) }
    }
    case 2: {
      // −2(x − 4) = 3x − 7; 10 − 2(x − 4) = 4; 20 − 3(x + 2) = x + 2.
      const s = rng.chance(0.75) ? rng.int(2, 12) : -rng.int(2, 12)
      const k = -rng.int(2, 6)
      const m = nonZero(rng, 9)
      if (rng.chance(0.4)) {
        const l = [bPart(k, m)]
        return { l, r: rightFor(l, s, rng.int(1, 4)) }
      }
      const l = [nPart(rng.int(5, 40)), bPart(k, m)]
      return { l, r: rightFor(l, s, rng.chance(0.5) ? 0 : rng.int(1, 3)) }
    }
    case 3: {
      const s = rng.chance(0.75) ? rng.int(2, 12) : -rng.int(2, 12)
      if (rng.chance(0.5)) {
        // 3(x − 2) − 2(x + 1) = 5
        const k1 = rng.int(2, 6)
        const k2 = -rng.int(1, 6)
        const l = [bPart(k1, nonZero(rng, 9)), bPart(k2, nonZero(rng, 9))]
        return { l, r: rightFor(l, s, 0) }
      }
      // 2(3x − 1) = 4(x + 2): the second bracket's number from the solution.
      const k1 = rng.int(2, 6)
      const p1 = rng.int(1, 3)
      const m1 = nonZero(rng, 9)
      const k2 = rng.int(2, 6)
      const p2 = rng.int(1, 2)
      const rest = k1 * (p1 * s + m1) - k2 * p2 * s
      const m2 = rest % k2 === 0 ? rest / k2 : 0
      return { l: [bPart(k1, m1, p1)], r: [bPart(k2, m2, p2)] }
    }
    case 4: {
      // 5(2 − x) − (3x − 4) = 2(x + 17): brackets on both sides, negative numbers.
      const s = rng.chance(0.5) ? -rng.int(2, 12) : rng.int(2, 12)
      const k1 = rng.int(2, 6)
      const first = rng.chance(0.5)
        ? bPart(k1, rng.int(1, 9), -1, true)
        : bPart(k1, nonZero(rng, 9), rng.int(1, 3))
      const second = bPart(-rng.int(1, 4), nonZero(rng, 9), rng.int(1, 3))
      const l = [first, second]
      // The right bracket k3(x + m3) takes the rest when it can, else a number joins it.
      const k3 = rng.int(2, 5)
      const ln = normal({ l, r: [] })
      const rest = ln.a * s + ln.b - k3 * s
      if (rest % k3 === 0 && rest !== 0 && Math.abs(rest / k3) <= 20) {
        return { l, r: [bPart(k3, rest / k3)] }
      }
      const m3 = nonZero(rng, 9)
      return { l, r: [bPart(k3, m3), nPart(rest - k3 * m3)] }
    }
  }
}

const brackets = (s: Sides) => [...s.l, ...s.r].filter((p): p is BracketPart => p.t === 'b')

function bracketsFits(data: Sides, level: BracketsLevel): string[] {
  const problems: string[] = []
  const s = solutionOf(data)
  if (s === undefined) return ['no integer solution']
  const { a, c } = normal(data)
  const parts = [...data.l, ...data.r]
  const numbers = parts.flatMap((p) => (p.t === 'n' ? [p.c] : p.t === 'b' ? [p.m] : []))
  if (parts.some((p) => (p.t === 'n' || p.t === 'x') && p.c === 0)) problems.push('a zero summand')
  if (parts.some((p) => p.t === 'b' && p.m === 0)) problems.push('a zero summand')
  if (s === 0 || Math.abs(s) === 1 || Math.abs(s) > 12) problems.push('solution 2–12 in size')
  if (numbers.includes(s)) problems.push('the solution appears in the equation')
  if (numbers.some((n) => Math.abs(n) > 80)) problems.push('numbers up to 80')
  if (Math.abs(a - c) > 9) problems.push('coefficient of x at most 9')
  const bs = brackets(data)
  const negative = bs.some((b) => b.k < 0)
  switch (level.stage) {
    case 1:
      if (bs.length !== 1 || bs[0]!.k !== -1 || data.r.some((p) => p.t === 'b'))
        problems.push('one minus before a bracket on the left')
      break
    case 2:
      if (bs.length !== 1 || bs[0]!.k > -2) problems.push('one negative factor')
      break
    case 3:
      if (bs.length !== 2) problems.push('two brackets')
      break
    case 4:
      if (!data.l.some((p) => p.t === 'b') || !data.r.some((p) => p.t === 'b'))
        problems.push('brackets on both sides')
      if (!negative) problems.push('a minus before a bracket')
      break
  }
  return problems
}

const FALLBACK: Record<Stage, Sides> = {
  1: { l: [nPart(10), bPart(-1, -2)], r: [xPart(2), nPart(3)] },
  2: { l: [nPart(10), bPart(-2, -4)], r: [nPart(4)] },
  3: { l: [bPart(3, -2), bPart(-2, 1)], r: [nPart(5)] },
  4: { l: [bPart(5, 2, -1, true), bPart(-1, -4, 3)], r: [bPart(2, 17)] },
}

function generateBrackets(level: BracketsLevel, rng: Rng): Sides {
  for (let attempt = 0; attempt < 400; attempt++) {
    const data = candidate(level.stage, rng)
    if (bracketsFits(data, level).length === 0) return data
  }
  return FALLBACK[level.stage]
}

// Bugs -----------------------------------------------------------------------------------

/** sign-second-kept: every −k(p·x + m) expanded as −k·p·x + k·m (the second sign kept). */
function signKeptSides(s: Sides): Sides | undefined {
  if (!brackets(s).some((b) => b.k < 0)) return undefined
  const wrong = (parts: readonly Part[]) =>
    parts.flatMap((p) =>
      p.t === 'b' && p.k < 0 ? [xPart(p.k * (p.p ?? 1)), nPart(-p.k * p.m)] : [p],
    )
  return { l: wrong(s.l), r: wrong(s.r) }
}

/** The number directly before ±k(p·x + m) with |k| ≥ 2, combined first: (a ± k)(p·x + m). */
function differenceFirst(parts: readonly Part[]): { index: number; part: BracketPart } | undefined {
  for (let i = 1; i < parts.length; i++) {
    const before = parts[i - 1]!
    const p = parts[i]!
    if (before.t === 'n' && p.t === 'b' && Math.abs(p.k) >= 2 && before.c + p.k !== 0)
      return { index: i, part: p }
  }
  return undefined
}

function differenceSides(s: Sides): Sides | undefined {
  const fix = (parts: readonly Part[]) => {
    const found = differenceFirst(parts)
    if (!found) return undefined
    const a = parts[found.index - 1] as Part & { t: 'n' }
    const merged = bPart(a.c + found.part.k, found.part.m, found.part.p ?? 1, found.part.rev)
    return [...parts.slice(0, found.index - 1), merged, ...parts.slice(found.index + 1)]
  }
  const l = fix(s.l)
  const r = fix(s.r)
  if (!l && !r) return undefined
  return { l: l ?? s.l, r: r ?? s.r }
}

function bracketsBugs(data: Sides): BugDef[] {
  const s = solutionOf(data) ?? 0
  const own = (tag: string, wrong: Sides | undefined): BugDef | undefined => {
    const value = wrong && solveNormal(normal(wrong))
    return value ? { tag, answer: numberValue(value) } : undefined
  }
  return distinctBugs(numberValue(s), [
    own(TAG.signSecondKept, signKeptSides(data)),
    own(TAG.differenceTimesBracket, differenceSides(data)),
    ...linearBugList(data),
  ])
}

// Generator ------------------------------------------------------------------------------

export const bracketsGenerator = defineGenerator({
  id: 'eq.brackets.basic',
  skill: 'eq.brackets',
  levels: BRACKETS_LEVELS,
  generate: (level, rng): Sides => generateBrackets(level, rng),
  check: (data, level) => bracketsFits(data, level),
  answer: (data) => ({ kind: 'number', value: rat(solutionOf(data) ?? 0) }),
  bugs: bracketsBugs,
  render: (data, t) => ({
    ...t.say('eq.prompt', { eq: eqOf(data) }),
    input: {
      kind: 'number',
      keypad: keypadFor(data, solutionOf(data) ?? 0),
      before: `${t.math(x)} =`,
    },
  }),
  explain: (data, t) => solveSteps(data, t, false),
  hints(data, t) {
    const [first] = linearMoves(data)
    return [
      t.say('eq.brackets.hint.minus'),
      ...(first ? [t.say('eq.hint.op', { op: opSaid(first.op, t) })] : []),
    ]
  },
  feedback(tag, data, t) {
    if (tag === TAG.signSecondKept) {
      const b = brackets(data).find((p) => p.k < 0)
      if (!b) return undefined
      return t.say('eq.brackets.feedback.sign-second-kept', {
        eq: E.eq(bracketExpr(b, true), sideExpr(expandParts([b]))),
      })
    }
    if (tag === TAG.differenceTimesBracket) {
      for (const parts of [data.l, data.r]) {
        const found = differenceFirst(parts)
        if (!found) continue
        const a = parts[found.index - 1] as Part & { t: 'n' }
        const written = [a, found.part]
        const { p, rev, m } = found.part
        return t.say('eq.brackets.feedback.difference-times-bracket', {
          term: sideExpr(written),
          product: bracketExpr(bPart(Math.abs(found.part.k), m, p ?? 1, rev), true),
          wrong: bracketExpr(bPart(a.c + found.part.k, m, p ?? 1, rev), true),
          eq: E.eq(sideExpr(written), sideExpr(expandParts(written))),
        })
      }
      return undefined
    }
    return linearFeedback(tag, data, t)
  },
})
