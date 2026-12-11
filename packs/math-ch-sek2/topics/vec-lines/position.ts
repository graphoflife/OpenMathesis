/**
 * vec.line.position.basic (theory.md section 7): level 1 parallel directions (a choice, or the
 * factor k in w = k·v); level 2 identical or parallel (one point test); level 3 the
 * intersection point (two equations decide, the third checks); level 4 which of the four
 * cases (all four equally often); level 5 the intersection point when the first two
 * equations do not decide (their coefficients are proportional), so the third is needed.
 */
import { E, R, rat, type Equation, type Rational, type Rng } from '@openmathesis/core'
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
  AXES,
  cross3,
  dot3,
  inRange3,
  isZero3,
  KL,
  linearE,
  lineSaid,
  nonzero,
  numE,
  parallel3,
  pointAtLatex,
  pointOnLineSteps,
  pointSaid,
  randPoint,
  randVec,
  scale3,
  sub3,
  vecLatex,
  vecSaid,
  vectorAnswer,
  vectorValue,
  VECTOR_INPUT,
  withMath,
  type Axis,
  type V3,
} from './common.ts'

export type LineCase = 'intersect' | 'skew' | 'parallel' | 'identical'
/** The four cases in the order of the choice options. */
export const CASES: readonly LineCase[] = ['intersect', 'skew', 'parallel', 'identical']

export type VecLinePositionData =
  /** Are v and w parallel? `ask` 'k': w = k·v, find k. */
  | { readonly form: 'factor'; readonly v: V3; readonly w: V3; readonly ask: 'parallel' | 'k' }
  /** g: A + t·v, h: B + s·w; which case? */
  | {
      readonly form: 'case'
      readonly a: V3
      readonly v: V3
      readonly b: V3
      readonly w: V3
      readonly case: LineCase
    }
  /** g and h meet at A + t·v = B + s·w; `hard`: equations I and II do not decide. */
  | {
      readonly form: 'meet'
      readonly a: V3
      readonly v: V3
      readonly b: V3
      readonly w: V3
      readonly t: number
      readonly s: number
      readonly hard: boolean
    }

type Stage = 1 | 2 | 3 | 4 | 5

interface PositionLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly PositionLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Parallele Richtungen?',
      'Directions parallèles ?',
      'Direzioni parallele?',
      'Parallel directions?',
      'Direcziuns paralelas?',
    ),
  },
  {
    b: -0.6,
    stage: 2,
    names: localized(
      'Identisch oder parallel',
      'Confondues ou parallèles',
      'Coincidenti o parallele',
      'Identical or parallel',
      'Identicas u paralelas',
    ),
  },
  {
    b: 0,
    stage: 3,
    names: localized(
      'Schnittpunkt zweier Geraden',
      'Point d’intersection de deux droites',
      'Punto d’intersezione di due rette',
      'Where two lines meet',
      'Punct da cruschada da duas lingias',
    ),
  },
  {
    b: 0.6,
    stage: 4,
    names: localized(
      'Welcher der vier Fälle?',
      'Lequel des quatre cas ?',
      'Quale dei quattro casi?',
      'Which of the four cases?',
      'Tgenin dals quatter cas?',
    ),
  },
  {
    b: 1.2,
    stage: 5,
    names: localized(
      'Schnittpunkt mit der dritten Gleichung',
      'Intersection avec la troisième équation',
      'Intersezione con la terza equazione',
      'Meeting point with the third equation',
      'Cruschada cun la terza equaziun',
    ),
  },
]

export const POSITION_TAG = {
  parallelForSkew: 'vec.line.position.parallel-for-skew',
  parallelAsIdentical: 'vec.line.position.parallel-as-identical',
  wrongParameter: 'vec.line.position.wrong-parameter',
} as const

const K = 'vec.line.position'

// The mathematics --------------------------------------------------------------------------

/** The two equations i, j of A + t·v = B + s·w solved for t and s; undefined if they do not decide. */
function solvePair(
  a: V3,
  v: V3,
  b: V3,
  w: V3,
  i: Axis,
  j: Axis,
): { t: Rational; s: Rational } | undefined {
  // v_i t − w_i s = b_i − a_i
  const det = -v[i] * w[j] + w[i] * v[j]
  if (det === 0) return undefined
  const ri = b[i] - a[i]
  const rj = b[j] - a[j]
  return {
    t: rat(-ri * w[j] + w[i] * rj, det),
    s: rat(v[i] * rj - v[j] * ri, det),
  }
}

