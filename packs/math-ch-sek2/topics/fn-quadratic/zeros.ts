/**
 * fn.quad.zeros (theory.md sections 5 and 7): the zeros of a parabola. Level 1
 * reads them from the factored form, level 2 solves the vertex form
 * (a(x − u)² = −v, then plus or minus the root; also as a choice of zero sets),
 * level 3 uses the formula on the normal form (integer or half zeros), level 4
 * asks for the number of zeros (from the vertex form or from D), level 5 for a
 * root zero exactly (u + √d) or rounded to two decimals. There is no answer
 * with two numbers for a set, so an item asks for the larger or the smaller
 * zero, or offers zero sets to choose from.
 */
import { E, R, rat, type AnswerValue, type Expr, type Rng } from '@openmathesis/core'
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
  bracketOf,
  coeffs,
  factoredExpr,
  fEq,
  nonzero,
  normalExpr,
  rationalZeros,
  toNumber,
  valueOf,
  vertexExpr,
  x,
  type Q,
} from './quad.ts'
import { VERTEX_TAG } from './vertex.ts'

export type ZerosGiven = 'factored' | 'vertex' | 'normal'
export type ZerosAsk = 'named' | 'set' | 'count' | 'exact' | 'rounded'
export type Which = 'larger' | 'smaller'

export interface FnQuadZerosData {
  readonly given: ZerosGiven
  readonly ask: ZerosAsk
  readonly which: Which
  readonly a: Q
  readonly u: Q
  readonly v: Q
  /** Zero sets to choose from (ask 'set'). */
  readonly options?: readonly (readonly Q[])[]
}

type Stage = 1 | 2 | 3 | 4 | 5

interface ZerosLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly ZerosLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Aus der Nullstellenform',
      'Depuis la forme factorisée',
      'Dalla forma fattorizzata',
      'From the factored form',
      'Ord la furma da puncts zero',
    ),
  },
  {
    b: -0.4,
    stage: 2,
    names: localized(
      'Aus der Scheitelpunktform',
      'Depuis la forme canonique',
      'Dalla forma canonica',
      'From the vertex form',
      'Ord la furma da vertex',
    ),
  },
  {
    b: 0.3,
    stage: 3,
    names: localized(
      'Aus der Normalform',
      'Depuis la forme développée',
      'Dalla forma generale',
      'From the standard form',
      'Ord la furma normala',
    ),
  },
  {
    b: 0.8,
    stage: 4,
    names: localized(
      'Wie viele Nullstellen?',
      'Combien de zéros ?',
      'Quanti zeri?',
      'How many zeros?',
      'Quants puncts zero?',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Nullstellen mit Wurzeln',
      'Zéros avec racines',
      'Zeri con radici',
      'Zeros with roots',
      'Puncts zero cun ragischs',
    ),
  },
]

export const ZEROS_TAG = {
  signsKept: 'fn.quad.zeros.signs-kept',
  yIntercept: 'fn.quad.zeros.y-intercept',
  vertexRootSign: 'fn.quad.zeros.vertex-root-sign',
  signOfBKept: 'eq.quad.formula.sign-of-b-kept',
  denominatorA: 'eq.quad.formula.denominator-a',
  halfDivided: 'eq.quad.formula.half-divided',
} as const

const K = 'fn.quad.zeros'
const COUNTS = ['none', 'one', 'two'] as const

const q = (n: number, d = 1): Q => rat(n, d)

// The mathematics ------------------------------------------------------------------------

/** −v/a: the square of the distance of the zeros from u. */
const spread = (d: FnQuadZerosData): Q => R.div(R.neg(d.v), d.a)

const zerosOf = (d: FnQuadZerosData): Q[] => rationalZeros(d.a, d.u, d.v) ?? []

const sortQ = (s: readonly Q[]): Q[] => {
  const out: Q[] = []
  for (const v of [...s].sort((p, r) => R.compare(p, r)))
    if (!out.some((o) => R.eq(o, v))) out.push(v)
  return out
}

const sameSet = (p: readonly Q[], r: readonly Q[]) => {
  const a = sortQ(p)
  const b = sortQ(r)
  return a.length === b.length && a.every((v, i) => R.eq(v, b[i]!))
}

const named = (s: readonly Q[], which: Which): Q => {
  const sorted = sortQ(s)
  return which === 'larger' ? sorted[sorted.length - 1]! : sorted[0]!
}

/** Level 5: −v/a is d ∈ {2, 3, 5, 6, 7}. */
const rootD = (d: FnQuadZerosData): number => toNumber(spread(d))

