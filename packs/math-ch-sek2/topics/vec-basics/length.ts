/**
 * vec.length.basic (theory.md sections 3 and 7): level 1 the length of a plane vector from a
 * Pythagorean triple, level 2 in space from a quadruple (1-2-2, 2-3-6, …), level 3 the distance of
 * two points (plane or space), level 4 the vector of a given length in the direction of a (or the
 * unit vector when its components terminate), level 5 a length or distance that is not whole, as an
 * exact root.
 */
import { E, rat, type AnswerValue, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  type BugDef,
  type LevelDef,
  type Step,
  type Toolkit,
  numberValue,
} from '@openmathesis/pack-sdk'
import {
  add,
  arrow,
  colL,
  intSqrt,
  join,
  KB,
  lower,
  nL,
  nonzero,
  norm,
  norm2,
  pL,
  pointSaid,
  rootExpr,
  round,
  sameVec,
  scale,
  sub,
  terminates,
  vecBug,
  vecL,
  vecSaid,
  vectorAnswer,
  vectorInput,
  vectorValue,
  type Vec,
} from './vec.ts'

const K = 'vec.length'

export type VecLengthData =
  /** |a|; `exact`: not whole, answered as a root. */
  | { readonly form: 'norm'; readonly a: Vec; readonly exact: boolean }
  /** d(A, B); `exact` as above. */
  | { readonly form: 'distance'; readonly A: Vec; readonly B: Vec; readonly exact: boolean }
  /** The vector of length L in the direction of a (L a multiple of |a|). */
  | { readonly form: 'scaled'; readonly a: Vec; readonly L: number }
  /** The unit vector in the direction of a (terminating decimals). */
  | { readonly form: 'unit'; readonly a: Vec }

type Stage = 1 | 2 | 3 | 4 | 5

interface LengthLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly LengthLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Länge in der Ebene',
      'Norme dans le plan',
      'Modulo nel piano',
      'Length in the plane',
      'Lunghezza en il plaun',
    ),
  },
  {
    b: -0.5,
    stage: 2,
    names: localized(
      'Länge im Raum',
      'Norme dans l’espace',
      'Modulo nello spazio',
      'Length in space',
      'Lunghezza en il spazi',
    ),
  },
  {
    b: 0.1,
    stage: 3,
    names: localized(
      'Abstand zweier Punkte',
      'Distance de deux points',
      'Distanza tra due punti',
      'Distance of two points',
      'Distanza da dus puncts',
    ),
  },
  {
    b: 0.7,
    stage: 4,
    names: localized(
      'Vektor mit gegebener Länge',
      'Vecteur de norme donnée',
      'Vettore di modulo dato',
      'Vector of a given length',
      'Vectur cun lunghezza dada',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Exakt mit Wurzel',
      'Exact avec une racine',
      'Esatto con la radice',
      'Exact with a root',
      'Exact cun ragisch',
    ),
  },
]

export const LENGTH_TAG = {
  noRoot: 'vec.length.no-root',
  sum: 'vec.length.sum-components',
  pointsAdded: 'vec.length.points-added',
  unitBySquare: 'vec.length.unit-by-square',
  rootPer: 'vec.length.root-per-component',
} as const

// Generating -----------------------------------------------------------------------------

const TRIPLES: readonly (readonly [number, number])[] = [
  [3, 4],
  [6, 8],
  [5, 12],
  [8, 15],
  [7, 24],
  [9, 12],
  [12, 16],
  [20, 21],
]
const QUADRUPLES: readonly (readonly [number, number, number])[] = [
  [1, 2, 2],
  [2, 3, 6],
  [4, 4, 7],
  [2, 10, 11],
  [6, 6, 7],
  [1, 4, 8],
  [2, 6, 9],
  [3, 4, 12],
  [2, 4, 4],
]

/** A shuffled, signed copy. */
const signed = (rng: Rng, v: readonly number[]) =>
  rng.shuffle(v).map((x) => (rng.chance(0.4) ? -x : x))

