/**
 * vec.coords.basic (theory.md sections 3 and 7): level 1 the vector AB between two points in the
 * plane, level 2 sums, differences and multiples in the plane, level 3 the same in space, level 4
 * the midpoint of AB (or B from A and the midpoint), level 5 the fourth vertex of a parallelogram
 * (any vertex missing; in space as a position vector), level 6 collinearity: a missing component s
 * so that two vectors are parallel, or "do A, B, C lie on one line?".
 */
import { E, rat, type AnswerValue, type Expr, type Rng } from '@openmathesis/core'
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
  add,
  isZero,
  arrow,
  colL,
  lower,
  mathSaid,
  nL,
  nonzero,
  parallel,
  pL,
  pointL,
  pointSaid,
  sameVec,
  scale,
  sub,
  vecBug,
  vecL,
  vecSaid,
  vectorAnswer,
  vectorInput,
  vectorValue,
  type Vec,
} from './vec.ts'

const K = 'vec.coords'
const NAMES = ['A', 'B', 'C', 'D'] as const

export type VecCoordsData =
  /** The vector from A to B. */
  | { readonly form: 'between'; readonly A: Vec; readonly B: Vec }
  /** k·a + m·b (m = 0: k·a only). */
  | {
      readonly form: 'combine'
      readonly a: Vec
      readonly b: Vec
      readonly k: number
      readonly m: number
    }
  /** The midpoint of AB (plane, point answer). */
  | { readonly form: 'midpoint'; readonly A: Vec; readonly B: Vec }
  /** B from A and the midpoint M (plane, point answer). */
  | { readonly form: 'endpoint'; readonly A: Vec; readonly M: Vec }
  /** Parallelogram ABCD (all four vertices); vertex `missing` is asked. */
  | { readonly form: 'fourth'; readonly P: readonly Vec[]; readonly missing: number }
  /** s = u₃ so that u ∥ w; w = k·u with k = kn/kd. */
  | {
      readonly form: 'collinear'
      readonly u: Vec
      readonly w: Vec
      readonly kn: number
      readonly kd: number
    }
  /** Do A, B, C lie on one line? */
  | { readonly form: 'on-line'; readonly A: Vec; readonly B: Vec; readonly C: Vec }

type Stage = 1 | 2 | 3 | 4 | 5 | 6

interface CoordsLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly CoordsLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Vektor zwischen zwei Punkten',
      'Vecteur entre deux points',
      'Vettore tra due punti',
      'Vector between two points',
      'Vectur tranter dus puncts',
    ),
  },
  {
    b: -0.6,
    stage: 2,
    names: localized(
      'Summe, Differenz, Vielfaches',
      'Somme, différence, multiple',
      'Somma, differenza, multiplo',
      'Sum, difference, multiple',
      'Summa, differenza, multipel',
    ),
  },
  {
    b: 0,
    stage: 3,
    names: localized('Im Raum', 'Dans l’espace', 'Nello spazio', 'In space', 'En il spazi'),
  },
  {
    b: 0.4,
    stage: 4,
    names: localized(
      'Mittelpunkt einer Strecke',
      'Milieu d’un segment',
      'Punto medio di un segmento',
      'Midpoint of a segment',
      'Center dal segment',
    ),
  },
  {
    b: 0.9,
    stage: 5,
    names: localized(
      'Vierte Ecke eines Parallelogramms',
      'Quatrième sommet d’un parallélogramme',
      'Quarto vertice di un parallelogramma',
      'Fourth vertex of a parallelogram',
      'Quart chantun dad in parallelogram',
    ),
  },
  {
    b: 1.3,
    stage: 6,
    names: localized('Kollinear', 'Colinéaire', 'Collineare', 'Collinear', 'Collinear'),
  },
]

export const COORDS_TAG = {
  reversed: 'vec.coords.ab-reversed',
  noHalf: 'vec.coords.midpoint-no-half',
  halfVector: 'vec.coords.midpoint-vector',
  wrongPair: 'vec.coords.fourth-vertex-wrong-pair',
  minusLost: 'vec.coords.minus-sign-lost',
  oneComponent: 'vec.coords.scalar-one-component',
  additive: 'vec.coords.collinear-additive',
} as const

// Generating -----------------------------------------------------------------------------

const point = (rng: Rng, dim: number, lo = -9, hi = 9): number[] =>
  Array.from({ length: dim }, () => rng.int(lo, hi))
