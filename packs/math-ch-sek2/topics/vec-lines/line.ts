/**
 * vec.line.basic (theory.md section 7): level 1 the point of g for a given t (t not 0 or 1);
 * level 2 "is P on g?" (one t must fit all three components, the no-case a near miss in a
 * component after the first); level 3 the direction vector AB from two points, or a point of
 * the line through A and B; level 4 the intersection with a coordinate plane (t whole);
 * level 5 "which t gives this point?", also as a drone's flight path.
 */
import { E, rat, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  type BugDef,
  type LevelDef,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  add3,
  arrow,
  AXES,
  columnLatex,
  componentEq,
  COORDS,
  inRange3,
  isZero3,
  lineSaid,
  nonzero,
  numE,
  pointAtLatex,
  pointOnLineSteps,
  pointSaid,
  randPoint,
  randVec,
  scale3,
  sub3,
  valueE,
  vecLatex,
  vecSaid,
  vectorAnswer,
  vectorValue,
  VECTOR_INPUT,
  withMath,
  zeros3,
  type Axis,
  type V3,
} from './common.ts'

export type VecLineData =
  /** The point of g: A + t·v for the given t. */
  | { readonly form: 'point-at'; readonly a: V3; readonly v: V3; readonly t: number }
  /** Is P on g? `on`: P = A + t·v; otherwise one component after the first misses by 1 or 2. */
  | {
      readonly form: 'on-line'
      readonly a: V3
      readonly v: V3
      readonly p: V3
      readonly on: boolean
    }
  /** The line through A and B: the vector AB (t undefined) or the point A + t·AB. */
  | { readonly form: 'two-points'; readonly a: V3; readonly b: V3; readonly t?: number }
  /** The intersection of g with the coordinate plane where coordinate k is 0. */
  | { readonly form: 'trace'; readonly a: V3; readonly v: V3; readonly k: Axis }
  /** Which t gives the point A + t·v? `drone`: as a flight path in seconds. */
  | {
      readonly form: 't-at'
      readonly a: V3
      readonly v: V3
      readonly t: number
      readonly drone: boolean
    }

type Stage = 1 | 2 | 3 | 4 | 5

interface LineLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly LineLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Punkt für ein t',
      'Point pour un t donné',
      'Punto per un t dato',
      'The point for a given t',
      'Punct per in t dà',
    ),
  },
  {
    b: -0.6,
    stage: 2,
    names: localized(
      'Liegt P auf g?',
      'P est-il sur g ?',
      'P sta su g?',
      'Is P on g?',
      'È P sin g?',
    ),
  },
  {
    b: 0,
    stage: 3,
    names: localized(
      'Gerade durch zwei Punkte',
      'Droite par deux points',
      'Retta per due punti',
      'Line through two points',
      'Lingia tras dus puncts',
    ),
  },
  {
    b: 0.6,
    stage: 4,
    names: localized(
      'Schnitt mit einer Koordinatenebene',
      'Intersection avec un plan de coordonnées',
      'Intersezione con un piano coordinato',
      'Meeting a coordinate plane',
      'Cruschada cun in plaun da coordinatas',
    ),
  },
  {
    b: 1.2,
    stage: 5,
    names: localized('Welches t?', 'Quel t ?', 'Quale t?', 'Which t?', 'Tge t?'),
  },
]

export const LINE_TAG = {
  sum: 'vec.line.through-two-sum',
  firstOnly: 'vec.line.t-first-only',
  planeSign: 'vec.line.plane-sign',
} as const

const K = 'vec.line'
const PLANES = ['yz', 'xz', 'xy'] as const

// Generating -------------------------------------------------------------------------------

function stage1(rng: Rng): VecLineData {
  return {
    form: 'point-at',
    a: randPoint(rng, -5, 8),
    v: randVec(rng, -4, 4),
    t: rng.pick([-2, -1, 2, 3, 4]),
  }
}

function stage2(rng: Rng): VecLineData {
  const a = randPoint(rng, -5, 8)
  const v = randVec(rng, -4, 4)
  const p = add3(a, scale3(rng.pick([-2, -1, 2, 3]), v))
  if (rng.chance(0.5)) return { form: 'on-line', a, v, p, on: true }
  const first = AXES.find((i) => v[i] !== 0)!
  const j = rng.pick(AXES.filter((i) => i > first))
  const missed = [...p] as [number, number, number]
  missed[j] += nonzero(rng, 2)
  return { form: 'on-line', a, v, p: missed, on: false }
}