const PAIRS: readonly (readonly [Axis, Axis, Axis])[] = [
  [0, 1, 2],
  [0, 2, 1],
  [1, 2, 0],
]

/** The first pair of equations that decides, with the third. */
function decidingPair(a: V3, v: V3, b: V3, w: V3) {
  for (const [i, j, k] of PAIRS) {
    const sol = solvePair(a, v, b, w, i, j)
    if (sol) return { i, j, k, ...sol }
  }
  return undefined
}

/** The case of two lines, by the method of section 5. */
function caseOf(a: V3, v: V3, b: V3, w: V3): LineCase {
  if (parallel3(v, w)) return parallel3(v, sub3(b, a)) ? 'identical' : 'parallel'
  const p = decidingPair(a, v, b, w)!
  const lhs = R.add(rat(a[p.k]), R.mul(rat(v[p.k]), p.t))
  const rhs = R.add(rat(b[p.k]), R.mul(rat(w[p.k]), p.s))
  return R.eq(lhs, rhs) ? 'intersect' : 'skew'
}

/** w = k·v: k as a rational (v, w parallel, v ≠ 0). */
function factorOf(v: V3, w: V3): Rational {
  const i = AXES.find((c) => v[c] !== 0)!
  return rat(w[i], v[i])
}

const meetPoint = (d: { a: V3; v: V3; t: number }): V3 => add3(d.a, scale3(d.t, d.v))

// Generating -------------------------------------------------------------------------------

/** A pair of parallel directions: w = m·v or v = m·w. */
function parallelPair(rng: Rng): [V3, V3] {
  const u = randVec(rng, -4, 4)
  const m = rng.pick([-3, -2, -1, 2, 3])
  return rng.chance(0.5) ? [u, scale3(m, u)] : [scale3(m, u), u]
}

/** A small offset e with e not parallel to v (or not in the plane of v and w when w is given). */
function offset(rng: Rng, v: V3, w?: V3): V3 {
  for (;;) {
    const e = [0, 0, 0] as [number, number, number]
    e[rng.pick(AXES)] = nonzero(rng, 2)
    const ok = w ? dot3(cross3(v, w), e) !== 0 : !parallel3(v, e)
    if (ok) return e
  }
}

function factorItem(rng: Rng): VecLinePositionData {
  if (rng.chance(0.5)) {
    const v = randVec(rng, -4, 4)
    const m = rng.pick([-3, -2, -1, 2, 3])
    if (rng.chance(0.3) && v.every((c) => c % 2 === 0)) {
      return { form: 'factor', v, w: scale3(rng.pick([-1.5, -0.5, 0.5, 1.5]), v), ask: 'k' }
    }
    return { form: 'factor', v, w: scale3(m, v), ask: 'k' }
  }
  const [v, w] = parallelPair(rng)
  if (rng.chance(0.5)) return { form: 'factor', v, w, ask: 'parallel' }
  const near = [...w] as [number, number, number]
  near[rng.pick(AXES)] += nonzero(rng, 1)
  return { form: 'factor', v, w: near, ask: 'parallel' }
}

function caseItem(rng: Rng, which: LineCase): VecLinePositionData {
  const a = randPoint(rng, -4, 6)
  if (which === 'identical' || which === 'parallel') {
    const [v, w] = parallelPair(rng)
    let b = add3(a, scale3(nonzero(rng, 3), v))
    if (which === 'parallel') b = add3(b, offset(rng, v))
    return { form: 'case', a, v, b, w, case: which }
  }
  const { v, w, b } = meeting(rng, a, nonzero(rng, 3), nonzero(rng, 3), false)
  return {
    form: 'case',
    a,
    v,
    b: which === 'skew' ? add3(b, offset(rng, v, w)) : b,
    w,
    case: which,
  }
}

