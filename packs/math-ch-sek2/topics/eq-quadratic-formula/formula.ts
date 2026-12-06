/**
 * eq.quad.formula (theory.md sections 4 and 7): solve a·x² + b·x + c = 0 with the formula.
 * Level 1: a = 1, whole solutions. 2: a from 2 to 6 or −1, rational solutions. 3: normal form first
 * (terms on the right, x(px + q) = k, a common factor). 4: solutions with a root, exact.
 * 5: decimal coefficients, solutions rounded to two places. 6: fraction coefficients or a < 0.
 * Items ask for one named solution (number or expression) or offer solution sets to choose from.
 */
import { E, R, gcd, lcm, rat, type Equation, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  TAG,
  asRationalSet,
  bracketed,
  buildOptions,
  coeffs,
  discriminant,
  discriminantCalc,
  dPlus4ac,
  dSquaredNegative,
  extraSets,
  indexOfSet,
  isRationalSurd,
  isZeroPoly,
  mistakeSets,
  namedOf,
  poly,
  polyExpr,
  polyScale,
  polySub,
  qExpr,
  rootTerm,
  round2,
  setSaid,
  solve,
  sqrtExpr,
  surdExpr,
  surdValue,
  x,
  type Ask,
  type CoeffStyle,
  type Coeffs,
  type Poly,
  type Q,
  type Surd,
} from './quad.ts'

export type Stage = 1 | 2 | 3 | 4 | 5 | 6

/** How the equation is written. */
export type FormulaForm =
  | 'normal'
  | 'moved-terms'
  | 'moved-const'
  | 'product'
  | 'common'
  | 'roots'
  | 'decimal'
  | 'fraction'
  | 'negative'

export interface FormulaData {
  readonly stage: Stage
  readonly form: FormulaForm
  /** Left side as a polynomial; with `product` it is written x·(p·x + q). */
  readonly l: Poly
  readonly r: Poly
  readonly product?: { readonly p: number; readonly q: number }
  readonly ask: Ask
  readonly options?: readonly (readonly Q[])[]
}

interface FormulaLevel extends LevelDef {
  readonly stage: Stage
}

const FORMULA_LEVELS: readonly FormulaLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'a = 1, ganze Lösungen',
      'a = 1, solutions entières',
      'a = 1, soluzioni intere',
      'a = 1, whole solutions',
      'a = 1, soluziuns entiras',
    ),
  },
  {
    b: -0.6,
    stage: 2,
    names: localized(
      'a ≠ 1, Brüche als Lösungen',
      'a ≠ 1, fractions comme solutions',
      'a ≠ 1, frazioni come soluzioni',
      'a ≠ 1, fractions as solutions',
      'a ≠ 1, fracziuns sco soluziuns',
    ),
  },
  {
    b: 0,
    stage: 3,
    names: localized(
      'Zuerst die Normalform',
      'D’abord la forme générale',
      'Prima la forma normale',
      'Normal form first',
      'L’emprim la furma normala',
    ),
  },
  {
    b: 0.5,
    stage: 4,
    names: localized(
      'Lösungen mit Wurzeln, exakt',
      'Solutions avec racines, exactes',
      'Soluzioni con radici, esatte',
      'Solutions with roots, exact',
      'Soluziuns cun ragischs, exactas',
    ),
  },
  {
    b: 0.9,
    stage: 5,
    names: localized(
      'Dezimalzahlen, gerundet',
      'Nombres décimaux, arrondis',
      'Numeri decimali, arrotondati',
      'Decimals, rounded',
      'Dumbers decimals, arrundads',
    ),
  },
  {
    b: 1.3,
    stage: 6,
    names: localized(
      'Brüche oder a negativ',
      'Fractions ou a négatif',
      'Frazioni o a negativo',
      'Fractions or negative a',
      'Fracziuns u a negativ',
    ),
  },
]

// The equation ---------------------------------------------------------------------------

/** L − R: the normal form as the student first writes it. */
export const rawNormal = (d: FormulaData): Poly => polySub(d.l, d.r)

/** The coefficients a, b, c of the normal form as written (before simplifying). */
export const studentCoeffs = (d: FormulaData): Coeffs => {
  const p = rawNormal(d)
  return coeffs(p.c2, p.c1, p.c0)
}

const styleOf = (d: FormulaData): CoeffStyle => (d.form === 'decimal' ? 'decimal' : 'fraction')

