/**
 * Pure quadratic equations (theory.md, skill eq.quadratic.pure, year 9):
 * isolate x² with the steps of eq.linear, then "plus or minus the root";
 * d < 0 has no solution, d = 0 one. A square of a bracket is solved the same
 * way. Built from the solutions: perfect squares up to 225, squares of
 * halves, fifths and tenths at stage 3 (so x² has at most two decimals).
 */
import { E, R, rat, type Equation, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  barMath,
  buildOptions,
  indexOfSet,
  isIntegerSet,
  named,
  num,
  opBar,
  orSaid,
  setSaid,
  sortSet,
  sqrtQ,
  valueOf,
  x,
  xSquared,
  type Ask,
  type Q,
  type QSet,
} from './sets.ts'

/** a·x² + b = c, or (x − m)² = c. */
export type PureData =
  | {
      readonly form: 'square'
      readonly a: number
      readonly b: number
      readonly c: Q
      readonly ask: Ask
      readonly options?: readonly (readonly Q[])[]
    }
  | {
      readonly form: 'bracket'
      readonly m: number
      readonly c: number
      readonly ask: Ask
      readonly options?: readonly (readonly Q[])[]
    }

type Stage = 1 | 2 | 3 | 4

interface PureLevel extends LevelDef {
  readonly stage: Stage
}

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const PURE_LEVELS: readonly PureLevel[] = [
  {
    b: -1,
    stage: 1,
    names: names('x² = Zahl', 'x² = nombre', 'x² = numero', 'x² = number', 'x² = dumber'),
  },
  {
    b: -0.2,
    stage: 2,
    names: names(
      'Zuerst x² allein, Spezialfälle',
      'D’abord x² seul, cas particuliers',
      'Prima x² da solo, casi particolari',
      'First x² alone, special cases',
      'L’emprim x² persul, cas spezials',
    ),
  },
  {
    b: 0.5,
    stage: 3,
    names: names(
      'Zwei Schritte, Brüche und Dezimalzahlen',
      'Deux étapes, fractions et décimaux',
      'Due passi, frazioni e decimali',
      'Two steps, fractions and decimals',
      'Dus pass, fracziuns e dumbers decimals',
    ),
  },
  {
    b: 1.1,
    stage: 4,
    names: names(
      'Quadrat einer Klammer',
      'Carré d’une parenthèse',
      'Quadrato di una parentesi',
      'Square of a bracket',
      'Quadrat d’ina parantesa',
    ),
  },
]

export const PURE_TAG = {
  negativeRootLost: 'eq.quadratic.pure.negative-root-lost',
  halved: 'eq.quadratic.pure.halved',
  rootOfNegative: 'eq.quadratic.pure.root-of-negative',
  rootOfSummands: 'eq.quadratic.pure.root-of-summands',
} as const

// The mathematics ------------------------------------------------------------------------

/** x² = d after isolating (square form). */
const dOf = (d: PureData & { form: 'square' }): Q => R.div(R.sub(d.c, rat(d.b)), rat(d.a))

export function solutionsOf(d: PureData): Q[] {
  if (d.form === 'bracket') {
    if (d.c < 0) return []
    const k = Math.sqrt(d.c)
    return sortSet([rat(d.m - k), rat(d.m + k)])
  }
  const v = dOf(d)
  if (R.sign(v) < 0) return []
  const r = sqrtQ(v)
  return r ? sortSet([R.neg(r), r]) : []
}

const isSquare = (n: number) => n >= 0 && Number.isInteger(Math.sqrt(n))

