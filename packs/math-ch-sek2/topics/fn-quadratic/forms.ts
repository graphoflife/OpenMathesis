/**
 * fn.quad.forms (theory.md sections 5 and 7): normal form, vertex form and
 * factored form of one parabola. Level 1 expands the vertex form, level 2 the
 * factored form (expression, collected), level 3 turns the normal form into
 * the vertex form (compound a, u, v: there is no form check for a vertex
 * form), level 4 into the factored form (expression, factored), level 5 finds
 * f from the vertex and a point or from the zeros and the y-intercept, level 6
 * asks which form shows something at once (choice) or for a maximum in a
 * context (fence, price).
 */
import { E, R, rat, toRappen, type AnswerValue, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type BugDef,
  type LevelDef,
  type Step,
  type Toolkit,
  moneyInput,
} from '@openmathesis/pack-sdk'
import {
  coeffs,
  factoredExpr,
  fEq,
  fx,
  nonzero,
  normalExpr,
  toNumber,
  uFormula,
  valueOf,
  vertexExpr,
  vFormula,
  x,
  type Q,
} from './quad.ts'
import { VERTEX_TAG } from './vertex.ts'
import { ZEROS_TAG } from './zeros.ts'

export type FormsTask =
  | 'vertex-to-normal'
  | 'factored-to-normal'
  | 'to-vertex'
  | 'to-factored'
  | 'from-vertex'
  | 'from-zeros'
  | 'which-form'
  | 'fence'
  | 'price'

export type Shows = 'intercept' | 'vertex' | 'zeros'

export interface FnQuadFormsData {
  readonly task: FormsTask
  readonly a: Q
  readonly u: Q
  readonly v: Q
  /** Zeros (factored tasks, which-form), smaller first. */
  readonly zeros?: readonly [Q, Q]
  /** from-vertex: the x of the given point. */
  readonly p?: number
  /** which-form: what the student wants to see. */
  readonly shows?: Shows
  /** fence: the fence length in m; price: items sold at price 0. */
  readonly size?: number
  /** price: fewer items sold per franc. */
  readonly k?: number
  /** fence, price: the place of the maximum or the maximum itself. */
  readonly want?: 'place' | 'max'
}

type Stage = 1 | 2 | 3 | 4 | 5 | 6

interface FormsLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly FormsLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Scheitelpunktform ausmultiplizieren',
      'Développer la forme canonique',
      'Sviluppare la forma canonica',
      'Expanding the vertex form',
      'Multiplitgar ora la furma da vertex',
    ),
  },
  {
    b: -0.6,
    stage: 2,
    names: localized(
      'Nullstellenform ausmultiplizieren',
      'Développer la forme factorisée',
      'Sviluppare la forma fattorizzata',
      'Expanding the factored form',
      'Multiplitgar ora la furma da puncts zero',
    ),
  },
  {
    b: 0,
    stage: 3,
    names: localized(
      'In die Scheitelpunktform',
      'Vers la forme canonique',
      'Verso la forma canonica',
      'Into vertex form',
      'En la furma da vertex',
    ),
  },
  {
    b: 0.5,
    stage: 4,
    names: localized(
      'In die Nullstellenform',
      'Vers la forme factorisée',
      'Verso la forma fattorizzata',
      'Into factored form',
      'En la furma da puncts zero',
    ),
  },
  {
    b: 0.9,
    stage: 5,
    names: localized(
      'Funktion aus Angaben',
      'Fonction à partir de données',
      'Funzione da dati',
      'Function from given facts',
      'Funcziun ord indicaziuns',
    ),
  },
  {
    b: 1.3,
    stage: 6,
    names: localized(
      'Die passende Form, Maximum',
      'La forme adaptée, maximum',
      'La forma adatta, massimo',
      'The right form, maximum',
      'La furma adattada, maximum',
    ),
  },
]

