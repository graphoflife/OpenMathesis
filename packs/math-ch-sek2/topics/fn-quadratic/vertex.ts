/**
 * fn.quad.vertex (theory.md sections 5 and 7): the vertex S(u|v) of a parabola.
 * Level 1 reads it from the vertex form (or the shape from a), level 2 takes
 * the normal form with a = 1 and even b (u = −b/2, v = f(u)), level 3 a ≠ 1
 * (the point, or the extreme value with minimum or maximum), level 4 a = ±1
 * with odd b (u in halves, v in quarters), level 5 the factored form (u is the
 * midpoint of the zeros) or a value table (the axis of symmetry).
 */
import { E, R, rat, UP, type AnswerValue, type Rng } from '@openmathesis/core'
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
import {
  bracketOf,
  coeffs,
  factoredExpr,
  fEq,
  nonzero,
  normalExpr,
  normalPoly,
  toNumber,
  uFormula,
  valueAt,
  vertexExpr,
  vFormula,
  x,
  type Q,
} from './quad.ts'

export type VertexGiven = 'vertex' | 'normal' | 'factored' | 'table'
export type VertexAsk = 'point' | 'shape' | 'extreme' | 'axis'

export interface FnQuadVertexData {
  readonly given: VertexGiven
  readonly ask: VertexAsk
  readonly a: Q
  readonly u: Q
  readonly v: Q
  /** Factored form: the zeros, smaller first. */
  readonly zeros?: readonly [Q, Q]
  /** Table: the x values shown (consecutive integers). */
  readonly xs?: readonly number[]
}

type Stage = 1 | 2 | 3 | 4 | 5

interface VertexLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly VertexLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Aus der Scheitelpunktform',
      'Depuis la forme canonique',
      'Dalla forma canonica',
      'From the vertex form',
      'Ord la furma da vertex',
    ),
  },
  {
    b: -0.5,
    stage: 2,
    names: localized(
      'Normalform mit a = 1',
      'Forme développée avec a = 1',
      'Forma generale con a = 1',
      'Standard form with a = 1',
      'Furma normala cun a = 1',
    ),
  },
  {
    b: 0.2,
    stage: 3,
    names: localized(
      'Normalform mit a ≠ 1',
      'Forme développée avec a ≠ 1',
      'Forma generale con a ≠ 1',
      'Standard form with a ≠ 1',
      'Furma normala cun a ≠ 1',
    ),
  },
  {
    b: 0.8,
    stage: 4,
    names: localized(
      'Scheitel mit Dezimalzahlen',
      'Sommet avec nombres décimaux',
      'Vertice con numeri decimali',
      'Vertex with decimals',
      'Vertex cun dumbers decimals',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Aus Nullstellen und Symmetrie',
      'Depuis les zéros et la symétrie',
      'Dagli zeri e dalla simmetria',
      'From zeros and symmetry',
      'Ord puncts zero e simetria',
    ),
  },
]

export const VERTEX_TAG = {
  signOfU: 'fn.quad.vertex.sign-of-u',
  minusBForgotten: 'fn.quad.vertex.minus-b-forgotten',
  aIgnored: 'fn.quad.vertex.a-ignored',
  yIsC: 'fn.quad.vertex.y-is-c',
  completion: 'fn.quad.vertex.completion-not-times-a',
} as const

const K = 'fn.quad.vertex'

// Generating -----------------------------------------------------------------------------

const q = (n: number, d = 1): Q => rat(n, d)

function stage1(rng: Rng): FnQuadVertexData {
  const shape = rng.chance(0.3)
  const a = shape
    ? rng.pick([q(2), q(-2), q(1, 2), q(-1, 2)])
    : rng.pick([q(1), q(-1), q(2), q(-2), q(1, 2), q(-1, 2)])
  const u = nonzero(rng, 9)
  let v = nonzero(rng, 9)
  if (v === u) v = -v
  return { given: 'vertex', ask: shape ? 'shape' : 'point', a, u: q(u), v: q(v) }
}