const nonzeroVec = (rng: Rng, dim: number, max: number): number[] =>
  Array.from<unknown, number>({ length: dim }, () => (rng.chance(0.15) ? 0 : nonzero(rng, max)))

function makeBetween(rng: Rng, dim: number): VecCoordsData {
  const A = point(rng, dim)
  let B = point(rng, dim)
  if (sameVec(A, B) || B.some((x, i) => x === A[i] && dim === 2))
    B = add(A, nonzeroVec(rng, dim, 6))
  return { form: 'between', A, B }
}

/** [k, m] pairs: a + b, a − b, k·a, k·a + b, k·a − b, k·a + m·b. */
function makeCombine(rng: Rng, dim: number): VecCoordsData {
  const kind = rng.int(0, 5)
  const k = kind <= 1 ? 1 : rng.pick([2, 3, 4, -2, -3])
  const m = [1, -1, 0, 1, -1, rng.pick([2, 3, -2, -3])][kind]!
  const a = nonzeroVec(rng, dim, 6)
  const b = nonzeroVec(rng, dim, 6)
  // Most differences subtract a vector with a negative component (the sign trap).
  if (m < 0 && b.every((x) => x >= 0) && rng.chance(0.7)) b[rng.int(0, dim - 1)] = -rng.int(1, 6)
  if (isZero(a)) a[0] = 2
  if (m !== 0 && isZero(b)) b[0] = -3
  return { form: 'combine', a, b, k, m }
}

function makeMidpoint(rng: Rng): VecCoordsData {
  const A = point(rng, 2)
  // Even sums for whole midpoints: B ≡ A mod 2, B ≠ A.
  const B = A.map((x) => x + 2 * nonzero(rng, 5))
  if (rng.chance(0.35)) {
    const M = A.map((x, i) => (x + B[i]!) / 2)
    return { form: 'endpoint', A, M }
  }
  return { form: 'midpoint', A, B }
}

function makeFourth(rng: Rng): VecCoordsData {
  const dim = rng.chance(0.6) ? 2 : 3
  for (;;) {
    const A = point(rng, dim, -6, 6)
    const ab = nonzeroVec(rng, dim, 5)
    const ad = nonzeroVec(rng, dim, 5)
    if (parallel(ab, ad)) continue
    const B = add(A, ab)
    const D = add(A, ad)
    const C = add(B, ad)
    const P = [A, B, C, D]
    // The wrong-pair answer must differ from the right one (it does unless AB = 0).
    if (P.some((p) => p.some((x) => Math.abs(x) > 12))) continue
    return { form: 'fourth', P, missing: rng.int(0, 3) }
  }
}

function makeCollinear(rng: Rng): VecCoordsData {
  const [kn, kd] = rng.pick([
    [2, 1],
    [3, 1],
    [4, 1],
    [-2, 1],
    [-3, 1],
    [1, 2],
    [-1, 2],
  ] as const)
  for (;;) {
    const u = [nonzero(rng, 6), nonzero(rng, 6), nonzero(rng, 6)].map((x) => x * kd)
    const w = u.map((x) => (x * kn) / kd)
    // The additive mistake must give another number than s.
    if (w[2]! - (w[0]! - u[0]!) === u[2]) continue
    if (w.some((x) => Math.abs(x) > 24)) continue
    return { form: 'collinear', u, w, kn, kd }
  }
}

function makeOnLine(rng: Rng): VecCoordsData {
  const A = point(rng, 3, -5, 5)
  const ab = nonzeroVec(rng, 3, 3)
  if (isZero(ab)) ab[1] = 2
  const B = add(A, ab)
  const r = rng.pick([2, 3, -1, -2])
  const C = add(A, scale(r, ab))
  if (rng.chance(0.5)) {
    const i = rng.int(0, 2)
    C[i] = C[i]! + nonzero(rng, 2)
  }
  return { form: 'on-line', A, B, C }
}

function generateStage(stage: Stage, rng: Rng): VecCoordsData {
  switch (stage) {
    case 1:
      return makeBetween(rng, 2)
    case 2:
      return makeCombine(rng, 2)
    case 3:
      return rng.chance(0.5) ? makeBetween(rng, 3) : makeCombine(rng, 3)
    case 4:
      return makeMidpoint(rng)
    case 5:
      return makeFourth(rng)
    case 6:
      return rng.chance(0.65) ? makeCollinear(rng) : makeOnLine(rng)
  }
}

// Answers --------------------------------------------------------------------------------

