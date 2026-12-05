/**
 * Equations with fractions (theory.md, skill eq.fractions, year 8): x in the
 * numerators, denominators 2, 3, 4, 5, 6, 8, 10, 12 and a least common
 * denominator up to 24. Method of section 5: a numerator with two summands
 * is a bracket; multiply every summand on both sides by the least common
 * denominator, then the standard order (eq.linear). Every fraction has a
 * whole value at the solution, so every line and the check stay integer.
 */
import { E, gcd, lcm, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  barMath,
  bPart,
  bracketExpr,
  checkStep,
  eqOf,
  fractionPartExpr,
  linearMoves,
  moveStep,
  normal,
  nPart,
  opLatex,
  opSaid,
  solutionOf,
  xPart,
  type FractionPart,
  type Part,
  type Sides,
} from './equation.ts'
import { keypadFor, solveNormal } from './generators.ts'

type Stage = 1 | 2 | 3 | 4

interface FractionsLevel extends LevelDef {
  readonly stage: Stage
}

const FRACTIONS_LEVELS: readonly FractionsLevel[] = [
  {
    b: -0.8,
    stage: 1,
    names: localized('Ein Bruch', 'Une fraction', 'Una frazione', 'One fraction', 'Ina fracziun'),
  },
  {
    b: -0.1,
    stage: 2,
    names: localized(
      'Zwei Brüche, x auf einer Seite',
      'Deux fractions, x d’un seul côté',
      'Due frazioni, x da una parte sola',
      'Two fractions, x on one side',
      'Duas fracziuns, x sin ina vart',
    ),
  },
  {
    b: 0.5,
    stage: 3,
    names: localized(
      'Brüche und x auf beiden Seiten',
      'Fractions et x des deux côtés',
      'Frazioni e x da entrambe le parti',
      'Fractions and x on both sides',
      'Fracziuns ed x sin omaduas varts',
    ),
  },
  {
    b: 1.1,
    stage: 4,
    names: localized(
      'Zähler mit zwei Summanden',
      'Numérateurs à deux termes',
      'Numeratori con due termini',
      'Numerators with two terms',
      'Numeraturs cun dus summands',
    ),
  },
]

const TAG = {
  wholeNotMultiplied: 'eq.fractions.whole-not-multiplied',
  numeratorBracketLost: 'eq.fractions.numerator-bracket-lost',
  minusBeforeFraction: 'eq.fractions.minus-before-fraction',
} as const

const DENOMINATORS = [2, 3, 4, 5, 6, 8, 10, 12] as const
const MAX_LCD = 24

const fPart = (p: number, n: number, m = 0, s: 1 | -1 = 1): FractionPart => ({
  t: 'f',
  s,
  p,
  m,
  n,
})

const fractions = (d: Sides) => [...d.l, ...d.r].filter((p): p is FractionPart => p.t === 'f')

/** The different denominators, smallest first. */
function denominators(d: Sides): number[] {
  return [...new Set(fractions(d).map((f) => f.n))].sort((a, b) => a - b)
}

/** The least common denominator of all fractions. */
export const lcdOf = (d: Sides) => denominators(d).reduce((acc, n) => lcm(acc, n), 1)

/**
 * Every summand multiplied by L: a fraction s(p·x + m)/n becomes (s·L/n)(p·x + m),
 * written without a bracket when the factor is +1 or the numerator is p·x alone.
 */
export function multiplied(d: Sides, L: number): Sides {
  const side = (parts: readonly Part[]): Part[] =>
    parts.flatMap((p): Part[] => {
      switch (p.t) {
        case 'x':
        case 'n':
          return [{ t: p.t, c: p.c * L }]
        case 'b':
          return [{ ...p, k: p.k * L }]
        case 'f': {
          const k = (p.s * L) / p.n
          if (p.m === 0) return [xPart(k * p.p)]
          if (k === 1) return [xPart(p.p), nPart(p.m)]
          return [bPart(k, p.m, p.p)]
        }
      }
    })
  return { l: side(d.l), r: side(d.r) }
}

/** The solution, from the multiplied equation (integer arithmetic). */
const solutionOfFractions = (d: Sides) => solutionOf(multiplied(d, lcdOf(d)))

// Generating -----------------------------------------------------------------------------

function pickDen(rng: Rng, max = 12): number {
  return rng.pick(DENOMINATORS.filter((n) => n <= max))
}