export const FORMS_TAG = {
  aNotDistributed: 'fn.quad.forms.a-not-distributed',
  middleTermLost: 'fn.quad.forms.middle-term-lost',
  factoredADropped: 'fn.quad.forms.factored-a-dropped',
  vertexSign: 'fn.quad.forms.vertex-sign',
} as const

const K = 'fn.quad.forms'
const SHOWS = ['intercept', 'vertex', 'zeros'] as const

const q = (n: number, d = 1): Q => rat(n, d)
const one = q(1)

// Generating -----------------------------------------------------------------------------

function fromZeros(a: Q, z1: number, z2: number) {
  const u = q(z1 + z2, 2)
  const half = q(z2 - z1, 2)
  return { u, v: R.neg(R.mul(a, R.mul(half, half))), zeros: [q(z1), q(z2)] as [Q, Q] }
}

/** Two different nonzero integers in −max…max, not opposite, smaller first. */
function twoZeros(rng: Rng, max: number): [number, number] {
  const z1 = nonzero(rng, max)
  let z2 = nonzero(rng, max)
  if (z2 === z1 || z2 === -z1) z2 = z1 > 0 ? z1 - max - 1 : z1 + max + 1
  return z1 < z2 ? [z1, z2] : [z2, z1]
}

function vertexParams(rng: Rng, max: number) {
  const u = nonzero(rng, max)
  let v = nonzero(rng, 9)
  if (v === u) v = -v
  return { u: q(u), v: q(v) }
}

const A_ANY = [q(1), q(-1), q(2), q(-2), q(3), q(-3)]

function generateStage(stage: Stage, rng: Rng): FnQuadFormsData {
  switch (stage) {
    case 1:
      return { task: 'vertex-to-normal', a: rng.pick(A_ANY), ...vertexParams(rng, 9) }
    case 2: {
      const a = rng.pick([q(1), q(-1), q(2)])
      const [z1, z2] = twoZeros(rng, 9)
      return { task: 'factored-to-normal', a, ...fromZeros(a, z1, z2) }
    }
    case 3:
      return { task: 'to-vertex', a: rng.pick(A_ANY), ...vertexParams(rng, 6) }
    case 4: {
      const a = rng.pick([q(1), q(2), q(3), q(-1)])
      const [z1, z2] = twoZeros(rng, 9)
      return { task: 'to-factored', a, ...fromZeros(a, z1, z2) }
    }
    case 5: {
      const a = rng.pick(A_ANY)
      if (rng.chance(0.5)) {
        const params = vertexParams(rng, 6)
        const p = toNumber(params.u) + rng.pick([-2, -1, 1, 2])
        return { task: 'from-vertex', a, ...params, p }
      }
      const [z1, z2] = twoZeros(rng, 6)
      return { task: 'from-zeros', a, ...fromZeros(a, z1, z2) }
    }
    case 6: {
      const kind = rng.weighted([
        ['which-form', 0.5],
        ['fence', 0.25],
        ['price', 0.25],
      ] as const)
      if (kind === 'which-form') {
        const a = rng.pick([q(1), q(-1), q(2)])
        const z1 = nonzero(rng, 8)
        // Same parity: the vertex is whole.
        let z2 = z1 + 2 * rng.int(1, 5)
        if (z2 === 0 || z2 === -z1) z2 += 2
        return { task: 'which-form', a, ...fromZeros(a, z1, z2), shows: rng.pick(SHOWS) }
      }
      const want = rng.chance(0.5) ? 'place' : 'max'
      if (kind === 'fence') {
        // A(x) = x(L − 2x): zeros 0 and L/2, maximum at L/4, A = L²/8.
        const size = 4 * rng.int(8, 50)
        return { task: 'fence', a: q(-2), ...fromZeros(q(-2), 0, size / 2), size, want }
      }
      // R(p) = p(N − k·p): zeros 0 and N/k, maximum at N/(2k), R = N²/(4k).
      const k = rng.pick([5, 10, 20, 25])
      const best = rng.int(4, 16)
      const size = 2 * k * best
      return { task: 'price', a: q(-k), ...fromZeros(q(-k), 0, 2 * best), size, k, want }
    }
  }
}

