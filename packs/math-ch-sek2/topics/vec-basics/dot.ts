/**
 * vec.dot.basic (theory.md sections 3 and 7): level 1 the dot product from components (plane and
 * space; sometimes as a choice with a vector among the options), level 2 the angle between two
 * vectors (calculator, one decimal), level 3 "are a and b orthogonal?" (choice), level 4 a parameter
 * t so that two vectors are orthogonal (whole t), level 5 the angle at B in a triangle ABC in space.
 */
import { R, rat, type AnswerValue, type Rational, type Rng } from '@openmathesis/core'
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
  roundTo,
} from '@openmathesis/pack-sdk'
import {
  angleOf,
  arrow,
  colL,
  dot,
  intSqrt,
  join,
  KB,
  lower,
  mathSaid,
  nL,
  nonzero,
  norm,
  norm2,
  parallel,
  pL,
  pointSaid,
  round,
  sub,
  vecL,
  vecSaid,
  type Vec,
  type VName,
} from './vec.ts'

const K = 'vec.dot'
const ANGLE_TOLERANCE = rat(1, 10)

export type VecDotData =
  | { readonly form: 'product'; readonly a: Vec; readonly b: Vec }
  /** The product as a choice; options rotated by `shift`. */
  | { readonly form: 'choice'; readonly a: Vec; readonly b: Vec; readonly shift: number }
  | { readonly form: 'angle'; readonly a: Vec; readonly b: Vec }
  | { readonly form: 'orthogonal'; readonly a: Vec; readonly b: Vec }
  /** a with the unknown t at index `at` (a[at] is the solution). */
  | { readonly form: 'param'; readonly a: Vec; readonly b: Vec; readonly at: number }
  | { readonly form: 'triangle'; readonly A: Vec; readonly B: Vec; readonly C: Vec }

type Stage = 1 | 2 | 3 | 4 | 5

interface DotLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly DotLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Skalarprodukt berechnen',
      'Calculer le produit scalaire',
      'Calcolare il prodotto scalare',
      'Computing the dot product',
      'Calcular il product scalar',
    ),
  },
  {
    b: -0.4,
    stage: 2,
    names: localized(
      'Winkel zwischen Vektoren',
      'Angle entre deux vecteurs',
      'Angolo tra vettori',
      'Angle between vectors',
      'Angul tranter vectors',
    ),
  },
  {
    b: 0.1,
    stage: 3,
    names: localized(
      'Orthogonal oder nicht?',
      'Orthogonaux ou non ?',
      'Ortogonali o no?',
      'Orthogonal or not?',
      'Ortogonal u betg?',
    ),
  },
  {
    b: 0.7,
    stage: 4,
    names: localized(
      'Parameter für Orthogonalität',
      'Paramètre pour l’orthogonalité',
      'Parametro per l’ortogonalità',
      'Parameter for orthogonality',
      'Parameter per l’ortogonalitad',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Winkel im Dreieck',
      'Angle dans un triangle',
      'Angolo in un triangolo',
      'Angle in a triangle',
      'Angul en in triangel',
    ),
  },
]

export const DOT_TAG = {
  signLost: 'vec.dot.sign-lost',
  vector: 'vec.dot.vector-result',
  sin: 'vec.dot.angle-sin',
  vertex: 'vec.dot.angle-vertex-direction',
  paramSign: 'vec.dot.param-sign',
  paramParallel: 'vec.dot.param-parallel',
} as const

// Generating -----------------------------------------------------------------------------

const vec = (rng: Rng, dim: number, max = 6) => Array.from({ length: dim }, () => nonzero(rng, max))
const products = (a: Vec, b: Vec) => a.map((x, i) => x * b[i]!)
const signLost = (a: Vec, b: Vec) => products(a, b).reduce((s, p) => s + Math.abs(p), 0)
const hasNegative = (a: Vec, b: Vec) => products(a, b).some((p) => p < 0)
/** The cosine of the angle between a and b. */
const cosOf = (a: Vec, b: Vec) => dot(a, b) / (norm(a) * norm(b))

function makeProduct(rng: Rng): VecDotData {
  if (rng.chance(0.3)) {
    for (;;) {
      const a = vec(rng, 2)
      const b = vec(rng, 2)
      const v = choiceValues(a, b)
      if (new Set(v.map((x) => (typeof x === 'number' ? x : `v${x.join(',')}`))).size === 4)
        return { form: 'choice', a, b, shift: rng.int(0, 3) }
    }
  }
  const dim = rng.chance(0.5) ? 2 : 3
  for (;;) {
    const a = vec(rng, dim)
    const b = vec(rng, dim)
    if (hasNegative(a, b) || rng.chance(0.3)) return { form: 'product', a, b }
  }
}