function stage3(rng: Rng): VecLineData {
  const a = randPoint(rng, -6, 9)
  let b = randPoint(rng, -6, 9)
  while (isZero3(sub3(b, a))) b = randPoint(rng, -6, 9)
  return rng.chance(0.6)
    ? { form: 'two-points', a, b }
    : { form: 'two-points', a, b, t: rng.pick([-1, 2, 3]) }
}

function stage4(rng: Rng): VecLineData {
  const k = rng.pick(AXES)
  const t0 = nonzero(rng, 3)
  const v = [...randVec(rng, -4, 4)] as [number, number, number]
  v[k] = nonzero(rng, 3)
  const a = [...randPoint(rng, -5, 8)] as [number, number, number]
  a[k] = -t0 * v[k]
  return { form: 'trace', a, v, k }
}

function stage5(rng: Rng): VecLineData {
  const drone = rng.chance(0.4)
  const v = randVec(rng, -4, 4, 0)
  if (drone) {
    const a: V3 = [rng.int(0, 20), rng.int(0, 20), rng.int(2, 10)]
    const flight: V3 = [v[0], v[1], Math.abs(v[2])]
    return { form: 't-at', a, v: flight, t: rng.int(2, 6), drone }
  }
  return { form: 't-at', a: randPoint(rng, -5, 8), v, t: rng.pick([-3, -2, -1, 2, 3, 4]), drone }
}

const GENERATE: Record<Stage, (rng: Rng) => VecLineData> = {
  1: stage1,
  2: stage2,
  3: stage3,
  4: stage4,
  5: stage5,
}

const FORMS: Record<Stage, VecLineData['form']> = {
  1: 'point-at',
  2: 'on-line',
  3: 'two-points',
  4: 'trace',
  5: 't-at',
}

function fits(d: VecLineData, level: LineLevel): string[] {
  const problems: string[] = []
  if (d.form !== FORMS[level.stage]) problems.push(`form ${d.form} at this level`)
  switch (d.form) {
    case 'point-at':
      if (d.t === 0 || d.t === 1) problems.push('t not 0 or 1')
      if (isZero3(d.v) || zeros3(d.v) > 1) problems.push('v with at most one zero')
      break
    case 'on-line': {
      const r = onLine(d)
      if (r !== d.on) problems.push('on matches the point')
      break
    }
    case 'two-points':
      if (isZero3(sub3(d.b, d.a))) problems.push('A ≠ B')
      if (!inRange3(d.a, -6, 9) || !inRange3(d.b, -6, 9)) problems.push('points in −6…9')
      if (d.t === 0 || d.t === 1) problems.push('t not 0 or 1')
      break
    case 'trace': {
      if (d.v[d.k] === 0) problems.push('v_k ≠ 0')
      const t = traceT(d)
      if (!Number.isInteger(t) || t === 0) problems.push('t whole, not 0')
      break
    }
    case 't-at':
      if (zeros3(d.v) > 0) problems.push('v without a zero component')
      if (d.t === 0 || d.t === 1) problems.push('t not 0 or 1')
      if (d.drone && d.t < 0) problems.push('a positive time')
      break
  }
  return problems
}

// The mathematics --------------------------------------------------------------------------

const pointAt = (a: V3, v: V3, t: number): V3 => add3(a, scale3(t, v))

function onLine(d: Extract<VecLineData, { form: 'on-line' }>): boolean {
  let t: number | undefined
  for (const i of AXES) {
    if (d.v[i] === 0) {
      if (d.a[i] !== d.p[i]) return false
      continue
    }
    const ti = (d.p[i] - d.a[i]) / d.v[i]
    if (t !== undefined && Math.abs(t - ti) > 1e-9) return false
    t ??= ti
  }
  return true
}

const traceT = (d: Extract<VecLineData, { form: 'trace' }>): number => -d.a[d.k] / d.v[d.k]

const tAtPoint = (d: Extract<VecLineData, { form: 't-at' }>): V3 => pointAt(d.a, d.v, d.t)

function answerVector(d: VecLineData): V3 | undefined {
  switch (d.form) {
    case 'point-at':
      return pointAt(d.a, d.v, d.t)
    case 'two-points':
      return d.t === undefined ? sub3(d.b, d.a) : pointAt(d.a, sub3(d.b, d.a), d.t)
    case 'trace':
      return pointAt(d.a, d.v, traceT(d))
    default:
      return undefined
  }
}