/** m + k·√d as an expression. */
function rootExpr(m: Q, k: number, dd: number): Expr {
  return E.sum([R.sign(m) === 0 ? undefined : E.num(m), E.term(k, E.root(2, E.num(dd)))])
}

const round2 = (value: number): Q => rat(Math.round(value * 100), 100)

// Generating -----------------------------------------------------------------------------

function fromZeros(a: Q, z1: Q, z2: Q): { u: Q; v: Q } {
  const u = R.div(R.add(z1, z2), q(2))
  const half = R.div(R.sub(z2, z1), q(2))
  return { u, v: R.neg(R.mul(a, R.mul(half, half))) }
}

/** Two different nonzero integer zeros in −9…9 that are not opposite numbers. */
function integerZeros(rng: Rng): [number, number] {
  const z1 = nonzero(rng, 9)
  let z2 = nonzero(rng, 9)
  if (z2 === z1 || z2 === -z1) z2 = z1 > 0 ? z1 - 10 : z1 + 10
  return z1 < z2 ? [z1, z2] : [z2, z1]
}

const which = (rng: Rng): Which => (rng.chance(0.5) ? 'larger' : 'smaller')

function stage1(rng: Rng): FnQuadZerosData {
  const a = rng.pick([q(1), q(1), q(-1), q(2), q(-2), q(3), q(1, 2)])
  const [z1, z2] = integerZeros(rng)
  return { given: 'factored', ask: 'named', which: which(rng), a, ...fromZeros(a, q(z1), q(z2)) }
}

function setOptions(rng: Rng, u: number, k: number): Q[][] {
  const options = [[q(u - k), q(u + k)], [], [q(-u - k), q(-u + k)], [q(u + k)]].map(sortQ)
  return rng.shuffle(options)
}

function stage2(rng: Rng): FnQuadZerosData {
  const a = rng.pick([q(1), q(-1), q(2), q(-2), q(3), q(-3)])
  const u = nonzero(rng, 6)
  let k = rng.int(1, 9)
  if (k === Math.abs(u)) k = k === 9 ? 8 : k + 1
  const v = R.neg(R.mul(a, q(k * k)))
  const base = { given: 'vertex' as const, which: which(rng), a, u: q(u), v }
  if (rng.chance(0.35)) return { ...base, ask: 'set', options: setOptions(rng, u, k) }
  return { ...base, ask: 'named' }
}

function stage3(rng: Rng): FnQuadZerosData {
  if (rng.chance(0.6)) {
    const a = rng.pick([q(1), q(-1)])
    const [z1, z2] = integerZeros(rng)
    return { given: 'normal', ask: 'named', which: which(rng), a, ...fromZeros(a, q(z1), q(z2)) }
  }
  const a = rng.pick([q(2), q(-2)])
  const z1 = q(nonzero(rng, 6))
  const z2 = q(2 * rng.int(-5, 4) + 1, 2)
  const [s1, s2] = sortQ([z1, z2]) as [Q, Q]
  return { given: 'normal', ask: 'named', which: which(rng), a, ...fromZeros(a, s1, s2) }
}

function stage4(rng: Rng): FnQuadZerosData {
  const a = rng.pick([q(1), q(-1), q(2), q(-2), q(3), q(-3)])
  const u = q(nonzero(rng, 5))
  const count = rng.pick(COUNTS)
  const m = rng.int(1, 9) * R.sign(a)
  const v = count === 'none' ? q(m) : count === 'one' ? q(0) : q(-m)
  return {
    given: rng.chance(0.5) ? 'vertex' : 'normal',
    ask: 'count',
    which: 'larger',
    a,
    u,
    v,
  }
}

function stage5(rng: Rng): FnQuadZerosData {
  const a = rng.pick([q(1), q(1), q(2)])
  const u = q(nonzero(rng, 5))
  const dd = rng.pick([2, 3, 5, 6, 7])
  return {
    given: 'normal',
    ask: rng.chance(0.6) ? 'exact' : 'rounded',
    which: which(rng),
    a,
    u,
    v: R.neg(R.mul(a, q(dd))),
  }
}

const GENERATE: Record<Stage, (rng: Rng) => FnQuadZerosData> = {
  1: stage1,
  2: stage2,
  3: stage3,
  4: stage4,
  5: stage5,
}

