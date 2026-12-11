/**
 * fn.poly.zeros (theory.md sections 3, 5 and 7): zeros of polynomials. Level 1 reads them from a
 * factored form (all zeros ascending, or the smallest or largest), level 2 factors out x
 * (x³ − 4x: all three zeros, or how many zeros), level 3 solves a biquadratic equation with
 * u = x² (the largest zero or the number of zeros), level 4 asks about multiplicity (how many
 * different zeros, how many sign changes, a sign change at a given zero), level 5 about degree
 * and number of zeros (at most, at least) and the sign for large |x|. Several zeros are a
 * compound answer x₁ < x₂ < x₃ in ascending order, as the prompt says.
 */
import { E, UP, type AnswerValue, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type BugDef,
  type LevelDef,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { POWER_TAG } from './power.ts'
import {
  bracketOf,
  coefficientsOf,
  factorOf,
  entriesSaid,
  factoredExpr,
  fromRoots,
  nonzero,
  pEq,
  range,
  sortedSet,
  x,
  ZERO_UNITS,
  zeroList,
  type Root,
} from './poly.ts'

export const ZEROS_TAG = {
  divideByX: 'fn.poly.zeros.divide-by-x',
  factorSign: 'fn.poly.zeros.factor-sign',
  noBack: 'fn.poly.zeros.biquad-no-back',
  oneRoot: 'fn.poly.zeros.biquad-one-root',
  multiplicityCount: 'fn.poly.zeros.multiplicity-count',
  doubleSignChange: 'fn.poly.zeros.double-sign-change',
} as const

export type ZerosFamily = 'factored' | 'common' | 'biquad' | 'multiplicity' | 'degree'
export type ZerosAsk =
  | 'all'
  | 'smallest'
  | 'largest'
  | 'count'
  | 'distinct'
  | 'sign-changes'
  | 'sign-at'
  | 'max'
  | 'min'
  | 'end'

export interface FnPolyZerosData {
  readonly family: ZerosFamily
  readonly ask: ZerosAsk
  /** The polynomial, highest power first. */
  readonly c: readonly number[]
  /** Factored and multiplicity: the leading factor and the linear factors. */
  readonly k?: number
  readonly roots?: readonly Root[]
  /** Common factor x: p = k·x·(x² + s·x + t). */
  readonly s?: number
  readonly t?: number
  /** Biquadratic: the two solutions u₁ < u₂ of the equation in u = x². */
  readonly u?: readonly [number, number]
  /** Sign change: the zero asked about. End behaviour: x → +∞ or −∞. */
  readonly at?: number
  readonly toward?: 'plus' | 'minus'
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
      'Aus der Linearfaktorform',
      'Depuis la forme factorisée',
      'Dalla forma fattorizzata',
      'From the factored form',
      'Ord la furma da facturs linears',
    ),
  },
  {
    b: -0.5,
    stage: 2,
    names: localized(
      'x ausklammern',
      'Mettre x en évidence',
      'Raccogliere x',
      'Factoring out x',
      'Metter x ordaifer parantesas',
    ),
  },
  {
    b: 0.2,
    stage: 3,
    names: localized(
      'Biquadratische Gleichungen',
      'Équations bicarrées',
      'Equazioni biquadratiche',
      'Biquadratic equations',
      'Equaziuns biquadraticas',
    ),
  },
  {
    b: 0.8,
    stage: 4,
    names: localized(
      'Vielfachheit',
      'Multiplicité',
      'Molteplicità',
      'Multiplicity',
      'Multiplicitad',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Grad und Anzahl Nullstellen',
      'Degré et nombre de zéros',
      'Grado e numero di zeri',
      'Degree and number of zeros',
      'Grad e dumber da puncts zero',
    ),
  },
]

const K = 'fn.poly.zeros'
const SQUARES = [1, 4, 9, 16, 25, 36]
const MULT: Record<number, string> = { 1: 'single', 2: 'double', 3: 'triple' }

// The mathematics ------------------------------------------------------------------------

