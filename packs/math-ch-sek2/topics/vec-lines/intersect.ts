/**
 * vec.plane.intersect.basic (theory.md section 7): level 1 the parameter t where g meets E
 * (n·v ≠ 0, t whole); level 2 the intersection point, also as a light ray on a window pane;
 * level 3 the distance point–plane with a whole |n| (3, 7, 9, 11, 13 from whole triples) and a
 * whole distance; level 4 the distance with an irrational |n|, rounded to two decimals;
 * level 5 the angle between a line and a plane (whole |v| and |n|), in degrees to two decimals.
 */
import { E, R, rat, type Rational, type Rng } from '@openmathesis/core'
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
  dot3,
  dotE,
  farBugs,
  isZero3,
  KL,
  lineSaid,
  linearE,
  nonzero,
  norm2,
  numberBug,
  numE,
  planeSaid,
  pointAtLatex,
  pointSaid,
  randPoint,
  randVec,
  round2,
  scale3,
  vectorAnswer,
  vectorValue,
  VECTOR_INPUT,
  withMath,
  type V3,
} from './common.ts'

export type VecPlaneIntersectData =
  /** g: A + t·v meets E: n·x = d at t. `light`: a ray of light hits a window pane. */
  | {
      readonly form: 't' | 'point'
      readonly a: V3
      readonly v: V3
      readonly n: V3
      readonly d: number
      readonly t: number
      readonly light: boolean
    }
  /** The distance of P from E: n·x = d; `whole`: |n| whole. */
  | { readonly form: 'distance'; readonly n: V3; readonly d: number; readonly p: V3 }
  /** The angle between g: A + t·v and E: n·x = d. */
  | { readonly form: 'angle'; readonly a: V3; readonly v: V3; readonly n: V3; readonly d: number }

type Stage = 1 | 2 | 3 | 4 | 5

interface IntersectLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly IntersectLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Parameter des Schnittpunkts',
      'Paramètre du point d’intersection',
      'Parametro del punto d’intersezione',
      'The parameter of the meeting point',
      'Parameter dal punct da cruschada',
    ),
  },
  {
    b: -0.6,
    stage: 2,
    names: localized(
      'Schnittpunkt Gerade–Ebene',
      'Intersection droite–plan',
      'Intersezione retta–piano',
      'Where a line meets a plane',
      'Cruschada lingia–plaun',
    ),
  },
  {
    b: 0,
    stage: 3,
    names: localized(
      'Abstand Punkt–Ebene, ganzes |n|',
      'Distance point–plan, |n| entier',
      'Distanza punto–piano, |n| intero',
      'Distance point–plane, whole |n|',
      'Distanza punct–plaun, |n| entir',
    ),
  },
  {
    b: 0.6,
    stage: 4,
    names: localized(
      'Abstand Punkt–Ebene, gerundet',
      'Distance point–plan, arrondie',
      'Distanza punto–piano, arrotondata',
      'Distance point–plane, rounded',
      'Distanza punct–plaun, arundada',
    ),
  },
  {
    b: 1.2,
    stage: 5,
    names: localized(
      'Winkel Gerade–Ebene',
      'Angle droite–plan',
      'Angolo retta–piano',
      'Angle between a line and a plane',
      'Angul lingia–plaun',
    ),
  },
]

export const INTERSECT_TAG = {
  tSign: 'vec.plane.intersect.t-sign',
  noNorm: 'vec.plane.intersect.no-norm',
  normSquared: 'vec.plane.intersect.norm-squared',
  dForgotten: 'vec.plane.intersect.d-forgotten',
  angleToNormal: 'vec.plane.intersect.angle-to-normal',
} as const

const K = 'vec.plane.intersect'
const TOLERANCE = 0.01

/** Whole triples (a, b, c) with a whole length: 3, 7, 9, 9, 11, 13. */
const WHOLE: readonly V3[] = [
  [1, 2, 2],
  [2, 3, 6],
  [1, 4, 8],
  [4, 4, 7],
  [2, 6, 9],
  [3, 4, 12],
]