/** The bug sets of section 6, by tag. */
function bugSets(d: PureData): [string, Q[]][] {
  const out: [string, Q[]][] = []
  if (d.form === 'bracket') {
    const k = Math.sqrt(Math.abs(d.c))
    if (d.c > 0) out.push([PURE_TAG.negativeRootLost, [rat(d.m + k)]])
    if (d.c < 0 && Number.isInteger(k))
      out.push([PURE_TAG.rootOfNegative, sortSet([rat(d.m - k), rat(d.m + k)])])
    return out
  }
  const v = dOf(d)
  const r = sqrtQ(v)
  if (R.sign(v) > 0 && r) {
    out.push([PURE_TAG.negativeRootLost, [r]])
    // Halving x² = d gives d/2; only offered while it has at most two decimals.
    const half = R.div(v, rat(2))
    if (R.mul(half, rat(100)).d === 1) out.push([PURE_TAG.halved, [half]])
  }
  if (R.sign(v) < 0) {
    const s = sqrtQ(R.neg(v))
    if (s) out.push([PURE_TAG.rootOfNegative, sortSet([R.neg(s), s])])
  }
  if (d.a === 1 && d.b !== 0 && d.c.d === 1 && d.c.n >= 1) {
    const b = Math.abs(d.b)
    if (isSquare(b) && isSquare(d.c.n)) {
      const value = d.b > 0 ? Math.sqrt(d.c.n) - Math.sqrt(b) : Math.sqrt(d.c.n) + Math.sqrt(b)
      if (d.b < 0 || b < d.c.n) out.push([PURE_TAG.rootOfSummands, [rat(value)]])
    }
  }
  return out
}

/** Sets that are not bugs but make the options mix sizes. */
function extraSets(d: PureData, correct: QSet): Q[][] {
  const out: Q[][] = [[]]
  if (correct.length === 2) out.push([correct[1]!], [correct[0]!])
  if (correct.length === 1) {
    const v = correct[0]!
    out.push(R.sign(v) === 0 ? [rat(1)] : [R.neg(v)])
  }
  if (d.form === 'square') {
    const v = dOf(d)
    const abs = R.abs(v)
    const r = sqrtQ(abs)
    if (r && R.sign(r) !== 0) out.push([R.neg(r), r], [r])
    out.push([abs])
    if (R.sign(v) === 0) out.push([rat(-d.a), rat(d.a)])
  } else {
    const k = Math.sqrt(Math.abs(d.c))
    out.push([rat(-d.m - k), rat(-d.m + k)], [rat(d.m)], [rat(-k), rat(k)])
  }
  return out
}

// Generating -----------------------------------------------------------------------------

/** Leg pairs of right triangles: s² + t² = r² (for root-of-summands items). */
const TRIPLES: readonly (readonly [number, number, number])[] = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [9, 12, 15],
]

/** Fractions p/q with q 2, 5 or 10 for stage 3: p²/q² has at most two decimals. */
const FRACTIONS: readonly (readonly [number, number])[] = [
  [3, 2],
  [5, 2],
  [7, 2],
  [2, 5],
  [3, 5],
  [4, 5],
  [6, 5],
  [3, 10],
  [7, 10],
  [9, 10],
]

type Body = Omit<PureData & { form: 'square' }, 'ask' | 'options'>

function square(a: number, b: number, c: Q | number): Body {
  return { form: 'square', a, b, c: typeof c === 'number' ? rat(c) : c }
}

function stage2(rng: Rng): Body {
  const kind = rng.weighted([
    ['times', 0.25],
    ['plus', 0.2],
    ['minus', 0.2],
    ['none', 0.2],
    ['zero', 0.15],
  ] as const)
  const r = rng.int(3, 12)
  switch (kind) {
    case 'times': {
      const a = rng.int(2, 5)
      const rr = rng.int(3, 9)
      return square(a, 0, a * rr * rr)
    }
    case 'plus': {
      if (rng.chance(0.4)) {
        // x² + leg² = h², so x is the other leg.
        const [s, u, h] = rng.pick(TRIPLES)
        const leg = rng.chance(0.5) ? s : u
        return square(1, leg * leg, h * h)
      }
      const b = rng.int(2, 40)
      return square(1, b, r * r + b)
    }
    case 'minus': {
      if (rng.chance(0.4)) {
        // x² − leg² = other², so x is the hypotenuse.
        const [s, u] = rng.pick(TRIPLES)
        const [leg, other] = rng.chance(0.5) ? [s, u] : [u, s]
        return square(1, -leg * leg, other * other)
      }
      const b = rng.int(2, 40)
      return square(1, -b, r * r - b)
    }
    case 'none': {
      const s = rng.int(2, 12)
      if (rng.chance(0.6)) return square(1, s * s, 0)
      const b = rng.int(10, 60)
      return square(1, b, rng.int(1, b - 1))
    }
    case 'zero': {
      if (rng.chance(0.5)) return square(rng.int(2, 9), 0, 0)
      const b = rng.int(2, 40)
      return square(1, b, b)
    }
  }
}