function lineBugs(d: VecLineData): BugDef[] {
  const correct = answerVector(d)
  switch (d.form) {
    case 'point-at': {
      const once: V3 = [d.a[0] + d.t * d.v[0], d.a[1] + d.v[1], d.a[2] + d.v[2]]
      return distinctBugs(vectorValue(correct!), [
        { tag: LINE_TAG.firstOnly, answer: vectorValue(once) },
      ])
    }
    case 'two-points': {
      const sum = add3(d.a, d.b)
      const wrong = d.t === undefined ? sum : pointAt(d.a, sum, d.t)
      return distinctBugs(vectorValue(correct!), [
        { tag: LINE_TAG.sum, answer: vectorValue(wrong) },
      ])
    }
    case 'trace':
      return distinctBugs(vectorValue(correct!), [
        { tag: LINE_TAG.planeSign, answer: vectorValue(pointAt(d.a, d.v, -traceT(d))) },
      ])
    default:
      return []
  }
}

// Writing ----------------------------------------------------------------------------------

const g = (t: Toolkit, d: { a: V3; v: V3 }) => lineSaid(t, 'g', d.a, d.v, 't')

function explainLine(d: VecLineData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'point-at': {
      const p = pointAt(d.a, d.v, d.t)
      return [
        withMath(t.say(`${K}.step.insert`, { t: d.t }), pointAtLatex(t, d.a, d.v, d.t)),
        t.say(`${K}.step.point`, { p: pointSaid(t, 'P', p) }),
      ]
    }
    case 'on-line': {
      const { steps, fits: on } = pointOnLineSteps(t, d.a, d.v, d.p, 't')
      return [t.say(`${K}.step.set-equal`), ...steps, t.say(`${K}.step.on`, { on: String(on) })]
    }
    case 'two-points': {
      const ab = sub3(d.b, d.a)
      const diffs = AXES.map((i) => E.add(numE(d.b[i]), E.neg(valueE(d.a[i])))) as [
        Expr,
        Expr,
        Expr,
      ]
      const diffMath = `${arrow('A', 'B')} = ${vecLatex(t, d.b)} - ${vecLatex(t, d.a)} = ${columnLatex(
        t,
        diffs,
      )} = ${vecLatex(t, ab)}`
      const steps: Step[] = [withMath(t.say(`${K}.step.direction`), diffMath)]
      if (d.t === undefined) {
        steps.push(t.say(`${K}.step.vector`, { v: vecSaid(t, ab, arrow('A', 'B')) }))
        return steps
      }
      steps.push(t.say(`${K}.step.line-ab`, { g: lineSaid(t, 'g', d.a, ab, 't') }))
      steps.push(withMath(t.say(`${K}.step.insert`, { t: d.t }), pointAtLatex(t, d.a, ab, d.t)))
      steps.push(t.say(`${K}.step.point`, { p: pointSaid(t, 'P', pointAt(d.a, ab, d.t)) }))
      return steps
    }
    case 'trace': {
      const tt = traceT(d)
      return [
        t.say(`${K}.step.trace-zero`, { plane: PLANES[d.k], c: COORDS[d.k] }),
        t.say(`${K}.step.trace-solve`, {
          eq: componentEq(d.a[d.k], d.v[d.k], 't', 0),
          sol: E.eq(E.v('t'), numE(tt)),
        }),
        withMath(t.say(`${K}.step.insert`, { t: tt }), pointAtLatex(t, d.a, d.v, tt)),
        t.say(`${K}.step.point`, { p: pointSaid(t, 'S', pointAt(d.a, d.v, tt)) }),
      ]
    }
    case 't-at': {
      const { steps } = pointOnLineSteps(t, d.a, d.v, tAtPoint(d), 't')
      return [t.say(`${K}.step.set-equal`), ...steps, t.say(`${K}.step.which-t`, { t: d.t })]
    }
  }
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], VecLineData>> = {
  1: { form: 'point-at', a: [-3, 6, 2], v: [-2, 0, -1], t: -1 },
  2: { form: 'on-line', a: [-1, 0, -2], v: [3, 3, 2], p: [5, 6, 2], on: true },
  3: { form: 'two-points', a: [2, -3, 6], b: [-2, 3, 9] },
  4: { form: 'trace', a: [1, 4, 8], v: [4, -2, -4], k: 1 },
  5: { form: 't-at', a: [1, 4, 6], v: [3, -3, -3], t: 3, drone: false },
}