function stage2(rng: Rng): FnQuadVertexData {
  const u = nonzero(rng, 6)
  // |c| ≤ 30 with c = u² + v; v ≠ 0 and v ≠ u.
  let v = rng.int(-30, 30) - u * u
  if (v === 0 || v === u) v = -u * u - 3
  return { given: 'normal', ask: 'point', a: q(1), u: q(u), v: q(v) }
}

function stage3(rng: Rng): FnQuadVertexData {
  const a = rng.pick([q(2), q(-2), q(3), q(-3), q(1, 2), q(-1, 2)])
  // a = ±1/2 needs an even u so that b and c stay whole.
  const u = a.d === 2 ? 2 * nonzero(rng, 2) : nonzero(rng, 5)
  let v = nonzero(rng, 9)
  if (v === u) v = -v
  return {
    given: 'normal',
    ask: rng.chance(0.35) ? 'extreme' : 'point',
    a,
    u: q(u),
    v: q(v),
  }
}

function stage4(rng: Rng): FnQuadVertexData {
  const a = rng.pick([q(1), q(-1)])
  const b = (2 * rng.int(0, 4) + 1) * (rng.chance(0.5) ? -1 : 1)
  const c = rng.int(-9, 9)
  const u = R.div(q(-b), R.mul(q(2), a))
  const v = R.sub(q(c), R.mul(a, R.mul(u, u)))
  return { given: 'normal', ask: 'point', a, u, v }
}

function stage5(rng: Rng): FnQuadVertexData {
  if (rng.chance(0.6)) {
    const a = rng.pick([q(1), q(-1), q(2), q(-2), q(1, 2)])
    const z1 = rng.int(-8, 7)
    const z2 = rng.int(z1 + 1, 8)
    const u = q(z1 + z2, 2)
    const half = q(z2 - z1, 2)
    const v = R.neg(R.mul(a, R.mul(half, half)))
    return { given: 'factored', ask: 'point', a, u, v, zeros: [q(z1), q(z2)] }
  }
  const a = rng.pick([q(1), q(-1), q(2), q(-2)])
  if (rng.chance(0.5)) {
    // u halfway between two integers m and m + 1; f(m) = w is whole.
    const m = rng.int(-3, 5)
    const w = rng.int(-6, 6)
    const u = q(2 * m + 1, 2)
    const v = R.sub(q(w), R.div(a, q(4)))
    const start = m - rng.int(1, 3)
    return { given: 'table', ask: 'axis', a, u, v, xs: range(start, 6) }
  }
  const u = rng.int(-3, 5)
  const v = rng.int(-6, 6)
  const start = u - rng.int(1, 3)
  return { given: 'table', ask: 'axis', a, u: q(u), v: q(v), xs: range(start, 5) }
}

const range = (start: number, n: number) => Array.from({ length: n }, (_, i) => start + i)

const GENERATE: Record<Stage, (rng: Rng) => FnQuadVertexData> = {
  1: stage1,
  2: stage2,
  3: stage3,
  4: stage4,
  5: stage5,
}