/** The factor that clears fractions and decimals, then divides by the common factor, a > 0. */
function simplifyFactors(p: Poly): { clear: number; divide: number } {
  const cs = [p.c2, p.c1, p.c0]
  const clear = cs.reduce((m, c) => lcm(m, c.d), 1)
  const ints = cs.map((c) => (c.n * clear) / c.d)
  const g = ints.reduce((m, c) => gcd(m, Math.abs(c)), 0) || 1
  return { clear, divide: (ints[0]! < 0 ? -1 : 1) * g }
}

/** The normal form with whole coefficients, no common factor and a > 0. */
export function simpleCoeffs(d: FormulaData): Coeffs {
  const p = rawNormal(d)
  const f = simplifyFactors(p)
  const s = polyScale(p, rat(f.clear, f.divide))
  return coeffs(s.c2, s.c1, s.c0)
}

export const solutionsOf = (d: FormulaData): Surd[] => solve(studentCoeffs(d))

function sideExpr(d: FormulaData, side: 'l' | 'r') {
  if (side === 'l' && d.product) {
    const { p, q } = d.product
    const inner = E.add(p === 1 ? x : E.mul(E.num(p), x), E.num(q))
    return E.mul(x, E.group(inner))
  }
  return polyExpr(d[side], styleOf(d))
}

export const formulaEq = (d: FormulaData): Equation => E.eq(sideExpr(d, 'l'), sideExpr(d, 'r'))

const zeroPoly = poly(0, 0, 0)
const normalEq = (p: Poly, style: CoeffStyle = 'fraction'): Equation =>
  E.eq(polyExpr(p, style), E.num(0))

// Generating -----------------------------------------------------------------------------

const nonzero = (rng: Rng, max: number) => rng.int(1, max) * (rng.chance(0.5) ? -1 : 1)

/** Two different whole roots, not opposite, not both ±1. */
function twoRoots(rng: Rng, max = 9): [number, number] {
  for (let i = 0; i < 50; i++) {
    const r1 = nonzero(rng, max)
    const r2 = nonzero(rng, max)
    if (r1 !== r2 && r1 !== -r2 && Math.abs(r1 * r2) > 1) return [r1, r2]
  }
  return [-3, 5]
}

/** (x − r1)(x − r2) = x² − (r1 + r2)x + r1·r2. */
const fromRoots = (r1: number, r2: number): [number, number, number] => [1, -(r1 + r2), r1 * r2]

const SPLITS: Record<number, readonly [number, number]> = {
  2: [1, 2],
  3: [1, 3],
  4: [2, 2],
  5: [1, 5],
  6: [2, 3],
}

/** (p1·x − q1)(p2·x − q2) with a = p1·p2 from 2 to 6: rational solutions q1/p1, q2/p2. */
function rationalTriple(rng: Rng, as: readonly number[], limit = 40): [number, number, number] {
  for (let i = 0; i < 200; i++) {
    const a = rng.pick(as)
    const [p1, p2] = SPLITS[a]!
    const q = (p: number) => {
      for (;;) {
        const v = nonzero(rng, p === 1 ? 6 : 3 * p)
        if (p === 1 || gcd(Math.abs(v), p) === 1) return v
      }
    }
    const q1 = q(p1)
    const q2 = q(p2)
    const b = -(p1 * q2 + p2 * q1)
    const c = q1 * q2
    if (b === 0 || q1 * p2 === q2 * p1) continue
    if (Math.abs(b) > limit || Math.abs(c) > limit) continue
    return [a, b, c]
  }
  return [2, -1, -3]
}

const D_ROOT: readonly number[] = [2, 3, 5, 6, 7, 8, 12]

