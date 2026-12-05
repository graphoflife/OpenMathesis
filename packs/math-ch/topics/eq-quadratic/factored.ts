/**
 * Quadratic equations solved with the product-zero rule (theory.md, skill
 * eq.quadratic.factored, year 9): bring everything to one side, factor
 * (common factor, binomial formulas, two brackets), set each factor to 0.
 * Built from the solutions r₁, r₂ (integers −9 to 9; halves, quarters and
 * fifths for 4x² − 25 = 0). No quadratic formula: factoring always works.
 */
import { E, R, gcd, rat, type Equation, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  buildOptions,
  indexOfSet,
  isIntegerSet,
  named,
  num,
  orSaid,
  setSaid,
  solveQuadratic,
  sortSet,
  valueOf,
  x,
  xSquared,
  type Ask,
  type Q,
  type QSet,
} from './sets.ts'
import { PURE_TAG } from './pure.ts'

/** a·x + b. */
export interface Lin {
  readonly a: number
  readonly b: number
}

/** One side as written: a product k·(…)(…), a polynomial c2·x² + c1·x + c0, or a number. */
export type Side =
  | { readonly t: 'prod'; readonly k: number; readonly f: readonly Lin[] }
  | { readonly t: 'poly'; readonly c2: number; readonly c1: number; readonly c0: number }

export type FactoredForm = 'product' | 'common' | 'binomial' | 'trinomial' | 'moved'

export interface FactoredData {
  readonly form: FactoredForm
  readonly l: Side
  readonly r: Side
  readonly ask: Ask
  readonly options?: readonly (readonly Q[])[]
}

type Stage = 1 | 2 | 3 | 4 | 5