function fits(d: FnQuadVertexData, level: VertexLevel): string[] {
  const problems: string[] = []
  const { b, c } = coeffs(d.a, d.u, d.v)
  const expected: Record<Stage, VertexGiven[]> = {
    1: ['vertex'],
    2: ['normal'],
    3: ['normal'],
    4: ['normal'],
    5: ['factored', 'table'],
  }
  if (!expected[level.stage].includes(d.given)) problems.push(`given ${d.given} at this level`)
  if (d.given !== 'table' && R.sign(d.u) === 0) problems.push('u not 0')
  if (level.stage <= 2 && (R.sign(d.v) === 0 || R.eq(d.u, d.v))) problems.push('v not 0 and u ≠ v')
  if (level.stage <= 3 && (d.u.d !== 1 || d.v.d !== 1)) problems.push('an integer vertex')
  if (level.stage >= 2 && level.stage <= 4 && (b.d !== 1 || c.d !== 1))
    problems.push('integer coefficients')
  if (level.stage === 2 && (!R.eq(d.a, q(1)) || Math.abs(toNumber(c)) > 30))
    problems.push('a = 1 and |c| ≤ 30')
  if (level.stage === 3 && (R.eq(R.abs(d.a), q(1)) || Math.abs(toNumber(d.u)) > 5))
    problems.push('a ≠ ±1 and |u| ≤ 5')
  if (level.stage === 4 && d.u.d !== 2) problems.push('u in halves')
  if (d.ask === 'shape' && R.eq(R.abs(d.a), q(1))) problems.push('shape needs |a| ≠ 1')
  if (d.given === 'table') {
    const xs = d.xs ?? []
    const ys = xs.map((xv) => valueAt(d.a, d.u, d.v, q(xv)))
    if (ys.some((y) => y.d !== 1)) problems.push('whole values in the table')
    const pair = xs.some((p) => xs.includes(2 * toNumber(d.u) - p) && p !== toNumber(d.u))
    if (!pair) problems.push('a symmetric pair in the table')
  }
  if (d.given === 'factored' && d.zeros && R.sign(R.add(d.zeros[0], d.zeros[1])) === 0)
    problems.push('zeros not opposite')
  return problems
}

// Answers and bugs -----------------------------------------------------------------------

const point = (px: Q, py: Q): AnswerValue => ({ kind: 'point', x: toNumber(px), y: toNumber(py) })

/** The four shapes: up/down, narrower/wider than the standard parabola. */
const SHAPES = [
  ['up', 'narrow'],
  ['up', 'wide'],
  ['down', 'narrow'],
  ['down', 'wide'],
] as const

const shapeIndex = (a: Q) => {
  const up = R.sign(a) > 0
  const narrow = R.compare(R.abs(a), q(1)) > 0
  return (up ? 0 : 2) + (narrow ? 0 : 1)
}

/** Extreme options: [minimum v, maximum v, minimum c, maximum c]. */
const extremeIndex = (a: Q) => (R.sign(a) > 0 ? 0 : 1)

function answerOf(d: FnQuadVertexData): AnswerValue {
  switch (d.ask) {
    case 'point':
      return point(d.u, d.v)
    case 'shape':
      return { kind: 'choice', index: shapeIndex(d.a) }
    case 'extreme':
      return { kind: 'choice', index: extremeIndex(d.a) }
    case 'axis':
      return numberValue(d.u)
  }
}

function vertexBugs(d: FnQuadVertexData): BugDef[] {
  const { b, c } = coeffs(d.a, d.u, d.v)
  const f = (at: Q) => UP.at(normalPoly(d.a, b, c), at)
  const correct = answerOf(d)
  if (d.ask === 'extreme') {
    return distinctBugs(correct, [
      { tag: VERTEX_TAG.yIsC, answer: { kind: 'choice', index: extremeIndex(d.a) + 2 } },
    ])
  }
  if (d.ask !== 'point') return []
  const bugs: (BugDef | undefined)[] = []
  if (d.given === 'vertex') {
    bugs.push({ tag: VERTEX_TAG.signOfU, answer: point(R.neg(d.u), d.v) })
  }
  if (d.given === 'normal') {
    const wrongU = R.neg(d.u)
    bugs.push({ tag: VERTEX_TAG.minusBForgotten, answer: point(wrongU, f(wrongU)) })
    if (!R.eq(d.a, q(1))) {
      const half = R.div(R.neg(b), q(2))
      bugs.push({ tag: VERTEX_TAG.aIgnored, answer: point(half, f(half)) })
    }
  }
  if (d.given === 'normal' || d.given === 'factored') {
    bugs.push({ tag: VERTEX_TAG.yIsC, answer: point(d.u, c) })
  }
  if (d.given === 'normal' && !R.eq(R.abs(d.a), q(1))) {
    bugs.push({ tag: VERTEX_TAG.completion, answer: point(d.u, R.sub(c, R.mul(d.u, d.u))) })
  }
  return distinctBugs(correct, bugs)
}

// Writing --------------------------------------------------------------------------------

