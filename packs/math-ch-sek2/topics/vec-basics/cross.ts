/**
 * vec.cross.basic (theory.md sections 3 and 7): level 1 the area of a parallelogram or a triangle in
 * the plane with the 2D determinant |a₁b₂ − a₂b₁|, level 2 the cross product a × b from components,
 * level 3 the area of the parallelogram spanned by a and b in space (exact root), level 4 the area of
 * a triangle ABC in space, level 5 the normal vector AB × AC of the plane through A, B, C.
 */
import { rat, type AnswerValue, type Expr, type Rng } from '@openmathesis/core'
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
  arrow,
  colL,
  cross,
  det2,
  dot,
  halfRootExpr,
  intSqrt,
  join,
  KB,
  lower,
  nL,
  nonzero,
  norm2,
  parallel,
  pL,
  pointSaid,
  round,
  rootExpr,
  scale,
  sub,
  vecBug,
  vecL,
  vecSaid,
  vectorAnswer,
  vectorInput,
  vectorValue,
  type Vec,
  type VName,
} from './vec.ts'

const K = 'vec.cross'

export type VecCrossData =
  /** Area in the plane: parallelogram spanned by a, b, or triangle ABC (a = AB, b = AC). */
  | {
      readonly form: 'area2d'
      readonly a: Vec
      readonly b: Vec
      readonly P?: readonly Vec[]
    }
  | { readonly form: 'product'; readonly a: Vec; readonly b: Vec }
  /** Parallelogram spanned by a and b in space. */
  | { readonly form: 'area'; readonly a: Vec; readonly b: Vec }
  /** Triangle ABC in space. */
  | { readonly form: 'triangle'; readonly A: Vec; readonly B: Vec; readonly C: Vec }
  /** Normal vector AB × AC. */
  | { readonly form: 'normal'; readonly A: Vec; readonly B: Vec; readonly C: Vec }

type Stage = 1 | 2 | 3 | 4 | 5

interface CrossLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly CrossLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Fläche in der Ebene',
      'Aire dans le plan',
      'Area nel piano',
      'Area in the plane',
      'Surfatscha en il plaun',
    ),
  },
  {
    b: -0.5,
    stage: 2,
    names: localized(
      'Vektorprodukt berechnen',
      'Calculer le produit vectoriel',
      'Calcolare il prodotto vettoriale',
      'Computing the cross product',
      'Calcular il product vectorial',
    ),
  },
  {
    b: 0.1,
    stage: 3,
    names: localized(
      'Fläche eines Parallelogramms',
      'Aire d’un parallélogramme',
      'Area di un parallelogramma',
      'Area of a parallelogram',
      'Surfatscha dad in parallelogram',
    ),
  },
  {
    b: 0.7,
    stage: 4,
    names: localized(
      'Fläche eines Dreiecks',
      'Aire d’un triangle',
      'Area di un triangolo',
      'Area of a triangle',
      'Surfatscha dad in triangel',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Normalenvektor',
      'Vecteur normal',
      'Vettore normale',
      'Normal vector',
      'Vectur normal',
    ),
  },
]

export const CROSS_TAG = {
  middle: 'vec.cross.middle-sign',
  order: 'vec.cross.order-swapped',
  componentwise: 'vec.cross.componentwise',
  noHalf: 'vec.cross.triangle-no-half',
  lengths: 'vec.cross.area-product-of-lengths',
} as const

// Generating -----------------------------------------------------------------------------

const vec3 = (rng: Rng, max: number): number[] =>
  Array.from<unknown, number>({ length: 3 }, () => (rng.chance(0.15) ? 0 : nonzero(rng, max)))
const point = (rng: Rng, dim: number, lo = -4, hi = 6): number[] =>
  Array.from({ length: dim }, () => rng.int(lo, hi))

function makeArea2d(rng: Rng): VecCrossData {
  for (;;) {
    if (rng.chance(0.5)) {
      const P = [point(rng, 2), point(rng, 2), point(rng, 2)]
      const a = sub(P[1]!, P[0]!)
      const b = sub(P[2]!, P[0]!)
      if (Math.abs(det2(a, b)) >= 4) return { form: 'area2d', a, b, P }
    } else {
      const a = [nonzero(rng, 7), nonzero(rng, 7)]
      const b = [nonzero(rng, 7), nonzero(rng, 7)]
      if (Math.abs(det2(a, b)) >= 4) return { form: 'area2d', a, b }
    }
  }
}