export const vecLineGenerator = defineGenerator({
  id: 'vec.line.basic',
  skill: 'vec.line',
  levels: LEVELS,
  candidate: (level, rng): VecLineData => GENERATE[level.stage](rng),
  fallback: (level) => FALLBACK[level.stage],
  attempts: 100,
  check: (d, level) => fits(d, level),
  answer(d) {
    if (d.form === 'on-line') return { kind: 'choice', count: 2, correct: d.on ? 0 : 1 }
    if (d.form === 't-at') return { kind: 'number', value: rat(d.t) }
    return vectorAnswer(answerVector(d)!)
  },
  bugs: lineBugs,
  render(d, t) {
    switch (d.form) {
      case 'point-at':
        return {
          ...t.say(`${K}.prompt.point-at`, { g: g(t, d), t: d.t }),
          input: VECTOR_INPUT,
        }
      case 'on-line':
        return {
          ...t.say(`${K}.prompt.on-line`, { g: g(t, d), p: pointSaid(t, 'P', d.p) }),
          input: {
            kind: 'choice',
            options: [t.msg(`${K}.option.on`), t.msg(`${K}.option.off`)],
          },
        }
      case 'two-points': {
        const a = pointSaid(t, 'A', d.a)
        const b = pointSaid(t, 'B', d.b)
        return d.t === undefined
          ? {
              ...t.say(`${K}.prompt.direction`, {
                a,
                b,
                ab: { text: `$${arrow('A', 'B')}$`, spoken: 'AB' },
              }),
              input: VECTOR_INPUT,
            }
          : { ...t.say(`${K}.prompt.two-points`, { a, b, t: d.t }), input: VECTOR_INPUT }
      }
      case 'trace':
        return {
          ...t.say(`${K}.prompt.trace`, { g: g(t, d), plane: PLANES[d.k] }),
          input: VECTOR_INPUT,
        }
      case 't-at':
        return d.drone
          ? {
              ...t.say(`${K}.prompt.drone`, { g: g(t, d), p: pointSaid(t, 'P', tAtPoint(d)) }),
              input: { kind: 'number', keypad: 'digits', unit: { text: 's' } },
            }
          : {
              ...t.say(`${K}.prompt.t-at`, { g: g(t, d), p: pointSaid(t, 'P', tAtPoint(d)) }),
              input: { kind: 'number', keypad: 'signed', before: `${t.math(E.v('t'))} =` },
            }
    }
  },
  explain: explainLine,
  hints(d, t) {
    switch (d.form) {
      case 'point-at':
        return [t.say(`${K}.hint.walk`), t.say(`${K}.hint.insert`, { t: valueE(d.t) })]
      case 'on-line':
      case 't-at':
        return [t.say(`${K}.hint.set-equal`), t.say(`${K}.hint.one-t`)]
      case 'two-points':
        return [t.say(`${K}.hint.direction`), t.say(`${K}.hint.end-minus-start`)]
      case 'trace':
        return [
          t.say(`${K}.hint.trace`, { plane: PLANES[d.k], c: COORDS[d.k] }),
          t.say(`${K}.hint.trace-solve`, { eq: componentEq(d.a[d.k], d.v[d.k], 't', 0) }),
        ]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case LINE_TAG.firstOnly:
        return t.say(`${K}.feedback.first-only`)
      case LINE_TAG.sum:
        return t.say(`${K}.feedback.sum`)
      case LINE_TAG.planeSign:
        if (d.form !== 'trace') return undefined
        return t.say(`${K}.feedback.plane-sign`, {
          eq: componentEq(d.a[d.k], d.v[d.k], 't', 0),
          sol: E.eq(E.v('t'), numE(traceT(d))),
        })
      default:
        return undefined
    }
  },
})

/** For lessons: a fixed instance, A(1|2|4), v = (2|−1|2), t = 3. */
export const LINE_EXAMPLE: VecLineData = { form: 'point-at', a: [1, 2, 4], v: [2, -1, 2], t: 3 }

/** The points of g for t = 0 … 3 as a table (lesson B: a line as equal steps). */
export function stepTable(a: V3, v: V3) {
  return {
    type: 'table',
    rows: [
      ['t', 0, 1, 2, 3],
      ['x', ...[0, 1, 2, 3].map((k) => a[0] + k * v[0])],
      ['y', ...[0, 1, 2, 3].map((k) => a[1] + k * v[1])],
      ['z', ...[0, 1, 2, 3].map((k) => a[2] + k * v[2])],
    ],
    firstColumnHeader: true,
  } as const
}