const STAGE_TASKS: Record<Stage, FormsTask[]> = {
  1: ['vertex-to-normal'],
  2: ['factored-to-normal'],
  3: ['to-vertex'],
  4: ['to-factored'],
  5: ['from-vertex', 'from-zeros'],
  6: ['which-form', 'fence', 'price'],
}

function fits(d: FnQuadFormsData, level: FormsLevel): string[] {
  const problems: string[] = []
  if (!STAGE_TASKS[level.stage].includes(d.task)) problems.push(`task ${d.task} at this level`)
  const { b, c } = coeffs(d.a, d.u, d.v)
  if (b.d !== 1 || c.d !== 1) problems.push('integer coefficients')
  if (d.task !== 'fence' && d.task !== 'price') {
    if (R.sign(d.u) === 0) problems.push('u not 0')
    if (d.u.d === 1 && R.eq(d.u, d.v)) problems.push('u ≠ v')
  }
  if (d.zeros && d.task !== 'fence' && d.task !== 'price') {
    const [z1, z2] = d.zeros
    if (R.sign(z1) === 0 || R.sign(z2) === 0 || R.eq(z1, z2)) problems.push('two nonzero zeros')
    if (Math.abs(toNumber(z1)) > 9 || Math.abs(toNumber(z2)) > 9) problems.push('zeros in −9…9')
  }
  if (d.task === 'which-form' && d.u.d !== 1) problems.push('a whole vertex')
  if (d.task === 'from-vertex' && d.p === toNumber(d.u)) problems.push('a point other than S')
  return problems
}

// Answers and bugs -----------------------------------------------------------------------

const UNITS = ['a', 'u', 'v'] as const

const expr = (value: Expr): AnswerValue => ({ kind: 'expression', value })

function normalOf(d: FnQuadFormsData): Expr {
  const { b, c } = coeffs(d.a, d.u, d.v)
  return normalExpr(d.a, b, c)
}

function answerOf(d: FnQuadFormsData): AnswerValue {
  switch (d.task) {
    case 'vertex-to-normal':
    case 'factored-to-normal':
    case 'from-vertex':
    case 'from-zeros':
      return expr(normalOf(d))
    case 'to-vertex':
      return {
        kind: 'compound',
        values: [toNumber(d.a), toNumber(d.u), toNumber(d.v)],
      }
    case 'to-factored':
      return expr(factoredExpr(d.a, d.zeros![0], d.zeros![1]))
    case 'which-form':
      return { kind: 'choice', index: SHOWS.indexOf(d.shows ?? 'vertex') }
    case 'fence':
    case 'price':
      // The maximum is the vertex: place u, value v.
      return numberValue(d.want === 'place' ? d.u : d.v)
  }
}

/** a·x² − 2u·x + u² + v: only x² multiplied by a. */
function aNotDistributed(d: FnQuadFormsData): Expr {
  return normalExpr(d.a, R.mul(q(-2), d.u), R.add(R.mul(d.u, d.u), d.v))
}

/** a·x² + (a·u² + v): (x − u)² taken as x² + u². */
function middleTermLost(d: FnQuadFormsData): Expr {
  return normalExpr(d.a, q(0), R.add(R.mul(d.a, R.mul(d.u, d.u)), d.v))
}

/** (x − x₁)(x − x₂) expanded: a forgotten. */
function aDroppedNormal(d: FnQuadFormsData): Expr {
  const [z1, z2] = d.zeros!
  return normalExpr(one, R.neg(R.add(z1, z2)), R.mul(z1, z2))
}

