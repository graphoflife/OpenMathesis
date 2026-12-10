/**
 * Mixed calculations with negative numbers (`int.mixed`, theory.md section 5): L1 multiplying and
 * dividing first; L2 brackets and a minus in front; L3 longer calculations and the fraction bar; L4
 * with powers (extended). One operation per step.
 */
import { E, R, type Rng } from '@openmathesis/core'
import { defineGenerator, type BugDef, type LevelDef, localized } from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  bar,
  br,
  chain,
  int,
  literals,
  negpow,
  type Node,
  opp,
  pow,
  shape,
  toExpr,
  trace,
  value,
} from './calc.ts'
import {
  flip,
  hasNegpow,
  lineOp,
  nz,
  SIGNED,
  type TermData,
  traceSteps,
  treeBugValues,
  treeFeedback,
  treeHints,
} from './common.ts'

type MixedStage = 'dot-line' | 'brackets' | 'longer' | 'powers'

interface MixedLevel extends LevelDef {
  readonly stage: MixedStage
}

const MIXED_LEVELS: readonly MixedLevel[] = [
  {
    b: -0.9,
    stage: 'dot-line',
    names: localized(
      'Punkt vor Strich',
      'Multiplier et diviser d’abord',
      'Prima moltiplicare e dividere',
      'Multiplying and dividing first',
      'Multiplitgar e divider avant',
    ),
  },
  {
    b: -0.2,
    stage: 'brackets',
    names: localized(
      'Klammern und Minus vor der Klammer',
      'Parenthèses et signe moins devant',
      'Parentesi e meno davanti',
      'Brackets and a minus in front',
      'Parantesas e minus davant',
    ),
  },
  {
    b: 0.5,
    stage: 'longer',
    names: localized(
      'Längere Rechnungen und Bruchstrich',
      'Calculs plus longs et trait de fraction',
      'Calcoli più lunghi e linea di frazione',
      'Longer calculations and the fraction bar',
      'Quints pli lungs e stritg da fracziun',
    ),
  },
  {
    b: 1.2,
    stage: 'powers',
    // Powers before · and : is MA.1.A.4.l, a step after the Grundanspruch (theory.md section 2).
    extended: true,
    names: localized(
      'Mit Potenzen',
      'Avec des puissances',
      'Con potenze',
      'With powers',
      'Cun potenzas',
    ),
  },
]

/** A divisor c and a dividend q · c with |q · c| ≤ max, both with random signs. */
function quotientPair(rng: Rng, max: number): [number, number] {
  const c = rng.int(2, 10)
  const q = rng.int(2, Math.max(2, Math.floor(max / c)))
  return [flip(rng, q * c), flip(rng, c)]
}

/** (a ± b) with the given value s: a is chosen, b follows. */
function sumWithValue(rng: Rng, s: number): Node {
  const a = nz(rng, 1, 20)
  const op = lineOp(rng)
  return chain(int(a), [op, int(op === '+' ? s - a : a - s)])
}

function mixedCandidate(level: MixedLevel, rng: Rng): Node {
  const op = lineOp(rng)
  const a = int(nz(rng, 1, 20))
  switch (level.stage) {
    case 'dot-line': {
      const k = rng.int(0, 3)
      if (k === 0) return chain(a, [op, int(nz(rng, 2, 10))], ['*', int(nz(rng, 2, 10))])
      if (k === 2) return chain(int(nz(rng, 2, 10)), ['*', int(nz(rng, 2, 10))], [op, a])
      const [dividend, divisor] = quotientPair(rng, 20)
      if (k === 1) return chain(a, [op, int(dividend)], [':', int(divisor)])
      return chain(int(dividend), [':', int(divisor)], [op, a])
    }
    case 'brackets': {
      const inner = chain(int(nz(rng, 1, 20)), [lineOp(rng), int(nz(rng, 1, 20))])
      const k = rng.int(0, 4)
      if (k === 0) return chain(br(inner), ['*', int(nz(rng, 2, 10))])
      if (k === 1) return chain(int(nz(rng, 2, 10)), ['*', br(inner)])
      if (k === 2) return chain(a, [rng.chance(0.8) ? '-' : '+', br(inner)])
      if (k === 3) return rng.chance(0.4) ? opp(inner) : chain(opp(inner), [op, a])
      const [dividend, divisor] = quotientPair(rng, 40)
      return chain(br(sumWithValue(rng, dividend)), [':', int(divisor)])
    }
    case 'longer': {
      const k = rng.int(0, 4)
      if (k === 0) {
        // The bar groups the numerator, (a ± b) / c, or the denominator, q · c / (a ± b).
        const c = nz(rng, 2, 9)
        const q = nz(rng, 2, 10)
        return rng.chance(0.6)
          ? bar(sumWithValue(rng, c * q), int(c))
          : bar(int(c * q), sumWithValue(rng, c))
      }
      if (k === 1) {
        return chain(
          int(nz(rng, 2, 10)),
          ['*', int(nz(rng, 2, 10))],
          [op, int(nz(rng, 2, 10))],
          ['*', int(nz(rng, 2, 10))],
        )
      }
      if (k === 2) {
        // 2 · (−3) − (−4) · 5 + (−8) : 2
        const [dividend, divisor] = quotientPair(rng, 20)
        return chain(
          int(nz(rng, 2, 10)),
          ['*', int(nz(rng, 2, 10))],
          [op, int(nz(rng, 2, 10))],
          ['*', int(nz(rng, 2, 10))],
          [lineOp(rng), int(dividend)],
          [':', int(divisor)],
        )
      }
      if (k === 3) {
        return chain(
          a,
          [op, int(nz(rng, 2, 10))],
          ['*', int(nz(rng, 2, 10))],
          [lineOp(rng), int(nz(rng, 1, 20))],
        )
      }
      return chain(
        br(chain(int(nz(rng, 1, 20)), [lineOp(rng), int(nz(rng, 1, 20))])),
        ['*', int(nz(rng, 2, 10))],
        [op, int(nz(rng, 1, 20))],
      )
    }
    case 'powers': {
      const k = rng.int(0, 4)
      if (k === 0) return chain(negpow(rng.int(2, 5), 2), [op, a])
      if (k === 1) {
        return chain(
          pow(int(-rng.int(2, 4)), 3),
          [op, int(nz(rng, 2, 10))],
          ['*', int(nz(rng, 2, 10))],
        )
      }
      if (k === 2) {
        return chain(pow(int(-1), rng.int(2, 5)), ['*', int(nz(rng, 2, 20))], [op, a])
      }
      if (k === 3) return chain(negpow(rng.int(2, 5), 2), [op, pow(int(-rng.int(2, 5)), 2)])
      return chain(
        pow(int(-rng.int(2, 9)), 2),
        [op, int(nz(rng, 2, 10))],
        ['*', int(nz(rng, 2, 10))],
      )
    }
  }
}