/** The real zeros, ascending, without repeats. */
export function zerosOf(d: FnPolyZerosData): number[] {
  switch (d.family) {
    case 'factored':
    case 'multiplicity':
      return sortedSet((d.roots ?? []).map((f) => f.r))
    case 'common':
      return sortedSet([0, ...quadZeros(d.s!, d.t!)])
    case 'biquad':
      return sortedSet(
        (d.u ?? []).filter((u) => u >= 0).flatMap((u) => [-Math.sqrt(u), Math.sqrt(u)]),
      )
    case 'degree':
      return []
  }
}

/** Integer zeros of x² + s·x + t (the generator only builds such cases or none). */
function quadZeros(s: number, t: number): number[] {
  const disc = s * s - 4 * t
  if (disc < 0) return []
  const r = Math.round(Math.sqrt(disc))
  return sortedSet([(-s - r) / 2, (-s + r) / 2])
}

const degree = (d: FnPolyZerosData) => d.c.length - 1

const oddRoots = (d: FnPolyZerosData) => (d.roots ?? []).filter((f) => f.m % 2 === 1).length

const sumMult = (d: FnPolyZerosData) => (d.roots ?? []).reduce((acc, f) => acc + f.m, 0)

/** End behaviour: 0 positive, 1 negative. */
function endIndex(d: FnPolyZerosData): number {
  const lead = d.c[0]!
  const sign = d.toward === 'minus' && degree(d) % 2 === 1 ? -Math.sign(lead) : Math.sign(lead)
  return sign > 0 ? 0 : 1
}

// Generating -----------------------------------------------------------------------------

function stage1(rng: Rng): FnPolyZerosData {
  const count = rng.chance(0.65) ? 3 : 2
  const rs = rng.shuffle(range(-6, 6)).slice(0, count)
  const k = rng.pick([1, 1, 1, -1, 2, -2, 3])
  const roots = rs.map((r) => ({ r, m: 1 }))
  const ask = rng.pick(['all', 'all', 'smallest', 'largest'] as const)
  return { family: 'factored', ask, c: coefficientsOf(fromRoots(k, roots)), k, roots }
}

function stage2(rng: Rng): FnPolyZerosData {
  const k = rng.pick([1, 1, 1, -1, 2])
  const kind = rng.pick(['two', 'two', 'opposite', 'double', 'none'] as const)
  let s: number
  let t: number
  if (kind === 'two') {
    const [r1, r2] = rng.shuffle(range(-6, 6).filter((r) => r !== 0)).slice(0, 2) as [
      number,
      number,
    ]
    s = -(r1 + r2) + 0
    t = r1 * r2
  } else if (kind === 'opposite') {
    const r = rng.int(1, 6)
    s = 0
    t = -r * r
  } else if (kind === 'double') {
    const r = nonzero(rng, 5)
    s = -2 * r
    t = r * r
  } else {
    s = rng.pick([0, 0, 2, -2, 4])
    t = (s * s) / 4 + rng.int(1, 9)
  }
  const c = coefficientsOf(UP.mul(UP.of(0, k), UP.of(t, s, 1)))
  const zeros = quadZeros(s, t)
  const ask = zeros.length === 2 && rng.chance(0.6) ? 'all' : 'count'
  return { family: 'common', ask, c, k, s, t }
}

function stage3(rng: Rng): FnPolyZerosData {
  const pool = rng.chance(0.75) ? SQUARES : [-9, -4, -1, ...SQUARES]
  let [u1, u2] = rng
    .shuffle([...pool])
    .slice(0, 2)
    .sort((a, b) => a - b) as [number, number]
  if (u2 < 0) u2 = rng.pick(SQUARES)
  if (u1 === u2) u1 = u1 === 1 ? -4 : 1
  const u = [Math.min(u1, u2), Math.max(u1, u2)] as [number, number]
  return {
    family: 'biquad',
    ask: rng.chance(0.55) ? 'largest' : 'count',
    c: [1, 0, -(u[0] + u[1]) + 0, 0, u[0] * u[1]],
    u,
  }
}