function fits(d: FnQuadZerosData, level: ZerosLevel): string[] {
  const problems: string[] = []
  const { b, c } = coeffs(d.a, d.u, d.v)
  const zeros = rationalZeros(d.a, d.u, d.v)
  const expected: Record<Stage, ZerosAsk[]> = {
    1: ['named'],
    2: ['named', 'set'],
    3: ['named'],
    4: ['count'],
    5: ['exact', 'rounded'],
  }
  if (!expected[level.stage].includes(d.ask)) problems.push(`ask ${d.ask} at this level`)
  if (d.given !== 'factored' && (b.d !== 1 || c.d !== 1)) problems.push('integer coefficients')
  if (d.ask === 'named' || d.ask === 'set') {
    if (!zeros || zeros.length !== 2) problems.push('two rational zeros')
    else {
      if (zeros.some((z) => R.sign(z) === 0)) problems.push('no zero at 0')
      if (R.sign(R.add(zeros[0]!, zeros[1]!)) === 0) problems.push('zeros not opposite')
      if (zeros.some((z) => Math.abs(toNumber(z)) > 9)) problems.push('zeros in −9…9')
      if (level.stage <= 2 && zeros.some((z) => z.d !== 1)) problems.push('integer zeros')
    }
  }
  if (d.ask === 'set') {
    const options = d.options ?? []
    if (options.length !== 4 || options.findIndex((o) => sameSet(o, zerosOf(d))) < 0)
      problems.push('four options with the zero set')
  }
  if (level.stage === 2 && d.given !== 'vertex') problems.push('vertex form')
  if (level.stage === 2 && R.compare(spread(d), q(81)) > 0) problems.push('−v/a at most 81')
  if (level.stage === 5) {
    const dd = rootD(d)
    if (![2, 3, 5, 6, 7].includes(dd)) problems.push('d in {2, 3, 5, 6, 7}')
  }
  if (R.sign(d.u) === 0) problems.push('u not 0')
  return problems
}

// Answers and bugs -----------------------------------------------------------------------

const countIndex = (d: FnQuadZerosData): number => {
  const s = R.sign(spread(d))
  return s < 0 ? 0 : s === 0 ? 1 : 2
}

function exactValue(d: FnQuadZerosData): Expr {
  return rootExpr(d.u, d.which === 'larger' ? 1 : -1, rootD(d))
}

function roundedValue(d: FnQuadZerosData): Q {
  const r = Math.sqrt(rootD(d))
  return round2(toNumber(d.u) + (d.which === 'larger' ? r : -r))
}

function answerOf(d: FnQuadZerosData): AnswerValue {
  switch (d.ask) {
    case 'named':
      return numberValue(named(zerosOf(d), d.which))
    case 'set':
      return { kind: 'choice', index: (d.options ?? []).findIndex((o) => sameSet(o, zerosOf(d))) }
    case 'count':
      return { kind: 'choice', index: countIndex(d) }
    case 'exact':
      return { kind: 'expression', value: exactValue(d) }
    case 'rounded':
      return numberValue(roundedValue(d))
  }
}

/** The bug sets of section 6 for two rational zeros, by tag. */
function bugSets(d: FnQuadZerosData): [string, Q[]][] {
  const zeros = zerosOf(d)
  if (zeros.length !== 2) return []
  const [z1, z2] = zeros as [Q, Q]
  const negated = [R.neg(z1), R.neg(z2)]
  const out: [string, Q[]][] = []
  if (d.given === 'factored') out.push([ZEROS_TAG.signsKept, negated])
  if (d.given === 'vertex') out.push([VERTEX_TAG.signOfU, R.sign(d.u) === 0 ? [] : negated])
  if (d.given === 'normal') {
    const { b } = coeffs(d.a, d.u, d.v)
    const h = R.div(R.sub(z2, z1), q(2))
    out.push([ZEROS_TAG.signOfBKept, negated])
    out.push([ZEROS_TAG.denominatorA, [R.mul(q(2), z1), R.mul(q(2), z2)]])
    out.push([ZEROS_TAG.halfDivided, [R.sub(R.neg(b), h), R.add(R.neg(b), h)]])
  }
  return out
}