const nice = (rng: Rng, dim: number) =>
  signed(rng, dim === 2 ? rng.pick(TRIPLES) : rng.pick(QUADRUPLES))

function makeDistance(rng: Rng): VecLengthData {
  const dim = rng.chance(0.5) ? 2 : 3
  const A = Array.from({ length: dim }, () => rng.int(-6, 8))
  return { form: 'distance', A, B: add(A, nice(rng, dim)), exact: false }
}

function makeDirected(rng: Rng): VecLengthData {
  if (rng.chance(0.35)) {
    // Unit vectors with terminating decimals: multiples of (3, 4) and (7, 24).
    const base = rng.pick([
      [3, 4],
      [6, 8],
      [9, 12],
      [7, 24],
    ] as const)
    return { form: 'unit', a: signed(rng, base) }
  }
  const dim = rng.chance(0.5) ? 2 : 3
  const base =
    dim === 2
      ? rng.pick([
          [3, 4],
          [5, 12],
          [8, 15],
        ] as const)
      : rng.pick([
          [1, 2, 2],
          [2, 3, 6],
          [1, 4, 8],
          [4, 4, 7],
        ] as const)
  const a = signed(rng, base)
  const L = Math.round(norm(a)) * rng.int(2, 4)
  return { form: 'scaled', a, L }
}

function makeExact(rng: Rng): VecLengthData {
  for (;;) {
    const dim = rng.chance(0.4) ? 2 : 3
    const v = Array.from({ length: dim }, () => nonzero(rng, 6))
    if (intSqrt(norm2(v)) !== undefined) continue
    if (rng.chance(0.5)) return { form: 'norm', a: v, exact: true }
    const A = Array.from({ length: dim }, () => rng.int(-5, 6))
    return { form: 'distance', A, B: add(A, v), exact: true }
  }
}

function generateStage(stage: Stage, rng: Rng): VecLengthData {
  switch (stage) {
    case 1:
      return { form: 'norm', a: nice(rng, 2), exact: false }
    case 2:
      return { form: 'norm', a: nice(rng, 3), exact: false }
    case 3:
      return makeDistance(rng)
    case 4:
      return makeDirected(rng)
    case 5:
      return makeExact(rng)
  }
}

// Answers --------------------------------------------------------------------------------

/** The vector whose length is asked. */
const lengthVector = (d: VecLengthData): Vec => (d.form === 'distance' ? sub(d.B, d.A) : d.a)

const scaledResult = (d: { a: Vec; L: number }) => scale(d.L / Math.round(norm(d.a)), d.a)
const unitResult = (a: Vec) => scale(1 / Math.round(norm(a)), a).map((x) => round(x, 6))

function correctValue(d: VecLengthData): AnswerValue {
  switch (d.form) {
    case 'norm':
    case 'distance': {
      const n = norm2(lengthVector(d))
      return d.exact
        ? { kind: 'expression', value: rootExpr(n) }
        : { kind: 'number', value: rat(intSqrt(n) ?? 0) }
    }
    case 'scaled':
      return vectorValue(scaledResult(d))
    case 'unit':
      return vectorValue(unitResult(d.a))
  }
}

/** A number or a term, like the correct answer. */
function sized(tag: string, exact: boolean, x: number | Expr): BugDef {
  if (exact)
    return { tag, answer: { kind: 'expression', value: typeof x === 'number' ? E.num(x) : x } }
  return { tag, answer: numberValue(typeof x === 'number' ? x : 0) }
}

