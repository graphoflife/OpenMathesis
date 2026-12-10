/**
 * Helpers shared by the generators of geo.trig-right: tolerances, the triangles with their sides
 * named from the marked angle (opp, adj, hyp) and the words for them.
 */
import {
  E,
  R,
  rat,
  type AnswerValue,
  type Equation,
  type Expr,
  type Rational,
  type Rng,
} from '@openmathesis/core'
import {
  distinctBugs,
  type BugDef,
  type FigureScene,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { type Fn, type Greek, greekE, rightTriangle, val } from './trig.ts'

export const K = 'geo.trig-right'

/** Several sentences as one. */
export function join(...parts: readonly (Said | undefined)[]): Said {
  const ps = parts.filter((p): p is Said => p !== undefined)
  return { text: ps.map((p) => p.text).join(' '), spoken: ps.map((p) => p.spoken).join(' ') }
}

export const LENGTH_TOLERANCE = rat(1, 100)
export const ANGLE_TOLERANCE = rat(1, 10)

/**
 * distinctBugs for a rounded number answer checked with a tolerance: a bug within the tolerance
 * would be judged correct, so it is dropped as well.
 */
export function farBugs(correct: number, tolerance: number, bugs: readonly (BugDef | undefined)[]) {
  return distinctBugs(
    val(correct),
    bugs.map((b) => {
      if (!b || b.answer.kind !== 'number') return b
      return Math.abs(R.toNumber(b.answer.value) - correct) <= tolerance + 1e-9 ? undefined : b
    }),
  )
}

// Triangles ------------------------------------------------------------------------------

export type Role = 'opp' | 'adj' | 'hyp'
export type Triple = readonly [number, number, number]

export const PRIMITIVE: readonly Triple[] = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
]
const scaled = (t: Triple, k: number): Triple => [t[0] * k, t[1] * k, t[2] * k]
export const SMALL: readonly Triple[] = [
  [3, 4, 5],
  [6, 8, 10],
  [9, 12, 15],
  [5, 12, 13],
  [8, 15, 17],
]
export const MEDIUM: readonly Triple[] = PRIMITIVE.flatMap((t) =>
  [1, 2, 3, 4, 5].map((k) => scaled(t, k)),
).filter((t) => t[2] <= 60)

/**
 * A right triangle C, A, B with the right angle at C. `names` are the names of the sides CA, CB
 * and AB; the marked angle `angle` sits at corner `at`.
 */
export interface Tri {
  readonly names: readonly [string, string, string]
  readonly at: 'A' | 'B'
  readonly angle: Greek
  readonly orient: number
}

export const STANDARD_NAMES = ['b', 'a', 'c'] as const
const LETTER_SETS: readonly (readonly [string, string, string])[] = [
  ['r', 's', 't'],
  ['e', 'f', 'g'],
  ['u', 'v', 'w'],
  ['k', 'm', 'n'],
]
const OTHER_ANGLES: readonly Greek[] = ['alpha', 'beta', 'epsilon', 'phi']

/** The side (CA, CB or AB) that has a role seen from the marked angle. */
export type Side = 'ca' | 'cb' | 'ab'
function sideOf(tri: Tri, role: Role): Side {
  if (role === 'hyp') return 'ab'
  if (role === 'opp') return tri.at === 'A' ? 'cb' : 'ca'
  return tri.at === 'A' ? 'ca' : 'cb'
}
const SIDE_INDEX: Readonly<Record<Side, 0 | 1 | 2>> = { ca: 0, cb: 1, ab: 2 }
export const nameOf = (tri: Tri, role: Role) => tri.names[SIDE_INDEX[sideOf(tri, role)]]

export function makeTri(
  rng: Rng,
  letters: 'standard' | 'any',
  orients: readonly number[],
  atB: boolean,
): Tri {
  const orient = rng.pick(orients)
  if (letters === 'standard') {
    const at = atB && rng.chance(0.5) ? 'B' : 'A'
    return { names: STANDARD_NAMES, at, angle: at === 'A' ? 'alpha' : 'beta', orient }
  }
  return {
    names: rng.shuffle(rng.pick(LETTER_SETS)) as unknown as [string, string, string],
    at: rng.chance(0.5) ? 'B' : 'A',
    angle: rng.pick(OTHER_ANGLES),
    orient,
  }
}

export function triProblems(
  tri: Tri,
  letters: 'standard' | 'any',
  orients: readonly number[],
): string[] {
  const out: string[] = []
  if (!orients.includes(tri.orient)) out.push('position not in the level')
  if (new Set(tri.names).size !== 3) out.push('three different letters')
  if (letters === 'standard') {
    if (tri.names.join() !== STANDARD_NAMES.join()) out.push('letters a, b, c')
    if (tri.angle !== (tri.at === 'A' ? 'alpha' : 'beta')) out.push('α at A, β at B')
  }
  return out
}

/** Lengths of CA, CB, AB from the lengths by role. */
export function byRole(tri: Tri, opp: number, adj: number, hyp: number): Record<Side, number> {
  return tri.at === 'A' ? { ca: adj, cb: opp, ab: hyp } : { ca: opp, cb: adj, ab: hyp }
}

