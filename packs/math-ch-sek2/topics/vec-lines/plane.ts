/**
 * vec.plane.basic (theory.md section 7): level 1 the number d of E: n·x = d from a point and the
 * normal vector; level 2 "is P in E?" (one yes, one near miss); level 3 an intercept, or the
 * other way round the left side ax + by + cz from the three intercepts and a fixed d (an
 * expression in x, y, z); level 4 the normal vector n = AB × AC from three points; level 5 d
 * from three points (n first), also as a roof plane.
 */
import { E, R, lcm, rat, type Rng } from '@openmathesis/core'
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
  arrow,
  AXES,
  columnLatex,
  COORDS,
  cross3,
  dot3,
  dotE,
  inRange3,
  isZero3,
  numberBug,
  numE,
  planeLeft,
  planeSaid,
  pointSaid,
  randPoint,
  randVec,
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

export type VecPlaneData =
  /** d = n·P. */
  | { readonly form: 'd'; readonly n: V3; readonly p: V3 }
  /** Is P in E: n·x = d? */
  | { readonly form: 'in'; readonly n: V3; readonly d: number; readonly p: V3 }
  /** The intercept of E on axis `axis` (a coefficient that divides d). */
  | { readonly form: 'intercept'; readonly n: V3; readonly d: number; readonly axis: Axis }
  /** The left side n·x from the intercepts d/n₁, d/n₂, d/n₃ and d. */
  | { readonly form: 'left'; readonly n: V3; readonly d: number }
  /** n = AB × AC. */
  | { readonly form: 'normal'; readonly a: V3; readonly b: V3; readonly c: V3 }
  /** d of the plane through A, B, C with n = AB × AC; `roof`: a roof plane in metres. */
  | { readonly form: 'd3'; readonly a: V3; readonly b: V3; readonly c: V3; readonly roof: boolean }

type Stage = 1 | 2 | 3 | 4 | 5

interface PlaneLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly PlaneLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'd aus Punkt und Normalenvektor',
      'd à partir d’un point et du vecteur normal',
      'd da un punto e dal vettore normale',
      'd from a point and the normal',
      'd ord in punct ed il vectur normal',
    ),
  },
  {
    b: -0.6,
    stage: 2,
    names: localized(
      'Liegt P in E?',
      'P est-il dans E ?',
      'P sta in E?',
      'Is P in E?',
      'È P en E?',
    ),
  },
  {
    b: 0,
    stage: 3,
    names: localized(
      'Achsenabschnitte',
      'Intersections avec les axes',
      'Intercette sugli assi',
      'Intercepts',
      'Secziuns da las axas',
    ),
  },
  {
    b: 0.6,
    stage: 4,
    names: localized(
      'Normalenvektor aus drei Punkten',
      'Vecteur normal à partir de trois points',
      'Vettore normale da tre punti',
      'Normal from three points',
      'Vectur normal ord trais puncts',
    ),
  },
  {
    b: 1.2,
    stage: 5,
    names: localized(
      'Ebene durch drei Punkte',
      'Plan passant par trois points',
      'Piano per tre punti',
      'Plane through three points',
      'Plaun tras trais puncts',
    ),
  },
]

export const PLANE_TAG = {
  dWrongSign: 'vec.plane.d-wrong-sign',
  dForgot: 'vec.plane.d-dot-forgot-component',
  middleSign: 'vec.plane.cross-middle-sign',
  interceptCoefficient: 'vec.plane.intercept-coefficient',
} as const

const K = 'vec.plane'
const INTERCEPTS = [1, 2, 3, 4, 6, -1, -2, -3, -4, -6] as const

// Generating -------------------------------------------------------------------------------

function threePoints(rng: Rng): { a: V3; b: V3; c: V3 } {
  for (;;) {
    const a = randPoint(rng, -4, 5)
    const b = randPoint(rng, -4, 5)
    const c = randPoint(rng, -4, 5)
    const n = normalOf({ a, b, c })
    if (!isZero3(n) && n[1] !== 0 && inRange3(n, -30, 30)) return { a, b, c }
  }
}

function stage1(rng: Rng): VecPlaneData {
  return { form: 'd', n: randVec(rng, -5, 6), p: randPoint(rng, -5, 6) }
}

function stage2(rng: Rng): VecPlaneData {
  const n = randVec(rng, -4, 4)
  const p = randPoint(rng, -5, 6)
  const d = dot3(n, p)
  if (rng.chance(0.5)) return { form: 'in', n, d, p }
  const i = rng.pick(AXES.filter((c) => n[c] !== 0))
  const near = [...p] as [number, number, number]
  near[i] += rng.chance(0.5) ? 1 : -1
  return { form: 'in', n, d, p: near }
}