const PERMS: readonly (readonly [0 | 1 | 2, 0 | 1 | 2, 0 | 1 | 2])[] = [
  [0, 1, 2],
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0],
]

/** A whole triple in random order and signs. */
function wholeVec(rng: Rng, max = 12): V3 {
  const base = rng.pick(WHOLE.filter((w) => Math.max(...w) <= max))
  const p = rng.pick(PERMS)
  const s = () => (rng.chance(0.5) ? -1 : 1)
  return [base[p[0]] * s(), base[p[1]] * s(), base[p[2]] * s()]
}

const isSquare = (x: number) => Number.isInteger(Math.sqrt(x))
const norm = (v: V3) => Math.sqrt(norm2(v))

// Generating -------------------------------------------------------------------------------

function meetItem(rng: Rng, form: 't' | 'point'): VecPlaneIntersectData {
  for (;;) {
    const n = randVec(rng, -3, 3)
    const v = randVec(rng, -3, 3)
    if (dot3(n, v) === 0) continue
    const a = randPoint(rng, -4, 6)
    const t = rng.pick([-3, -2, -1, 1, 2, 3])
    const d = dot3(n, add3(a, scale3(t, v)))
    return { form, a, v, n, d, t, light: form === 'point' && rng.chance(0.3) }
  }
}

function distanceItem(rng: Rng, whole: boolean): VecPlaneIntersectData {
  for (;;) {
    const n = whole ? wholeVec(rng, 9) : randVec(rng, -3, 3)
    if (!whole && isSquare(norm2(n))) continue
    const p = randPoint(rng, -4, 6)
    if (whole) {
      const s = nonzero(rng, 4)
      const d = dot3(n, p) - s * norm(n)
      if (Math.abs(d) <= 60 && dot3(n, p) !== 0) return { form: 'distance', n, d, p }
      continue
    }
    const d = rng.int(-12, 12)
    if (dot3(n, p) !== d && dot3(n, p) !== 0) return { form: 'distance', n, d, p }
  }
}

function angleItem(rng: Rng): VecPlaneIntersectData {
  for (;;) {
    const v = wholeVec(rng, 9)
    const n = wholeVec(rng, 9)
    const phi = angleOf(v, n)
    if (phi < 5 || phi > 85 || Math.abs(phi - 45) < 0.5) continue
    return { form: 'angle', a: randPoint(rng, -4, 6), v, n, d: rng.int(-12, 12) }
  }
}

const GENERATE: Record<Stage, (rng: Rng) => VecPlaneIntersectData> = {
  1: (rng) => meetItem(rng, 't'),
  2: (rng) => meetItem(rng, 'point'),
  3: (rng) => distanceItem(rng, true),
  4: (rng) => distanceItem(rng, false),
  5: angleItem,
}

function fits(d: VecPlaneIntersectData, level: IntersectLevel): string[] {
  const problems: string[] = []
  const form = (['t', 'point', 'distance', 'distance', 'angle'] as const)[level.stage - 1]
  if (d.form !== form) problems.push(`form ${d.form} at this level`)
  switch (d.form) {
    case 't':
    case 'point':
      if (dot3(d.n, d.v) === 0) problems.push('n·v ≠ 0')
      if (isZero3(d.n) || isZero3(d.v)) problems.push('n, v ≠ 0')
      if (dot3(d.n, add3(d.a, scale3(d.t, d.v))) !== d.d) problems.push('t solves the equation')
      if (d.t === 0) problems.push('t ≠ 0')
      break
    case 'distance': {
      const whole = isSquare(norm2(d.n))
      if (whole !== (level.stage === 3)) problems.push('|n| whole only at level 3')
      if (whole && !Number.isInteger(distanceOf(d))) problems.push('a whole distance')
      if (dot3(d.n, d.p) === d.d) problems.push('P not in E')
      break
    }
    case 'angle': {
      if (!isSquare(norm2(d.v)) || !isSquare(norm2(d.n))) problems.push('whole |v| and |n|')
      const phi = angleOf(d.v, d.n)
      if (phi < 5 || phi > 85) problems.push('angle in 5°…85°')
      break
    }
  }
  return problems
}