/** a × b with the middle component not 0 (so that its sign matters), not parallel. */
function goodPair(a: Vec, b: Vec): boolean {
  const c = cross(a, b)
  return !parallel(a, b) && c[1] !== 0 && norm2(a) > 0 && norm2(b) > 0
}

function makeProduct(rng: Rng): VecCrossData {
  for (;;) {
    const a = vec3(rng, 5)
    const b = vec3(rng, 5)
    if (goodPair(a, b)) return { form: 'product', a, b }
  }
}

function makeArea(rng: Rng): VecCrossData {
  // Half of the items have a whole area (a cross product of whole length).
  const wantWhole = rng.chance(0.5)
  for (let i = 0; ; i++) {
    const a = vec3(rng, 4)
    const b = vec3(rng, 4)
    if (!goodPair(a, b)) continue
    if (wantWhole && i < 300 && intSqrt(norm2(cross(a, b))) === undefined) continue
    return { form: 'area', a, b }
  }
}

function makePoints(rng: Rng, form: 'triangle' | 'normal'): VecCrossData {
  for (;;) {
    const A = point(rng, 3, -3, 4)
    const B = point(rng, 3, -3, 4)
    const C = point(rng, 3, -3, 4)
    const ab = sub(B, A)
    const ac = sub(C, A)
    if (goodPair(ab, ac) && small(cross(ab, ac))) return { form, A, B, C }
  }
}

/** Components of the cross product at most 30 in size. */
const small = (c: Vec) => c.every((x) => Math.abs(x) <= 30)

function generateStage(stage: Stage, rng: Rng): VecCrossData {
  switch (stage) {
    case 1:
      return makeArea2d(rng)
    case 2:
      return makeProduct(rng)
    case 3:
      return makeArea(rng)
    case 4:
      return makePoints(rng, 'triangle')
    case 5:
      return makePoints(rng, 'normal')
  }
}

// Answers --------------------------------------------------------------------------------

/** The two vectors of the item: a, b or AB, AC. */
const pair = (d: VecCrossData): [Vec, Vec] =>
  d.form === 'triangle' || d.form === 'normal' ? [sub(d.B, d.A), sub(d.C, d.A)] : [d.a, d.b]
const isTriangle = (d: VecCrossData) => d.form === 'triangle' || (d.form === 'area2d' && !!d.P)

function correctValue(d: VecCrossData): AnswerValue {
  const [a, b] = pair(d)
  switch (d.form) {
    case 'area2d': {
      const area = Math.abs(det2(a, b))
      return numberValue(rat(area, d.P ? 2 : 1))
    }
    case 'product':
    case 'normal':
      return vectorValue(cross(a, b))
    case 'area':
      return { kind: 'expression', value: rootExpr(norm2(cross(a, b))) }
    case 'triangle':
      return { kind: 'expression', value: halfRootExpr(norm2(cross(a, b))) }
  }
}

const exprBug = (tag: string, value: Expr): BugDef => ({
  tag,
  answer: { kind: 'expression', value },
})

function crossBugs(d: VecCrossData): BugDef[] {
  const correct = correctValue(d)
  const [a, b] = pair(d)
  switch (d.form) {
    case 'area2d': {
      const area = Math.abs(det2(a, b))
      const half = d.P ? 2 : 1
      const ll = norm2(a) * norm2(b)
      const r = intSqrt(ll)
      return distinctBugs(correct, [
        d.P ? { tag: CROSS_TAG.noHalf, answer: numberValue(area) } : undefined,
        {
          tag: CROSS_TAG.lengths,
          answer: numberValue(
            r !== undefined ? rat(r, half) : rat(Math.round((Math.sqrt(ll) / half) * 100), 100),
          ),
        },
      ])
    }
    case 'product':
    case 'normal': {
      const c = cross(a, b)
      return distinctBugs(correct, [
        vecBug(CROSS_TAG.middle, [c[0]!, -c[1]!, c[2]!]),
        vecBug(CROSS_TAG.order, scale(-1, c)),
        vecBug(
          CROSS_TAG.componentwise,
          a.map((x, i) => x * b[i]!),
        ),
      ])
    }
    case 'area':
      return distinctBugs(correct, [exprBug(CROSS_TAG.lengths, rootExpr(norm2(a) * norm2(b)))])
    case 'triangle':
      return distinctBugs(correct, [
        exprBug(CROSS_TAG.noHalf, rootExpr(norm2(cross(a, b)))),
        exprBug(CROSS_TAG.lengths, halfRootExpr(norm2(a) * norm2(b))),
      ])
  }
}