function zerosBugs(d: FnQuadZerosData): BugDef[] {
  const correct = answerOf(d)
  const { b, c } = coeffs(d.a, d.u, d.v)
  switch (d.ask) {
    case 'named': {
      const bugs: (BugDef | undefined)[] = bugSets(d).map(([tag, s]) => ({
        tag,
        answer: numberValue(named(s, d.which)),
      }))
      if (d.given !== 'vertex') bugs.push({ tag: ZEROS_TAG.yIntercept, answer: numberValue(c) })
      return distinctBugs(correct, bugs)
    }
    case 'set': {
      const options = d.options ?? []
      const bugs = [...bugSets(d), [ZEROS_TAG.vertexRootSign, []] as [string, Q[]]].map(
        ([tag, s]): BugDef | undefined => {
          const index = options.findIndex((o) => sameSet(o, s))
          return index >= 0 ? { tag, answer: { kind: 'choice', index } } : undefined
        },
      )
      return distinctBugs(correct, bugs)
    }
    case 'count': {
      if (d.given !== 'vertex') return []
      const index = countIndex(d)
      if (index === 1) return []
      return distinctBugs(correct, [
        { tag: ZEROS_TAG.vertexRootSign, answer: { kind: 'choice', index: 2 - index } },
      ])
    }
    case 'exact': {
      const dd = rootD(d)
      const k = d.which === 'larger' ? 1 : -1
      const twoAu = R.neg(b)
      return distinctBugs(correct, [
        { tag: ZEROS_TAG.signOfBKept, answer: expr(rootExpr(R.neg(d.u), k, dd)) },
        { tag: ZEROS_TAG.denominatorA, answer: expr(rootExpr(R.mul(q(2), d.u), 2 * k, dd)) },
        { tag: ZEROS_TAG.halfDivided, answer: expr(rootExpr(twoAu, k, dd)) },
      ])
    }
    case 'rounded': {
      const r = Math.sqrt(rootD(d)) * (d.which === 'larger' ? 1 : -1)
      const u = toNumber(d.u)
      const close = (value: Q) =>
        Math.abs(toNumber(value) - toNumber(roundedValue(d))) <= 0.011 ? undefined : value
      const bug = (tag: string, value: number): BugDef | undefined => {
        const v = close(round2(value))
        return v ? { tag, answer: numberValue(v) } : undefined
      }
      return distinctBugs(correct, [
        bug(ZEROS_TAG.signOfBKept, -u + r),
        bug(ZEROS_TAG.denominatorA, 2 * u + 2 * r),
        bug(ZEROS_TAG.halfDivided, toNumber(R.neg(b)) + r),
      ])
    }
  }
}

const expr = (value: Expr): AnswerValue => ({ kind: 'expression', value })

// Writing --------------------------------------------------------------------------------

function givenExpr(d: FnQuadZerosData): Expr {
  if (d.given === 'vertex') return vertexExpr(d.a, d.u, d.v)
  if (d.given === 'factored') {
    const [z1, z2] = zerosOf(d) as [Q, Q]
    return factoredExpr(d.a, z1, z2)
  }
  const { b, c } = coeffs(d.a, d.u, d.v)
  return normalExpr(d.a, b, c)
}

/** L = {…} as shown and read aloud. */
function setSaid(t: Toolkit, s: readonly Q[]): Said {
  const sorted = sortQ(s)
  const letter = t.msg(`${K}.set.letter`)
  const latex = t.latex(E.eq(E.v(letter), E.set(...sorted.map((v) => E.num(v)))))
  const size = sorted.length === 0 ? 'none' : sorted.length === 1 ? 'one' : 'two'
  const spoken = t.say(`${K}.set.read`, { size, a: sorted[0] ?? 0, b: sorted[1] ?? 0 }).spoken
  return { text: `$${latex}$`, spoken }
}

/** x₁,₂ = (−b ± √D)/(2a) with the numbers, as LaTeX. */
function formulaMath(t: Toolkit, d: FnQuadZerosData): string {
  const { b } = coeffs(d.a, d.u, d.v)
  const D = discriminant(d)
  const minusB = t.latex(E.num(R.neg(b)))
  const twoA = t.latex(E.num(R.mul(q(2), d.a)))
  return `x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a} = \\frac{${minusB} \\pm \\sqrt{${t.latex(
    E.num(D),
  )}}}{${twoA}}`
}

function discriminant(d: FnQuadZerosData): Q {
  const { b, c } = coeffs(d.a, d.u, d.v)
  return R.sub(R.mul(b, b), R.mul(q(4), R.mul(d.a, c)))
}

function dMath(t: Toolkit, d: FnQuadZerosData): string {
  const { b, c } = coeffs(d.a, d.u, d.v)
  const rule = E.sub(E.pow(E.v('b'), 2), E.mul(E.num(4), E.v('a'), E.v('c')))
  const values = E.sub(E.pow(valueOf(b), 2), E.mul(E.num(4), valueOf(d.a), valueOf(c)))
  return t.latex(E.chain('=', E.v('D'), rule, values, E.num(discriminant(d))))
}