// The mathematics --------------------------------------------------------------------------

/** |n·P − d| / |n|. */
const distanceOf = (d: { n: V3; d: number; p: V3 }) => Math.abs(dot3(d.n, d.p) - d.d) / norm(d.n)

/** The angle between a line with direction v and a plane with normal n, in degrees. */
const angleOf = (v: V3, n: V3) =>
  (Math.asin(Math.abs(dot3(n, v)) / (norm(n) * norm(v))) * 180) / Math.PI

const meetPoint = (d: { a: V3; v: V3; t: number }): V3 => add3(d.a, scale3(d.t, d.v))

function exactDistance(d: { n: V3; d: number; p: V3 }): Rational {
  return isSquare(norm2(d.n))
    ? rat(Math.abs(dot3(d.n, d.p) - d.d), norm(d.n))
    : round2(distanceOf(d))
}

function intersectBugs(d: VecPlaneIntersectData): BugDef[] {
  switch (d.form) {
    case 't':
      return distinctBugs(numberBug('', d.t).answer, [numberBug(INTERSECT_TAG.tSign, -d.t)])
    case 'point':
      return distinctBugs(vectorValue(meetPoint(d)), [
        { tag: INTERSECT_TAG.tSign, answer: vectorValue(meetPoint({ ...d, t: -d.t })) },
      ])
    case 'distance': {
      const value = dot3(d.n, d.p) - d.d
      const bugs = [
        numberBug(INTERSECT_TAG.noNorm, Math.abs(value)),
        numberBug(INTERSECT_TAG.normSquared, round2(Math.abs(value) / norm2(d.n))),
        numberBug(INTERSECT_TAG.dForgotten, round2(Math.abs(dot3(d.n, d.p)) / norm(d.n))),
      ]
      return isSquare(norm2(d.n))
        ? distinctBugs(numberBug('', exactDistance(d)).answer, bugs)
        : farBugs(exactDistance(d), TOLERANCE, bugs)
    }
    case 'angle': {
      const phi = round2(angleOf(d.v, d.n))
      return farBugs(phi, TOLERANCE, [
        numberBug(INTERSECT_TAG.angleToNormal, round2(90 - angleOf(d.v, d.n))),
      ])
    }
  }
}

// Writing ----------------------------------------------------------------------------------

const vLetter = (name: string) => `\\vec{${name}}`

/** n₁(a₁ + v₁t) + n₂(…) + n₃(…) = d: g inserted into E. */
function insertedLatex(t: Toolkit, d: { a: V3; v: V3; n: V3; d: number }): string {
  const parts = AXES.map((i) => {
    const lin = linearE(d.a[i], d.v[i], 't')
    const bare = lin.t === 'var' || (lin.t === 'num' && R.sign(lin.v) >= 0) || lin.t === 'mul'
    return E.term(d.n[i], bare ? lin : E.group(lin))
  })
  return t.latex(E.eq(E.sum(parts), numE(d.d)))
}

/** |n| = √(a² + b² + c²) = value. */
function normLatex(t: Toolkit, n: V3, name = 'n'): string {
  const squares = E.add(...AXES.map((i) => E.pow(n[i] < 0 ? E.group(numE(n[i])) : numE(n[i]), 2)))
  const value = isSquare(norm2(n))
    ? t.latex(numE(norm(n)))
    : `${t.latex(E.fn('sqrt', numE(norm2(n))))} \\approx ${t.latex(numE(round2(norm(n))))}`
  return `|${vLetter(name)}| = ${t.latex(E.fn('sqrt', squares))} = ${value}`
}