function body(stage: Stage, rng: Rng): Omit<FormulaData, 'ask' | 'options'> {
  switch (stage) {
    case 1: {
      const [r1, r2] = twoRoots(rng)
      return { stage, form: 'normal', l: poly(...fromRoots(r1, r2)), r: zeroPoly }
    }
    case 2: {
      if (rng.chance(0.15)) {
        const [r1, r2] = twoRoots(rng)
        const [a, b, c] = fromRoots(r1, r2)
        return { stage, form: 'normal', l: poly(-a, -b, -c), r: zeroPoly }
      }
      return {
        stage,
        form: 'normal',
        l: poly(...rationalTriple(rng, [2, 3, 4, 5, 6])),
        r: zeroPoly,
      }
    }
    case 3: {
      const kind = rng.weighted([
        ['moved-terms', 0.3],
        ['moved-const', 0.25],
        ['product', 0.25],
        ['common', 0.2],
      ] as const)
      const [a, b, c] = rng.chance(0.5)
        ? fromRoots(...twoRoots(rng, 8))
        : rationalTriple(rng, [2, 3], 30)
      if (kind === 'moved-terms') {
        // a·x² = −b·x − c, sometimes with c on the left: a·x² + c = −b·x.
        if (rng.chance(0.5)) return { stage, form: kind, l: poly(a, 0, 0), r: poly(0, -b, -c) }
        return { stage, form: kind, l: poly(a, 0, c), r: poly(0, -b, 0) }
      }
      if (kind === 'moved-const') return { stage, form: kind, l: poly(a, b, 0), r: poly(0, 0, -c) }
      if (kind === 'product')
        return {
          stage,
          form: kind,
          l: poly(a, b, 0),
          r: poly(0, 0, -c),
          product: { p: a, q: b },
        }
      const g = rng.int(2, 4)
      const [s, t, u] = fromRoots(...twoRoots(rng, 6))
      return { stage, form: 'common', l: poly(g * s, g * t, g * u), r: zeroPoly }
    }
    case 4: {
      const a = rng.weighted([
        [1, 0.7],
        [2, 0.3],
      ] as const)
      const m = nonzero(rng, 5)
      const dd = rng.pick(D_ROOT)
      return { stage, form: 'roots', l: poly(a, -2 * a * m, a * (m * m - dd)), r: zeroPoly }
    }
    case 5: {
      for (let i = 0; i < 200; i++) {
        const a10 = rng.pick([2, 4, 5, 8, 10, 12, 15, 20, 25])
        const b10 = nonzero(rng, 40)
        const c10 = nonzero(rng, 60)
        if (b10 % 10 === 0 && c10 % 10 === 0) continue
        const k = coeffs(rat(a10, 10), rat(b10, 10), rat(c10, 10))
        const D = discriminant(k)
        if (R.sign(D) <= 0) continue
        const sols = solve(k)
        if (sols.some(isRationalSurd)) continue
        if (sols.some((u) => Math.abs(surdValue(u)) > 20)) continue
        return { stage, form: 'decimal', l: poly(k.a, k.b, k.c), r: zeroPoly }
      }
      return { stage, form: 'decimal', l: poly(rat(1, 2), rat(-6, 5), rat(-2)), r: zeroPoly }
    }
    case 6: {
      if (rng.chance(0.5)) {
        const q = rng.pick([2, 3, 4, 6])
        for (let i = 0; i < 50; i++) {
          const [r1, r2] = twoRoots(rng, 8)
          const [a, b, c] = fromRoots(r1, r2)
          const p = poly(rat(a, q), rat(b, q), rat(c, q))
          if ([p.c1, p.c0].filter((v) => v.d !== 1).length === 0) continue
          return { stage, form: 'fraction', l: p, r: zeroPoly }
        }
      }
      const [a, b, c] = rationalTriple(rng, [2, 3, 4, 6])
      return { stage, form: 'negative', l: poly(-a, -b, -c), r: zeroPoly }
    }
  }
}

/** The bug sets of section 6, by tag. */
function bugSets(d: FormulaData): [string, Surd[]][] {
  const k = d.form === 'moved-const' ? d.r.c0 : undefined
  // With a = 1 the bugs of "divided by a" and "doubled" coincide with nothing new.
  return mistakeSets(studentCoeffs(d), k)
}

function askFor(rng: Rng, stage: Stage): Ask {
  if (stage === 4 || stage === 5) return rng.chance(0.5) ? 'larger' : 'smaller'
  return rng.weighted([
    ['set', 0.4],
    ['larger', 0.3],
    ['smaller', 0.3],
  ] as const)
}

function withAnswer(rng: Rng, b: Omit<FormulaData, 'ask' | 'options'>): FormulaData {
  const ask = askFor(rng, b.stage)
  const d: FormulaData = { ...b, ask }
  if (ask !== 'set') return d
  const correct = asRationalSet(solutionsOf(d)) ?? []
  const bugs = bugSets(d)
    .map(([, s]) => asRationalSet(s))
    .filter((s): s is Q[] => s !== undefined)
  return { ...d, options: buildOptions(rng, correct, bugs, extraSets(correct)) }
}