function stage3(rng: Rng): VecPlaneData {
  const ix = [rng.pick(INTERCEPTS), rng.pick(INTERCEPTS), rng.pick(INTERCEPTS)] as const
  const d = lcm(lcm(ix[0], ix[1]), ix[2]) * (rng.chance(0.75) ? 1 : -1)
  const n: V3 = [d / ix[0], d / ix[1], d / ix[2]]
  return rng.chance(0.35)
    ? { form: 'left', n, d }
    : { form: 'intercept', n, d, axis: rng.pick(AXES) }
}

const GENERATE: Record<Stage, (rng: Rng) => VecPlaneData> = {
  1: stage1,
  2: stage2,
  3: stage3,
  4: (rng) => ({ form: 'normal', ...threePoints(rng) }),
  5: (rng) => ({ form: 'd3', ...threePoints(rng), roof: rng.chance(0.3) }),
}

const STAGE_FORMS: Record<Stage, readonly VecPlaneData['form'][]> = {
  1: ['d'],
  2: ['in'],
  3: ['intercept', 'left'],
  4: ['normal'],
  5: ['d3'],
}

function fits(d: VecPlaneData, level: PlaneLevel): string[] {
  const problems: string[] = []
  if (!STAGE_FORMS[level.stage].includes(d.form)) problems.push(`form ${d.form} at this level`)
  switch (d.form) {
    case 'd':
      if (isZero3(d.n) || zeros3(d.n) > 1) problems.push('n with at most one zero')
      if (dot3(d.n, d.p) === 0) problems.push('d ≠ 0')
      if (d.n[2] * d.p[2] === 0) problems.push('a z term to forget')
      break
    case 'in':
      if (isZero3(d.n)) problems.push('n ≠ 0')
      if (Math.abs(dot3(d.n, d.p) - d.d) > 4) problems.push('a near miss')
      break
    case 'intercept':
    case 'left':
      if (d.n.some((c) => c === 0 || d.d % c !== 0)) problems.push('coefficients divide d')
      if (d.n.some((c) => Math.abs(c) > 12)) problems.push('coefficients up to 12')
      if (d.form === 'intercept' && Math.abs(d.d / d.n[d.axis]) === Math.abs(d.n[d.axis]))
        problems.push('intercept differs from the coefficient')
      break
    case 'normal':
    case 'd3': {
      const n = normalOf(d)
      if (isZero3(n)) problems.push('points not on one line')
      if (n[1] === 0) problems.push('middle component ≠ 0')
      if (d.form === 'd3' && dot3(n, d.a) === 0) problems.push('d ≠ 0')
      break
    }
  }
  return problems
}

// The mathematics --------------------------------------------------------------------------

const normalOf = (d: { a: V3; b: V3; c: V3 }): V3 => cross3(sub3(d.b, d.a), sub3(d.c, d.a))

const interceptOf = (d: { n: V3; d: number }, axis: Axis) => d.d / d.n[axis]

function planeBugs(d: VecPlaneData): BugDef[] {
  switch (d.form) {
    case 'd': {
      const value = dot3(d.n, d.p)
      return distinctBugs(numberBug('', value).answer, [
        numberBug(PLANE_TAG.dWrongSign, -value),
        numberBug(PLANE_TAG.dForgot, d.n[0] * d.p[0] + d.n[1] * d.p[1]),
      ])
    }
    case 'intercept':
      return distinctBugs(numberBug('', interceptOf(d, d.axis)).answer, [
        numberBug(PLANE_TAG.interceptCoefficient, d.n[d.axis]),
      ])
    case 'left': {
      const swapped: V3 = [interceptOf(d, 0), interceptOf(d, 1), interceptOf(d, 2)]
      return distinctBugs({ kind: 'expression', value: planeLeft(d.n) }, [
        {
          tag: PLANE_TAG.interceptCoefficient,
          answer: { kind: 'expression', value: planeLeft(swapped) },
        },
      ])
    }
    case 'normal': {
      const n = normalOf(d)
      return distinctBugs(vectorValue(n), [
        { tag: PLANE_TAG.middleSign, answer: vectorValue([n[0], -n[1], n[2]]) },
      ])
    }
    case 'd3': {
      const n = normalOf(d)
      const value = dot3(n, d.a)
      return distinctBugs(numberBug('', value).answer, [
        numberBug(PLANE_TAG.middleSign, dot3([n[0], -n[1], n[2]], d.a)),
        numberBug(PLANE_TAG.dWrongSign, -value),
        numberBug(PLANE_TAG.dForgot, n[0] * d.a[0] + n[1] * d.a[1]),
      ])
    }
    default:
      return []
  }
}

// Writing ----------------------------------------------------------------------------------

/** d = n₁p₁ + n₂p₂ + n₃p₃ = value. */
const dLatex = (t: Toolkit, n: V3, p: V3) =>
  `d = ${t.latex(dotE(n, p))} = ${t.latex(numE(dot3(n, p)))}`