function stage3(rng: Rng): Body {
  const kind = rng.weighted([
    ['two-step', 0.5],
    ['fraction', 0.25],
    ['decimal', 0.25],
  ] as const)
  if (kind === 'two-step') {
    const a = rng.int(2, 5)
    const r = rng.int(3, 10)
    const b = rng.int(2, 50) * (rng.chance(0.6) ? -1 : 1)
    return square(a, b, a * r * r + b)
  }
  const [p, q] = rng.pick(FRACTIONS)
  if (kind === 'fraction' && q !== 10) return square(q * q, 0, p * p)
  return square(1, 0, rat(p * p, q * q))
}

function body(
  stage: Stage,
  rng: Rng,
): Body | Omit<PureData & { form: 'bracket' }, 'ask' | 'options'> {
  switch (stage) {
    case 1: {
      const r = rng.int(3, 15)
      return square(1, 0, r * r)
    }
    case 2:
      return stage2(rng)
    case 3:
      return stage3(rng)
    case 4: {
      const m = rng.int(1, 9) * (rng.chance(0.5) ? -1 : 1)
      const k = rng.int(1, 10)
      const c = rng.weighted([
        [k * k, 0.75],
        [0, 0.15],
        [-k * k, 0.1],
      ] as const)
      return { form: 'bracket', m, c }
    }
  }
}

function askFor(rng: Rng, d: Omit<PureData, 'ask' | 'options'>): Ask {
  const sols = solutionsOf({ ...d, ask: 'set' } as PureData)
  if (sols.length !== 2 || !isIntegerSet(sols) || rng.chance(0.5)) return 'set'
  if (d.form === 'bracket') return rng.chance(0.7) ? 'smaller' : 'larger'
  return rng.chance(0.5) ? 'positive' : 'negative'
}

function withAnswer(rng: Rng, b: Omit<PureData, 'ask' | 'options'>): PureData {
  const ask = askFor(rng, b)
  const d = { ...b, ask } as PureData
  if (ask !== 'set') return d
  const correct = solutionsOf(d)
  const options = buildOptions(
    rng,
    correct,
    bugSets(d).map(([, s]) => s),
    extraSets(d, correct),
  )
  return { ...d, options }
}

function pureFits(d: PureData, level: PureLevel): string[] {
  const problems: string[] = []
  const sols = solutionsOf(d)
  if (d.ask !== 'set' && (sols.length !== 2 || !isIntegerSet(sols)))
    problems.push('a named solution needs two whole solutions')
  if (d.ask === 'set') {
    const options = d.options ?? []
    if (options.length < 3 || indexOfSet(options, sols) < 0)
      problems.push('3–4 options with the set')
    if (new Set(options.map((o) => o.length)).size < 2) problems.push('options of different sizes')
  }
  if (d.form === 'square') {
    const v = dOf(d)
    if (R.sign(v) >= 0 && !sqrtQ(v)) problems.push('a perfect square')
    if (R.eq(v, rat(4)) || R.eq(v, rat(1))) problems.push('not x² = 4 or 1')
    if (Math.abs(d.b) > 60 || d.c.n / d.c.d > 300) problems.push('numbers up to 300')
    if (level.stage === 4) problems.push('a bracket')
    if (level.stage === 1 && (d.a !== 1 || d.b !== 0)) problems.push('x² = d')
    if (level.stage === 3 && d.a === 1 && d.b === 0 && d.c.d === 1)
      problems.push('two steps or rational')
  } else {
    if (level.stage !== 4) problems.push('no bracket before stage 4')
    if (d.c > 0 && !isSquare(d.c)) problems.push('a perfect square')
    if (d.m === 0) problems.push('m not 0')
  }
  return problems
}

const FALLBACK: Record<Stage, PureData> = {
  1: { form: 'square', a: 1, b: 0, c: rat(49), ask: 'positive' },
  2: { form: 'square', a: 3, b: 0, c: rat(75), ask: 'negative' },
  3: { form: 'square', a: 2, b: -3, c: rat(47), ask: 'positive' },
  4: { form: 'bracket', m: 3, c: 16, ask: 'smaller' },
}