function formulaFits(d: FormulaData, level: FormulaLevel): string[] {
  const problems: string[] = []
  if (d.stage !== level.stage) problems.push(`stage ${level.stage}`)
  const co = studentCoeffs(d)
  const D = discriminant(co)
  const sols = solutionsOf(d)
  if (R.sign(co.a) === 0 || R.sign(D) <= 0) problems.push('two solutions')
  if (R.sign(co.b) === 0 || R.sign(co.c) === 0) problems.push('b and c not 0')
  const simple = simpleCoeffs(d)
  const rationalSols = sols.every(isRationalSurd)
  const stage = level.stage
  if (stage !== 4 && stage !== 5 && !rationalSols) problems.push('rational solutions')
  if ((stage === 4 || stage === 5) && rationalSols) problems.push('solutions with a root')
  if (stage === 1) {
    if (!R.eq(co.a, R.ONE) || !sols.every((u) => u.p.d === 1 && Math.abs(u.p.n) <= 9))
      problems.push('a = 1, whole solutions −9 to 9')
    if (Math.abs(R.toNumber(co.c)) > 72) problems.push('|c| ≤ 72')
  }
  if (stage === 2 || stage === 3 || stage === 6) {
    if (Math.abs(R.toNumber(simple.b)) > 40 || Math.abs(R.toNumber(simple.c)) > 40)
      problems.push('|b|, |c| ≤ 40')
    if (!sols.every((u) => [1, 2, 3, 4, 5].includes(u.p.d)))
      problems.push('whole numbers, halves, thirds, quarters or fifths')
  }
  if (stage === 2 && d.form !== 'normal') problems.push('normal form given')
  if (stage === 3 && (d.form === 'normal' || (isZeroPoly(d.r) && d.form !== 'common')))
    problems.push('normal form first')
  if (stage === 4 && !sols.every((u) => Math.abs(R.toNumber(u.p)) <= 5))
    problems.push('m from −5 to 5')
  if (stage === 5) {
    if (sols.some((u) => Math.abs(surdValue(u)) > 20)) problems.push('|solutions| ≤ 20')
    if (![co.a, co.b, co.c].every((v) => [1, 2, 5, 10].includes(v.d)))
      problems.push('one decimal place')
  }
  if (stage === 6 && d.form !== 'fraction' && d.form !== 'negative')
    problems.push('fractions or a < 0')
  if (d.ask === 'set') {
    const options = d.options ?? []
    const correct = asRationalSet(sols)
    if (!correct || options.length < 3 || indexOfSet(options, correct) < 0)
      problems.push('3–4 options with the set')
    if (new Set(options.map((o) => o.length)).size < 2) problems.push('options of different sizes')
  }
  return problems
}

const FALLBACK: Record<Stage, FormulaData> = {
  1: { stage: 1, form: 'normal', l: poly(1, -2, -15), r: zeroPoly, ask: 'larger' },
  2: { stage: 2, form: 'normal', l: poly(2, -1, -3), r: zeroPoly, ask: 'larger' },
  3: { stage: 3, form: 'moved-terms', l: poly(1, 0, 0), r: poly(0, 3, 10), ask: 'larger' },
  4: { stage: 4, form: 'roots', l: poly(1, -4, 1), r: zeroPoly, ask: 'larger' },
  5: {
    stage: 5,
    form: 'decimal',
    l: poly(rat(1, 2), rat(-6, 5), rat(-2)),
    r: zeroPoly,
    ask: 'larger',
  },
  6: { stage: 6, form: 'negative', l: poly(-2, 3, 2), r: zeroPoly, ask: 'larger' },
}

function generateFormula(level: FormulaLevel, rng: Rng): FormulaData {
  for (let attempt = 0; attempt < 200; attempt++) {
    const d = withAnswer(rng, body(level.stage, rng))
    if (formulaFits(d, level).length === 0) return d
  }
  return FALLBACK[level.stage]
}

// Answers --------------------------------------------------------------------------------

const TOLERANCE = rat(1, 100)

/** The named solution: a number at level 1, rounded at level 5, an expression otherwise. */
function namedValue(d: FormulaData, s: readonly Surd[]): BugDef['answer'] | undefined {
  if (d.ask === 'set') return undefined
  const u = namedOf(s, d.ask)
  if (!u) return undefined
  if (d.stage === 5) return numberValue(round2(surdValue(u)))
  if (d.stage === 1) {
    if (!isRationalSurd(u) || ![1, 2, 4, 5, 10].includes(u.p.d)) return undefined
    return numberValue(u.p)
  }
  return { kind: 'expression', value: surdExpr(u) }
}

