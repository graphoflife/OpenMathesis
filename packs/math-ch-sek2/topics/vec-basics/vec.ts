/**
 * Shared pieces of vec.basics: vector arithmetic on plain number arrays, column vectors and points
 * as shown and read aloud (LaTeX pmatrix, A(1 | 2)), and the vector answer and input.
 */
import {
  E,
  R,
  rat,
  type AnswerSpec,
  type AnswerValue,
  type Rational,
  type Rng,
} from '@openmathesis/core'
import type { BugDef, InputSpec, Said, Toolkit } from '@openmathesis/pack-sdk'

export type Vec = readonly number[]

export const KB = 'vec.basics'

// Arithmetic ------------------------------------------------------------------------------

export const add = (a: Vec, b: Vec): number[] => a.map((x, i) => x + b[i]!)
export const sub = (a: Vec, b: Vec): number[] => a.map((x, i) => x - b[i]!)
export const scale = (k: number, a: Vec): number[] => a.map((x) => k * x)
export const dot = (a: Vec, b: Vec): number => a.reduce((s, x, i) => s + x * b[i]!, 0)
export const norm2 = (a: Vec): number => dot(a, a)
export const norm = (a: Vec): number => Math.sqrt(norm2(a))
export const cross = (a: Vec, b: Vec): number[] => [
  a[1]! * b[2]! - a[2]! * b[1]!,
  a[2]! * b[0]! - a[0]! * b[2]!,
  a[0]! * b[1]! - a[1]! * b[0]!,
]
/** a₁b₂ − a₂b₁ in the plane. */
export const det2 = (a: Vec, b: Vec): number => a[0]! * b[1]! - a[1]! * b[0]!
export const isZero = (a: Vec): boolean => a.every((x) => x === 0)
export const sameVec = (a: Vec, b: Vec) => a.length === b.length && a.every((x, i) => x === b[i])
/** a and b parallel (or one is 0). */
export const parallel = (a: Vec, b: Vec) =>
  a.length === 2 ? det2(a, b) === 0 : isZero(cross(a, b))

export const isWhole = (x: number) => Math.abs(x - Math.round(x)) < 1e-9
/** The whole root of n, or undefined. */
export function intSqrt(n: number): number | undefined {
  if (n < 0) return undefined
  const r = Math.round(Math.sqrt(n))
  return r * r === n ? r : undefined
}
export const round = (x: number, places: number) => {
  const f = 10 ** places
  return Math.round(x * f) / f
}
/** x rounded to `places` decimals as an exact rational. */
export const dec = (x: number, places: number): Rational =>
  rat(Math.round(x * 10 ** places), 10 ** places)
/** True if n/d has a finite decimal form. */
export function terminates(n: number, d: number): boolean {
  let q = Math.abs(d) / gcd(Math.abs(n), Math.abs(d))
  while (q % 2 === 0) q /= 2
  while (q % 5 === 0) q /= 5
  return q === 1
}
export function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b)
}
export const degrees = (rad: number) => (rad * 180) / Math.PI
/** The angle between a and b in degrees. */
export const angleOf = (a: Vec, b: Vec) => degrees(Math.acos(dot(a, b) / (norm(a) * norm(b))))

// Math as text ----------------------------------------------------------------------------

/** A number in LaTeX (locale decimal sign). */
export const nL = (t: Toolkit, x: number | Rational): string =>
  t.latex(E.num(typeof x === 'number' ? R.fromNumber(x) : x))
/** A number in LaTeX, in brackets when negative: (−3). */
export const pL = (t: Toolkit, x: number): string =>
  x < 0 ? `\\left(${nL(t, x)}\\right)` : nL(t, x)

/** A column vector of LaTeX entries. */
export const colL = (entries: readonly string[]): string =>
  `\\begin{pmatrix} ${entries.join(' \\\\ ')} \\end{pmatrix}`