function makeAngle(rng: Rng): VecDotData {
  const dim = rng.chance(0.5) ? 2 : 3
  for (;;) {
    const a = vec(rng, dim)
    const b = vec(rng, dim)
    if (angleOk(a, b)) return { form: 'angle', a, b }
  }
}

/** Not near 0°, 90° or 180°. */
function angleOk(a: Vec, b: Vec): boolean {
  const c = cosOf(a, b)
  const phi = angleOf(a, b)
  return Math.abs(c) <= 0.95 && Math.abs(phi - 90) >= 3 && !parallel(a, b)
}

function makeOrthogonal(rng: Rng): VecDotData {
  const dim = rng.chance(0.3) ? 2 : 3
  const yes = rng.chance(0.5)
  for (;;) {
    const a = vec(rng, dim, 5)
    let b: number[]
    if (dim === 2) {
      const k = nonzero(rng, 2)
      b = yes ? [-k * a[1]!, k * a[0]!] : vec(rng, 2, 6)
    } else {
      b = [nonzero(rng, 5), nonzero(rng, 5), 0]
      const rest = a[0]! * b[0]! + a[1]! * b[1]!
      if (yes) {
        if (rest % a[2]! !== 0) continue
        b[2] = -rest / a[2]!
      } else b[2] = nonzero(rng, 5)
    }
    const p = dot(a, b)
    if (b.some((x) => x === 0 || Math.abs(x) > 12)) continue
    // Not orthogonal: a small product, so that the answer is not obvious.
    if (!yes && (p === 0 || Math.abs(p) > 4)) continue
    if (parallel(a, b)) continue
    return { form: 'orthogonal', a, b }
  }
}

function makeParam(rng: Rng): VecDotData {
  const dim = rng.chance(0.5) ? 2 : 3
  const at = rng.int(0, dim - 1)
  for (;;) {
    const a = vec(rng, dim)
    const b = vec(rng, dim, 5)
    const rest = dot(a, b) - a[at]! * b[at]!
    if (rest % b[at]! !== 0) continue
    const t = -rest / b[at]!
    if (t === 0 || Math.abs(t) > 12) continue
    a[at] = t
    return { form: 'param', a, b, at }
  }
}

function makeTriangle(rng: Rng): VecDotData {
  for (;;) {
    const B = Array.from({ length: 3 }, () => rng.int(-3, 5))
    const A = Array.from({ length: 3 }, () => rng.int(-4, 6))
    const C = Array.from({ length: 3 }, () => rng.int(-4, 6))
    const ba = sub(A, B)
    const bc = sub(C, B)
    if (norm2(ba) === 0 || norm2(bc) === 0 || !angleOk(ba, bc)) continue
    if (dot(ba, bc) === 0) continue
    return { form: 'triangle', A, B, C }
  }
}

function generateStage(stage: Stage, rng: Rng): VecDotData {
  switch (stage) {
    case 1:
      return makeProduct(rng)
    case 2:
      return makeAngle(rng)
    case 3:
      return makeOrthogonal(rng)
    case 4:
      return makeParam(rng)
    case 5:
      return makeTriangle(rng)
  }
}

// Answers --------------------------------------------------------------------------------

/** Choice options before the rotation: a·b, the vector of products, |products| summed, a₁b₂ + a₂b₁. */
function choiceValues(a: Vec, b: Vec): (number | Vec)[] {
  return [dot(a, b), products(a, b), signLost(a, b), a[0]! * b[1]! + a[1]! * b[0]!]
}
/** Index shown for option i before the rotation. */
const shown = (i: number, shift: number) => (i + shift) % 4

/** The two vectors of the angle: a, b or BA, BC. */
const anglePair = (d: VecDotData): [Vec, Vec] =>
  d.form === 'triangle' ? [sub(d.A, d.B), sub(d.C, d.B)] : [d.a, d.b]
const angleValue = (d: VecDotData) => {
  const [a, b] = anglePair(d)
  return angleOf(a, b)
}

function correctValue(d: VecDotData): AnswerValue {
  switch (d.form) {
    case 'product':
      return numberValue(dot(d.a, d.b))
    case 'choice':
      return { kind: 'choice', index: shown(0, d.shift) }
    case 'angle':
    case 'triangle':
      return numberValue(roundTo(angleValue(d), 1))
    case 'orthogonal':
      return { kind: 'choice', index: dot(d.a, d.b) === 0 ? 0 : 1 }
    case 'param':
      return numberValue(d.a[d.at]!)
  }
}