/** Two different denominators with a least common denominator up to 24. */
function denPair(rng: Rng): [number, number] {
  for (let i = 0; i < 50; i++) {
    const a = pickDen(rng)
    const b = pickDen(rng)
    if (a !== b && lcm(a, b) <= MAX_LCD) return [a, b]
  }
  return [3, 4]
}

/** p for p·x/n: mostly 1, sometimes a numerator coprime to n. */
function numerator(rng: Rng, n: number): number {
  if (rng.chance(0.6)) return 1
  for (let i = 0; i < 10; i++) {
    const p = rng.int(2, Math.min(5, n + 2))
    if (gcd(p, n) === 1) return p
  }
  return 1
}

/** A multiple of L (nonzero), so every p·x/n is whole; negative only when allowed. */
function multipleOf(rng: Rng, L: number, negative: boolean, max = 60): number {
  const k =
    negative && rng.chance(0.3) ? -rng.int(1, 3) : rng.int(1, Math.max(1, Math.floor(max / L)))
  return k * L
}

const value = (f: FractionPart, s: number) => (f.s * (f.p * s + f.m)) / f.n

function stage1(rng: Rng): Sides {
  const n = pickDen(rng, 10)
  const p = numerator(rng, n)
  const s = multipleOf(rng, n, false, 96)
  const f = fPart(p, n)
  if (rng.chance(0.5)) return { l: [f], r: [nPart(value(f, s))] }
  const c = rng.int(2, 20) * (rng.chance(0.7) ? 1 : -1)
  return { l: [f, nPart(c)], r: [nPart(value(f, s) + c)] }
}

function stage2(rng: Rng): Sides {
  const [a, b] = denPair(rng)
  const L = lcm(a, b)
  const s = multipleOf(rng, L, false)
  const f1 = fPart(numerator(rng, a), a)
  const minus = rng.chance(0.35)
  const f2 = fPart(numerator(rng, b), b, 0, minus ? -1 : 1)
  return { l: [f1, f2], r: [nPart(value(f1, s) + value(f2, s))] }
}

function stage3(rng: Rng): Sides {
  const [a, b] = denPair(rng)
  const L = lcm(a, b)
  const s = multipleOf(rng, L, true)
  const f1 = fPart(numerator(rng, a), a)
  const f2 = fPart(numerator(rng, b), b)
  const c1 = rng.int(1, 12) * (rng.chance(0.6) ? 1 : -1)
  const c2 = value(f1, s) + c1 - value(f2, s)
  if (rng.chance(0.5)) return { l: [f1, nPart(c1)], r: [f2, nPart(c2)] }
  // x without a fraction on one side: x/2 + 3 = x − 5 style.
  const c = rng.int(1, 3)
  return { l: [f1, nPart(c1)], r: [xPart(c), nPart(value(f1, s) + c1 - c * s)] }
}

/** m with p·s + m divisible by n, 1 ≤ |m| ≤ 12. */
function shiftFor(rng: Rng, p: number, s: number, n: number): number {
  const base = (((-p * s) % n) + n) % n
  const options = [base, base - n, base + n, base - 2 * n].filter(
    (m) => m !== 0 && Math.abs(m) <= 12,
  )
  return options.length > 0 ? rng.pick(options) : n
}

function stage4(rng: Rng): Sides {
  const form = rng.weighted([
    ['two', 0.4],
    ['minus', 0.35],
    ['mixed', 0.25],
  ] as const)
  const s = rng.int(-6, 15)
  if (form === 'minus') {
    // c·x − (p·x + m)/n = d
    const n = pickDen(rng, 6)
    const p = rng.int(1, 2)
    const f = fPart(p, n, shiftFor(rng, p, s, n), -1)
    const c = rng.int(1, 3)
    return { l: [xPart(c), f], r: [nPart(c * s + value(f, s))] }
  }
  const [a, b] = denPair(rng)
  const p1 = rng.int(1, 2)
  const f1 = fPart(p1, a, shiftFor(rng, p1, s, a))
  if (form === 'two') {
    // (x + m2)/b takes the same value as the left side at x = s.
    const f2 = fPart(1, b, b * value(f1, s) - s)
    return { l: [f1], r: [f2] }
  }
  const f2 = fPart(1, b, 0, rng.chance(0.5) ? 1 : -1)
  const fixed = s % b === 0 ? f2 : fPart(1, b, shiftFor(rng, 1, s, b), f2.s)
  return { l: [f1, fixed], r: [nPart(value(f1, s) + value(fixed, s))] }
}

function candidate(stage: Stage, rng: Rng): Sides {
  switch (stage) {
    case 1:
      return stage1(rng)
    case 2:
      return stage2(rng)
    case 3:
      return stage3(rng)
    case 4:
      return stage4(rng)
  }
}