const combined = (d: { a: Vec; b: Vec; k: number; m: number }) =>
  add(scale(d.k, d.a), scale(d.m, d.b))
const midpointOf = (A: Vec, B: Vec) => A.map((x, i) => (x + B[i]!) / 2)
/** The vertex at index i, cyclic. */
const at = (P: readonly Vec[], i: number) => P[(i + 4) % 4]!
/** The missing vertex X = next + (previous − opposite). */
const fourthOf = (P: readonly Vec[], m: number) =>
  add(at(P, m + 1), sub(at(P, m - 1), at(P, m + 2)))
const onLine = (A: Vec, B: Vec, C: Vec) => parallel(sub(B, A), sub(C, A))

const pointValue = (p: Vec): AnswerValue => ({ kind: 'point', x: p[0]!, y: p[1]! })

function correctValue(d: VecCoordsData): AnswerValue {
  switch (d.form) {
    case 'between':
      return vectorValue(sub(d.B, d.A))
    case 'combine':
      return vectorValue(combined(d))
    case 'midpoint':
      return pointValue(midpointOf(d.A, d.B))
    case 'endpoint':
      return pointValue(sub(scale(2, d.M), d.A))
    case 'fourth': {
      const X = fourthOf(d.P, d.missing)
      return X.length === 2 ? pointValue(X) : vectorValue(X)
    }
    case 'collinear':
      return numberValue(d.u[2]!)
    case 'on-line':
      return { kind: 'choice', index: onLine(d.A, d.B, d.C) ? 0 : 1 }
  }
}

function coordsBugs(d: VecCoordsData): BugDef[] {
  const correct = correctValue(d)
  switch (d.form) {
    case 'between':
      return distinctBugs(correct, [vecBug(COORDS_TAG.reversed, sub(d.A, d.B))])
    case 'combine': {
      const bugs: (BugDef | undefined)[] = []
      if (d.m < 0 && d.b.some((x) => x < 0)) {
        const lost = d.a.map((x, i) => d.k * x - Math.abs(d.m * d.b[i]!))
        bugs.push(vecBug(COORDS_TAG.minusLost, lost))
      }
      if (d.k !== 1) {
        const first = d.a.map((x, i) => (i === 0 ? d.k * x : x))
        bugs.push(vecBug(COORDS_TAG.oneComponent, add(first, scale(d.m, d.b))))
      }
      return distinctBugs(correct, bugs)
    }
    case 'midpoint':
      return distinctBugs(correct, [
        { tag: COORDS_TAG.noHalf, answer: pointValue(add(d.A, d.B)) },
        { tag: COORDS_TAG.halfVector, answer: pointValue(scale(0.5, sub(d.B, d.A))) },
      ])
    case 'endpoint':
      return []
    case 'fourth': {
      const m = d.missing
      const wrong = add(at(d.P, m + 2), sub(at(d.P, m - 1), at(d.P, m + 1)))
      return distinctBugs(correct, [
        wrong.length === 2
          ? { tag: COORDS_TAG.wrongPair, answer: pointValue(wrong) }
          : vecBug(COORDS_TAG.wrongPair, wrong),
      ])
    }
    case 'collinear':
      return distinctBugs(correct, [
        { tag: COORDS_TAG.additive, answer: numberValue(d.w[2]! - (d.w[0]! - d.u[0]!)) },
      ])
    case 'on-line':
      return []
  }
}