function namedStep(t: Toolkit, d: FnQuadZerosData, value: Expr | Q): Step {
  return t.say(`${K}.step.named`, {
    which: d.which,
    eq: E.eq(x, 'n' in value && 'd' in value ? E.num(value) : value),
  })
}

function explainZeros(d: FnQuadZerosData, t: Toolkit): Step[] {
  const steps: Step[] = []
  const zeros = zerosOf(d)
  steps.push(t.say(`${K}.step.zero`, { eq: E.eq(givenExpr(d), E.num(0)) }))
  if (d.ask === 'count') {
    if (d.given === 'vertex') {
      steps.push(
        t.say(`${K}.step.count-vertex`, {
          u: d.u,
          v: d.v,
          side: R.sign(d.v) > 0 ? 'above' : R.sign(d.v) < 0 ? 'below' : 'on',
          dir: R.sign(d.a) > 0 ? 'up' : 'down',
        }),
      )
    } else {
      const D = discriminant(d)
      steps.push({ ...t.say(`${K}.step.d`), math: dMath(t, d) })
      steps.push(
        t.say(`${K}.step.count-d`, {
          sign: R.sign(D) > 0 ? 'pos' : R.sign(D) < 0 ? 'neg' : 'zero',
        }),
      )
    }
    steps.push(t.say(`${K}.step.count`, { count: COUNTS[countIndex(d)]! }))
    return steps
  }
  switch (d.given) {
    case 'factored': {
      steps.push(t.say(`${K}.step.product`))
      for (const z of zeros) {
        steps.push(
          t.say(`${K}.step.factor`, { eq: E.eq(bracketOf(z), E.num(0)), sol: E.eq(x, E.num(z)) }),
        )
      }
      break
    }
    case 'vertex': {
      const sq = E.pow(E.group(bracketOf(d.u)), 2)
      const isolated = E.term(d.a, sq)!
      steps.push(t.say(`${K}.step.move-v`, { eq: E.eq(isolated, E.num(R.neg(d.v))) }))
      if (!R.eq(d.a, q(1))) {
        steps.push(t.say(`${K}.step.divide-a`, { eq: E.eq(sq, E.num(spread(d))) }))
      }
      const k = R.div(R.sub(zeros[1]!, zeros[0]!), q(2))
      steps.push(
        t.say(`${K}.step.root`, {
          pos: E.eq(bracketOf(d.u), E.num(k)),
          neg: E.eq(bracketOf(d.u), E.num(R.neg(k))),
        }),
      )
      steps.push(
        t.say(`${K}.step.two`, { a: E.eq(x, E.num(zeros[0]!)), b: E.eq(x, E.num(zeros[1]!)) }),
      )
      break
    }
    case 'normal': {
      steps.push({ ...t.say(`${K}.step.d`), math: dMath(t, d) })
      if (d.ask === 'exact' || d.ask === 'rounded') {
        const dd = rootD(d)
        steps.push({
          ...t.say(`${K}.step.formula-root`, { root: rootExpr(q(0), 1, dd) }),
          math: `${formulaMath(t, d)} = ${t.latex(E.num(d.u))} \\pm ${t.latex(
            E.fn('sqrt', E.num(dd)),
          )}`,
        })
        if (d.ask === 'exact') steps.push(namedStep(t, d, exactValue(d)))
        else
          steps.push(
            t.say(`${K}.step.rounded`, {
              which: d.which,
              exact: exactValue(d),
              value: roundedValue(d),
            }),
          )
        return steps
      }
      steps.push({ ...t.say(`${K}.step.formula`), math: formulaMath(t, d) })
      steps.push(
        t.say(`${K}.step.two`, { a: E.eq(x, E.num(zeros[0]!)), b: E.eq(x, E.num(zeros[1]!)) }),
      )
      break
    }
  }
  if (d.ask === 'set') steps.push(t.say(`${K}.step.set`, { set: setSaid(t, zeros) }))
  else steps.push(namedStep(t, d, named(zeros, d.which)))
  return steps
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], FnQuadZerosData>> = {
  1: {
    given: 'factored',
    ask: 'named',
    which: 'smaller',
    a: { n: 1, d: 1 },
    u: { n: -1, d: 2 },
    v: { n: -25, d: 4 },
  },
  2: {
    given: 'vertex',
    which: 'larger',
    a: { n: 1, d: 1 },
    u: { n: -2, d: 1 },
    v: { n: -25, d: 1 },
    ask: 'named',
  },
  3: {
    given: 'normal',
    ask: 'named',
    which: 'larger',
    a: { n: 2, d: 1 },
    u: { n: -17, d: 4 },
    v: { n: -9, d: 8 },
  },
  4: {
    given: 'vertex',
    ask: 'count',
    which: 'larger',
    a: { n: 2, d: 1 },
    u: { n: -1, d: 1 },
    v: { n: 0, d: 1 },
  },
  5: {
    given: 'normal',
    ask: 'exact',
    which: 'larger',
    a: { n: 1, d: 1 },
    u: { n: -2, d: 1 },
    v: { n: -2, d: 1 },
  },
}