function stage4(rng: Rng): FnPolyZerosData {
  const count = rng.chance(0.5) ? 2 : 3
  const rs = rng.shuffle(range(-5, 5)).slice(0, count)
  const multi = rng.pick([2, 2, 3])
  const roots = rs.map((r, i) => ({
    r,
    m: i === 0 ? multi : count === 3 && i === 1 && rng.chance(0.3) ? 2 : 1,
  }))
  const k = rng.pick([1, 1, -1, 2])
  const ask = rng.pick(['distinct', 'sign-changes', 'sign-at', 'sign-at'] as const)
  const at = ask === 'sign-at' ? (rng.chance(0.65) ? roots[0]! : rng.pick(roots)).r : undefined
  return {
    family: 'multiplicity',
    ask,
    c: coefficientsOf(fromRoots(k, roots)),
    k,
    roots: rng.shuffle(roots),
    ...(at === undefined ? {} : { at }),
  }
}

function stage5(rng: Rng): FnPolyZerosData {
  const n = rng.int(2, 6)
  const lead = nonzero(rng, 3)
  const c = [lead, ...Array.from({ length: n }, () => (rng.chance(0.3) ? 0 : nonzero(rng, 9)))]
  const ask = rng.pick(['max', 'min', 'end', 'end'] as const)
  const toward: 'plus' | 'minus' = rng.chance(0.5) ? 'plus' : 'minus'
  return { family: 'degree', ask, c, ...(ask === 'end' ? { toward } : {}) }
}

const GENERATE: Record<Stage, (rng: Rng) => FnPolyZerosData> = {
  1: stage1,
  2: stage2,
  3: stage3,
  4: stage4,
  5: stage5,
}

function fits(d: FnPolyZerosData, level: ZerosLevel): string[] {
  const problems: string[] = []
  const family: Record<Stage, ZerosFamily> = {
    1: 'factored',
    2: 'common',
    3: 'biquad',
    4: 'multiplicity',
    5: 'degree',
  }
  if (d.family !== family[level.stage]) problems.push(`family ${d.family} at this level`)
  const zeros = zerosOf(d)
  if (zeros.some((z) => Math.abs(z) > 9 || !Number.isInteger(z)))
    problems.push('integer zeros in −9…9')
  if (d.ask === 'all' && (zeros.length < 2 || zeros.length > 3))
    problems.push('2 or 3 zeros to list')
  if (d.family === 'factored' && zeros.every((z) => zeros.includes(-z)))
    problems.push('not symmetric')
  if (d.family === 'biquad') {
    const [u1, u2] = d.u ?? [0, 0]
    if (u1 === u2 || u2 <= 0) problems.push('two different u, one positive')
    if (d.ask === 'largest' && u2 < 4) problems.push('largest zero above 1')
  }
  if (d.family === 'multiplicity' && !(d.roots ?? []).some((f) => f.m > 1))
    problems.push('a multiple zero')
  if (d.ask === 'sign-at' && d.at === undefined) problems.push('a zero to ask about')
  if (d.c.some((k) => Math.abs(k) > 400)) problems.push('coefficients at most 400')
  return problems
}

// Answers and bugs -----------------------------------------------------------------------

const compound = (values: readonly number[]): AnswerValue => ({ kind: 'compound', values })

function answerOf(d: FnPolyZerosData): AnswerValue {
  const zeros = zerosOf(d)
  switch (d.ask) {
    case 'all':
      return compound(zeros)
    case 'smallest':
      return numberValue(zeros[0]!)
    case 'largest':
      return numberValue(zeros[zeros.length - 1]!)
    case 'count':
    case 'distinct':
      return numberValue(zeros.length)
    case 'sign-changes':
      return numberValue(oddRoots(d))
    case 'sign-at': {
      const m = (d.roots ?? []).find((f) => f.r === d.at)?.m ?? 1
      return { kind: 'choice', index: m % 2 === 1 ? 0 : 1 }
    }
    case 'max':
      return numberValue(degree(d))
    case 'min':
      return numberValue(degree(d) % 2)
    case 'end':
      return { kind: 'choice', index: endIndex(d) }
  }
}