function formulaAnswer(d: FormulaData) {
  const sols = solutionsOf(d)
  if (d.ask === 'set') {
    const options = d.options ?? []
    return {
      kind: 'choice' as const,
      count: options.length,
      correct: indexOfSet(options, asRationalSet(sols) ?? []),
    }
  }
  const u = namedOf(sols, d.ask)!
  if (d.stage === 5)
    return { kind: 'number' as const, value: round2(surdValue(u)), tolerance: TOLERANCE }
  if (d.stage === 1) return { kind: 'number' as const, value: u.p }
  return { kind: 'expression' as const, value: surdExpr(u) }
}

function formulaBugs(d: FormulaData): BugDef[] {
  const sets = bugSets(d)
  const sols = solutionsOf(d)
  if (d.ask === 'set') {
    const options = d.options ?? []
    return distinctBugs(
      { kind: 'choice', index: indexOfSet(options, asRationalSet(sols) ?? []) },
      sets.map(([tag, s]) => {
        const r = asRationalSet(s)
        const index = r ? indexOfSet(options, r) : -1
        return index >= 0 ? { tag, answer: { kind: 'choice', index } } : undefined
      }),
    )
  }
  const correct = namedValue(d, sols)!
  const correctValue = d.stage === 5 ? surdValue(namedOf(sols, d.ask)!) : 0
  return distinctBugs(
    correct,
    sets.map(([tag, s]): BugDef | undefined => {
      if (tag === TAG.onlyPlus) return undefined
      const answer = namedValue(d, s)
      if (!answer) return undefined
      // Rounded answers: a bug must lie outside the tolerance.
      if (d.stage === 5 && answer.kind === 'number') {
        if (Math.abs(R.toNumber(answer.value) - correctValue) <= 0.02) return undefined
      }
      // The other correct solution is not a sign error.
      if (
        tag === TAG.signOfB &&
        sols.some((u) => Math.abs(surdValue(u) - valueOfAnswer(answer)) < 1e-9)
      )
        return undefined
      return { tag, answer }
    }),
  )
}

function valueOfAnswer(a: BugDef['answer']): number {
  if (a.kind === 'number' || a.kind === 'fraction') return R.toNumber(a.value)
  return Number.NaN
}

// Explaining -----------------------------------------------------------------------------

/** The formula as math with its spoken form. */
export function formulaSaid(t: Toolkit): Said {
  return {
    text: '$x_{1,2} = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$',
    spoken: t.msg('eq.quad.formula.spoken'),
  }
}