export const fnQuadZerosGenerator = defineGenerator({
  id: 'fn.quad.zeros.basic',
  skill: 'fn.quad.zeros',
  levels: LEVELS,
  candidate: (level, rng): FnQuadZerosData => GENERATE[level.stage](rng),
  fallback: (level) => FALLBACK[level.stage],
  attempts: 100,
  check: (d, level) => fits(d, level),
  answer(d) {
    const value = answerOf(d)
    switch (value.kind) {
      case 'choice':
        return {
          kind: 'choice',
          count: d.ask === 'set' ? (d.options ?? []).length : 3,
          correct: value.index,
        }
      case 'expression':
        return { kind: 'expression', value: value.value }
      default:
        return d.ask === 'rounded'
          ? { kind: 'number', value: roundedValue(d), tolerance: rat(1, 100) }
          : { kind: 'number', value: named(zerosOf(d), d.which) }
    }
  },
  bugs: zerosBugs,
  render(d, t) {
    const f = fEq(givenExpr(d))
    const before = `${t.math(x)} =`
    switch (d.ask) {
      case 'named':
        return {
          ...t.say(`${K}.prompt.named`, { f, which: d.which }),
          input: { kind: 'number', keypad: 'signed', before },
        }
      case 'set':
        return {
          ...t.say(`${K}.prompt.set`, { f }),
          input: { kind: 'choice', options: (d.options ?? []).map((o) => setSaid(t, o).text) },
        }
      case 'count':
        return {
          ...t.say(`${K}.prompt.count`, { f }),
          input: {
            kind: 'choice',
            options: COUNTS.map((count) => t.msg(`${K}.option.count`, { count })),
          },
        }
      case 'exact':
        return {
          ...t.say(`${K}.prompt.exact`, { f, which: d.which }),
          input: { kind: 'expression', variables: [], before },
        }
      case 'rounded':
        return {
          ...t.say(`${K}.prompt.rounded`, { f, which: d.which }),
          input: { kind: 'number', keypad: 'signed', before },
        }
    }
  },
  explain: explainZeros,
  hints(d, t) {
    if (d.ask === 'count') return [t.say(`${K}.hint.count-vertex`), t.say(`${K}.hint.count-d`)]
    switch (d.given) {
      case 'factored':
        return [t.say(`${K}.hint.bracket`), t.say(`${K}.hint.product`)]
      case 'vertex':
        return [t.say(`${K}.hint.zero`), t.say(`${K}.hint.isolate`)]
      case 'normal':
        return [t.say(`${K}.hint.formula`), t.say(`${K}.hint.d`)]
    }
  },
  feedback(tag, d, t) {
    const { c } = coeffs(d.a, d.u, d.v)
    switch (tag) {
      case ZEROS_TAG.signsKept:
        return t.say(`${K}.feedback.signs-kept`)
      case ZEROS_TAG.yIntercept:
        return t.say(`${K}.feedback.y-intercept`, { c, at: E.eq(x, E.num(0)) })
      case ZEROS_TAG.vertexRootSign:
        return t.say(`${K}.feedback.vertex-root-sign`, {
          eq: E.eq(E.term(d.a, E.pow(E.group(bracketOf(d.u)), 2))!, E.num(R.neg(d.v))),
        })
      case VERTEX_TAG.signOfU:
        return t.say(`${K}.feedback.sign-of-u`, { bracket: E.eq(bracketOf(d.u), E.num(0)) })
      case ZEROS_TAG.signOfBKept:
        return t.say(`${K}.feedback.sign-of-b-kept`)
      case ZEROS_TAG.denominatorA:
        return t.say(`${K}.feedback.denominator-a`)
      case ZEROS_TAG.halfDivided:
        return t.say(`${K}.feedback.half-divided`)
      default:
        return undefined
    }
  },
})