function generatePure(level: PureLevel, rng: Rng): PureData {
  for (let attempt = 0; attempt < 200; attempt++) {
    const d = withAnswer(rng, body(level.stage, rng))
    if (pureFits(d, level).length === 0) return d
  }
  return FALLBACK[level.stage]
}

// Bugs -----------------------------------------------------------------------------------

function pureBugs(d: PureData): BugDef[] {
  const sets = bugSets(d)
  if (d.ask === 'set') {
    const options = d.options ?? []
    const correct = indexOfSet(options, solutionsOf(d))
    return distinctBugs(
      { kind: 'choice', index: correct },
      sets.map(([tag, s]) => {
        const index = indexOfSet(options, s)
        return index >= 0 ? { tag, answer: { kind: 'choice', index } } : undefined
      }),
    )
  }
  const answer = named(solutionsOf(d), d.ask)
  const negative = d.ask === 'negative' || d.ask === 'smaller'
  return distinctBugs(
    numberValue(answer),
    sets.map(([tag, s]): BugDef | undefined => {
      if (s.length !== 1) return undefined
      const v = s[0]!
      // Forgetting the negative root leaves only the positive one, whatever is asked.
      const value = tag === PURE_TAG.negativeRootLost || !negative ? v : R.neg(v)
      return { tag, answer: numberValue(value) }
    }),
  )
}

// Writing --------------------------------------------------------------------------------

function lhs(d: PureData, at?: Q): Expr {
  const xs = at === undefined ? x : valueOf(at)
  if (d.form === 'bracket') {
    const inner = E.add(xs, E.num(-d.m))
    return E.pow(E.group(inner), 2)
  }
  const sq = E.pow(xs, 2)
  const ax = d.a === 1 ? sq : E.mul(E.num(d.a), sq)
  return d.b === 0 ? ax : E.add(ax, E.num(d.b))
}

export const pureEq = (d: PureData, at?: Q): Equation =>
  E.eq(lhs(d, at), d.form === 'bracket' ? E.num(d.c) : num(d.c))

function isolateSteps(d: PureData & { form: 'square' }, t: Toolkit): Step[] {
  const steps: Step[] = []
  let cur = pureEq(d)
  const ax = d.a === 1 ? xSquared : E.mul(E.num(d.a), xSquared)
  const rest = R.sub(d.c, rat(d.b))
  if (d.b !== 0) {
    const next = E.eq(ax, num(rest))
    const kind = d.b > 0 ? 'sub' : 'add'
    steps.push({
      ...t.say('eq.step', {
        op: t.say(`eq.op.${kind}`, { n: Math.abs(d.b) }),
        eq: next,
      }),
      math: barMath(t, cur, next, opBar(t, kind, E.num(Math.abs(d.b)))),
    })
    cur = next
  }
  if (d.a !== 1) {
    const next = E.eq(xSquared, num(dOf(d)))
    steps.push({
      ...t.say('eq.step', { op: t.say('eq.op.div', { n: d.a }), eq: next }),
      math: barMath(t, cur, next, opBar(t, 'div', E.num(d.a))),
    })
  }
  return steps
}

/** The roots step for x² = v (or the bracket squared = v). */
function rootStep(t: Toolkit, v: Q, base: Expr): Step {
  if (R.sign(v) < 0) return t.say('eq.quadratic.pure.step.none', { v: num(v) })
  if (R.sign(v) === 0) return t.say('eq.quadratic.pure.step.zero', { eq: E.eq(base, E.num(0)) })
  const r = sqrtQ(v)!
  return t.say('eq.quadratic.pure.step.two', {
    v: num(v),
    pos: E.eq(base, num(r)),
    neg: E.eq(base, num(R.neg(r))),
    check: E.eq(E.pow(E.group(num(R.neg(r))), 2), num(v)),
  })
}