function formsBugs(d: FnQuadFormsData): BugDef[] {
  const correct = answerOf(d)
  const { c } = coeffs(d.a, d.u, d.v)
  const bugs: (BugDef | undefined)[] = []
  const notOne = !R.eq(d.a, one)
  switch (d.task) {
    case 'vertex-to-normal':
    case 'from-vertex':
      if (notOne) bugs.push({ tag: FORMS_TAG.aNotDistributed, answer: expr(aNotDistributed(d)) })
      bugs.push({ tag: FORMS_TAG.middleTermLost, answer: expr(middleTermLost(d)) })
      break
    case 'factored-to-normal':
    case 'from-zeros':
      if (notOne) bugs.push({ tag: FORMS_TAG.factoredADropped, answer: expr(aDroppedNormal(d)) })
      break
    case 'to-vertex': {
      const compound = (a: Q, u: Q, v: Q): AnswerValue => ({
        kind: 'compound',
        values: [toNumber(a), toNumber(u), toNumber(v)],
      })
      bugs.push({ tag: FORMS_TAG.vertexSign, answer: compound(d.a, R.neg(d.u), d.v) })
      if (notOne) {
        bugs.push({
          tag: VERTEX_TAG.completion,
          answer: compound(d.a, d.u, R.sub(c, R.mul(d.u, d.u))),
        })
      }
      bugs.push({ tag: VERTEX_TAG.yIsC, answer: compound(d.a, d.u, c) })
      break
    }
    case 'to-factored': {
      const [z1, z2] = d.zeros!
      if (notOne)
        bugs.push({ tag: FORMS_TAG.factoredADropped, answer: expr(factoredExpr(one, z1, z2)) })
      bugs.push({
        tag: ZEROS_TAG.signsKept,
        answer: expr(factoredExpr(d.a, R.neg(z2), R.neg(z1))),
      })
      break
    }
    default:
      break
  }
  return distinctBugs(correct, bugs)
}

// Writing --------------------------------------------------------------------------------

const pVar = E.v('p')

/** A(x) = x(L − 2x) or R(p) = p(N − k·p). */
function contextEq(d: FnQuadFormsData) {
  if (d.task === 'fence') {
    return E.eq(
      E.apply('A', x),
      E.mul(x, E.group(E.add(E.num(d.size ?? 0), E.neg(E.mul(E.num(2), x))))),
    )
  }
  return E.eq(
    E.apply('R', pVar),
    E.mul(pVar, E.group(E.add(E.num(d.size ?? 0), E.neg(E.mul(E.num(d.k ?? 1), pVar))))),
  )
}

function givenEq(d: FnQuadFormsData) {
  switch (d.task) {
    case 'vertex-to-normal':
      return fEq(vertexExpr(d.a, d.u, d.v))
    case 'factored-to-normal':
      return fEq(factoredExpr(d.a, d.zeros![0], d.zeros![1]))
    default:
      return fEq(normalOf(d))
  }
}

/** (x − u)² = x² − 2u·x + u². */
function binomialEq(u: Q) {
  const left = E.pow(E.group(E.add(x, E.num(R.neg(u)))), 2)
  return E.eq(left, normalExpr(one, R.mul(q(-2), u), R.mul(u, u)))
}