/** A rounded angle bug, dropped when within the tolerance of the answer or not positive. */
function angleBug(tag: string, x: number, correct: number): BugDef | undefined {
  const r = round(x, 1)
  if (r <= 0 || Math.abs(r - correct) <= 0.1 + 1e-9) return undefined
  return { tag, answer: numberValue(roundTo(r, 1)) }
}

/** t when the sign of one product is flipped (the first negative one, else the first). */
function paramSignFlip(d: { a: Vec; b: Vec; at: number }): Rational {
  const others = products(d.a, d.b).map((p, i) => (i === d.at ? 0 : p))
  const i = others.findIndex((p) => p < 0)
  const j = i >= 0 ? i : others.findIndex((p) => p !== 0)
  const rest = others.reduce((s, p) => s + p, 0) - 2 * (others[j] ?? 0)
  return rat(-rest, d.b[d.at])
}

function dotBugs(d: VecDotData): BugDef[] {
  const correct = correctValue(d)
  switch (d.form) {
    case 'product':
      return distinctBugs(correct, [
        hasNegative(d.a, d.b)
          ? { tag: DOT_TAG.signLost, answer: numberValue(signLost(d.a, d.b)) }
          : undefined,
      ])
    case 'choice':
      return distinctBugs(correct, [
        { tag: DOT_TAG.vector, answer: { kind: 'choice', index: shown(1, d.shift) } },
        { tag: DOT_TAG.signLost, answer: { kind: 'choice', index: shown(2, d.shift) } },
      ])
    case 'angle':
    case 'triangle': {
      const phi = angleValue(d)
      const c = round(phi, 1)
      return distinctBugs(correct, [
        d.form === 'triangle' ? angleBug(DOT_TAG.vertex, 180 - phi, c) : undefined,
        angleBug(DOT_TAG.sin, phi < 90 ? 90 - phi : phi - 90, c),
      ])
    }
    case 'orthogonal':
      return dot(d.a, d.b) === 0
        ? [{ tag: DOT_TAG.signLost, answer: { kind: 'choice', index: 1 } }]
        : []
    case 'param': {
      const bugs: (BugDef | undefined)[] = [
        { tag: DOT_TAG.paramSign, answer: numberValue(paramSignFlip(d)) },
      ]
      if (d.a.length === 2 && d.at === 0 && d.b[1] !== 0)
        bugs.push({
          tag: DOT_TAG.paramParallel,
          answer: numberValue(rat(d.a[1]! * d.b[0]!, d.b[1])),
        })
      return distinctBugs(correct, bugs)
    }
  }
}

function fits(d: VecDotData, level: DotLevel): string[] {
  const out: string[] = []
  const forms: Record<Stage, VecDotData['form'][]> = {
    1: ['product', 'choice'],
    2: ['angle'],
    3: ['orthogonal'],
    4: ['param'],
    5: ['triangle'],
  }
  if (!forms[level.stage].includes(d.form)) out.push(`form ${d.form} not in this level`)
  const [a, b] = anglePair(d)
  if (norm2(a) === 0 || norm2(b) === 0) out.push('no zero vector')
  if (d.form !== 'triangle' && a.length !== b.length) out.push('same dimension')
  switch (d.form) {
    case 'choice': {
      const v = choiceValues(d.a, d.b)
      if (new Set(v.map((x) => (typeof x === 'number' ? x : `v${x.join(',')}`))).size !== 4)
        out.push('four different options')
      break
    }
    case 'angle':
    case 'triangle':
      if (!angleOk(a, b)) out.push('angle not near 0°, 90° or 180°')
      break
    case 'orthogonal':
      if (parallel(d.a, d.b)) out.push('not parallel')
      break
    case 'param':
      if (dot(d.a, d.b) !== 0) out.push('a ⊥ b at the solution')
      if (!Number.isInteger(d.a[d.at]!)) out.push('whole t')
      break
  }
  return out
}

// Writing --------------------------------------------------------------------------------

/** a·b = 2·(−1) + (−3)·4 = −14 */
function productMath(t: Toolkit, name: string, a: Vec, b: Vec): string {
  const terms = a.map((x, i) => `${pL(t, x)} \\cdot ${pL(t, b[i]!)}`).join(' + ')
  return `${name} = ${terms} = ${nL(t, dot(a, b))}`
}