function fits(d: VecCrossData, level: CrossLevel): string[] {
  const out: string[] = []
  const forms: Record<Stage, VecCrossData['form']> = {
    1: 'area2d',
    2: 'product',
    3: 'area',
    4: 'triangle',
    5: 'normal',
  }
  if (forms[level.stage] !== d.form) out.push(`form ${d.form} not in this level`)
  const [a, b] = pair(d)
  if (d.form === 'area2d') {
    if (a.length !== 2 || det2(a, b) === 0) out.push('two non-parallel plane vectors')
    if (d.P && (!sameAs(sub(d.P[1]!, d.P[0]!), a) || !sameAs(sub(d.P[2]!, d.P[0]!), b)))
      out.push('a = AB, b = AC')
    if (Math.abs(det2(a, b)) < 4) out.push('area at least 4')
  } else if (!goodPair(a, b)) out.push('not parallel, middle component not 0')
  if ((d.form === 'triangle' || d.form === 'normal') && !small(cross(a, b)))
    out.push('cross product components at most 30')
  return out
}
const sameAs = (x: Vec, y: Vec) => x.every((v, i) => v === y[i])

// Writing --------------------------------------------------------------------------------

/** The three components written out: a₂b₃ − a₃b₂, … */
function crossMath(t: Toolkit, na: VName, nb: VName, a: Vec, b: Vec): string {
  const entry = (i: number, j: number) =>
    `${pL(t, a[i]!)} \\cdot ${pL(t, b[j]!)} - ${pL(t, a[j]!)} \\cdot ${pL(t, b[i]!)}`
  return `${na.latex} \\times ${nb.latex} = ${colL([entry(1, 2), entry(2, 0), entry(0, 1)])} = ${vecL(
    t,
    cross(a, b),
  )}`
}

/** Both dot products with the result are 0. */
function checkMath(t: Toolkit, a: Vec, b: Vec): string {
  const c = cross(a, b)
  const terms = (x: Vec) => c.map((y, i) => `${pL(t, y)} \\cdot ${pL(t, x[i]!)}`).join(' + ')
  return `${terms(a)} = ${nL(t, dot(c, a))}, \\quad ${terms(b)} = ${nL(t, dot(c, b))}`
}

/** |c| = √(…) = √n (= r). */
function lengthMath(t: Toolkit, na: VName, nb: VName, c: Vec): string {
  const n = norm2(c)
  const r = intSqrt(n)
  const squares = c.map((x) => `${pL(t, x)}^2`).join(' + ')
  return `|${na.latex} \\times ${nb.latex}| = \\sqrt{${squares}} = \\sqrt{${nL(t, n)}}${
    r === undefined ? ` \\approx ${nL(t, round(Math.sqrt(n), 2))}` : ` = ${nL(t, r)}`
  }`
}

const exact = (t: Toolkit) => t.say(`${KB}.exact`)

function render(d: VecCrossData, t: Toolkit) {
  switch (d.form) {
    case 'area2d':
      return d.P
        ? {
            ...t.say(`${K}.prompt.area2d-triangle`, {
              A: pointSaid(t, 'A', d.P[0]!),
              B: pointSaid(t, 'B', d.P[1]!),
              C: pointSaid(t, 'C', d.P[2]!),
            }),
            input: { kind: 'number' as const, keypad: 'decimal' as const, before: '$A =$' },
          }
        : {
            ...t.say(`${K}.prompt.area2d`, {
              a: vecSaid(t, d.a, lower('a')),
              b: vecSaid(t, d.b, lower('b')),
            }),
            input: { kind: 'number' as const, keypad: 'decimal' as const, before: '$A =$' },
          }
    case 'product':
      return {
        ...t.say(`${K}.prompt.product`, {
          a: vecSaid(t, d.a, lower('a')),
          b: vecSaid(t, d.b, lower('b')),
        }),
        input: vectorInput(3),
      }
    case 'area':
      return {
        ...join(
          t.say(`${K}.prompt.area`, {
            a: vecSaid(t, d.a, lower('a')),
            b: vecSaid(t, d.b, lower('b')),
          }),
          exact(t),
        ),
        input: { kind: 'expression' as const, variables: [], before: '$A =$' },
      }
    case 'triangle':
      return {
        ...join(
          t.say(`${K}.prompt.triangle`, {
            A: pointSaid(t, 'A', d.A),
            B: pointSaid(t, 'B', d.B),
            C: pointSaid(t, 'C', d.C),
          }),
          exact(t),
        ),
        input: { kind: 'expression' as const, variables: [], before: '$A =$' },
      }
    case 'normal':
      return {
        ...t.say(`${K}.prompt.normal`, {
          A: pointSaid(t, 'A', d.A),
          B: pointSaid(t, 'B', d.B),
          C: pointSaid(t, 'C', d.C),
        }),
        input: vectorInput(3),
      }
  }
}