function givenExpr(d: FnQuadVertexData) {
  const { b, c } = coeffs(d.a, d.u, d.v)
  if (d.given === 'vertex') return vertexExpr(d.a, d.u, d.v)
  if (d.given === 'factored' && d.zeros) return factoredExpr(d.a, d.zeros[0], d.zeros[1])
  return normalExpr(d.a, b, c)
}

function tableRows(d: FnQuadVertexData): (string | number)[][] {
  const xs = d.xs ?? []
  return [
    ['x', ...xs],
    ['f(x)', ...xs.map((xv) => toNumber(valueAt(d.a, d.u, d.v, q(xv))))],
  ]
}

/** The worked solution: way A for the vertex form, u = −b/(2a) and f(u) for the normal form. */
function explainVertex(d: FnQuadVertexData, t: Toolkit): Step[] {
  const { b, c } = coeffs(d.a, d.u, d.v)
  const steps: Step[] = []
  const pointSaid = () => t.say(`${K}.step.point`, { u: d.u, v: d.v })
  const opens = () =>
    t.say(`${K}.step.opens`, {
      a: E.num(d.a),
      sign: R.sign(d.a) > 0 ? 'pos' : 'neg',
    })
  switch (d.given) {
    case 'vertex': {
      steps.push(
        t.say(`${K}.step.bracket`, {
          bracket: E.eq(bracketOf(d.u), E.num(0)),
          at: E.eq(x, E.num(d.u)),
          v: d.v,
        }),
      )
      if (d.ask === 'shape') {
        steps.push(opens())
        steps.push(
          t.say(`${K}.step.width`, {
            a: E.num(R.abs(d.a)),
            width: R.compare(R.abs(d.a), q(1)) > 0 ? 'narrow' : 'wide',
          }),
        )
      } else steps.push(pointSaid())
      break
    }
    case 'normal': {
      steps.push({ ...t.say(`${K}.step.u`), math: uFormula(t, d.a, b, d.u) })
      steps.push({ ...t.say(`${K}.step.v`), math: vFormula(t, d.a, b, c, d.u) })
      if (d.ask === 'extreme') {
        steps.push(opens())
        steps.push(t.say(`${K}.step.extreme`, { kind: R.sign(d.a) > 0 ? 'min' : 'max', v: d.v }))
      } else steps.push(pointSaid())
      break
    }
    case 'factored': {
      const [z1, z2] = d.zeros ?? [d.u, d.u]
      steps.push(t.say(`${K}.step.zeros`, { a: z1, b: z2 }))
      steps.push({
        ...t.say(`${K}.step.midpoint`),
        math: t.latex(E.chain('=', E.v('u'), E.frac(E.add(E.num(z1), E.num(z2)), 2), E.num(d.u))),
      })
      steps.push({ ...t.say(`${K}.step.v`), math: vFormula(t, d.a, b, c, d.u) })
      steps.push(pointSaid())
      break
    }
    case 'table': {
      const xs = d.xs ?? []
      const u = toNumber(d.u)
      const p = xs.find((xv) => xv < u && xs.includes(2 * u - xv))!
      steps.push(
        t.say(`${K}.step.pair`, {
          p,
          q: 2 * u - p,
          y: valueAt(d.a, d.u, d.v, q(p)),
        }),
      )
      steps.push({
        ...t.say(`${K}.step.axis`),
        math: t.latex(
          E.chain('=', E.v('u'), E.frac(E.add(E.num(p), E.num(2 * u - p)), 2), E.num(d.u)),
        ),
      })
      steps.push(t.say(`${K}.step.axis-result`, { eq: E.eq(x, E.num(d.u)) }))
      break
    }
  }
  return steps
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], FnQuadVertexData>> = {
  1: { given: 'vertex', ask: 'point', a: { n: 1, d: 1 }, u: { n: 8, d: 1 }, v: { n: -2, d: 1 } },
  2: { given: 'normal', ask: 'point', a: { n: 1, d: 1 }, u: { n: 5, d: 1 }, v: { n: -21, d: 1 } },
  3: { given: 'normal', ask: 'point', a: { n: 3, d: 1 }, u: { n: -2, d: 1 }, v: { n: -5, d: 1 } },
  4: { given: 'normal', ask: 'point', a: { n: 1, d: 1 }, u: { n: -7, d: 2 }, v: { n: -45, d: 4 } },
  5: {
    given: 'factored',
    ask: 'point',
    a: { n: 1, d: 2 },
    u: { n: 5, d: 2 },
    v: { n: -81, d: 8 },
    zeros: [
      { n: -2, d: 1 },
      { n: 7, d: 1 },
    ],
  },
}