/** Directions and B so that g and h meet at A + t·v = B + s·w. */
function meeting(rng: Rng, a: V3, t: number, s: number, hard: boolean) {
  for (;;) {
    const v = randVec(rng, -4, 4)
    let w: V3
    if (hard) {
      // (w₁, w₂) a multiple of (v₁, v₂): equations I and II do not decide.
      const m = rng.pick([-2, -1, 2, 3])
      w = scale3(1, [m * v[0], m * v[1], rng.int(-4, 4)])
    } else w = randVec(rng, -4, 4)
    if (parallel3(v, w) || isZero3(w)) continue
    const b = sub3(add3(a, scale3(t, v)), scale3(s, w))
    if (inRange3(b, -15, 15)) return { v, w, b }
  }
}

function meetItem(rng: Rng, hard: boolean): VecLinePositionData {
  const a = randPoint(rng, -4, 6)
  const t = rng.int(-3, 4) || 2
  let s = rng.int(-3, 4) || -1
  if (s === t) s = t === 4 ? -2 : t + 1
  const { v, w, b } = meeting(rng, a, t, s, hard)
  return { form: 'meet', a, v, b, w, t, s, hard }
}

const GENERATE: Record<Stage, (rng: Rng) => VecLinePositionData> = {
  1: factorItem,
  2: (rng) => caseItem(rng, rng.chance(0.5) ? 'identical' : 'parallel'),
  3: (rng) => meetItem(rng, false),
  4: (rng) => caseItem(rng, rng.pick(CASES)),
  5: (rng) => meetItem(rng, true),
}

function fits(d: VecLinePositionData, level: PositionLevel): string[] {
  const problems: string[] = []
  const form =
    level.stage === 1 ? 'factor' : level.stage === 3 || level.stage === 5 ? 'meet' : 'case'
  if (d.form !== form) problems.push(`form ${d.form} at this level`)
  switch (d.form) {
    case 'factor':
      if (isZero3(d.v) || isZero3(d.w)) problems.push('directions not 0')
      if (d.ask === 'k' && !parallel3(d.v, d.w)) problems.push('w = k·v')
      if (d.ask === 'k' && R.eq(factorOf(d.v, d.w), rat(1))) problems.push('k ≠ 1')
      break
    case 'case':
      if (caseOf(d.a, d.v, d.b, d.w) !== d.case) problems.push('case matches the lines')
      if (level.stage === 2 && d.case !== 'identical' && d.case !== 'parallel')
        problems.push('identical or parallel')
      break
    case 'meet': {
      if (parallel3(d.v, d.w)) problems.push('directions not parallel')
      const p = meetPoint(d)
      const q = add3(d.b, scale3(d.s, d.w))
      if (!isZero3(sub3(p, q))) problems.push('the lines meet at t and s')
      if (d.t === d.s) problems.push('t ≠ s')
      const first = solvePair(d.a, d.v, d.b, d.w, 0, 1)
      if (d.hard !== (first === undefined)) problems.push('hard: equations I and II do not decide')
      if (d.hard !== (level.stage === 5)) problems.push('hard only at level 5')
      break
    }
  }
  return problems
}

// Bugs -------------------------------------------------------------------------------------

function positionBugs(d: VecLinePositionData): BugDef[] {
  switch (d.form) {
    case 'factor':
      return []
    case 'case': {
      const correct = { kind: 'choice', index: CASES.indexOf(d.case) } as const
      const choice = (c: LineCase) => ({ kind: 'choice', index: CASES.indexOf(c) }) as const
      if (d.case === 'skew')
        return distinctBugs(correct, [
          { tag: POSITION_TAG.parallelForSkew, answer: choice('parallel') },
        ])
      if (d.case === 'parallel')
        return distinctBugs(correct, [
          { tag: POSITION_TAG.parallelAsIdentical, answer: choice('identical') },
        ])
      return []
    }
    case 'meet':
      return distinctBugs(vectorValue(meetPoint(d)), [
        { tag: POSITION_TAG.wrongParameter, answer: vectorValue(add3(d.b, scale3(d.t, d.w))) },
        { tag: POSITION_TAG.wrongParameter, answer: vectorValue(add3(d.a, scale3(d.s, d.v))) },
      ])
  }
}

// Writing ----------------------------------------------------------------------------------

const lines = (t: Toolkit, d: { a: V3; v: V3; b: V3; w: V3 }) => ({
  g: lineSaid(t, 'g', d.a, d.v, 't'),
  h: lineSaid(t, 'h', d.b, d.w, 's'),
})