function fits(d: VecCoordsData, level: CoordsLevel): string[] {
  const out: string[] = []
  const forms: Record<Stage, VecCoordsData['form'][]> = {
    1: ['between'],
    2: ['combine'],
    3: ['between', 'combine'],
    4: ['midpoint', 'endpoint'],
    5: ['fourth'],
    6: ['collinear', 'on-line'],
  }
  if (!forms[level.stage].includes(d.form)) out.push(`form ${d.form} not in this level`)
  const dimOk = (v: Vec, dim: number) => v.length === dim
  switch (d.form) {
    case 'between': {
      const dim = level.stage === 1 ? 2 : 3
      if (!dimOk(d.A, dim) || !dimOk(d.B, dim)) out.push(`${dim} coordinates`)
      if (sameVec(d.A, d.B)) out.push('A ≠ B')
      break
    }
    case 'combine': {
      const dim = level.stage === 2 ? 2 : 3
      if (!dimOk(d.a, dim) || !dimOk(d.b, dim)) out.push(`${dim} components`)
      if (d.a.every((x) => x === 0) || (d.m !== 0 && d.b.every((x) => x === 0)))
        out.push('no zero vector')
      if (Math.abs(d.k) > 4 || Math.abs(d.m) > 3) out.push('factors −4 … 4')
      break
    }
    case 'midpoint':
      if (d.A.some((x, i) => (x + d.B[i]!) % 2 !== 0)) out.push('whole midpoint')
      if (sameVec(d.A, d.B)) out.push('A ≠ B')
      break
    case 'endpoint':
      if (!d.M.every(Number.isInteger)) out.push('whole midpoint')
      if (sameVec(d.A, d.M)) out.push('A ≠ M')
      break
    case 'fourth':
      if (d.P.length !== 4) out.push('four vertices')
      if (!sameVec(add(d.P[0]!, d.P[2]!), add(d.P[1]!, d.P[3]!))) out.push('a parallelogram')
      if (parallel(sub(d.P[1]!, d.P[0]!), sub(d.P[3]!, d.P[0]!))) out.push('not degenerate')
      break
    case 'collinear':
      if (!parallel(d.u, d.w) || !sameVec(scale(d.kn / d.kd, d.u), d.w)) out.push('w = k·u')
      if (!d.w.every(Number.isInteger) || !d.u.every(Number.isInteger)) out.push('whole components')
      break
    case 'on-line':
      if (sameVec(d.A, d.B)) out.push('A ≠ B')
      break
  }
  return out
}

// Writing --------------------------------------------------------------------------------

/** k·x in LaTeX: x, −x or k · x (x in brackets when negative). */
function termL(t: Toolkit, k: number, x: string, negative: boolean): string {
  const shown = negative ? `\\left(${x}\\right)` : x
  if (k === 1) return x
  if (k === -1) return `-${shown}`
  return `${nL(t, k)} \\cdot ${shown}`
}

/** k·a⃗ + m·b⃗ in LaTeX and spoken. */
function comboSaid(t: Toolkit, k: number, m: number): Said {
  const ka = k === 1 ? '\\vec{a}' : k === -1 ? '-\\vec{a}' : `${nL(t, k)}\\vec{a}`
  const mb =
    m === 0 ? '' : `${m < 0 ? ' - ' : ' + '}${Math.abs(m) === 1 ? '' : nL(t, Math.abs(m))}\\vec{b}`
  const term = (c: number, name: string): Expr =>
    c === 1 ? E.v(name) : E.mul(E.num(Math.abs(c)), E.v(name))
  const first = k < 0 ? E.neg(term(-k, 'a')) : term(k, 'a')
  const expr = m === 0 ? first : E.add(first, m < 0 ? E.neg(term(-m, 'b')) : term(m, 'b'))
  return mathSaid(`${ka}${mb}`, t.speak(expr))
}

/** The entries of k·a + m·b written out: 2 · 3 − (−2). */
function comboEntries(t: Toolkit, d: { a: Vec; b: Vec; k: number; m: number }): string[] {
  return d.a.map((x, i) => {
    const first = termL(t, d.k, nL(t, x), x < 0)
    if (d.m === 0) return first
    const y = d.b[i]!
    const second = termL(t, Math.abs(d.m), nL(t, y), y < 0)
    return `${first} ${d.m < 0 ? '-' : '+'} ${Math.abs(d.m) === 1 && y < 0 ? `\\left(${nL(t, y)}\\right)` : second}`
  })
}

const yesNo = (t: Toolkit) => [t.msg(`${K}.option.yes`), t.msg(`${K}.option.no`)]