function explainIntersect(d: VecPlaneIntersectData, t: Toolkit): Step[] {
  switch (d.form) {
    case 't':
    case 'point': {
      const nA = dot3(d.n, d.a)
      const nV = dot3(d.n, d.v)
      const steps: Step[] = [
        withMath(t.say(`${K}.step.insert`), insertedLatex(t, d)),
        withMath(
          t.say(`${K}.step.collect`),
          `${t.latex(E.eq(E.sum([numE(nA), E.term(nV, E.v('t'))]), numE(d.d)))} \\quad\\Rightarrow\\quad ${t.latex(
            E.eq(E.v('t'), numE(d.t)),
          )}`,
        ),
      ]
      if (d.form === 't') return steps
      steps.push(withMath(t.say(`${KL}.step.insert-t`, { t: d.t }), pointAtLatex(t, d.a, d.v, d.t)))
      steps.push(t.say(`${K}.step.point`, { p: pointSaid(t, 'S', meetPoint(d)) }))
      return steps
    }
    case 'distance': {
      const value = dot3(d.n, d.p) - d.d
      const whole = isSquare(norm2(d.n))
      const result = exactDistance(d)
      return [
        withMath(
          t.say(`${K}.step.hesse`),
          `\\operatorname{d}(P, E) = \\frac{|ax_0 + by_0 + cz_0 - d|}{|${vLetter('n')}|}`,
        ),
        withMath(t.say(`${K}.step.norm`), normLatex(t, d.n)),
        withMath(
          t.say(`${K}.step.numerator`),
          `|${t.latex(E.add(dotE(d.n, d.p), E.neg(d.d < 0 ? E.group(numE(d.d)) : numE(d.d))))}| = ${t.latex(
            numE(Math.abs(value)),
          )}`,
        ),
        t.say(whole ? `${K}.step.distance` : `${K}.step.distance-rounded`, {
          value: Math.abs(value),
          norm: whole ? norm(d.n) : E.fn('sqrt', numE(norm2(d.n))),
          result,
        }),
      ]
    }
    case 'angle': {
      const nv = Math.abs(dot3(d.n, d.v))
      const phi = round2(angleOf(d.v, d.n))
      return [
        withMath(
          t.say(`${K}.step.sin`),
          `\\sin\\varphi = \\frac{|${vLetter('n')} \\cdot ${vLetter('v')}|}{|${vLetter('n')}| \\cdot |${vLetter('v')}|}`,
        ),
        withMath(
          t.say(`${K}.step.dot`),
          `|${vLetter('n')} \\cdot ${vLetter('v')}| = |${t.latex(dotE(d.n, d.v))}| = ${t.latex(numE(nv))}`,
        ),
        withMath(
          t.say(`${K}.step.norms`),
          `${normLatex(t, d.n)}, \\quad ${normLatex(t, d.v, 'v')}`,
        ),
        withMath(
          t.say(`${K}.step.arcsin`),
          `\\sin\\varphi = ${t.latex(E.frac(numE(nv), E.mul(numE(norm(d.n)), numE(norm(d.v)))))}, \\quad \\varphi = \\arcsin\\left(${t.latex(
            E.frac(numE(nv), numE(norm(d.n) * norm(d.v))),
          )}\\right) \\approx ${t.latex(numE(phi))}^\\circ`,
        ),
        t.say(`${K}.step.angle`, { phi }),
      ]
    }
  }
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], VecPlaneIntersectData>> = {
  1: { form: 't', a: [-3, -1, 2], v: [-3, 0, -2], n: [3, 0, 2], d: 8, t: -1, light: false },
  2: { form: 'point', a: [-2, 6, 4], v: [-3, -2, 1], n: [-1, -3, 3], d: 32, t: 3, light: true },
  3: { form: 'distance', n: [-7, 4, -4], d: 29, p: [-2, 6, 0] },
  4: { form: 'distance', n: [1, 2, -3], d: 7, p: [1, 4, -4] },
  5: { form: 'angle', a: [5, 5, -1], v: [-1, -2, -2], n: [4, -8, -1], d: 10 },
}