const MIXED_FALLBACK: Readonly<Record<MixedStage, Node>> = {
  'dot-line': chain(int(-3), ['+', int(4)], ['*', int(-2)]),
  brackets: chain(int(5), ['-', br(chain(int(3), ['-', int(7)]))]),
  longer: bar(chain(int(-18), ['+', int(6)]), int(-4)),
  powers: chain(negpow(2, 2), ['+', int(5)]),
}

function mixedProblems(d: TermData, level: MixedLevel): string[] {
  const out: string[] = []
  const term = d.term
  const lits = literals(term)
  if (lits.some((l) => !R.isInteger(l.v))) return ['a number is not whole']
  if (lits.some((l) => R.sign(l.v) === 0)) out.push('a number is 0')
  if (lits.some((l) => Math.abs(R.toNumber(l.v)) > 20)) out.push('a number is outside −20 … 20')
  if (!lits.some((l) => R.sign(l.v) < 0) && !hasNegpow(term)) out.push('no negative number')
  let steps: ReturnType<typeof trace>
  try {
    steps = trace(term)
  } catch {
    return [...out, 'division by 0']
  }
  if (steps.some((s) => !R.isInteger(s.done.r) || Math.abs(R.toNumber(s.done.r)) > 100)) {
    out.push('an intermediate result is not a whole number from −100 to 100')
  }
  if (steps.slice(0, -1).some((s) => R.sign(s.done.r) === 0))
    out.push('an intermediate result is 0')
  const s = shape(term)
  switch (level.stage) {
    case 'dot-line':
      if (s.ops !== 2 || s.dots !== 1 || s.brackets + s.opposites + s.bars + s.powers > 0) {
        out.push('two operations: one · or : and one + or −')
      }
      break
    case 'brackets':
      if (s.brackets + s.opposites === 0 || s.bars + s.powers > 0 || s.ops > 3) {
        out.push('a bracket or a minus before a bracket, up to three operations')
      }
      break
    case 'longer':
      if ((s.ops < 3 && s.bars === 0) || s.powers > 0) {
        out.push('three or more operations or a fraction bar, no powers')
      }
      break
    case 'powers':
      if (s.powers === 0) out.push('a power expected')
      break
  }
  return out
}

function mixedBugs(d: TermData): BugDef[] {
  const r = value(d.term)
  return distinctBugs(
    numberValue(r),
    treeBugValues(d.term).map(({ tag, v }) => (v ? { tag, answer: numberValue(v) } : undefined)),
  )
}

export const intMixedGenerator = defineGenerator({
  id: 'int.mixed.basic',
  skill: 'int.mixed',
  levels: MIXED_LEVELS,
  generate(level, rng): TermData {
    for (let i = 0; i < 300; i++) {
      const data = { term: mixedCandidate(level, rng) }
      if (mixedProblems(data, level).length === 0) return data
    }
    return { term: MIXED_FALLBACK[level.stage] }
  },
  check: mixedProblems,
  answer: (d) => ({ kind: 'number', value: value(d.term) }),
  bugs: mixedBugs,
  render: (d, t) => ({
    ...t.say('common.calculate', { expr: toExpr(d.term) }),
    input: SIGNED,
  }),
  explain: (d, t) => [
    ...traceSteps(t, d.term),
    t.say('common.result', { result: E.eq(toExpr(d.term), E.num(value(d.term))) }),
  ],
  hints: (d, t) => treeHints(d.term, t),
  feedback: (tag, d, t) => treeFeedback(tag, d.term, t),
})