function explainForms(d: FnQuadFormsData, t: Toolkit): Step[] {
  const steps: Step[] = []
  const { b, c } = coeffs(d.a, d.u, d.v)
  const result = () => t.say(`${K}.step.result`, { eq: fEq(normalOf(d)) })
  switch (d.task) {
    case 'vertex-to-normal': {
      steps.push(t.say(`${K}.step.binomial`, { eq: binomialEq(d.u) }))
      const inner = normalExpr(one, R.mul(q(-2), d.u), R.mul(d.u, d.u))
      if (!R.eq(d.a, one)) {
        steps.push(
          t.say(`${K}.step.times-a`, {
            eq: E.eq(E.term(d.a, E.group(inner))!, normalExpr(d.a, b, R.mul(d.a, R.mul(d.u, d.u)))),
          }),
        )
      }
      steps.push(t.say(`${K}.step.add-v`, { v: E.num(d.v) }))
      steps.push(result())
      break
    }
    case 'factored-to-normal': {
      const [z1, z2] = d.zeros!
      steps.push(
        t.say(`${K}.step.brackets`, {
          eq: E.eq(factoredExpr(one, z1, z2), normalExpr(one, R.neg(R.add(z1, z2)), R.mul(z1, z2))),
        }),
      )
      if (!R.eq(d.a, one)) steps.push(t.say(`${K}.step.times-a-all`, { a: E.num(d.a) }))
      steps.push(result())
      break
    }
    case 'to-vertex': {
      steps.push({ ...t.say(`${K}.step.u`), math: uFormula(t, d.a, b, d.u) })
      steps.push({ ...t.say(`${K}.step.v`), math: vFormula(t, d.a, b, c, d.u) })
      steps.push(
        t.say(`${K}.step.vertex-form`, {
          eq: fEq(vertexExpr(d.a, d.u, d.v)),
          a: d.a,
          u: d.u,
          v: d.v,
        }),
      )
      steps.push(t.say(`${K}.step.entries`, { a: d.a, u: d.u, v: d.v }))
      break
    }
    case 'to-factored': {
      const [z1, z2] = d.zeros!
      steps.push(t.say(`${K}.step.zeros`, { a: z1, b: z2 }))
      steps.push(
        t.say(`${K}.step.check-zero`, {
          eq: E.eq(E.apply('f', E.num(z1)), E.num(0)),
        }),
      )
      steps.push(
        t.say(`${K}.step.factored`, {
          a: E.num(d.a),
          eq: fEq(factoredExpr(d.a, z1, z2)),
        }),
      )
      break
    }
    case 'from-vertex': {
      const p = q(d.p ?? 0)
      const yp = R.add(R.mul(d.a, R.mul(R.sub(p, d.u), R.sub(p, d.u))), d.v)
      steps.push(
        t.say(`${K}.step.ansatz-vertex`, {
          eq: fEq(withA(E.pow(E.group(E.add(x, E.num(R.neg(d.u)))), 2), d.v)),
        }),
      )
      steps.push(
        t.say(`${K}.step.insert-point`, {
          eq: E.eq(E.num(yp), withA(E.pow(E.group(E.add(valueOf(p), E.num(R.neg(d.u)))), 2), d.v)),
          a: E.eq(E.v('a'), E.num(d.a)),
        }),
      )
      steps.push(t.say(`${K}.step.expand`, { eq: fEq(vertexExpr(d.a, d.u, d.v)) }))
      steps.push(result())
      break
    }
    case 'from-zeros': {
      const [z1, z2] = d.zeros!
      const brackets = [E.group(E.add(x, E.num(R.neg(z1)))), E.group(E.add(x, E.num(R.neg(z2))))]
      steps.push(t.say(`${K}.step.ansatz-zeros`, { eq: fEq(E.mul(E.v('a'), ...brackets)) }))
      steps.push(
        t.say(`${K}.step.insert-zero`, {
          eq: E.eq(E.num(c), E.mul(E.v('a'), valueOf(R.neg(z1)), valueOf(R.neg(z2)))),
          a: E.eq(E.v('a'), E.num(d.a)),
        }),
      )
      steps.push(t.say(`${K}.step.expand`, { eq: fEq(factoredExpr(d.a, z1, z2)) }))
      steps.push(result())
      break
    }
    case 'which-form':
      steps.push(t.say(`${K}.step.which`, { shows: d.shows ?? 'vertex' }))
      steps.push(
        t.say(`${K}.step.which-read`, {
          shows: d.shows ?? 'vertex',
          c,
          u: d.u,
          v: d.v,
          z1: d.zeros![0],
          z2: d.zeros![1],
        }),
      )
      break
    case 'fence':
    case 'price': {
      const variable = d.task === 'fence' ? x : pVar
      const zero2 = d.zeros![1]
      steps.push(
        t.say(`${K}.step.context-zeros`, {
          a: E.eq(variable, E.num(0)),
          b: E.eq(variable, E.num(zero2)),
        }),
      )
      steps.push({
        ...t.say(`${K}.step.context-middle`),
        math: t.latex(E.chain('=', variable, E.frac(E.add(E.num(0), E.num(zero2)), 2), E.num(d.u))),
      })
      steps.push(
        t.say(`${K}.step.${d.task}-max`, {
          place: d.task === 'price' ? t.money(toRappen(d.u)) : d.u,
          max: d.task === 'price' ? t.money(toRappen(d.v)) : d.v,
          eq: E.eq(E.apply(d.task === 'fence' ? 'A' : 'R', E.num(d.u)), E.num(d.v)),
        }),
      )
      break
    }
  }
  return steps
}