function fractionsFits(d: Sides, level: FractionsLevel): string[] {
  const problems: string[] = []
  const fs = fractions(d)
  const dens = denominators(d)
  const L = lcdOf(d)
  if (fs.length === 0) return ['no fraction']
  if (dens.some((n) => !(DENOMINATORS as readonly number[]).includes(n)))
    problems.push('denominators')
  if (L > MAX_LCD) problems.push('least common denominator up to 24')
  if (dens.length > 2) problems.push('at most two different denominators')
  const s = solutionOfFractions(d)
  if (s === undefined) return [...problems, 'no integer solution']
  if (s === 0 || Math.abs(s) > 99) problems.push('solution 1–99 or negative, not 0')
  if (fs.some((f) => !Number.isInteger(value(f, s))))
    problems.push('every fraction whole at the solution')
  if (fs.some((f) => f.p * s + f.m === 0)) problems.push('no numerator 0 at the solution')
  const numbers = [...d.l, ...d.r].filter((p) => p.t === 'n').map((p) => (p.t === 'n' ? p.c : 0))
  if (numbers.some((c) => c === 0 || Math.abs(c) > 99)) problems.push('numbers 1–99')
  if (fs.some((f) => Math.abs(f.m) > 12 || gcd(gcd(f.p, Math.abs(f.m)), f.n) > 1))
    problems.push('numerators: shift up to 12, fraction not reducible')
  const after = multiplied(d, L)
  const big = [...after.l, ...after.r].some((p) =>
    p.t === 'b' ? Math.abs(p.k) > 12 : p.t !== 'f' && Math.abs(p.c) > 300,
  )
  if (big) problems.push('numbers after multiplying up to 300')
  const twoSummands = fs.filter((f) => f.m !== 0).length
  switch (level.stage) {
    case 1:
      if (fs.length !== 1 || twoSummands > 0 || s < 0) problems.push('one fraction p·x/n')
      break
    case 2:
      if (fs.length !== 2 || dens.length !== 2 || twoSummands > 0) problems.push('two fractions')
      if (d.r.some((p) => p.t !== 'n') || s < 0) problems.push('x on one side')
      if (d.r[0]?.t !== 'n' || d.r[0].c <= 0) problems.push('a positive total')
      break
    case 3: {
      const xRight = d.r.some((p) => p.t !== 'n')
      if (!xRight || twoSummands > 0) problems.push('x on both sides, numerators p·x')
      break
    }
    case 4:
      if (twoSummands === 0) problems.push('a numerator with two summands')
      break
  }
  return problems
}

const FALLBACK: Record<Stage, Sides> = {
  1: { l: [fPart(1, 4), nPart(5)], r: [nPart(9)] },
  2: { l: [fPart(1, 3), fPart(1, 4)], r: [nPart(7)] },
  3: { l: [fPart(1, 2), nPart(3)], r: [fPart(1, 3), nPart(5)] },
  4: { l: [fPart(1, 2, 1)], r: [fPart(1, 3, 4)] },
}

function generateFractions(level: FractionsLevel, rng: Rng): Sides {
  for (let attempt = 0; attempt < 400; attempt++) {
    const d = candidate(level.stage, rng)
    if (fractionsFits(d, level).length === 0) return d
  }
  return FALLBACK[level.stage]
}

// Bugs -----------------------------------------------------------------------------------

/** Only the fractions multiplied; the summands without a denominator stay as they are. */
function wholeNotMultiplied(d: Sides, L: number): Sides | undefined {
  if (![...d.l, ...d.r].some((p) => p.t !== 'f')) return undefined
  const side = (parts: readonly Part[]) =>
    parts.flatMap((p) => (p.t === 'f' ? multiplied({ l: [p], r: [] }, L).l : [p]))
  return { l: side(d.l), r: side(d.r) }
}

/** (p·x + m)/n multiplied as (L : n)·p·x + m: the bar hid a bracket. */
function bracketLost(d: Sides, L: number): Sides | undefined {
  const hit = (f: FractionPart) => f.s > 0 && f.m !== 0 && L / f.n >= 2
  if (!fractions(d).some(hit)) return undefined
  const side = (parts: readonly Part[]) =>
    parts.flatMap((p) =>
      p.t === 'f' && hit(p)
        ? [xPart((L / p.n) * p.p), nPart(p.m)]
        : multiplied({ l: [p], r: [] }, L).l,
    )
  return { l: side(d.l), r: side(d.r) }
}