function render(d: VecCoordsData, t: Toolkit) {
  switch (d.form) {
    case 'between':
      return {
        ...t.say(`${K}.prompt.between`, {
          A: pointSaid(t, 'A', d.A),
          B: pointSaid(t, 'B', d.B),
          AB: mathSaid(arrow('A', 'B').latex, t.say(`${K}.spoken.ab`).spoken),
        }),
        input: vectorInput(d.A.length),
      }
    case 'combine':
      return {
        ...t.say(d.m === 0 ? `${K}.prompt.multiple` : `${K}.prompt.combine`, {
          a: vecSaid(t, d.a, lower('a')),
          b: vecSaid(t, d.b, lower('b')),
          expr: comboSaid(t, d.k, d.m),
        }),
        input: vectorInput(d.a.length),
      }
    case 'midpoint':
      return {
        ...t.say(`${K}.prompt.midpoint`, { A: pointSaid(t, 'A', d.A), B: pointSaid(t, 'B', d.B) }),
        input: { kind: 'point' as const },
      }
    case 'endpoint':
      return {
        ...t.say(`${K}.prompt.endpoint`, { A: pointSaid(t, 'A', d.A), M: pointSaid(t, 'M', d.M) }),
        input: { kind: 'point' as const },
      }
    case 'fourth': {
      const given = [1, 2, 3].map((j) => (d.missing + j) % 4).sort()
      const [p, q, r] = given.map((i) => pointSaid(t, NAMES[i]!, d.P[i]!)) as [Said, Said, Said]
      const X = NAMES[d.missing]!
      const space = d.P[0]!.length === 3
      return {
        ...t.say(space ? `${K}.prompt.fourth-space` : `${K}.prompt.fourth`, { p, q, r, X }),
        input: space ? vectorInput(3) : { kind: 'point' as const },
      }
    }
    case 'collinear': {
      const u = mathSaid(
        `\\vec{u} = ${colL([nL(t, d.u[0]!), nL(t, d.u[1]!), 's'])}`,
        t.say(`${K}.spoken.u-with-s`, { x: d.u[0]!, y: d.u[1]! }).spoken,
      )
      return {
        ...t.say(`${K}.prompt.collinear`, { u, w: vecSaid(t, d.w, lower('w')) }),
        input: { kind: 'number' as const, keypad: 'signed' as const, before: '$s =$' },
      }
    }
    case 'on-line':
      return {
        ...t.say(`${K}.prompt.on-line`, {
          A: pointSaid(t, 'A', d.A),
          B: pointSaid(t, 'B', d.B),
          C: pointSaid(t, 'C', d.C),
        }),
        input: { kind: 'choice' as const, options: yesNo(t) },
      }
  }
}