const ROMAN = ['I', 'II', 'III'] as const

const equationOf = (d: { a: V3; v: V3; b: V3; w: V3 }, i: Axis): Equation =>
  E.eq(linearE(d.a[i], d.v[i], 't'), linearE(d.b[i], d.w[i], 's'))

/** The system I–III as LaTeX. */
function systemLatex(t: Toolkit, d: { a: V3; v: V3; b: V3; w: V3 }): string {
  const rows = AXES.map((i) => `\\text{${ROMAN[i]}}\\colon & ${t.latex(equationOf(d, i))}`)
  return `\\begin{aligned} ${rows.join(' \\\\ ')} \\end{aligned}`
}

/** w = k·v as LaTeX. */
const multipleLatex = (t: Toolkit, v: V3, w: V3) =>
  `${vecLatex(t, w)} = ${t.latex(numE(factorOf(v, w)))} \\cdot ${vecLatex(t, v)}`

function directionSteps(t: Toolkit, v: V3, w: V3): Step[] {
  if (parallel3(v, w))
    return [withMath(t.say(`${K}.step.parallel`, { k: factorOf(v, w) }), multipleLatex(t, v, w))]
  return [t.say(`${K}.step.not-parallel`)]
}

/** Solve with two equations, check the third (non-parallel directions). */
function systemSteps(
  t: Toolkit,
  d: { a: V3; v: V3; b: V3; w: V3 },
): { steps: Step[]; meets: boolean } {
  const steps: Step[] = [withMath(t.say(`${K}.step.system`), systemLatex(t, d))]
  const p = decidingPair(d.a, d.v, d.b, d.w)!
  if (p.i !== 0 || p.j !== 1) steps.push(t.say(`${K}.step.first-two`))
  steps.push(
    t.say(`${K}.step.solve`, {
      e1: ROMAN[p.i],
      e2: ROMAN[p.j],
      t: E.eq(E.v('t'), E.num(p.t)),
      s: E.eq(E.v('s'), E.num(p.s)),
    }),
  )
  const lhs = R.add(rat(d.a[p.k]), R.mul(rat(d.v[p.k]), p.t))
  const rhs = R.add(rat(d.b[p.k]), R.mul(rat(d.w[p.k]), p.s))
  const meets = R.eq(lhs, rhs)
  steps.push(t.say(`${K}.step.check`, { e: ROMAN[p.k], lhs, rhs, fits: String(meets) }))
  return { steps, meets }
}

function explainPosition(d: VecLinePositionData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'factor': {
      const steps = [t.say(`${K}.step.compare`)]
      if (parallel3(d.v, d.w)) {
        steps.push(
          withMath(
            t.say(`${K}.step.parallel`, { k: factorOf(d.v, d.w) }),
            multipleLatex(t, d.v, d.w),
          ),
        )
      } else {
        const ratios = AXES.filter((i) => d.v[i] !== 0).map((i) => rat(d.w[i], d.v[i]))
        steps.push(
          t.say(`${K}.step.ratios`, {
            list: {
              text: ratios.map((r) => t.math(E.num(r))).join('; '),
              spoken: ratios.map((r) => t.speak(r)).join(', '),
            },
          }),
        )
        steps.push(t.say(`${K}.step.not-parallel`))
      }
      return steps
    }
    case 'case': {
      const steps: Step[] = [t.say(`${K}.step.compare`), ...directionSteps(t, d.v, d.w)]
      if (parallel3(d.v, d.w)) {
        const { steps: point } = pointOnLineSteps(t, d.a, d.v, d.b, 't')
        steps.push(t.say(`${K}.step.point-test`), ...point)
      } else {
        steps.push(...systemSteps(t, d).steps)
      }
      steps.push(t.say(`${K}.step.case`, { case: d.case }))
      return steps
    }
    case 'meet': {
      const steps: Step[] = [...directionSteps(t, d.v, d.w), ...systemSteps(t, d).steps]
      steps.push(withMath(t.say(`${KL}.step.insert-t`, { t: d.t }), pointAtLatex(t, d.a, d.v, d.t)))
      steps.push(t.say(`${K}.step.point`, { p: pointSaid(t, 'S', meetPoint(d)) }))
      return steps
    }
  }
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], VecLinePositionData>> = {
  1: { form: 'factor', v: [-1, 3, -3], w: [1, -4, 3], ask: 'parallel' },
  2: {
    form: 'case',
    a: [0, 0, 6],
    v: [-9, -6, -6],
    b: [-9, -6, 0],
    w: [-3, -2, -2],
    case: 'identical',
  },
  3: {
    form: 'meet',
    a: [4, 2, 3],
    v: [2, 0, -2],
    b: [-4, 6, 4],
    w: [-4, 4, -3],
    t: -2,
    s: -1,
    hard: false,
  },
  4: {
    form: 'case',
    a: [-2, -3, 6],
    v: [3, 3, 0],
    b: [-6, -12, 3],
    w: [2, -3, -3],
    case: 'intersect',
  },
  5: {
    form: 'meet',
    a: [2, 2, 6],
    v: [-2, 1, 0],
    b: [12, -3, -6],
    w: [4, -2, -4],
    t: 1,
    s: -3,
    hard: true,
  },
}