/** −(p·x + m)/n multiplied as −(L : n)·p·x + (L : n)·m: the minus reached only the first summand. */
function minusLost(d: Sides, L: number): Sides | undefined {
  const hit = (f: FractionPart) => f.s < 0 && f.m !== 0
  if (!fractions(d).some(hit)) return undefined
  const side = (parts: readonly Part[]) =>
    parts.flatMap((p) =>
      p.t === 'f' && hit(p)
        ? [xPart(-(L / p.n) * p.p), nPart((L / p.n) * p.m)]
        : multiplied({ l: [p], r: [] }, L).l,
    )
  return { l: side(d.l), r: side(d.r) }
}

function fractionsBugs(d: Sides): BugDef[] {
  const L = lcdOf(d)
  const s = solutionOfFractions(d) ?? 0
  const own = (tag: string, wrong: Sides | undefined): BugDef | undefined => {
    const v = wrong && solveNormal(normal(wrong))
    return v ? { tag, answer: numberValue(v) } : undefined
  }
  return distinctBugs(numberValue(s), [
    own(TAG.wholeNotMultiplied, wholeNotMultiplied(d, L)),
    own(TAG.numeratorBracketLost, bracketLost(d, L)),
    own(TAG.minusBeforeFraction, minusLost(d, L)),
  ])
}

// Explaining -----------------------------------------------------------------------------

function explainFractions(d: Sides, t: Toolkit): Step[] {
  const L = lcdOf(d)
  const dens = denominators(d)
  const steps: Step[] = []
  if (fractions(d).some((f) => f.m !== 0)) steps.push(t.say('eq.fractions.step.bracket'))
  if (dens.length === 2) {
    const [a, b] = dens as [number, number]
    steps.push({
      ...t.say('eq.fractions.step.lcd', { a, b, L }),
      uses: 'num.lcm',
      sub: { skill: 'num.lcm', generator: 'num.lcm.basic', data: { a, b } },
    })
  }
  const after = multiplied(d, L)
  const op = { kind: 'mul', n: L } as const
  steps.push({
    ...t.say('eq.fractions.step.multiply', { op: opSaid(op, t), eq: eqOf(after) }),
    math: barMath(t, eqOf(d), eqOf(after), opLatex(op, t)),
  })
  const s = solutionOfFractions(d) ?? 0
  steps.push(...linearMoves(after).map((m) => moveStep(m, t, false)))
  steps.push(checkStep(d, s, t))
  return steps
}

// Generator ------------------------------------------------------------------------------

export const fractionsGenerator = defineGenerator({
  id: 'eq.fractions.basic',
  skill: 'eq.fractions',
  levels: FRACTIONS_LEVELS,
  generate: (level, rng): Sides => generateFractions(level, rng),
  check: (d, level) => fractionsFits(d, level),
  answer: (d) => ({ kind: 'number', value: rat(solutionOfFractions(d) ?? 0) }),
  bugs: fractionsBugs,
  render: (d, t) => ({
    ...t.say('eq.prompt', { eq: eqOf(d) }),
    input: {
      kind: 'number',
      keypad: keypadFor(d, solutionOfFractions(d) ?? 0),
      before: `${t.math(E.v('x'))} =`,
    },
  }),
  explain: explainFractions,
  hints: (d, t) => [
    t.say('eq.fractions.hint.lcd'),
    t.say('eq.fractions.hint.multiply', { L: lcdOf(d) }),
  ],
  feedback(tag, d, t) {
    const L = lcdOf(d)
    switch (tag) {
      case TAG.wholeNotMultiplied:
        return t.say('eq.fractions.feedback.whole-not-multiplied', {
          L,
          eq: eqOf(multiplied(d, L)),
        })
      case TAG.numeratorBracketLost: {
        const f = fractions(d).find((p) => p.s > 0 && p.m !== 0 && L / p.n >= 2)
        if (!f) return undefined
        return t.say('eq.fractions.feedback.numerator-bracket-lost', {
          frac: E.eq(
            E.mul(E.num(L), fractionPartExpr(f)),
            bracketExpr(bPart(L / f.n, f.m, f.p), true),
          ),
        })
      }
      case TAG.minusBeforeFraction: {
        const f = fractions(d).find((p) => p.s < 0 && p.m !== 0)
        if (!f) return undefined
        return t.say('eq.fractions.feedback.minus-before-fraction', {
          term: bracketExpr(bPart(-(L / f.n), f.m, f.p), false),
        })
      }
      default:
        return undefined
    }
  },
})