/** |v| as LaTeX: 5 or √14. */
const lenL = (t: Toolkit, v: Vec) => {
  const n = norm2(v)
  const r = intSqrt(n)
  return r === undefined ? `\\sqrt{${nL(t, n)}}` : nL(t, r)
}

/** Steps cos φ = … and φ = arccos(…), for the vectors x and y named nx, ny. */
function angleSteps(t: Toolkit, x: Vec, y: Vec, nx: VName, ny: VName, g: string): Step[] {
  const p = dot(x, y)
  const q = cosOf(x, y)
  const phi = angleOf(x, y)
  return [
    {
      ...t.say(`${K}.step.product`),
      math: productMath(t, `${nx.latex} \\cdot ${ny.latex}`, x, y),
    },
    {
      ...t.say(`${K}.step.lengths`),
      math: `|${nx.latex}| = ${lenL(t, x)}, \\quad |${ny.latex}| = ${lenL(t, y)}`,
    },
    {
      ...t.say(`${K}.step.cos`),
      math: `\\cos ${g} = \\frac{${nx.latex} \\cdot ${ny.latex}}{|${nx.latex}| \\cdot |${ny.latex}|} = \\frac{${nL(
        t,
        p,
      )}}{${lenL(t, x)} \\cdot ${lenL(t, y)}} \\approx ${nL(t, round(q, 4))}`,
    },
    {
      ...t.say(p < 0 ? `${K}.step.arccos-obtuse` : `${K}.step.arccos-acute`),
      math: `${g} = \\arccos\\left(${nL(t, round(q, 4))}\\right) \\approx ${nL(t, round(phi, 1))}^\\circ`,
    },
  ]
}

/** a with t in place of one component. */
function paramVecSaid(t: Toolkit, d: { a: Vec; at: number }): Said {
  const entries = d.a.map((x, i) => (i === d.at ? 't' : nL(t, x)))
  const list = d.a.map((x, i) => (i === d.at ? 't' : t.speak(R.fromNumber(x)))).join(', ')
  return mathSaid(
    `\\vec{a} = ${colL(entries)}`,
    t.say(`${KB}.spoken.named`, { name: 'a', list }).spoken,
  )
}

const calc = (t: Toolkit) => t.say(`${KB}.calculator-round1`)

function render(d: VecDotData, t: Toolkit) {
  const a = () => (d.form === 'triangle' ? undefined : vecSaid(t, d.a, lower('a')))
  const b = () => (d.form === 'triangle' ? undefined : vecSaid(t, d.b, lower('b')))
  switch (d.form) {
    case 'product':
      return {
        ...t.say(`${K}.prompt.product`, { a: a()!, b: b()! }),
        input: {
          kind: 'number' as const,
          keypad: 'signed' as const,
          before: '$\\vec{a} \\cdot \\vec{b} =$',
        },
      }
    case 'choice': {
      const values = choiceValues(d.a, d.b)
      const options: string[] = new Array<string>(4)
      values.forEach((v, i) => {
        options[shown(i, d.shift)] = typeof v === 'number' ? `$${nL(t, v)}$` : `$${vecL(t, v)}$`
      })
      return {
        ...t.say(`${K}.prompt.choice`, { a: a()!, b: b()! }),
        input: { kind: 'choice' as const, options },
      }
    }
    case 'angle':
      return {
        ...join(t.say(`${K}.prompt.angle`, { a: a()!, b: b()! }), calc(t)),
        input: {
          kind: 'number' as const,
          keypad: 'decimal' as const,
          before: '$\\varphi \\approx$',
          unit: { text: '°' },
        },
      }
    case 'orthogonal':
      return {
        ...t.say(`${K}.prompt.orthogonal`, { a: a()!, b: b()! }),
        input: {
          kind: 'choice' as const,
          options: [t.msg(`${K}.option.yes`), t.msg(`${K}.option.no`)],
        },
      }
    case 'param':
      return {
        ...t.say(`${K}.prompt.param`, { a: paramVecSaid(t, d), b: b()! }),
        input: { kind: 'number' as const, keypad: 'signed' as const, before: '$t =$' },
      }
    case 'triangle':
      return {
        ...join(
          t.say(`${K}.prompt.triangle`, {
            A: pointSaid(t, 'A', d.A),
            B: pointSaid(t, 'B', d.B),
            C: pointSaid(t, 'C', d.C),
          }),
          calc(t),
        ),
        input: {
          kind: 'number' as const,
          keypad: 'decimal' as const,
          before: '$\\beta \\approx$',
          unit: { text: '°' },
        },
      }
  }
}