/** The cross product AB × AC written out component by component. */
function crossLatex(t: Toolkit, u: V3, w: V3): string {
  const comp = (i: Axis, j: Axis) =>
    E.add(E.mul(valueE(u[i]), valueE(w[j])), E.neg(E.mul(valueE(u[j]), valueE(w[i]))))
  return `${arrow('A', 'B')} \\times ${arrow('A', 'C')} = ${columnLatex(t, [
    comp(1, 2),
    comp(2, 0),
    comp(0, 1),
  ])} = ${vecLatex(t, cross3(u, w))}`
}

function normalSteps(t: Toolkit, d: { a: V3; b: V3; c: V3 }): Step[] {
  const ab = sub3(d.b, d.a)
  const ac = sub3(d.c, d.a)
  return [
    t.say(`${K}.step.spans`, {
      ab: vecSaid(t, ab, arrow('A', 'B')),
      ac: vecSaid(t, ac, arrow('A', 'C')),
    }),
    withMath(t.say(`${K}.step.cross`), crossLatex(t, ab, ac)),
  ]
}

function explainPlane(d: VecPlaneData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'd':
      return [
        withMath(t.say(`${K}.step.d`), dLatex(t, d.n, d.p)),
        t.say(`${K}.step.equation`, { e: planeSaid(t, d.n, dot3(d.n, d.p)) }),
      ]
    case 'in': {
      const value = dot3(d.n, d.p)
      return [
        withMath(t.say(`${K}.step.insert`), `${t.latex(dotE(d.n, d.p))} = ${t.latex(numE(value))}`),
        t.say(`${K}.step.in`, { value, d: d.d, in: String(value === d.d) }),
      ]
    }
    case 'intercept': {
      const others = AXES.filter((i) => i !== d.axis)
      return [
        t.say(`${K}.step.axis`, {
          axis: COORDS[d.axis],
          o1: COORDS[others[0]!],
          o2: COORDS[others[1]!],
        }),
        t.say(`${K}.step.intercept`, {
          eq: E.eq(E.mul(numE(d.n[d.axis]), E.v(COORDS[d.axis])), numE(d.d)),
          sol: E.eq(E.v(COORDS[d.axis]), numE(interceptOf(d, d.axis))),
        }),
      ]
    }
    case 'left':
      return [
        t.say(`${K}.step.left-insert`),
        ...AXES.map((i) =>
          t.say(`${K}.step.coefficient`, {
            eq: E.eq(E.mul(E.v(['a', 'b', 'c'][i]!), valueE(interceptOf(d, i))), numE(d.d)),
            sol: E.eq(E.v(['a', 'b', 'c'][i]!), numE(d.n[i])),
          }),
        ),
        t.say(`${K}.step.equation`, { e: planeSaid(t, d.n, d.d) }),
      ]
    case 'normal':
      return [
        ...normalSteps(t, d),
        t.say(`${K}.step.normal`, { n: vecSaid(t, normalOf(d), '\\vec{n}') }),
      ]
    case 'd3': {
      const n = normalOf(d)
      const value = dot3(n, d.a)
      return [
        ...normalSteps(t, d),
        withMath(t.say(`${K}.step.d-from-a`), dLatex(t, n, d.a)),
        t.say(`${K}.step.equation`, { e: planeSaid(t, n, value) }),
        t.say(`${K}.step.check-bc`, { b: dot3(n, d.b), c: dot3(n, d.c) }),
      ]
    }
  }
}

const left = (t: Toolkit, d: number) => ({
  text: `$ax + by + cz = ${t.latex(numE(d))}$`,
  spoken: t.say(`${K}.read.left`, { d }).spoken,
})

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], VecPlaneData>> = {
  1: { form: 'd', n: [-1, 5, -1], p: [2, -2, 4] },
  2: { form: 'in', n: [-4, 0, 1], d: 23, p: [-5, 1, 3] },
  3: { form: 'intercept', n: [-3, -1, 2], d: 6, axis: 1 },
  4: { form: 'normal', a: [-2, 1, 2], b: [1, 4, 2], c: [-4, 5, 3] },
  5: { form: 'd3', a: [-1, -3, 4], b: [5, 1, 1], c: [2, -2, 0], roof: false },
}