export const vecPlaneIntersectGenerator = defineGenerator({
  id: 'vec.plane.intersect.basic',
  skill: 'vec.plane.intersect',
  levels: LEVELS,
  candidate: (level, rng): VecPlaneIntersectData => GENERATE[level.stage](rng),
  fallback: (level) => FALLBACK[level.stage],
  attempts: 100,
  check: (d, level) => fits(d, level),
  answer(d) {
    switch (d.form) {
      case 't':
        return { kind: 'number', value: rat(d.t) }
      case 'point':
        return vectorAnswer(meetPoint(d))
      case 'distance':
        return isSquare(norm2(d.n))
          ? { kind: 'number', value: exactDistance(d) }
          : { kind: 'number', value: exactDistance(d), tolerance: rat(1, 100) }
      case 'angle':
        return { kind: 'number', value: round2(angleOf(d.v, d.n)), tolerance: rat(1, 100) }
    }
  },
  bugs: intersectBugs,
  render(d, t) {
    switch (d.form) {
      case 't':
        return {
          ...t.say(`${K}.prompt.t`, {
            g: lineSaid(t, 'g', d.a, d.v, 't'),
            e: planeSaid(t, d.n, d.d),
          }),
          input: { kind: 'number', keypad: 'signed', before: `${t.math(E.v('t'))} =` },
        }
      case 'point':
        return {
          ...t.say(d.light ? `${K}.prompt.light` : `${K}.prompt.point`, {
            g: lineSaid(t, 'g', d.a, d.v, 't'),
            e: planeSaid(t, d.n, d.d),
          }),
          input: VECTOR_INPUT,
        }
      case 'distance':
        return {
          ...t.say(isSquare(norm2(d.n)) ? `${K}.prompt.distance` : `${K}.prompt.distance-rounded`, {
            p: pointSaid(t, 'P', d.p),
            e: planeSaid(t, d.n, d.d),
          }),
          input: { kind: 'number', keypad: 'decimal' },
        }
      case 'angle':
        return {
          ...t.say(`${K}.prompt.angle`, {
            g: lineSaid(t, 'g', d.a, d.v, 't'),
            e: planeSaid(t, d.n, d.d),
          }),
          input: { kind: 'number', keypad: 'decimal', unit: { text: '°' } },
        }
    }
  },
  explain: explainIntersect,
  hints(d, t) {
    switch (d.form) {
      case 't':
      case 'point':
        return [t.say(`${K}.hint.insert`), t.say(`${K}.hint.solve`)]
      case 'distance':
        return [t.say(`${K}.hint.hesse`), t.say(`${K}.hint.norm`)]
      case 'angle':
        return [t.say(`${K}.hint.sin`), t.say(`${K}.hint.arcsin`)]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case INTERSECT_TAG.tSign:
        return d.form === 't' || d.form === 'point'
          ? t.say(`${K}.feedback.t-sign`, { t: d.t })
          : undefined
      case INTERSECT_TAG.noNorm:
        return t.say(`${K}.feedback.no-norm`)
      case INTERSECT_TAG.normSquared:
        return t.say(`${K}.feedback.norm-squared`)
      case INTERSECT_TAG.dForgotten:
        return t.say(`${K}.feedback.d-forgotten`)
      case INTERSECT_TAG.angleToNormal:
        return t.say(`${K}.feedback.angle-to-normal`)
      default:
        return undefined
    }
  },
})

/** The lesson's example: g: (1|0|2) + t·(1|2|2), E: 2x − y + 2z = 10 meet at t = 1, (2|2|4). */
export const INTERSECT_EXAMPLE: VecPlaneIntersectData = {
  form: 'point',
  a: [1, 0, 2],
  v: [1, 2, 2],
  n: [2, -1, 2],
  d: 10,
  t: 1,
  light: false,
}

/** The distance example: P(5|1|3), E: 2x − y + 2z = 6, distance 3. */
export const DISTANCE_EXAMPLE: VecPlaneIntersectData = {
  form: 'distance',
  n: [2, -1, 2],
  d: 6,
  p: [5, 1, 3],
}