function explain(d: VecDotData, t: Toolkit): Step[] {
  const va = lower('a')
  const vb = lower('b')
  switch (d.form) {
    case 'product':
    case 'choice':
      return [
        {
          ...t.say(`${K}.step.product`),
          math: productMath(t, '\\vec{a} \\cdot \\vec{b}', d.a, d.b),
        },
        t.say(`${K}.step.a-number`, { p: dot(d.a, d.b) }),
      ]
    case 'angle':
      return angleSteps(t, d.a, d.b, va, vb, '\\varphi')
    case 'orthogonal': {
      const yes = dot(d.a, d.b) === 0
      return [
        {
          ...t.say(`${K}.step.product`),
          math: productMath(t, '\\vec{a} \\cdot \\vec{b}', d.a, d.b),
        },
        t.say(yes ? `${K}.step.orthogonal-yes` : `${K}.step.orthogonal-no`, { p: dot(d.a, d.b) }),
      ]
    }
    case 'param': {
      const tv = d.a[d.at]!
      const bt = d.b[d.at]!
      const rest = dot(d.a, d.b) - tv * bt
      const terms = d.a
        .map((x, i) =>
          i === d.at ? `${pL(t, bt)} \\cdot t` : `${pL(t, x)} \\cdot ${pL(t, d.b[i]!)}`,
        )
        .join(' + ')
      const btL = bt === 1 ? '' : bt === -1 ? '-' : nL(t, bt)
      const restL = rest === 0 ? '' : rest < 0 ? ` - ${nL(t, -rest)}` : ` + ${nL(t, rest)}`
      return [
        t.say(`${K}.step.param-zero`),
        {
          ...t.say(`${K}.step.param-equation`),
          math: `${terms} = 0 \\quad\\Rightarrow\\quad ${btL}t${restL} = 0`,
        },
        {
          ...t.say(`${K}.step.param-solve`),
          math: `t = \\frac{${nL(t, -rest)}}{${nL(t, bt)}} = ${nL(t, tv)}`,
        },
        {
          ...t.say(`${K}.step.param-check`, { t: tv }),
          math: productMath(t, '\\vec{a} \\cdot \\vec{b}', d.a, d.b),
        },
      ]
    }
    case 'triangle': {
      const ba = sub(d.A, d.B)
      const bc = sub(d.C, d.B)
      const nBA = arrow('B', 'A')
      const nBC = arrow('B', 'C')
      return [
        {
          ...t.say(`${K}.step.from-vertex`),
          math: `${nBA.latex} = ${vecL(t, ba)}, \\quad ${nBC.latex} = ${vecL(t, bc)}`,
        },
        ...angleSteps(t, ba, bc, nBA, nBC, '\\beta'),
      ]
    }
  }
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], VecDotData>> = {
  1: { form: 'product', a: [-1, 2], b: [5, 6] },
  2: { form: 'angle', a: [2, -6], b: [-1, -4] },
  3: { form: 'orthogonal', a: [1, 2], b: [3, -2] },
  4: { form: 'param', a: [4, -4], b: [4, 4], at: 1 },
  5: { form: 'triangle', A: [2, 2, 2], B: [2, 2, -3], C: [6, -4, 2] },
}

export const vecDotGenerator = defineGenerator({
  id: 'vec.dot.basic',
  skill: 'vec.dot',
  levels: LEVELS,
  candidate: (level, rng): VecDotData => generateStage(level.stage, rng),
  fallback: (level) => FALLBACK[level.stage],
  attempts: 100,
  check: (d, level) => fits(d, level),
  answer(d) {
    const value = correctValue(d)
    if (value.kind === 'choice')
      return { kind: 'choice', count: d.form === 'choice' ? 4 : 2, correct: value.index }
    const v = value.kind === 'number' ? value.value : rat(0)
    return d.form === 'angle' || d.form === 'triangle'
      ? { kind: 'number', value: v, tolerance: ANGLE_TOLERANCE }
      : { kind: 'number', value: v }
  },
  bugs: dotBugs,
  render,
  explain,
  hints(d, t) {
    return [t.say(`${K}.hint.${d.form}.1`), t.say(`${K}.hint.${d.form}.2`)]
  },
  feedback(tag, _d, t) {
    return t.say(`${K}.feedback.${tag.slice(K.length + 1)}`)
  },
})