export const fnQuadVertexGenerator = defineGenerator({
  id: 'fn.quad.vertex.basic',
  skill: 'fn.quad.vertex',
  levels: LEVELS,
  candidate: (level, rng): FnQuadVertexData => GENERATE[level.stage](rng),
  fallback: (level) => FALLBACK[level.stage],
  attempts: 100,
  check: (d, level) => fits(d, level),
  answer(d) {
    const value = answerOf(d)
    if (value.kind === 'choice') return { kind: 'choice', count: 4, correct: value.index }
    if (value.kind === 'point') return { kind: 'point', x: value.x, y: value.y }
    return { kind: 'number', value: d.u }
  },
  bugs: vertexBugs,
  render(d, t) {
    const f = fEq(givenExpr(d))
    switch (d.ask) {
      case 'point':
        return { ...t.say(`${K}.prompt.point`, { f }), input: { kind: 'point' } }
      case 'shape':
        return {
          ...t.say(`${K}.prompt.shape`, { f }),
          input: {
            kind: 'choice',
            options: SHAPES.map(([dir, width]) => t.msg(`${K}.option.shape`, { dir, width })),
          },
        }
      case 'extreme': {
        const { c } = coeffs(d.a, d.u, d.v)
        const options = [d.v, d.v, c, c].map((value, i) =>
          t.msg(`${K}.option.extreme`, { kind: i % 2 === 0 ? 'min' : 'max', value }),
        )
        return { ...t.say(`${K}.prompt.extreme`, { f }), input: { kind: 'choice', options } }
      }
      case 'axis':
        return {
          ...t.say(`${K}.prompt.axis`),
          scenes: [{ type: 'table', rows: tableRows(d), firstColumnHeader: true }],
          input: { kind: 'number', keypad: 'signed', before: `${t.math(x)} =` },
        }
    }
  },
  explain: explainVertex,
  hints(d, t) {
    switch (d.given) {
      case 'vertex':
        return d.ask === 'shape'
          ? [t.say(`${K}.hint.sign`), t.say(`${K}.hint.width`)]
          : [t.say(`${K}.hint.bracket`), t.say(`${K}.hint.value`)]
      case 'normal':
        return [t.say(`${K}.hint.formula`), t.say(`${K}.hint.value`)]
      case 'factored':
        return [t.say(`${K}.hint.midpoint`), t.say(`${K}.hint.value`)]
      case 'table':
        return [t.say(`${K}.hint.table`), t.say(`${K}.hint.middle`)]
    }
  },
  feedback(tag, d, t) {
    const { c } = coeffs(d.a, d.u, d.v)
    switch (tag) {
      case VERTEX_TAG.signOfU:
        return t.say(`${K}.feedback.sign-of-u`, {
          bracket: E.eq(bracketOf(d.u), E.num(0)),
          at: E.eq(x, E.num(d.u)),
        })
      case VERTEX_TAG.minusBForgotten:
        return t.say(`${K}.feedback.minus-b-forgotten`)
      case VERTEX_TAG.aIgnored:
        return t.say(`${K}.feedback.a-ignored`, { a: E.num(d.a) })
      case VERTEX_TAG.yIsC:
        return t.say(`${K}.feedback.y-is-c`, { c, at: E.eq(x, E.num(0)) })
      case VERTEX_TAG.completion:
        return t.say(`${K}.feedback.completion-not-times-a`, { a: E.num(d.a) })
      default:
        return undefined
    }
  },
})