/** The picture: side labels by role (null: the letter only), the marked angle's label. */
export function triFigure(
  tri: Tri,
  lengths: Record<Side, number>,
  labels: Partial<Record<Role, string>>,
  angleLabel: string,
  options: { readonly letters?: boolean; readonly other?: string | null } = {},
): FigureScene {
  const label = (side: Side): string | null => {
    for (const role of ['opp', 'adj', 'hyp'] as const) {
      if (sideOf(tri, role) === side && labels[role] !== undefined) return labels[role]
    }
    return options.letters === false ? null : tri.names[SIDE_INDEX[side]]
  }
  const other = options.other ?? null
  return rightTriangle(lengths.ca, lengths.cb, tri.orient, {
    ca: label('ca'),
    ab: label('ab'),
    bc: label('cb'),
    atA: tri.at === 'A' ? angleLabel : other,
    atB: tri.at === 'B' ? angleLabel : other,
  })
}

export const ALL_ORIENTS = [0, 1, 2, 3, 4, 5, 6, 7] as const

// Words ----------------------------------------------------------------------------------

export const roleSaid = (t: Toolkit, role: Role) => t.say(`${K}.role.${role}`)
export const fnFor = (a: Role, b: Role): Fn => {
  const s = new Set([a, b])
  if (s.has('opp') && s.has('hyp')) return 'sin'
  if (s.has('adj') && s.has('hyp')) return 'cos'
  return 'tan'
}
export const NUMERATOR: Readonly<Record<Fn, Role>> = { sin: 'opp', cos: 'adj', tan: 'opp' }
export const DENOMINATOR: Readonly<Record<Fn, Role>> = { sin: 'hyp', cos: 'hyp', tan: 'adj' }

/** "Von α aus: a ist die Gegenkathete, b die Ankathete, c die Hypotenuse." */
export function nameStep(t: Toolkit, tri: Tri): Said {
  return t.say(`${K}.step.name`, {
    angle: greekE(tri.angle),
    opp: E.v(nameOf(tri, 'opp')),
    adj: E.v(nameOf(tri, 'adj')),
    hyp: E.v(nameOf(tri, 'hyp')),
  })
}

/** The marked angle's function value: sin α. */
export const fnOfAngle = (tri: Tri, fn: Fn): Expr => E.fn(fn, greekE(tri.angle))
/** The ratio of two sides by their letters: a / c. */
export const lettersRatio = (tri: Tri, num: Role, den: Role): Expr =>
  E.frac(E.v(nameOf(tri, num)), E.v(nameOf(tri, den)))
/** sin α = a / c with letters. */
export const definition = (tri: Tri, fn: Fn): Equation =>
  E.eq(fnOfAngle(tri, fn), lettersRatio(tri, NUMERATOR[fn], DENOMINATOR[fn]))

/** Exact values: k · √r. */
export type Exact = readonly [Rational, 1 | 2 | 3]
export const EXACT: Readonly<Record<Fn, Readonly<Record<30 | 45 | 60, Exact>>>> = {
  sin: { 30: [rat(1, 2), 1], 45: [rat(1, 2), 2], 60: [rat(1, 2), 3] },
  cos: { 30: [rat(1, 2), 3], 45: [rat(1, 2), 2], 60: [rat(1, 2), 1] },
  tan: { 30: [rat(1, 3), 3], 45: [rat(1), 1], 60: [rat(1), 3] },
}
/** 1 / (k · √r) = (1 / (k · r)) · √r. */
export const reciprocal = ([k, r]: Exact): Exact => [R.div(R.ONE, R.mul(k, rat(r))), r]
export const timesExact = (n: number, [k, r]: Exact): Exact => [R.mul(rat(n), k), r]

export function exactExpr([k, r]: Exact): Expr {
  const numE = (x: Rational) => E.num(x)
  if (r === 1) return k.d === 1 ? numE(k) : E.frac(E.num(k.n), E.num(k.d))
  const root = E.fn('sqrt', E.num(r))
  const top = k.n === 1 ? root : E.mul(E.num(k.n), root)
  return k.d === 1 ? top : E.frac(top, E.num(k.d))
}
export const exactValue = (x: Exact): AnswerValue => ({ kind: 'expression', value: exactExpr(x) })

export const WHICH_PAIRS: readonly (readonly [Role, Role])[] = [
  ['opp', 'hyp'],
  ['adj', 'hyp'],
  ['opp', 'adj'],
  ['adj', 'opp'],
  ['hyp', 'opp'],
  ['hyp', 'adj'],
]
/** The half equilateral triangle (30°, 60°) or the half square (45°). */
export function specialTriangle(deg: 30 | 45 | 60): FigureScene {
  if (deg === 45)
    return rightTriangle(1, 1, 0, { ca: '1', ab: '√2', bc: '1', atA: '45°', atB: '45°' })
  const atA = deg === 30 ? '30°' : '60°'
  const atB = deg === 30 ? '60°' : '30°'
  return deg === 30
    ? rightTriangle(Math.sqrt(3), 1, 0, { ca: '√3', ab: '2', bc: '1', atA, atB })
    : rightTriangle(1, Math.sqrt(3), 0, { ca: '1', ab: '2', bc: '√3', atA, atB })
}

export const roundSaid = (t: Toolkit, places: 1 | 2) => t.say(`${K}.round${places}`)
export const calculatorSaid = (t: Toolkit) => t.say(`${K}.calculator`)