function checkStep(d: PureData, t: Toolkit, sols: QSet): Step | undefined {
  if (sols.length === 0) return undefined
  const rhs = d.form === 'bracket' ? E.num(d.c) : num(d.c)
  const lines = sols.map((s) => E.eq(lhs(d, s), rhs))
  return lines.length === 1
    ? t.say('eq.quadratic.step.check-one', { a: lines[0]! })
    : t.say('eq.quadratic.step.check-two', { a: lines[0]!, b: lines[1]! })
}

function explainPure(d: PureData, t: Toolkit): Step[] {
  const sols = solutionsOf(d)
  const steps: Step[] = []
  if (d.form === 'square') {
    steps.push(...isolateSteps(d, t))
    steps.push({ ...rootStep(t, dOf(d), x), uses: 'root.square' })
  } else {
    const inner = E.add(x, E.num(-d.m))
    steps.push({ ...rootStep(t, rat(d.c), inner), uses: 'root.square' })
  }
  if (d.form === 'bracket' && sols.length > 0) steps.push(orSaid(t, sols))
  const check = checkStep(d, t, sols)
  if (check) steps.push(check)
  steps.push(t.say('eq.quadratic.step.set', { set: setSaid(t, sols) }))
  if (d.ask !== 'set') {
    steps.push(
      t.say('eq.quadratic.step.named', { which: d.ask, eq: E.eq(x, num(named(sols, d.ask))) }),
    )
  }
  return steps
}

// Generator ------------------------------------------------------------------------------

export const pureGenerator = defineGenerator({
  id: 'eq.quadratic.pure.basic',
  skill: 'eq.quadratic.pure',
  levels: PURE_LEVELS,
  generate: (level, rng): PureData => generatePure(level, rng),
  check: (d, level) => pureFits(d, level),
  answer: (d) =>
    d.ask === 'set'
      ? {
          kind: 'choice',
          count: d.options?.length ?? 0,
          correct: indexOfSet(d.options ?? [], solutionsOf(d)),
        }
      : { kind: 'number', value: named(solutionsOf(d), d.ask) },
  bugs: pureBugs,
  render(d, t) {
    if (d.ask === 'set') {
      return {
        ...t.say('eq.quadratic.prompt.set', { eq: pureEq(d) }),
        input: { kind: 'choice', options: (d.options ?? []).map((o) => setSaid(t, o).text) },
      }
    }
    return {
      ...t.say('eq.quadratic.prompt.named', { eq: pureEq(d), which: d.ask }),
      input: { kind: 'number', keypad: 'signed', before: `${t.math(x)} =` },
    }
  },
  explain: explainPure,
  hints(d, t) {
    if (d.form === 'bracket')
      return [t.say('eq.quadratic.pure.hint.bracket'), t.say('eq.quadratic.pure.hint.two')]
    const first =
      d.a === 1 && d.b === 0
        ? t.say('eq.quadratic.pure.hint.which', { v: num(d.c) })
        : t.say('eq.quadratic.pure.hint.isolate', { sq: xSquared })
    return [first, t.say('eq.quadratic.pure.hint.two')]
  },
  feedback(tag, d, t) {
    const v = d.form === 'square' ? dOf(d) : rat(d.c)
    const r = sqrtQ(R.abs(v))
    switch (tag) {
      case PURE_TAG.negativeRootLost:
        if (!r) return undefined
        return t.say('eq.quadratic.pure.feedback.negative-root-lost', {
          check: E.eq(E.pow(E.group(num(R.neg(r))), 2), num(v)),
        })
      case PURE_TAG.halved: {
        const h = R.div(v, rat(2))
        return t.say('eq.quadratic.pure.feedback.halved', {
          sq: xSquared,
          prod: E.mul(x, x),
          double: E.mul(E.num(2), x),
          check: E.eq(E.pow(num(h), 2), num(R.mul(h, h))),
          v: num(v),
        })
      }
      case PURE_TAG.rootOfNegative:
        if (!r) return undefined
        return t.say('eq.quadratic.pure.feedback.root-of-negative', {
          check: E.eq(E.pow(E.group(num(R.neg(r))), 2), num(R.mul(r, r))),
          v: num(v),
        })
      case PURE_TAG.rootOfSummands:
        return t.say('eq.quadratic.pure.feedback.root-of-summands', {
          sq: xSquared,
          eq: E.eq(xSquared, num(v)),
        })
      default:
        return undefined
    }
  },
})