function lengthBugs(d: VecLengthData): BugDef[] {
  const correct = correctValue(d)
  switch (d.form) {
    case 'norm':
    case 'distance': {
      const v = lengthVector(d)
      const sum = v.reduce((s, x) => s + Math.abs(x), 0)
      const bugs: (BugDef | undefined)[] = [
        sized(LENGTH_TAG.noRoot, d.exact, norm2(v)),
        // One tag per item: roots of the squares only show when a component is negative.
        sized(v.some((x) => x < 0) ? LENGTH_TAG.rootPer : LENGTH_TAG.sum, d.exact, sum),
      ]
      if (d.form === 'distance') {
        const n = norm2(add(d.A, d.B))
        const r = intSqrt(n)
        if (d.exact) bugs.push(sized(LENGTH_TAG.pointsAdded, true, rootExpr(n)))
        else if (r !== undefined) bugs.push(sized(LENGTH_TAG.pointsAdded, false, r))
        else
          bugs.push({
            tag: LENGTH_TAG.pointsAdded,
            answer: numberValue(rat(Math.round(Math.sqrt(n) * 100), 100)),
          })
      }
      return distinctBugs(correct, bugs)
    }
    case 'scaled':
    case 'unit': {
      const L = d.form === 'scaled' ? d.L : 1
      const n2 = norm2(d.a)
      const ok = d.a.every((x) => terminates(L * x, n2))
      return distinctBugs(correct, [
        ok
          ? vecBug(
              LENGTH_TAG.unitBySquare,
              d.a.map((x) => round((L * x) / n2, 8)),
            )
          : undefined,
      ])
    }
  }
}

function fits(d: VecLengthData, level: LengthLevel): string[] {
  const out: string[] = []
  const v = lengthVector(d)
  const n = norm2(v)
  if (v.every((x) => x === 0)) out.push('no zero vector')
  switch (level.stage) {
    case 1:
    case 2:
      if (d.form !== 'norm' || d.exact) out.push('a whole length')
      if (v.length !== level.stage + 1) out.push(`${level.stage + 1} components`)
      if (intSqrt(n) === undefined) out.push('a whole length')
      break
    case 3:
      if (d.form !== 'distance' || d.exact || intSqrt(n) === undefined) out.push('a whole distance')
      break
    case 4:
      if (d.form !== 'scaled' && d.form !== 'unit') out.push('a vector answer')
      if (intSqrt(n) === undefined) out.push('|a| whole')
      if (d.form === 'scaled' && d.L % Math.round(Math.sqrt(n)) !== 0) out.push('|a| divides L')
      if (d.form === 'unit' && !d.a.every((x) => terminates(x, Math.round(Math.sqrt(n)))))
        out.push('terminating unit vector')
      break
    case 5:
      if ((d.form !== 'norm' && d.form !== 'distance') || !d.exact) out.push('an exact root')
      if (intSqrt(n) !== undefined) out.push('not a square')
      break
  }
  if (d.form === 'distance' && sameVec(d.A, d.B)) out.push('A ≠ B')
  return out
}

// Writing --------------------------------------------------------------------------------

/** |v| = √(3² + (−4)²) = √25 = 5 */
function lengthMath(t: Toolkit, name: string, v: Vec, exact: boolean): string {
  const n = norm2(v)
  const squares = v.map((x) => `${pL(t, x)}^2`).join(' + ')
  const r = intSqrt(n)
  const end = r === undefined ? '' : ` = ${nL(t, r)}`
  const approx = exact && r === undefined ? ` \\approx ${nL(t, round(Math.sqrt(n), 2))}` : ''
  return `${name} = \\sqrt{${squares}} = \\sqrt{${nL(t, n)}}${end}${approx}`
}

/** The last step: the length or the exact root. */
function resultStep(t: Toolkit, v: Vec, exact: boolean, what: 'norm' | 'distance') {
  const n = norm2(v)
  if (exact) return t.say(`${K}.step.exact`, { r: rootExpr(n) })
  return t.say(`${K}.step.result-${what}`, { r: intSqrt(n) ?? 0 })
}

const exactNote = (t: Toolkit, d: VecLengthData) =>
  (d.form === 'norm' || d.form === 'distance') && d.exact ? t.say(`${KB}.exact`) : undefined