function explain(d: VecCrossData, t: Toolkit): Step[] {
  const [a, b] = pair(d)
  const AB = arrow('A', 'B')
  const AC = arrow('A', 'C')
  const pointsStep = (): Step => ({
    ...t.say(`${K}.step.vectors`),
    math: `${AB.latex} = ${vecL(t, a)}, \\quad ${AC.latex} = ${vecL(t, b)}`,
  })
  switch (d.form) {
    case 'area2d': {
      const det = det2(a, b)
      const steps: Step[] = []
      if (d.P) steps.push(pointsStep())
      steps.push({
        ...t.say(`${K}.step.det`),
        math: `A_{\\square} = |${pL(t, a[0]!)} \\cdot ${pL(t, b[1]!)} - ${pL(t, a[1]!)} \\cdot ${pL(
          t,
          b[0]!,
        )}| = |${nL(t, det)}| = ${nL(t, Math.abs(det))}`,
      })
      if (d.P) steps.push(t.say(`${K}.step.half`, { p: Math.abs(det), A: rat(Math.abs(det), 2) }))
      else steps.push(t.say(`${K}.step.det-result`, { A: Math.abs(det) }))
      return steps
    }
    case 'product':
    case 'normal': {
      const na = d.form === 'product' ? lower('a') : AB
      const nb = d.form === 'product' ? lower('b') : AC
      return [
        ...(d.form === 'normal' ? [t.say(`${K}.step.normal-plan`), pointsStep()] : []),
        { ...t.say(`${K}.step.pattern`), math: crossMath(t, na, nb, a, b) },
        { ...t.say(`${K}.step.check`), math: checkMath(t, a, b) },
        t.say(`${K}.step.result`, {
          v: vecSaid(t, cross(a, b), {
            latex: `${na.latex} \\times ${nb.latex}`,
            spoken: t.say(`${K}.spoken.product`, { a: na.spoken, b: nb.spoken }).spoken,
          }),
        }),
      ]
    }
    case 'area':
    case 'triangle': {
      const tri = isTriangle(d)
      const na = tri ? AB : lower('a')
      const nb = tri ? AC : lower('b')
      const n = norm2(cross(a, b))
      return [
        ...(tri ? [pointsStep()] : []),
        { ...t.say(`${K}.step.pattern`), math: crossMath(t, na, nb, a, b) },
        { ...t.say(`${K}.step.length`), math: lengthMath(t, na, nb, cross(a, b)) },
        tri
          ? t.say(`${K}.step.triangle-half`, { A: halfRootExpr(n) })
          : t.say(`${K}.step.area-result`, { A: rootExpr(n) }),
      ]
    }
  }
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], VecCrossData>> = {
  1: { form: 'area2d', a: [-3, 4], b: [2, 2] },
  2: { form: 'product', a: [-1, -2, 0], b: [-2, -2, -4] },
  3: { form: 'area', a: [2, -4, 4], b: [-1, -3, -1] },
  4: { form: 'triangle', A: [4, 4, 3], B: [1, -2, 1], C: [-1, 2, 4] },
  5: { form: 'normal', A: [0, 3, 4], B: [3, -2, 0], C: [1, -3, 0] },
}

export const vecCrossGenerator = defineGenerator({
  id: 'vec.cross.basic',
  skill: 'vec.cross',
  levels: LEVELS,
  candidate: (level, rng): VecCrossData => generateStage(level.stage, rng),
  fallback: (level) => FALLBACK[level.stage],
  attempts: 100,
  check: (d, level) => fits(d, level),
  answer(d) {
    const value = correctValue(d)
    switch (value.kind) {
      case 'compound':
        return vectorAnswer(value.values)
      case 'expression':
        return { kind: 'expression', value: value.value }
      case 'number':
        return { kind: 'number', value: value.value }
      default:
        throw new Error('unexpected answer')
    }
  },
  bugs: crossBugs,
  render,
  explain,
  hints(d, t) {
    return [t.say(`${K}.hint.${d.form}.1`), t.say(`${K}.hint.${d.form}.2`)]
  },
  feedback(tag, _d, t) {
    return t.say(`${K}.feedback.${tag.slice(K.length + 1)}`)
  },
})