interface FactoredLevel extends LevelDef {
  readonly stage: Stage
  readonly form: FactoredForm
}

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const FACTORED_LEVELS: readonly FactoredLevel[] = [
  {
    b: -0.9,
    stage: 1,
    form: 'product',
    names: names(
      'Das Produkt ist gegeben',
      'Le produit est donné',
      'Il prodotto è dato',
      'The product is given',
      'Il product è dà',
    ),
  },
  {
    b: -0.3,
    stage: 2,
    form: 'common',
    names: names(
      'Ausklammern',
      'Mettre en évidence',
      'Raccogliere',
      'Factoring out',
      'Metter avant parantesa',
    ),
  },
  {
    b: 0.3,
    stage: 3,
    form: 'binomial',
    names: names(
      'Binomische Formeln',
      'Identités remarquables',
      'Prodotti notevoli',
      'Binomial formulas',
      'Formlas binomicas',
    ),
  },
  {
    b: 0.8,
    stage: 4,
    form: 'trinomial',
    names: names(
      'Zwei Klammern',
      'Deux parenthèses',
      'Due parentesi',
      'Two brackets',
      'Duas parantesas',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    form: 'moved',
    names: names(
      'Zuerst = 0 herstellen',
      'D’abord obtenir = 0',
      'Prima ottenere = 0',
      'First make it = 0',
      'L’emprim far = 0',
    ),
  },
]

export const FACTORED_TAG = {
  signsKept: 'eq.quadratic.factored.signs-kept',
  zeroLost: 'eq.quadratic.factored.zero-lost',
  productNotZero: 'eq.quadratic.factored.product-not-zero',
} as const

// Polynomials ----------------------------------------------------------------------------

interface Poly {
  readonly c2: number
  readonly c1: number
  readonly c0: number
}

function polyOf(s: Side): Poly {
  if (s.t === 'poly') return s
  let p = [s.k] // coefficients from x⁰ up
  for (const f of s.f) {
    const next = new Array<number>(p.length + 1).fill(0)
    p.forEach((c, i) => {
      next[i] = (next[i] ?? 0) + c * f.b
      next[i + 1] = (next[i + 1] ?? 0) + c * f.a
    })
    p = next
  }
  return { c0: p[0] ?? 0, c1: p[1] ?? 0, c2: p[2] ?? 0 }
}

/** L − R as one polynomial. */
function normalOf(d: FactoredData): Poly {
  const l = polyOf(d.l)
  const r = polyOf(d.r)
  return { c2: l.c2 - r.c2, c1: l.c1 - r.c1, c0: l.c0 - r.c0 }
}

export function solutionsOf(d: FactoredData): Q[] {
  const p = normalOf(d)
  if (p.c2 === 0) return []
  return solveQuadratic(rat(p.c2), rat(p.c1), rat(p.c0)) ?? []
}

const isZero = (s: Side) => s.t === 'poly' && s.c2 === 0 && s.c1 === 0 && s.c0 === 0
const zero: Side = { t: 'poly', c2: 0, c1: 0, c0: 0 }
const numSide = (v: number): Side => ({ t: 'poly', c2: 0, c1: 0, c0: v })
const lin = (a: number, b: number): Lin => ({ a, b })
/** x − r as a factor. */
const root = (r: number): Lin => lin(1, -r)

// Writing --------------------------------------------------------------------------------

function linExpr(f: Lin, at?: Q): Expr {
  const xs = at === undefined ? x : valueOf(at)
  const ax = f.a === 1 ? xs : E.mul(E.num(f.a), xs)
  return f.b === 0 ? ax : E.add(ax, E.num(f.b))
}

function polyExpr(p: Poly, at?: Q): Expr {
  const xs = at === undefined ? x : valueOf(at)
  const terms: Expr[] = []
  const push = (c: number, e: Expr | undefined) => {
    if (c === 0) return
    if (e === undefined) terms.push(E.num(c))
    else if (terms.length === 0) terms.push(c === 1 ? e : c === -1 ? E.neg(e) : E.mul(E.num(c), e))
    else
      terms.push(
        c === 1 ? e : c === -1 ? E.neg(e) : c < 0 ? E.neg(E.mul(E.num(-c), e)) : E.mul(E.num(c), e),
      )
  }
  push(p.c2, E.pow(xs, 2))
  push(p.c1, xs)
  push(p.c0, undefined)
  if (terms.length === 0) return E.num(0)
  return terms.length === 1 ? terms[0]! : E.add(...terms)
}

function sideExpr(s: Side, at?: Q): Expr {
  if (s.t === 'poly') return polyExpr(s, at)
  const factors = s.f.map((f) => {
    const e = linExpr(f, at)
    // A lone x is written without a bracket: x(x − 4), 0 · (0 − 4).
    return f.b === 0 && f.a === 1 ? e : E.group(e)
  })
  // Equal factors as a square: (x − 3)².
  const [first, second] = s.f
  const body =
    s.f.length === 2 && first && second && first.a === second.a && first.b === second.b
      ? [E.pow(E.group(linExpr(first, at)), 2)]
      : factors
  const all = s.k === 1 ? body : [E.num(s.k), ...body]
  return all.length === 1 ? all[0]! : E.mul(...all)
}

export const factoredEq = (d: FactoredData, at?: Q): Equation =>
  E.eq(sideExpr(d.l, at), sideExpr(d.r, at))

// Generating -----------------------------------------------------------------------------

const nonzero = (rng: Rng, max: number) => rng.int(1, max) * (rng.chance(0.5) ? -1 : 1)

/** Two different whole roots, not opposite, not 2 and 2. */
function twoRoots(rng: Rng, max = 9): [number, number] {
  for (let i = 0; i < 50; i++) {
    const r1 = nonzero(rng, max)
    const r2 = nonzero(rng, max)
    if (r1 !== r2 && r1 !== -r2) return [r1, r2]
  }
  return [3, -5]
}

const TERMINATING: readonly (readonly [number, number])[] = [
  [5, 2],
  [3, 2],
  [7, 2],
  [3, 4],
  [5, 4],
  [2, 5],
  [3, 5],
  [4, 5],
]

function body(stage: Stage, rng: Rng): Omit<FactoredData, 'ask' | 'options'> {
  switch (stage) {
    case 1: {
      const kind = rng.weighted([
        ['two', 0.5],
        ['x', 0.3],
        ['scaled', 0.2],
      ] as const)
      const [r1, r2] = twoRoots(rng)
      if (kind === 'x')
        return { form: 'product', l: { t: 'prod', k: 1, f: [lin(1, 0), root(r2)] }, r: zero }
      if (kind === 'scaled') {
        const a = rng.int(2, 3)
        return { form: 'product', l: { t: 'prod', k: 1, f: [lin(a, -a * r1), root(r2)] }, r: zero }
      }
      return { form: 'product', l: { t: 'prod', k: 1, f: [root(r1), root(r2)] }, r: zero }
    }
    case 2: {
      // c·x² + e·x = 0 with the second root −e/c whole; sometimes c·x² = −e·x.
      const c = rng.weighted([
        [1, 0.6],
        [2, 0.15],
        [3, 0.15],
        [4, 0.1],
      ] as const)
      const r = nonzero(rng, 9)
      const e = -c * r
      if (rng.chance(0.35))
        return {
          form: 'common',
          l: { t: 'poly', c2: c, c1: 0, c0: 0 },
          r: { t: 'poly', c2: 0, c1: -e, c0: 0 },
        }
      return { form: 'common', l: { t: 'poly', c2: c, c1: e, c0: 0 }, r: zero }
    }
    case 3: {
      const kind = rng.weighted([
        ['difference', 0.4],
        ['scaled', 0.2],
        ['square', 0.4],
      ] as const)
      if (kind === 'difference') {
        const s = rng.int(2, 12)
        return { form: 'binomial', l: { t: 'poly', c2: 1, c1: 0, c0: -s * s }, r: zero }
      }
      if (kind === 'scaled') {
        const [p, q] = rng.pick(TERMINATING)
        return { form: 'binomial', l: { t: 'poly', c2: q * q, c1: 0, c0: -p * p }, r: zero }
      }
      const s = nonzero(rng, 9)
      return { form: 'binomial', l: { t: 'poly', c2: 1, c1: -2 * s, c0: s * s }, r: zero }
    }
    case 4: {
      const [r1, r2] = twoRoots(rng)
      return {
        form: 'trinomial',
        l: { t: 'poly', c2: 1, c1: -(r1 + r2), c0: r1 * r2 },
        r: zero,
      }
    }
    case 5: {
      const [r1, r2] = twoRoots(rng, 8)
      const kind = rng.weighted([
        ['x-bracket', 0.35],
        ['two-brackets', 0.35],
        ['poly', 0.3],
      ] as const)
      if (kind === 'x-bracket') {
        // x(x + p) = k with roots r1, r2: x² + p·x − k = (x − r1)(x − r2).
        const p = -(r1 + r2)
        const k = -r1 * r2
        return { form: 'moved', l: { t: 'prod', k: 1, f: [lin(1, 0), lin(1, p)] }, r: numSide(k) }
      }
      if (kind === 'two-brackets') {
        // (x + p)(x + q) = k: choose p, then q = −(r1 + r2) − p, k = p·q − r1·r2.
        for (let i = 0; i < 20; i++) {
          const p = nonzero(rng, 6)
          const q = -(r1 + r2) - p
          const k = p * q - r1 * r2
          if (q !== 0 && k !== 0 && p !== q && Math.abs(q) <= 9 && Math.abs(k) <= 60)
            return {
              form: 'moved',
              l: { t: 'prod', k: 1, f: [lin(1, p), lin(1, q)] },
              r: numSide(k),
            }
        }
      }
      // x² + p·x = k.
      return {
        form: 'moved',
        l: { t: 'poly', c2: 1, c1: -(r1 + r2), c0: 0 },
        r: numSide(-r1 * r2),
      }
    }
  }
}

/** The bug sets of section 6, by tag. */
function bugSets(d: FactoredData): [string, Q[]][] {
  const sols = solutionsOf(d)
  const out: [string, Q[]][] = []
  out.push([FACTORED_TAG.signsKept, sortSet(sols.map((v) => R.neg(v)))])
  if (sols.some((v) => R.sign(v) === 0))
    out.push([FACTORED_TAG.zeroLost, sols.filter((v) => R.sign(v) !== 0)])
  if (d.l.t === 'prod' && d.l.f.length === 2 && d.l.k === 1 && d.l.f.every((f) => f.a === 1)) {
    const k = polyOf(d.r)
    if (d.r.t === 'poly' && k.c2 === 0 && k.c1 === 0 && k.c0 !== 0) {
      const [f, g] = d.l.f as [Lin, Lin]
      out.push([FACTORED_TAG.productNotZero, sortSet([rat(k.c0 - f.b), rat(k.c0 - g.b)])])
    }
  }
  // x² − d = 0 also produces the lost negative root.
  const p = normalOf(d)
  if (p.c1 === 0 && p.c0 < 0 && sols.length === 2) out.push([PURE_TAG.negativeRootLost, [sols[1]!]])
  return out
}

function extraSets(correct: QSet): Q[][] {
  const out: Q[][] = [[]]
  for (const v of correct) out.push([v])
  if (correct.length === 1) {
    const v = correct[0]!
    out.push(sortSet([R.neg(v), v]), [R.neg(v)])
  }
  if (correct.length === 2) out.push(sortSet([correct[0]!, R.neg(correct[1]!)]))
  return out
}

function askFor(rng: Rng, d: Omit<FactoredData, 'ask' | 'options'>): Ask {
  const sols = solutionsOf({ ...d, ask: 'set' })
  if (sols.length !== 2 || !isIntegerSet(sols) || rng.chance(0.5)) return 'set'
  return rng.chance(0.5) ? 'larger' : 'smaller'
}

function withAnswer(rng: Rng, b: Omit<FactoredData, 'ask' | 'options'>): FactoredData {
  const ask = askFor(rng, b)
  const d: FactoredData = { ...b, ask }
  if (ask !== 'set') return d
  const correct = solutionsOf(d)
  const options = buildOptions(
    rng,
    correct,
    bugSets(d).map(([, s]) => s),
    extraSets(correct),
  )
  return { ...d, options }
}

function factoredFits(d: FactoredData, level: FactoredLevel): string[] {
  const problems: string[] = []
  if (d.form !== level.form) problems.push(`form ${level.form}`)
  const p = normalOf(d)
  const sols = solutionsOf(d)
  if (p.c2 === 0 || sols.length === 0) problems.push('a quadratic with solutions')
  if (Math.abs(p.c0) > 144 || Math.abs(p.c1) > 30) problems.push('number term up to 144')
  if (sols.some((v) => Math.abs(v.n / v.d) > 12)) problems.push('solutions −12 to 12')
  if (d.ask !== 'set' && (sols.length !== 2 || !isIntegerSet(sols)))
    problems.push('a named solution needs two whole solutions')
  if (d.ask === 'set') {
    const options = d.options ?? []
    if (options.length < 3 || indexOfSet(options, sols) < 0)
      problems.push('3–4 options with the set')
    if (new Set(options.map((o) => o.length)).size < 2) problems.push('options of different sizes')
  }
  if (level.stage === 4) {
    if (sols.length !== 2 || p.c1 === 0 || p.c0 === 0)
      problems.push('two brackets, not a special case')
    if (sols.length === 2 && R.eq(sols[0]!, rat(2)) && R.eq(sols[1]!, rat(2)))
      problems.push('not 2 and 2')
  }
  if (level.stage === 5 && isZero(d.r)) problems.push('the zero is not given')
  return problems
}

const FALLBACK: Record<Stage, FactoredData> = {
  1: { form: 'product', l: { t: 'prod', k: 1, f: [root(3), root(-5)] }, r: zero, ask: 'larger' },
  2: { form: 'common', l: { t: 'poly', c2: 1, c1: -5, c0: 0 }, r: zero, ask: 'larger' },
  3: { form: 'binomial', l: { t: 'poly', c2: 1, c1: 0, c0: -49 }, r: zero, ask: 'smaller' },
  4: { form: 'trinomial', l: { t: 'poly', c2: 1, c1: 5, c0: 6 }, r: zero, ask: 'larger' },
  5: {
    form: 'moved',
    l: { t: 'prod', k: 1, f: [lin(1, 0), lin(1, 2)] },
    r: numSide(24),
    ask: 'larger',
  },
}

function generateFactored(level: FactoredLevel, rng: Rng): FactoredData {
  for (let attempt = 0; attempt < 200; attempt++) {
    const d = withAnswer(rng, body(level.stage, rng))
    if (factoredFits(d, level).length === 0) return d
  }
  return FALLBACK[level.stage]
}

function factoredBugs(d: FactoredData): BugDef[] {
  const sets = bugSets(d)
  if (d.ask === 'set') {
    const options = d.options ?? []
    return distinctBugs(
      { kind: 'choice', index: indexOfSet(options, solutionsOf(d)) },
      sets.map(([tag, s]) => {
        const index = indexOfSet(options, s)
        return index >= 0 ? { tag, answer: { kind: 'choice', index } } : undefined
      }),
    )
  }
  const ask = d.ask
  const sols = solutionsOf(d)
  return distinctBugs(
    numberValue(named(sols, ask)),
    sets.map(([tag, s]): BugDef | undefined => {
      if (s.length === 0) return undefined
      const value = named(s, ask)
      // The other solution is not a sign error: the general feedback fits it better.
      if (tag === FACTORED_TAG.signsKept && sols.some((v) => R.eq(v, value))) return undefined
      return { tag, answer: numberValue(value) }
    }),
  )
}

// Explaining -----------------------------------------------------------------------------

/** The factored form of a normal polynomial (c2 ≠ 0, rational roots). */
function factorize(
  p: Poly,
  sols: QSet,
): { side: Side; how: 'common' | 'binomial3' | 'binomial12' | 'pair' } {
  if (p.c0 === 0) {
    const g = gcd(Math.abs(p.c2), Math.abs(p.c1)) * Math.sign(p.c2)
    const inner = lin(p.c2 / g, p.c1 / g)
    return { side: { t: 'prod', k: g, f: [lin(1, 0), inner] }, how: 'common' }
  }
  if (p.c1 === 0) {
    const q = Math.round(Math.sqrt(p.c2))
    const s = Math.round(Math.sqrt(-p.c0))
    return { side: { t: 'prod', k: 1, f: [lin(q, s), lin(q, -s)] }, how: 'binomial3' }
  }
  if (sols.length === 1) {
    const r = sols[0]!.n
    return { side: { t: 'prod', k: 1, f: [root(r), root(r)] }, how: 'binomial12' }
  }
  const [r1, r2] = sols as [Q, Q]
  return { side: { t: 'prod', k: 1, f: [root(r2.n), root(r1.n)] }, how: 'pair' }
}

function factorStep(t: Toolkit, p: Poly, sols: QSet, f: { side: Side; how: string }): Step {
  const eq = E.eq(sideExpr(f.side), E.num(0))
  switch (f.how) {
    case 'common':
      return { ...t.say('eq.quadratic.factored.step.common', { eq }), uses: 'term.factor' }
    case 'binomial3':
      return {
        ...t.say('eq.quadratic.factored.step.binomial3', { eq }),
        uses: 'term.factor.binomial',
      }
    case 'binomial12':
      return {
        ...t.say('eq.quadratic.factored.step.binomial12', { eq }),
        uses: 'term.factor.binomial',
      }
    default: {
      const [r1, r2] = sols as [Q, Q]
      return t.say('eq.quadratic.factored.step.pair', {
        sum: p.c1,
        product: p.c0,
        u: -r2.n,
        v: -r1.n,
        eq,
      })
    }
  }
}

function zeroRuleStep(t: Toolkit, side: Side): Step {
  if (side.t !== 'prod')
    return t.say('eq.quadratic.factored.step.zero-rule-one', { a: E.eq(x, E.num(0)) })
  const factors = side.f.filter((f, i) => i === 0 || f.a !== side.f[0]!.a || f.b !== side.f[0]!.b)
  const conds = factors.map((f) => E.eq(linExpr(f), E.num(0)))
  if (conds.length === 1) return t.say('eq.quadratic.factored.step.zero-rule-one', { a: conds[0]! })
  return t.say('eq.quadratic.factored.step.zero-rule', { a: conds[0]!, b: conds[1]! })
}

function explainFactored(d: FactoredData, t: Toolkit): Step[] {
  const steps: Step[] = []
  const sols = solutionsOf(d)
  const p = normalOf(d)
  const normalEq = E.eq(polyExpr(p), E.num(0))
  let side: Side
  if (d.form === 'product') {
    side = d.l
  } else {
    if (!isZero(d.r)) {
      steps.push({
        ...t.say('eq.quadratic.factored.step.to-zero', { eq: normalEq }),
        ...(d.l.t === 'prod' ? { uses: 'term.expand' } : {}),
      })
    }
    const f = factorize(p, sols)
    steps.push(factorStep(t, p, sols, f))
    side = f.side
  }
  steps.push(zeroRuleStep(t, side))
  steps.push(orSaid(t, sols))
  const lines = sols.map((s) => factoredEq(d, s))
  steps.push(
    lines.length === 1
      ? t.say('eq.quadratic.step.check-one', { a: lines[0]! })
      : t.say('eq.quadratic.step.check-two', { a: lines[0]!, b: lines[1]! }),
  )
  steps.push(t.say('eq.quadratic.step.set', { set: setSaid(t, sols) }))
  if (d.ask !== 'set')
    steps.push(
      t.say('eq.quadratic.step.named', { which: d.ask, eq: E.eq(x, num(named(sols, d.ask))) }),
    )
  return steps
}

// Generator ------------------------------------------------------------------------------

export const factoredGenerator = defineGenerator({
  id: 'eq.quadratic.factored.basic',
  skill: 'eq.quadratic.factored',
  levels: FACTORED_LEVELS,
  generate: (level, rng): FactoredData => generateFactored(level, rng),
  check: (d, level) => factoredFits(d, level),
  answer: (d) =>
    d.ask === 'set'
      ? {
          kind: 'choice',
          count: d.options?.length ?? 0,
          correct: indexOfSet(d.options ?? [], solutionsOf(d)),
        }
      : { kind: 'number', value: named(solutionsOf(d), d.ask) },
  bugs: factoredBugs,
  render(d, t) {
    if (d.ask === 'set') {
      return {
        ...t.say('eq.quadratic.prompt.set', { eq: factoredEq(d) }),
        input: { kind: 'choice', options: (d.options ?? []).map((o) => setSaid(t, o).text) },
      }
    }
    return {
      ...t.say('eq.quadratic.prompt.named', { eq: factoredEq(d), which: d.ask }),
      input: { kind: 'number', keypad: 'signed', before: `${t.math(x)} =` },
    }
  },
  explain: explainFactored,
  hints(d, t) {
    const p = normalOf(d)
    const second =
      d.form === 'product'
        ? t.say('eq.quadratic.factored.hint.each')
        : p.c0 === 0
          ? t.say('eq.quadratic.factored.hint.common', { x })
          : p.c1 === 0
            ? t.say('eq.quadratic.factored.hint.binomial3')
            : solutionsOf(d).length === 1
              ? t.say('eq.quadratic.factored.hint.binomial12')
              : t.say('eq.quadratic.factored.hint.pair', { sum: p.c1, product: p.c0 })
    const first = isZero(d.r)
      ? t.say('eq.quadratic.factored.hint.zero-rule')
      : t.say('eq.quadratic.factored.hint.to-zero')
    return [first, second]
  },
  feedback(tag, d, t) {
    const sols = solutionsOf(d)
    switch (tag) {
      case FACTORED_TAG.signsKept: {
        const v = sols.find((s) => R.sign(s) !== 0) ?? sols[0]!
        const f = lin(v.d, -v.n)
        return t.say('eq.quadratic.factored.feedback.signs-kept', {
          zero: E.eq(linExpr(f), E.num(0)),
          sol: E.eq(x, num(v)),
        })
      }
      case FACTORED_TAG.zeroLost:
        return t.say('eq.quadratic.factored.feedback.zero-lost', {
          x,
          check: E.eq(factoredEq(d, rat(0)).left, factoredEq(d, rat(0)).right),
        })
      case FACTORED_TAG.productNotZero: {
        const k = polyOf(d.r).c0
        return t.say('eq.quadratic.factored.feedback.product-not-zero', {
          k,
          eq: E.eq(polyExpr(normalOf(d)), E.num(0)),
        })
      }
      case PURE_TAG.negativeRootLost: {
        const v = sols[1]!
        return t.say('eq.quadratic.pure.feedback.negative-root-lost', {
          check: E.eq(E.pow(E.group(num(R.neg(v))), 2), num(R.mul(v, v))),
        })
      }
      default:
        return undefined
    }
  },
})

export { sideExpr as factoredSideExpr, xSquared }