/** A column vector of numbers. */
export const vecL = (t: Toolkit, v: Vec): string => colL(v.map((x) => nL(t, x)))

/** Spoken list of numbers: "3, minus 4". */
export const spokenList = (t: Toolkit, v: Vec): string =>
  v.map((x) => t.speak(R.fromNumber(x))).join(', ')

export interface VName {
  /** LaTeX of the name: \vec{a}, \overrightarrow{AB}. */
  readonly latex: string
  /** The name read aloud: "a", "A B". */
  readonly spoken: string
}
export const lower = (name: string): VName => ({ latex: `\\vec{${name}}`, spoken: name })
export const arrow = (from: string, to: string): VName => ({
  latex: `\\overrightarrow{${from}${to}}`,
  spoken: `${from} ${to}`,
})

/** "a⃗ = (3, 4)" as a column, shown and spoken. */
export function vecSaid(t: Toolkit, v: Vec, name?: VName): Said {
  const text = name ? `$${name.latex} = ${vecL(t, v)}$` : `$${vecL(t, v)}$`
  const spoken = t.say(name ? `${KB}.spoken.named` : `${KB}.spoken.column`, {
    name: name?.spoken ?? '',
    list: spokenList(t, v),
  }).spoken
  return { text, spoken }
}

/** A(1 | 2 | 3) in LaTeX. */
export const pointL = (t: Toolkit, name: string, p: Vec): string =>
  `${name}(${p.map((x) => nL(t, x)).join(' \\mid ')})`

/** "A(1 | 2)", shown and spoken. */
export function pointSaid(t: Toolkit, name: string, p: Vec): Said {
  return {
    text: `$${pointL(t, name, p)}$`,
    spoken: t.say(`${KB}.spoken.point`, { name, list: spokenList(t, p) }).spoken,
  }
}

/** Plain LaTeX shown as math, with a spoken form. */
export const mathSaid = (latex: string, spoken: string): Said => ({ text: `$${latex}$`, spoken })

/** Several sentences as one. */
export function join(...parts: readonly (Said | undefined)[]): Said {
  const ps = parts.filter((p): p is Said => p !== undefined)
  return { text: ps.map((p) => p.text).join(' '), spoken: ps.map((p) => p.spoken).join(' ') }
}

// Answers ---------------------------------------------------------------------------------

const UNITS = ['x', 'y', 'z'] as const

export const vectorAnswer = (v: Vec): AnswerSpec => ({
  kind: 'compound',
  parts: v.map((value, i) => ({ value, unit: UNITS[i]! })),
})
export const vectorValue = (v: Vec): AnswerValue => ({ kind: 'compound', values: [...v] })
export const vectorInput = (dim: number): InputSpec => ({
  kind: 'compound',
  units: UNITS.slice(0, dim),
  layout: 'vector',
})
export const vecBug = (tag: string, v: Vec | undefined): BugDef | undefined =>
  v ? { tag, answer: vectorValue(v) } : undefined

/** A number bug; undefined if the value does not exist. */
export function numBug(tag: string, x: number | Rational | undefined): BugDef | undefined {
  if (x === undefined) return undefined
  if (typeof x === 'number' && !Number.isFinite(x)) return undefined
  return { tag, answer: { kind: 'number', value: typeof x === 'number' ? R.fromNumber(x) : x } }
}

/** √n as a term: a whole number when n is a square. */
export const rootExpr = (n: number) => {
  const r = intSqrt(n)
  return r === undefined ? E.fn('sqrt', E.num(n)) : E.num(r)
}
/** ½·√n as a term (n/2 when n is a square). */
export const halfRootExpr = (n: number) => {
  const r = intSqrt(n)
  return r === undefined ? E.frac(E.fn('sqrt', E.num(n)), E.num(2)) : E.num(rat(r, 2))
}

/** A random non-zero integer in −max … max. */
export const nonzero = (rng: Rng, max: number): number =>
  rng.int(1, max) * (rng.chance(0.5) ? -1 : 1)