export const vecLinePositionGenerator = defineGenerator({
  id: 'vec.line.position.basic',
  skill: 'vec.line.position',
  levels: LEVELS,
  candidate: (level, rng): VecLinePositionData => GENERATE[level.stage](rng),
  fallback: (level) => FALLBACK[level.stage],
  attempts: 100,
  check: (d, level) => fits(d, level),
  answer(d) {
    switch (d.form) {
      case 'factor':
        return d.ask === 'k'
          ? { kind: 'number', value: factorOf(d.v, d.w) }
          : { kind: 'choice', count: 2, correct: parallel3(d.v, d.w) ? 0 : 1 }
      case 'case':
        return { kind: 'choice', count: 4, correct: CASES.indexOf(d.case) }
      case 'meet':
        return vectorAnswer(meetPoint(d))
    }
  },
  bugs: positionBugs,
  render(d, t) {
    switch (d.form) {
      case 'factor': {
        const args = { v: vecSaid(t, d.v, '\\vec{v}'), w: vecSaid(t, d.w, '\\vec{w}') }
        return d.ask === 'k'
          ? {
              ...t.say(`${K}.prompt.factor`, args),
              input: { kind: 'number', keypad: 'signed', before: `${t.math(E.v('k'))} =` },
            }
          : {
              ...t.say(`${K}.prompt.parallel`, args),
              input: {
                kind: 'choice',
                options: [t.msg(`${K}.option.parallel`), t.msg(`${K}.option.not-parallel`)],
              },
            }
      }
      case 'case':
        return {
          ...t.say(`${K}.prompt.case`, lines(t, d)),
          input: {
            kind: 'choice',
            options: CASES.map((c) => t.msg(`${K}.option.case`, { case: c })),
          },
        }
      case 'meet':
        return { ...t.say(`${K}.prompt.meet`, lines(t, d)), input: VECTOR_INPUT }
    }
  },
  explain: explainPosition,
  hints(d, t) {
    switch (d.form) {
      case 'factor':
        return [t.say(`${K}.hint.multiple`), t.say(`${K}.hint.ratios`)]
      case 'case':
        return [t.say(`${K}.hint.compare`), t.say(`${K}.hint.method`)]
      case 'meet':
        return d.hard
          ? [t.say(`${K}.hint.system`), t.say(`${K}.hint.third`)]
          : [t.say(`${K}.hint.system`), t.say(`${K}.hint.solve-check`)]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case POSITION_TAG.parallelForSkew:
        return t.say(`${K}.feedback.parallel-for-skew`)
      case POSITION_TAG.parallelAsIdentical:
        return t.say(`${K}.feedback.parallel-as-identical`)
      case POSITION_TAG.wrongParameter:
        return d.form === 'meet'
          ? t.say(`${K}.feedback.wrong-parameter`, { t: d.t, s: d.s })
          : undefined
      default:
        return undefined
    }
  },
})

/** The lesson's example: g: (1|0|2) + t·(1|1|0), h: (3|−1|−1) + s·(0|1|1) meet at (3|2|2). */
export const MEET_EXAMPLE: VecLinePositionData = {
  form: 'meet',
  a: [1, 0, 2],
  v: [1, 1, 0],
  b: [3, -1, -1],
  w: [0, 1, 1],
  t: 2,
  s: 3,
  hard: false,
}