function zerosBugs(d: FnPolyZerosData): BugDef[] {
  const correct = answerOf(d)
  const zeros = zerosOf(d)
  const negated = sortedSet(zeros.map((z) => -z))
  const bugs: (BugDef | undefined)[] = []
  switch (d.ask) {
    case 'all':
      bugs.push({ tag: ZEROS_TAG.factorSign, answer: compound(negated) })
      break
    case 'smallest':
      bugs.push({ tag: ZEROS_TAG.factorSign, answer: numberValue(negated[0]!) })
      break
    case 'largest':
      if (d.family === 'biquad') bugs.push({ tag: ZEROS_TAG.noBack, answer: numberValue(d.u![1]) })
      else
        bugs.push({ tag: ZEROS_TAG.factorSign, answer: numberValue(negated[negated.length - 1]!) })
      break
    case 'count':
      if (d.family === 'common')
        bugs.push({ tag: ZEROS_TAG.divideByX, answer: numberValue(zeros.length - 1) })
      if (d.family === 'biquad')
        bugs.push({
          tag: ZEROS_TAG.oneRoot,
          answer: numberValue((d.u ?? []).filter((u) => u > 0).length),
        })
      break
    case 'distinct':
      bugs.push({ tag: ZEROS_TAG.multiplicityCount, answer: numberValue(sumMult(d)) })
      break
    case 'sign-changes':
      bugs.push({ tag: ZEROS_TAG.doubleSignChange, answer: numberValue(zeros.length) })
      break
    case 'sign-at':
      bugs.push({ tag: ZEROS_TAG.doubleSignChange, answer: { kind: 'choice', index: 0 } })
      break
    case 'end':
      if (d.toward === 'minus' && degree(d) % 2 === 0)
        bugs.push({
          tag: POWER_TAG.oddEvenSign,
          answer: { kind: 'choice', index: 1 - endIndex(d) },
        })
      break
    default:
      break
  }
  return distinctBugs(correct, bugs)
}

// Writing --------------------------------------------------------------------------------

function givenExpr(d: FnPolyZerosData) {
  if (d.family === 'factored' || d.family === 'multiplicity')
    return factoredExpr(d.k ?? 1, d.roots ?? [])
  return UP.toExpr(UP.fromHighest(d.c))
}

function listSaid(t: Toolkit, zeros: readonly number[]) {
  return t.say(`${K}.step.list`, zeroList(t, zeros))
}