/** a·(…) + v with the letter a. */
function withA(square: Expr, v: Q): Expr {
  const aSquare = E.mul(E.v('a'), square)
  return R.sign(v) === 0 ? aSquare : E.add(aSquare, E.num(v))
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], FnQuadFormsData>> = {
  1: { task: 'vertex-to-normal', a: { n: 1, d: 1 }, u: { n: 1, d: 1 }, v: { n: 7, d: 1 } },
  2: {
    task: 'factored-to-normal',
    a: { n: -1, d: 1 },
    u: { n: -5, d: 1 },
    v: { n: 9, d: 1 },
    zeros: [
      { n: -8, d: 1 },
      { n: -2, d: 1 },
    ],
  },
  3: { task: 'to-vertex', a: { n: -2, d: 1 }, u: { n: 6, d: 1 }, v: { n: 7, d: 1 } },
  4: {
    task: 'to-factored',
    a: { n: 1, d: 1 },
    u: { n: -13, d: 2 },
    v: { n: -25, d: 4 },
    zeros: [
      { n: -9, d: 1 },
      { n: -4, d: 1 },
    ],
  },
  5: { task: 'from-vertex', a: { n: 3, d: 1 }, u: { n: 6, d: 1 }, v: { n: -5, d: 1 }, p: 8 },
  6: {
    task: 'price',
    a: { n: -5, d: 1 },
    u: { n: 4, d: 1 },
    v: { n: 80, d: 1 },
    zeros: [
      { n: 0, d: 1 },
      { n: 8, d: 1 },
    ],
    size: 40,
    k: 5,
    want: 'place',
  },
}