/** The steps from a·x² + b·x + c = 0 (whole or decimal coefficients) to the solutions. */
export function formulaSteps(
  t: Toolkit,
  co: Coeffs,
  {
    decimal = false,
    rounded = false,
    name = 'x',
  }: { decimal?: boolean; rounded?: boolean; name?: string } = {},
): Step[] {
  const steps: Step[] = []
  const vx = E.v(name)
  const q = (v: Q) => qExpr(v, decimal)
  steps.push(t.say('eq.quad.formula.step.abc', { a: q(co.a), b: q(co.b), c: q(co.c) }))
  const D = discriminant(co)
  steps.push({
    ...t.say('eq.quad.formula.step.d', { value: q(D) }),
    math: `D = b^2 - 4ac = ${t.latex(discriminantCalc(co, decimal))} = ${t.latex(q(D))}`,
  })
  const twoA = R.mul(rat(2), co.a)
  const minusB = q(R.neg(co.b))
  const root = sqrtExpr(D)
  const rootFirst = E.fn('sqrt', q(D))
  const filled = (r: string) => `\\dfrac{${t.latex(minusB)} \\pm ${r}}{${t.latex(q(twoA))}}`
  const forms = [filled(t.latex(rootFirst))]
  if (t.latex(root) !== t.latex(rootFirst)) forms.push(filled(t.latex(root)))
  steps.push({
    ...t.say('eq.quad.formula.step.insert', { count: R.sign(D) > 0 ? 'two' : 'one' }),
    math: `${name}_{1,2} = ${forms.join(' = ')}`,
  })
  const sols = solve(co)
  if (sols.every(isRationalSurd)) {
    const [s1, s2] = sols as [Surd, Surd]
    const line = (sign: '-' | '+', u: Surd, i: number) =>
      `${name}_${i} = \\dfrac{${t.latex(minusB)} ${sign} ${t.latex(root)}}{${t.latex(q(twoA))}} = ${t.latex(qExpr(u.p))}`
    const first = R.sign(twoA) > 0 ? s1 : s2
    const second = R.sign(twoA) > 0 ? s2 : s1
    steps.push({
      ...t.say('eq.quad.formula.step.two', {
        a: E.eq(vx, qExpr(first.p)),
        b: E.eq(vx, qExpr(second.p)),
      }),
      math: `${line('-', first, 1)} \\qquad ${line('+', second, 2)}`,
    })
  } else {
    const [s1, s2] = sols as [Surd, Surd]
    const dist = R.abs(s2.q)
    const distExpr = rootTerm(dist, s2.s)
    const math = `${name}_{1,2} = ${t.latex(qExpr(s2.p))} \\pm ${t.latex(distExpr)}`
    steps.push(
      rounded
        ? {
            ...t.say('eq.quad.formula.step.rounded', {
              x: vx,
              a: round2(surdValue(s1)),
              b: round2(surdValue(s2)),
            }),
            math: `${math} \\approx ${t.latex(E.num(round2(surdValue(s1))))};\\ ${t.latex(E.num(round2(surdValue(s2))))}`,
          }
        : {
            ...t.say('eq.quad.formula.step.roots', {
              a: E.eq(vx, surdExpr(s1)),
              b: E.eq(vx, surdExpr(s2)),
            }),
            math,
          },
    )
  }
  return steps
}

function explainFormula(d: FormulaData, t: Toolkit): Step[] {
  const steps: Step[] = []
  const raw = rawNormal(d)
  const style = styleOf(d)
  if (!isZeroPoly(d.r) || d.product) {
    steps.push({
      ...t.say('eq.quad.formula.step.to-zero', { eq: normalEq(raw, style) }),
      ...(d.product ? { uses: 'term.expand' } : {}),
    })
  }
  const f = simplifyFactors(raw)
  let co = studentCoeffs(d)
  const decimal = d.form === 'decimal'
  if (f.clear !== 1) {
    const cleared = polyScale(raw, rat(f.clear))
    steps.push(
      t.say(decimal ? 'eq.quad.formula.step.clear-decimal' : 'eq.quad.formula.step.clear', {
        k: f.clear,
        eq: normalEq(cleared),
      }),
    )
    co = coeffs(cleared.c2, cleared.c1, cleared.c0)
  }
  if (f.divide !== 1 && !decimal) {
    const simple = simpleCoeffs(d)
    steps.push(
      f.divide === -1
        ? t.say('eq.quad.formula.step.negate', {
            eq: normalEq(poly(simple.a, simple.b, simple.c)),
          })
        : t.say('eq.quad.formula.step.divide', {
            k: f.divide,
            eq: normalEq(poly(simple.a, simple.b, simple.c)),
          }),
    )
    co = simple
  }
  steps.push(...formulaSteps(t, co, { rounded: d.stage === 5 }))
  const sols = solutionsOf(d)
  if (d.ask === 'set') {
    steps.push(t.say('eq.quad.step.set', { set: setSaid(t, asRationalSet(sols) ?? []) }))
  } else if (d.stage === 5) {
    steps.push(
      t.say('eq.quad.step.named-rounded', {
        which: d.ask,
        x,
        v: round2(surdValue(namedOf(sols, d.ask)!)),
      }),
    )
  } else {
    steps.push(
      t.say('eq.quad.step.named', {
        which: d.ask,
        eq: E.eq(x, surdExpr(namedOf(sols, d.ask)!)),
      }),
    )
  }
  return steps
}

// Hints and feedback ---------------------------------------------------------------------