function explainZeros(d: FnPolyZerosData, t: Toolkit): Step[] {
  const zeros = zerosOf(d)
  const steps: Step[] = [t.say(`${K}.step.zero`, { eq: E.eq(givenExpr(d), E.num(0)) })]
  switch (d.family) {
    case 'factored':
    case 'multiplicity': {
      steps.push(t.say(`${K}.step.product`))
      for (const f of [...(d.roots ?? [])].sort((a, b) => a.r - b.r)) {
        steps.push(
          f.r === 0
            ? t.say(`${K}.step.factor-x`, {
                f: factorOf(0, f.m),
                sol: E.eq(x, E.num(0)),
                mult: MULT[f.m] ?? 'triple',
              })
            : t.say(`${K}.step.factor`, {
                eq: E.eq(bracketOf(f.r), E.num(0)),
                sol: E.eq(x, E.num(f.r)),
                mult: MULT[f.m] ?? 'triple',
              }),
        )
      }
      break
    }
    case 'common': {
      const qx = UP.toExpr(UP.of(d.t!, d.s!, 1))
      steps.push(
        t.say(`${K}.step.common`, {
          eq: E.eq(E.term(d.k!, E.mul(x, E.group(qx)))!, E.num(0)),
        }),
      )
      steps.push(t.say(`${K}.step.x-zero`))
      const rest = quadZeros(d.s!, d.t!)
      steps.push(
        t.say(`${K}.step.quad`, {
          eq: E.eq(qx, E.num(0)),
          kind: rest.length === 0 ? 'none' : rest.length === 1 ? 'one' : 'two',
          a: rest[0] ?? 0,
          b: rest[1] ?? 0,
        }),
      )
      break
    }
    case 'biquad': {
      const [u1, u2] = d.u!
      const u = E.v('u')
      steps.push(
        t.say(`${K}.step.substitute`, {
          eq: E.eq(sub(u1, u2), E.num(0)),
        }),
      )
      steps.push(t.say(`${K}.step.u`, { a: E.eq(u, E.num(u1)), b: E.eq(u, E.num(u2)) }))
      for (const value of [u1, u2]) {
        steps.push(
          t.say(`${K}.step.back`, {
            eq: E.eq(E.pow(x, 2), E.num(value)),
            sign: value > 0 ? 'pos' : value === 0 ? 'zero' : 'neg',
            root: Math.sqrt(Math.max(value, 0)),
          }),
        )
      }
      break
    }
    case 'degree': {
      const n = degree(d)
      const parity = n % 2 === 0 ? 'even' : 'odd'
      if (d.ask === 'end')
        return [
          t.say(`${K}.step.lead`, { lead: E.term(d.c[0]!, UP.xPow(n))! }),
          t.say(`${K}.step.end`, {
            where: d.toward === 'plus' ? 'plus' : n % 2 === 0 ? 'minus-even' : 'minus-odd',
            sign: endIndex(d) === 0 ? 'pos' : 'neg',
          }),
        ]
      return [
        t.say(`${K}.step.degree`, { n, pow: UP.xPow(n) }),
        d.ask === 'max' ? t.say(`${K}.step.max`, { n }) : t.say(`${K}.step.min`, { parity }),
      ]
    }
  }
  switch (d.ask) {
    case 'distinct':
      steps.push(t.say(`${K}.step.distinct`, { count: zeros.length }))
      break
    case 'sign-changes':
      steps.push(t.say(`${K}.step.sign-rule`))
      steps.push(t.say(`${K}.step.sign-changes`, { count: oddRoots(d) }))
      break
    case 'sign-at': {
      const m = (d.roots ?? []).find((f) => f.r === d.at)!.m
      steps.push(
        t.say(`${K}.step.sign-at`, {
          at: d.at!,
          mult: MULT[m] ?? 'triple',
          change: m % 2 === 1 ? 'yes' : 'no',
        }),
      )
      break
    }
    case 'count':
      steps.push(t.say(`${K}.step.count`, { count: zeros.length }))
      break
    default:
      steps.push(listSaid(t, zeros))
      if (d.ask === 'all') steps.push(entriesSaid(t, zeros, ZERO_UNITS))
      if (d.ask === 'smallest' || d.ask === 'largest') {
        const value = d.ask === 'smallest' ? zeros[0]! : zeros[zeros.length - 1]!
        steps.push(t.say(`${K}.step.named`, { which: d.ask, eq: E.eq(x, E.num(value)) }))
      }
  }
  return steps
}

/** u² − (u₁ + u₂)u + u₁u₂. */
function sub(u1: number, u2: number) {
  return UP.toExpr(UP.of(u1 * u2, -(u1 + u2), 1), { variable: 'u' })
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], FnPolyZerosData>> = {
  1: {
    family: 'factored',
    ask: 'all',
    c: [-1, -8, -15],
    k: -1,
    roots: [
      { r: -5, m: 1 },
      { r: -3, m: 1 },
    ],
  },
  2: { family: 'common', ask: 'count', c: [1, 10, 25, 0], k: 1, s: 10, t: 25 },
  3: { family: 'biquad', ask: 'largest', c: [1, 0, -41, 0, 400], u: [16, 25] },
  4: {
    family: 'multiplicity',
    ask: 'sign-at',
    c: [1, -13, 59, -95, -24, 144],
    k: 1,
    roots: [
      { r: 3, m: 2 },
      { r: -1, m: 1 },
      { r: 4, m: 2 },
    ],
    at: -1,
  },
  5: { family: 'degree', ask: 'end', c: [3, 0, -9, 7, 2, 0, -8], toward: 'minus' },
}