export const vecPlaneGenerator = defineGenerator({
  id: 'vec.plane.basic',
  skill: 'vec.plane',
  levels: LEVELS,
  candidate: (level, rng): VecPlaneData => GENERATE[level.stage](rng),
  fallback: (level) => FALLBACK[level.stage],
  attempts: 100,
  check: (d, level) => fits(d, level),
  answer(d) {
    switch (d.form) {
      case 'd':
        return { kind: 'number', value: rat(dot3(d.n, d.p)) }
      case 'in':
        return { kind: 'choice', count: 2, correct: dot3(d.n, d.p) === d.d ? 0 : 1 }
      case 'intercept':
        return { kind: 'number', value: R.fromNumber(interceptOf(d, d.axis)) }
      case 'left':
        return { kind: 'expression', value: planeLeft(d.n) }
      case 'normal':
        return vectorAnswer(normalOf(d))
      case 'd3':
        return { kind: 'number', value: rat(dot3(normalOf(d), d.a)) }
    }
  },
  bugs: planeBugs,
  render(d, t) {
    const dBefore = `${t.math(E.v('d'))} =`
    switch (d.form) {
      case 'd':
        return {
          ...t.say(`${K}.prompt.d`, {
            n: vecSaid(t, d.n, '\\vec{n}'),
            p: pointSaid(t, 'P', d.p),
            e: {
              text: `$E\\colon\\ ${t.latex(E.eq(planeLeft(d.n), E.v('d')))}$`,
              spoken: `E: ${t.speak(E.eq(planeLeft(d.n), E.v('d')))}`,
            },
          }),
          input: { kind: 'number', keypad: 'signed', before: dBefore },
        }
      case 'in':
        return {
          ...t.say(`${K}.prompt.in`, { e: planeSaid(t, d.n, d.d), p: pointSaid(t, 'P', d.p) }),
          input: {
            kind: 'choice',
            options: [t.msg(`${K}.option.in`), t.msg(`${K}.option.out`)],
          },
        }
      case 'intercept':
        return {
          ...t.say(`${K}.prompt.intercept`, { e: planeSaid(t, d.n, d.d), axis: COORDS[d.axis] }),
          input: {
            kind: 'number',
            keypad: 'signed',
            before: `${t.math(E.v(COORDS[d.axis]))} =`,
          },
        }
      case 'left':
        return {
          ...t.say(`${K}.prompt.left`, {
            p: pointSaid(t, 'P', [interceptOf(d, 0), 0, 0]),
            q: pointSaid(t, 'Q', [0, interceptOf(d, 1), 0]),
            r: pointSaid(t, 'R', [0, 0, interceptOf(d, 2)]),
            form: left(t, d.d),
          }),
          input: { kind: 'expression', variables: ['x', 'y', 'z'] },
        }
      case 'normal':
      case 'd3': {
        const args = {
          a: pointSaid(t, 'A', d.a),
          b: pointSaid(t, 'B', d.b),
          c: pointSaid(t, 'C', d.c),
          n: {
            text: `$\\vec{n} = ${arrow('A', 'B')} \\times ${arrow('A', 'C')}$`,
            spoken: t.say(`${K}.read.cross`).spoken,
          },
        }
        if (d.form === 'normal')
          return { ...t.say(`${K}.prompt.normal`, args), input: VECTOR_INPUT }
        return {
          ...t.say(d.roof ? `${K}.prompt.roof` : `${K}.prompt.d3`, args),
          input: { kind: 'number', keypad: 'signed', before: dBefore },
        }
      }
    }
  },
  explain: explainPlane,
  hints(d, t) {
    switch (d.form) {
      case 'd':
        return [t.say(`${K}.hint.point-fits`), t.say(`${K}.hint.dot`)]
      case 'in':
        return [t.say(`${K}.hint.insert`), t.say(`${K}.hint.compare`, { d: d.d })]
      case 'intercept':
        return [
          t.say(`${K}.hint.axis`, { axis: COORDS[d.axis] }),
          t.say(`${K}.hint.divide`, { d: d.d, a: d.n[d.axis] }),
        ]
      case 'left':
        return [t.say(`${K}.hint.left`), t.say(`${K}.hint.left-insert`, { d: d.d })]
      case 'normal':
        return [t.say(`${K}.hint.spans`), t.say(`${K}.hint.cross`)]
      case 'd3':
        return [t.say(`${K}.hint.normal-first`), t.say(`${K}.hint.d-from-a`)]
    }
  },
  feedback(tag, _d, t) {
    switch (tag) {
      case PLANE_TAG.dWrongSign:
        return t.say(`${K}.feedback.wrong-sign`)
      case PLANE_TAG.dForgot:
        return t.say(`${K}.feedback.forgot-component`)
      case PLANE_TAG.middleSign:
        return t.say(`${K}.feedback.middle-sign`)
      case PLANE_TAG.interceptCoefficient:
        return t.say(`${K}.feedback.coefficient`)
      default:
        return undefined
    }
  },
})

/** The classic example: A(1|0|0), B(0|2|0), C(0|0|3) give n = (6|3|2) and d = 6. */
export const PLANE_EXAMPLE: VecPlaneData = {
  form: 'd3',
  a: [1, 0, 0],
  b: [0, 2, 0],
  c: [0, 0, 3],
  roof: false,
}