function render(d: VecLengthData, t: Toolkit) {
  switch (d.form) {
    case 'norm':
      return {
        ...join(t.say(`${K}.prompt.norm`, { a: vecSaid(t, d.a, lower('a')) }), exactNote(t, d)),
        input: d.exact
          ? { kind: 'expression' as const, variables: [], before: '$|\\vec{a}| =$' }
          : { kind: 'number' as const, keypad: 'digits' as const, before: '$|\\vec{a}| =$' },
      }
    case 'distance':
      return {
        ...join(
          t.say(`${K}.prompt.distance`, { A: pointSaid(t, 'A', d.A), B: pointSaid(t, 'B', d.B) }),
          exactNote(t, d),
        ),
        input: d.exact
          ? { kind: 'expression' as const, variables: [], before: '$d =$' }
          : { kind: 'number' as const, keypad: 'digits' as const, before: '$d =$' },
      }
    case 'scaled':
      return {
        ...t.say(`${K}.prompt.scaled`, { a: vecSaid(t, d.a, lower('a')), L: d.L }),
        input: vectorInput(d.a.length),
      }
    case 'unit':
      return {
        ...t.say(`${K}.prompt.unit`, { a: vecSaid(t, d.a, lower('a')) }),
        input: vectorInput(d.a.length),
      }
  }
}

function explain(d: VecLengthData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'norm':
      return [
        {
          ...t.say(d.a.length === 2 ? `${K}.step.pythagoras` : `${K}.step.pythagoras-space`),
          math: lengthMath(t, '|\\vec{a}|', d.a, d.exact),
        },
        resultStep(t, d.a, d.exact, 'norm'),
      ]
    case 'distance': {
      const v = sub(d.B, d.A)
      return [
        {
          ...t.say(`${K}.step.distance-vector`),
          math: `${arrow('A', 'B').latex} = ${colL(
            d.B.map((x, i) => `${nL(t, x)} - ${pL(t, d.A[i]!)}`),
          )} = ${vecL(t, v)}`,
        },
        {
          ...t.say(`${K}.step.distance-length`),
          math: lengthMath(t, 'd', v, d.exact),
        },
        resultStep(t, v, d.exact, 'distance'),
      ]
    }
    case 'scaled':
    case 'unit': {
      const L = d.form === 'scaled' ? d.L : 1
      const len = Math.round(norm(d.a))
      const result = d.form === 'scaled' ? scaledResult(d) : unitResult(d.a)
      return [
        { ...t.say(`${K}.step.length-first`), math: lengthMath(t, '|\\vec{a}|', d.a, false) },
        d.form === 'scaled'
          ? t.say(`${K}.step.factor`, { L, len, k: rat(L, len) })
          : t.say(`${K}.step.unit-divide`, { len }),
        {
          ...t.say(`${K}.step.multiply`),
          math: `${d.form === 'scaled' ? nL(t, rat(L, len)) : `\\frac{1}{${nL(t, len)}}`} \\cdot ${vecL(
            t,
            d.a,
          )} = ${vecL(t, result)}`,
        },
        t.say(`${K}.step.check-length`, { L, v: vecSaid(t, result) }),
      ]
    }
  }
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], VecLengthData>> = {
  1: { form: 'norm', a: [9, -12], exact: false },
  2: { form: 'norm', a: [-6, 7, 6], exact: false },
  3: { form: 'distance', A: [6, 1, 2], B: [10, -3, 0], exact: false },
  4: { form: 'unit', a: [-9, 12] },
  5: { form: 'distance', A: [-4, -5], B: [-6, -10], exact: true },
}

export const vecLengthGenerator = defineGenerator({
  id: 'vec.length.basic',
  skill: 'vec.length',
  levels: LEVELS,
  candidate: (level, rng): VecLengthData => generateStage(level.stage, rng),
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
  bugs: lengthBugs,
  render,
  explain,
  hints(d, t) {
    return [t.say(`${K}.hint.${d.form}.1`), t.say(`${K}.hint.${d.form}.2`)]
  },
  feedback(tag, _d, t) {
    return t.say(`${K}.feedback.${tag.slice(K.length + 1)}`)
  },
})