export const fnPolyZerosGenerator = defineGenerator({
  id: 'fn.poly.zeros.basic',
  skill: 'fn.poly.zeros',
  levels: LEVELS,
  candidate: (level, rng): FnPolyZerosData => GENERATE[level.stage](rng),
  fallback: (level) => FALLBACK[level.stage],
  check: (d, level) => fits(d, level),
  answer(d) {
    const value = answerOf(d)
    switch (value.kind) {
      case 'compound':
        return {
          kind: 'compound',
          parts: value.values.map((v, i) => ({ value: v, unit: ZERO_UNITS[i]! })),
        }
      case 'choice':
        return { kind: 'choice', count: 2, correct: value.index }
      case 'number':
        return { kind: 'number', value: value.value }
      default:
        throw new Error('unexpected answer')
    }
  },
  bugs: zerosBugs,
  render(d, t) {
    const p = pEq(givenExpr(d))
    switch (d.ask) {
      case 'all': {
        const n = zerosOf(d).length
        return {
          ...t.say(`${K}.prompt.all`, { p, count: n }),
          input: { kind: 'compound', signed: true, units: ZERO_UNITS.slice(0, n) },
        }
      }
      case 'smallest':
      case 'largest':
        return {
          ...t.say(`${K}.prompt.named`, { p, which: d.ask }),
          input: { kind: 'number', keypad: 'signed', before: `${t.math(x)} =` },
        }
      case 'count':
      case 'distinct':
        return {
          ...t.say(`${K}.prompt.${d.ask}`, { p }),
          input: { kind: 'number', keypad: 'digits' },
        }
      case 'sign-changes':
        return {
          ...t.say(`${K}.prompt.sign-changes`, { p }),
          input: { kind: 'number', keypad: 'digits' },
        }
      case 'sign-at':
        return {
          ...t.say(`${K}.prompt.sign-at`, { p, at: E.eq(x, E.num(d.at!)) }),
          input: {
            kind: 'choice',
            options: [
              t.msg(`${K}.option.yes-no`, { v: 'yes' }),
              t.msg(`${K}.option.yes-no`, { v: 'no' }),
            ],
          },
        }
      case 'max':
      case 'min':
        return {
          ...t.say(`${K}.prompt.${d.ask}`, { p }),
          input: { kind: 'number', keypad: 'digits' },
        }
      case 'end':
        return {
          ...t.say(`${K}.prompt.end`, { p, toward: d.toward! }),
          input: {
            kind: 'choice',
            options: [
              t.msg(`${K}.option.sign`, { s: 'pos' }),
              t.msg(`${K}.option.sign`, { s: 'neg' }),
            ],
          },
        }
    }
  },
  explain: explainZeros,
  hints(d, t) {
    switch (d.family) {
      case 'factored':
        return [t.say(`${K}.hint.bracket`), t.say(`${K}.hint.product`)]
      case 'common':
        return [t.say(`${K}.hint.common`), t.say(`${K}.hint.keep-zero`)]
      case 'biquad':
        return [t.say(`${K}.hint.substitute`), t.say(`${K}.hint.back`)]
      case 'multiplicity':
        return [t.say(`${K}.hint.multiplicity`), t.say(`${K}.hint.sign`)]
      case 'degree':
        return d.ask === 'end'
          ? [t.say(`${K}.hint.lead`), t.say(`${K}.hint.end`)]
          : [t.say(`${K}.hint.degree`), t.say(`${K}.hint.ends`)]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case ZEROS_TAG.divideByX:
        return t.say(`${K}.feedback.divide-by-x`)
      case ZEROS_TAG.factorSign:
        return t.say(`${K}.feedback.factor-sign`)
      case ZEROS_TAG.noBack:
        return t.say(`${K}.feedback.biquad-no-back`, { u: d.u?.[1] ?? 0 })
      case ZEROS_TAG.oneRoot:
        return t.say(`${K}.feedback.biquad-one-root`)
      case ZEROS_TAG.multiplicityCount:
        return t.say(`${K}.feedback.multiplicity-count`)
      case ZEROS_TAG.doubleSignChange:
        return t.say(`${K}.feedback.double-sign-change`)
      case POWER_TAG.oddEvenSign:
        return t.say(`${K}.feedback.end-sign`)
      default:
        return undefined
    }
  },
})