function explain(d: VecCoordsData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'between': {
      const ab = sub(d.B, d.A)
      return [
        {
          ...t.say(`${K}.step.end-minus-start`),
          math: `${arrow('A', 'B').latex} = ${colL(
            d.B.map((x, i) => `${nL(t, x)} - ${pL(t, d.A[i]!)}`),
          )} = ${vecL(t, ab)}`,
        },
        {
          ...t.say(`${K}.step.check-between`, { v: vecSaid(t, ab, arrow('A', 'B')) }),
          math: `${colL(d.A.map((x, i) => `${nL(t, x)} + ${pL(t, ab[i]!)}`))} = ${vecL(t, d.B)}`,
        },
      ]
    }
    case 'combine':
      return [
        {
          ...t.say(`${K}.step.componentwise`),
          math: `${comboSaid(t, d.k, d.m).text.slice(1, -1)} = ${colL(comboEntries(t, d))} = ${vecL(
            t,
            combined(d),
          )}`,
        },
        t.say(`${K}.step.combine-result`, { v: vecSaid(t, combined(d)) }),
      ]
    case 'midpoint': {
      const M = midpointOf(d.A, d.B)
      return [
        {
          ...t.say(`${K}.step.midpoint`),
          math: `M\\left(${d.A.map((x, i) => `\\tfrac{${nL(t, x)} + ${pL(t, d.B[i]!)}}{2}`).join(
            ' \\mid ',
          )}\\right) = ${pointL(t, 'M', M)}`,
        },
        t.say(`${K}.step.midpoint-check`, { M: pointSaid(t, 'M', M) }),
      ]
    }
    case 'endpoint': {
      const am = sub(d.M, d.A)
      const B = sub(scale(2, d.M), d.A)
      return [
        {
          ...t.say(`${K}.step.endpoint-am`),
          math: `${arrow('A', 'M').latex} = ${vecL(t, am)}`,
        },
        {
          ...t.say(`${K}.step.endpoint-b`),
          math: `${colL(d.M.map((x, i) => `${nL(t, x)} + ${pL(t, am[i]!)}`))} = ${vecL(t, B)}`,
        },
        t.say(`${K}.step.endpoint-result`, { B: pointSaid(t, 'B', B) }),
      ]
    }
    case 'fourth': {
      const m = d.missing
      const X = NAMES[m]!
      const next = (m + 1) % 4
      const from = (m + 2) % 4
      const to = (m + 3) % 4
      const side = sub(at(d.P, m - 1), at(d.P, m + 2))
      const result = fourthOf(d.P, m)
      const space = result.length === 3
      const vName = arrow(NAMES[from]!, NAMES[to]!)
      return [
        t.say(`${K}.step.fourth-equal`, {
          X,
          N: NAMES[next]!,
          side: mathSaid(vName.latex, t.say(`${K}.spoken.vector`, { name: vName.spoken }).spoken),
        }),
        {
          ...t.say(`${K}.step.fourth-side`),
          math: `${vName.latex} = ${vecL(t, side)}`,
        },
        {
          ...t.say(`${K}.step.fourth-add`, { X, N: NAMES[next]! }),
          math: `${colL(at(d.P, m + 1).map((x, i) => `${nL(t, x)} + ${pL(t, side[i]!)}`))} = ${vecL(
            t,
            result,
          )}`,
        },
        {
          ...t.say(`${K}.step.fourth-check`),
          math: `\\tfrac{1}{2}\\left(A + C\\right) = \\tfrac{1}{2}\\left(B + D\\right) = ${vecL(
            t,
            midpointOf(d.P[0]!, d.P[2]!),
          )}`,
        },
        t.say(space ? `${K}.step.fourth-result-space` : `${K}.step.fourth-result`, {
          X: pointSaid(t, X, result),
        }),
      ]
    }
    case 'collinear': {
      const k = rat(d.kn, d.kd)
      return [
        t.say(`${K}.step.parallel`),
        {
          ...t.say(`${K}.step.factor`, { k }),
          math: `k = \\frac{${nL(t, d.w[0]!)}}{${nL(t, d.u[0]!)}} = \\frac{${nL(t, d.w[1]!)}}{${nL(
            t,
            d.u[1]!,
          )}} = ${t.latex(E.num(k))}`,
        },
        {
          ...t.say(`${K}.step.solve-s`),
          math: `${t.latex(E.num(k))} \\cdot s = ${nL(t, d.w[2]!)} \\quad\\Rightarrow\\quad s = ${nL(
            t,
            d.u[2]!,
          )}`,
        },
      ]
    }
    case 'on-line': {
      const ab = sub(d.B, d.A)
      const ac = sub(d.C, d.A)
      const yes = onLine(d.A, d.B, d.C)
      const i = ab.findIndex((x) => x !== 0)
      const r = rat(ac[i]!, ab[i])
      return [
        {
          ...t.say(`${K}.step.two-vectors`),
          math: `${arrow('A', 'B').latex} = ${vecL(t, ab)}, \\quad ${arrow('A', 'C').latex} = ${vecL(
            t,
            ac,
          )}`,
        },
        t.say(`${K}.step.try-factor`, { r }),
        t.say(yes ? `${K}.step.on-line-yes` : `${K}.step.on-line-no`, { r }),
      ]
    }
  }
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], VecCoordsData>> = {
  1: { form: 'between', A: [-8, 0], B: [-6, 4] },
  2: { form: 'combine', a: [-1, 5], b: [-1, 4], k: -3, m: -1 },
  3: { form: 'between', A: [3, 3, 0], B: [0, 8, 2] },
  4: { form: 'endpoint', A: [-7, 1], M: [-2, 0] },
  5: {
    form: 'fourth',
    P: [
      [1, -1],
      [1, -6],
      [-4, -4],
      [-4, 1],
    ],
    missing: 3,
  },
  6: { form: 'collinear', u: [3, 6, 4], w: [6, 12, 8], kn: 2, kd: 1 },
}

export const vecCoordsGenerator = defineGenerator({
  id: 'vec.coords.basic',
  skill: 'vec.coords',
  levels: LEVELS,
  candidate: (level, rng): VecCoordsData => generateStage(level.stage, rng),
  fallback: (level) => FALLBACK[level.stage],
  attempts: 100,
  check: (d, level) => fits(d, level),
  answer(d) {
    const value = correctValue(d)
    switch (value.kind) {
      case 'compound':
        return vectorAnswer(value.values)
      case 'point':
        return { kind: 'point', x: value.x, y: value.y }
      case 'choice':
        return { kind: 'choice', count: 2, correct: value.index }
      default:
        return { kind: 'number', value: rat(d.form === 'collinear' ? d.u[2]! : 0) }
    }
  },
  bugs: coordsBugs,
  render,
  explain,
  hints(d, t) {
    return [t.say(`${K}.hint.${d.form}.1`), t.say(`${K}.hint.${d.form}.2`)]
  },
  feedback(tag, _d, t) {
    return t.say(`${K}.feedback.${tag.slice(K.length + 1)}`)
  },
})