function formulaHints(d: FormulaData, t: Toolkit): Said[] {
  const co = studentCoeffs(d)
  const decimal = d.form === 'decimal'
  const q = (v: Q) => qExpr(v, decimal)
  const first =
    d.stage <= 2
      ? t.say('eq.quad.formula.hint.abc', { a: q(co.a), b: q(co.b), c: q(co.c) })
      : !isZeroPoly(d.r) || d.product
        ? t.say('eq.quad.formula.hint.to-zero')
        : d.form === 'fraction' || d.form === 'decimal'
          ? t.say('eq.quad.formula.hint.clear')
          : d.form === 'common'
            ? t.say('eq.quad.formula.hint.common')
            : d.form === 'negative'
              ? t.say('eq.quad.formula.hint.negative')
              : t.say('eq.quad.formula.hint.formula', { formula: formulaSaid(t) })
  const simple = d.form === 'decimal' ? co : simpleCoeffs(d)
  const second = t.say('eq.quad.formula.hint.d', {
    a: q(simple.a),
    b: q(simple.b),
    c: q(simple.c),
    d: q(discriminant(simple)),
  })
  return [first, second]
}

/** Feedback for the mistakes of the formula, from the coefficients the student used. */
export function formulaFeedback(
  tag: string,
  co: Coeffs,
  t: Toolkit,
  decimal = false,
  k?: Q,
): Said | undefined {
  const q = (v: Q) => qExpr(v, decimal)
  const twoA = R.mul(rat(2), co.a)
  switch (tag) {
    case TAG.signOfB:
      return t.say('eq.quad.formula.feedback.sign-of-b-kept', {
        b: q(co.b),
        mb:
          R.sign(co.b) < 0
            ? E.eq(E.neg(bracketed(co.b, decimal)), q(R.neg(co.b)))
            : E.eq(E.neg(E.v('b')), q(R.neg(co.b))),
      })
    case TAG.bSquared:
      return t.say('eq.quad.formula.feedback.b-squared-negative', {
        sq: E.eq(E.pow(bracketed(co.b, decimal), 2), q(R.mul(co.b, co.b))),
        wrong: q(dSquaredNegative(co)),
      })
    case TAG.minus4ac:
      return t.say('eq.quad.formula.feedback.minus-4ac-sign', {
        prod: E.eq(
          E.mul(E.num(-4), bracketed(co.a, decimal), bracketed(co.c, decimal)),
          q(R.mul(rat(-4), R.mul(co.a, co.c))),
        ),
        wrong: q(dPlus4ac(co)),
      })
    case TAG.halfDivided:
      return t.say('eq.quad.formula.feedback.half-divided', { den: q(twoA) })
    case TAG.denominatorA:
      return t.say('eq.quad.formula.feedback.denominator-a', { a: q(co.a), den: q(twoA) })
    case TAG.rightSide:
      return t.say('eq.quad.formula.feedback.right-side-not-moved', {
        k: q(k ?? R.ZERO),
        eq: normalEq(poly(co.a, co.b, co.c), decimal ? 'decimal' : 'fraction'),
      })
    case TAG.onlyPlus:
      return t.say('eq.quad.formula.feedback.only-plus')
    default:
      return undefined
  }
}

// Generator ------------------------------------------------------------------------------

export const formulaGenerator = defineGenerator({
  id: 'eq.quad.formula.basic',
  skill: 'eq.quad.formula',
  levels: FORMULA_LEVELS,
  generate: (level, rng): FormulaData => generateFormula(level, rng),
  check: (d, level) => formulaFits(d, level),
  answer: formulaAnswer,
  bugs: formulaBugs,
  render(d, t) {
    const eq = formulaEq(d)
    if (d.ask === 'set') {
      return {
        ...t.say('eq.quad.formula.prompt.set', { eq }),
        input: { kind: 'choice', options: (d.options ?? []).map((o) => setSaid(t, o).text) },
      }
    }
    const before = `${t.math(x)} =`
    if (d.stage === 5)
      return {
        ...t.say('eq.quad.formula.prompt.rounded', { eq, which: d.ask }),
        input: { kind: 'number', before },
      }
    if (d.stage === 1)
      return {
        ...t.say('eq.quad.formula.prompt.named', { eq, which: d.ask }),
        input: { kind: 'number', keypad: 'signed', before },
      }
    return {
      ...t.say(d.stage === 4 ? 'eq.quad.formula.prompt.exact' : 'eq.quad.formula.prompt.named', {
        eq,
        which: d.ask,
      }),
      input: { kind: 'expression', variables: [], before },
    }
  },
  explain: explainFormula,
  hints: formulaHints,
  feedback(tag, d, t) {
    const k = d.form === 'moved-const' ? d.r.c0 : undefined
    return formulaFeedback(tag, studentCoeffs(d), t, d.form === 'decimal', k)
  },
})