export const fnQuadFormsGenerator = defineGenerator({
  id: 'fn.quad.forms.basic',
  skill: 'fn.quad.forms',
  levels: LEVELS,
  candidate: (level, rng): FnQuadFormsData => generateStage(level.stage, rng),
  fallback: (level) => FALLBACK[level.stage],
  attempts: 100,
  check: (d, level) => fits(d, level),
  answer(d) {
    const value = answerOf(d)
    switch (value.kind) {
      case 'expression':
        return d.task === 'to-factored'
          ? { kind: 'expression', value: value.value, factored: true }
          : { kind: 'expression', value: value.value, collected: true }
      case 'compound':
        return {
          kind: 'compound',
          parts: value.values.map((n, i) => ({ value: n, unit: UNITS[i]! })),
        }
      case 'choice':
        return { kind: 'choice', count: 3, correct: value.index }
      default:
        return { kind: 'number', value: d.want === 'place' ? d.u : d.v }
    }
  },
  bugs: formsBugs,
  render(d, t) {
    const f = givenEq(d)
    const before = `${t.math(fx)} =`
    switch (d.task) {
      case 'vertex-to-normal':
      case 'factored-to-normal':
        return {
          ...t.say(`${K}.prompt.to-normal`, { f }),
          input: { kind: 'expression', variables: ['x'], before },
        }
      case 'to-vertex':
        return {
          ...t.say(`${K}.prompt.to-vertex`, { f, form: vertexTemplate() }),
          input: { kind: 'compound', signed: true, units: [...UNITS] },
        }
      case 'to-factored':
        return {
          ...t.say(`${K}.prompt.to-factored`, { f }),
          input: { kind: 'expression', variables: ['x'], before },
        }
      case 'from-vertex': {
        const p = q(d.p ?? 0)
        const yp = R.add(R.mul(d.a, R.mul(R.sub(p, d.u), R.sub(p, d.u))), d.v)
        return {
          ...t.say(`${K}.prompt.from-vertex`, { su: d.u, sv: d.v, px: p, py: yp }),
          input: { kind: 'expression', variables: ['x'], before },
        }
      }
      case 'from-zeros': {
        const { c } = coeffs(d.a, d.u, d.v)
        return {
          ...t.say(`${K}.prompt.from-zeros`, { z1: d.zeros![0], z2: d.zeros![1], c }),
          input: { kind: 'expression', variables: ['x'], before },
        }
      }
      case 'which-form': {
        const { b, c } = coeffs(d.a, d.u, d.v)
        const forms = [
          normalExpr(d.a, b, c),
          vertexExpr(d.a, d.u, d.v),
          factoredExpr(d.a, d.zeros![0], d.zeros![1]),
        ]
        return {
          ...t.say(`${K}.prompt.which`, { shows: d.shows ?? 'vertex' }),
          input: { kind: 'choice', options: forms.map((e) => t.math(fEq(e))) },
        }
      }
      case 'fence':
        return {
          ...t.say(`${K}.prompt.fence`, {
            size: d.size ?? 0,
            eq: contextEq(d),
            want: d.want ?? 'place',
          }),
          input: {
            kind: 'number',
            unit: { text: d.want === 'place' ? 'm' : 'm²' },
            before: d.want === 'place' ? `${t.math(x)} =` : undefined,
          },
        }
      case 'price':
        return {
          ...t.say(`${K}.prompt.price`, {
            size: d.size ?? 0,
            k: d.k ?? 1,
            eq: contextEq(d),
            want: d.want ?? 'place',
          }),
          input: moneyInput(t, 'digits'),
        }
    }
  },
  explain: explainForms,
  hints(d, t) {
    switch (d.task) {
      case 'vertex-to-normal':
        return [t.say(`${K}.hint.binomial`), t.say(`${K}.hint.times-a`)]
      case 'factored-to-normal':
        return [t.say(`${K}.hint.brackets`), t.say(`${K}.hint.times-a`)]
      case 'to-vertex':
        return [t.say(`${K}.hint.vertex`), t.say(`${K}.hint.same-a`)]
      case 'to-factored':
        return [t.say(`${K}.hint.zeros`), t.say(`${K}.hint.same-a`)]
      case 'from-vertex':
        return [t.say(`${K}.hint.ansatz-vertex`), t.say(`${K}.hint.find-a`)]
      case 'from-zeros':
        return [t.say(`${K}.hint.ansatz-zeros`), t.say(`${K}.hint.find-a`)]
      case 'which-form':
        return [t.say(`${K}.hint.which`), t.say(`${K}.hint.which-detail`)]
      case 'fence':
      case 'price':
        return [t.say(`${K}.hint.context`), t.say(`${K}.hint.context-middle`)]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case FORMS_TAG.aNotDistributed:
        return t.say(`${K}.feedback.a-not-distributed`, { a: E.num(d.a) })
      case FORMS_TAG.middleTermLost:
        return t.say(`${K}.feedback.middle-term-lost`, { eq: binomialEq(d.u) })
      case FORMS_TAG.factoredADropped:
        return t.say(`${K}.feedback.factored-a-dropped`, { a: E.num(d.a) })
      case FORMS_TAG.vertexSign:
        return t.say(`${K}.feedback.vertex-sign`, { u: d.u })
      case VERTEX_TAG.completion:
        return t.say(`${K}.feedback.completion-not-times-a`, { a: E.num(d.a) })
      case VERTEX_TAG.yIsC:
        return t.say(`${K}.feedback.y-is-c`)
      case ZEROS_TAG.signsKept:
        return t.say(`${K}.feedback.signs-kept`)
      default:
        return undefined
    }
  },
})

/** a(x − u)² + v with letters. */
function vertexTemplate(): Expr {
  return E.add(E.mul(E.v('a'), E.pow(E.group(E.add(x, E.neg(E.v('u')))), 2)), E.v('v'))
}
