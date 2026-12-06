/**
 * Vectors in space for the generators of vec.lines (theory.md section 1): arithmetic on
 * triples, the answer helpers for column vectors and space points, and how vectors, points,
 * lines and planes are written (LaTeX \begin{pmatrix} … \end{pmatrix}) and read aloud.
 */
import {
  E,
  R,
  rat,
  type AnswerSpec,
  type AnswerValue,
  type Equation,
  type Expr,
  type Rational,
  type Rng,
} from '@openmathesis/core'
import {
  distinctBugs,
  type BugDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'

export type V3 = readonly [number, number, number]
export type Axis = 0 | 1 | 2
export const AXES: readonly Axis[] = [0, 1, 2]
export const COORDS = ['x', 'y', 'z'] as const

export const KL = 'vec.lines'

// Arithmetic ------------------------------------------------------------------------------

/** A vector without −0 (not plain JSON). */
const v3 = (x: number, y: number, z: number): V3 => [x + 0, y + 0, z + 0]

export const add3 = (a: V3, b: V3): V3 => v3(a[0] + b[0], a[1] + b[1], a[2] + b[2])
export const sub3 = (a: V3, b: V3): V3 => v3(a[0] - b[0], a[1] - b[1], a[2] - b[2])
export const scale3 = (k: number, a: V3): V3 => v3(k * a[0], k * a[1], k * a[2])
export const dot3 = (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + 0
export const cross3 = (a: V3, b: V3): V3 =>
  v3(a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])
export const norm2 = (a: V3): number => dot3(a, a)
export const isZero3 = (a: V3): boolean => a[0] === 0 && a[1] === 0 && a[2] === 0
export const parallel3 = (a: V3, b: V3): boolean => isZero3(cross3(a, b))
export const zeros3 = (a: V3): number => a.filter((c) => c === 0).length
export const inRange3 = (a: V3, lo: number, hi: number): boolean =>
  a.every((c) => c >= lo && c <= hi)

/** A random vector with components in lo…hi, not 0 and with at most `maxZeros` zero components. */
export function randVec(rng: Rng, lo: number, hi: number, maxZeros = 1): V3 {
  for (;;) {
    const v: V3 = [rng.int(lo, hi), rng.int(lo, hi), rng.int(lo, hi)]
    if (!isZero3(v) && zeros3(v) <= maxZeros) return v
  }
}

/** A random point with components in lo…hi. */
export const randPoint = (rng: Rng, lo: number, hi: number): V3 => [
  rng.int(lo, hi),
  rng.int(lo, hi),
  rng.int(lo, hi),
]

/** A random nonzero integer in −max…max. */
export const nonzero = (rng: Rng, max: number): number =>
  rng.int(1, max) * (rng.chance(0.5) ? -1 : 1)

/** x as an exact rational (whole numbers, .5, .25 and rounded values without residue). */
export const q = (x: number): Rational => rat(Math.round(x * 10000), 10000)
/** x rounded to two decimals, as an exact rational. */
export const round2 = (x: number): Rational => rat(Math.round(x * 100), 100)
export const numE = (x: number | Rational): Expr => E.num(typeof x === 'number' ? q(x) : x)
/** A number written in place of a variable: in brackets when negative. */
export const valueE = (x: number | Rational): Expr => {
  const r = typeof x === 'number' ? q(x) : x
  return R.sign(r) < 0 ? E.group(E.num(r)) : E.num(r)
}

/** k·name, written name for k = 1 and −name for k = −1; undefined for k = 0. */
export function termE(k: number, base: Expr): Expr | undefined {
  if (k === 0) return undefined
  const abs = Math.abs(k) === 1 ? base : E.mul(numE(Math.abs(k)), base)
  return k < 0 ? E.neg(abs) : abs
}

/** A sum of the parts that exist; 0 when none does. */
export function sumE(parts: readonly (Expr | undefined)[]): Expr {
  const kept = parts.filter((p): p is Expr => p !== undefined)
  if (kept.length === 0) return E.num(0)
  return kept.length === 1 ? kept[0]! : E.add(...kept)
}

/** a + k·name (a 0 left out): one component of a line, 1 + 2t. */
export const linearE = (a: number, k: number, name: string): Expr =>
  sumE([a === 0 ? undefined : numE(a), termE(k, E.v(name))])

/** ax + by + cz, the left side of a plane equation. */
export const planeLeft = (n: V3): Expr => sumE(AXES.map((i) => termE(n[i], E.v(COORDS[i]))))

/** a·p₁ + b·p₂ + c·p₃ written out (a dot product with numbers). */
export const dotE = (n: V3, p: V3): Expr =>
  E.add(...AXES.map((i) => E.mul(valueE(n[i]), valueE(p[i]))))

// Answers ---------------------------------------------------------------------------------

/** Three boxes in a column: a vector or the coordinates of a point. */
export const VECTOR_INPUT = { kind: 'compound', units: ['x', 'y', 'z'], layout: 'vector' } as const

export const vectorAnswer = (v: V3): AnswerSpec => ({
  kind: 'compound',
  parts: AXES.map((i) => ({ value: v[i], unit: COORDS[i] })),
})

export const vectorValue = (v: V3): AnswerValue => ({ kind: 'compound', values: [...v] })

export const numberBug = (tag: string, x: number | Rational): BugDef => ({
  tag,
  answer: { kind: 'number', value: typeof x === 'number' ? q(x) : x },
})

/**
 * Bugs for a number answer checked with a tolerance: a bug within the tolerance (or not a
 * number) would be judged correct and is dropped.
 */
export function farBugs(
  correct: Rational,
  tolerance: number,
  bugs: readonly (BugDef | undefined)[],
): BugDef[] {
  const c = R.toNumber(correct)
  return distinctBugs(
    { kind: 'number', value: correct },
    bugs.map((b) => {
      if (!b || b.answer.kind !== 'number') return b
      const x = R.toNumber(b.answer.value)
      return Number.isFinite(x) && Math.abs(x - c) > tolerance + 1e-9 ? b : undefined
    }),
  )
}

// Writing ---------------------------------------------------------------------------------

const lx = (t: Toolkit, x: number | Rational) => t.latex(numE(x))

/** The LaTeX of a column vector. */
export const vecLatex = (t: Toolkit, v: V3): string =>
  `\\begin{pmatrix} ${lx(t, v[0])} \\\\ ${lx(t, v[1])} \\\\ ${lx(t, v[2])} \\end{pmatrix}`

/** A column of expressions (the components of a calculation). */
export const columnLatex = (t: Toolkit, parts: readonly [Expr, Expr, Expr]): string =>
  `\\begin{pmatrix} ${parts.map((p) => t.latex(p)).join(' \\\\ ')} \\end{pmatrix}`

export const pointLatex = (t: Toolkit, name: string, p: V3): string =>
  `${name}(${lx(t, p[0])} \\mid ${lx(t, p[1])} \\mid ${lx(t, p[2])})`

/** "\vec{AB}" for two point names. */
export const arrow = (from: string, to: string) => `\\overrightarrow{${from}${to}}`

const read = (t: Toolkit, key: string, args: Record<string, string | number | Said>) =>
  t.say(`${KL}.read.${key}`, args).spoken

/** A column vector, optionally named: v = (2, −1, 2). */
export function vecSaid(t: Toolkit, v: V3, name?: string): Said {
  const spoken = read(t, 'vector', { a: v[0], b: v[1], c: v[2] })
  if (name === undefined) return { text: `$${vecLatex(t, v)}$`, spoken }
  return {
    text: `$${name} = ${vecLatex(t, v)}$`,
    spoken: `${read(t, 'name', { name: nameSpoken(name) })} ${spoken}`,
  }
}

/** How a LaTeX name is read: \vec{v} is v, \overrightarrow{AB} is AB. */
function nameSpoken(name: string): string {
  const m = /^\\(?:vec|overrightarrow)\{(\w+)\}$/.exec(name)
  return m ? m[1]! : name
}

/** A point P(1 | 2 | 4). */
export const pointSaid = (t: Toolkit, name: string, p: V3): Said => ({
  text: `$${pointLatex(t, name, p)}$`,
  spoken: read(t, 'point', { name, a: p[0], b: p[1], c: p[2] }),
})

/** g: x⃗ = A + t·v. */
export function lineSaid(t: Toolkit, name: string, a: V3, v: V3, param: string): Said {
  return {
    text: `$${name}\\colon\\ \\vec{x} = ${vecLatex(t, a)} + ${param} \\cdot ${vecLatex(t, v)}$`,
    spoken: read(t, 'line', {
      name,
      a: vecSaid(t, a),
      v: vecSaid(t, v),
      p: param,
    }),
  }
}

/** E: ax + by + cz = d. */
export function planeSaid(t: Toolkit, n: V3, d: number): Said {
  const eq = E.eq(planeLeft(n), numE(d))
  return { text: `$E\\colon\\ ${t.latex(eq)}$`, spoken: `E: ${t.speak(eq)}` }
}

/** Several sentences as one. */
export function join(...parts: readonly (Said | undefined)[]): Said {
  const ps = parts.filter((p): p is Said => p !== undefined)
  return { text: ps.map((p) => p.text).join(' '), spoken: ps.map((p) => p.spoken).join(' ') }
}

/** A step with displayed math. */
export const withMath = (said: Said, math: string): Step => ({ ...said, math })

/** The equation a + k·param = value of one component. */
export const componentEq = (a: number, k: number, param: string, value: number): Equation =>
  E.eq(linearE(a, k, param), numE(value))

/**
 * The component steps of "P = A + t·v": each component with v ≠ 0 gives a t, a component
 * with v = 0 holds for every t or for none. Returns the steps and whether one t fits all.
 */
export function pointOnLineSteps(
  t: Toolkit,
  a: V3,
  v: V3,
  p: V3,
  param: string,
): { steps: Step[]; fits: boolean; value?: Rational } {
  const steps: Step[] = []
  let value: Rational | undefined
  let fits = true
  for (const i of AXES) {
    const eq = componentEq(a[i], v[i], param, p[i])
    if (v[i] === 0) {
      const holds = a[i] === p[i]
      if (!holds) fits = false
      steps.push(t.say(`${KL}.step.component-const`, { c: COORDS[i], eq, holds: String(holds) }))
      continue
    }
    const ti = R.div(rat(p[i] - a[i]), rat(v[i]))
    if (value !== undefined && !R.eq(value, ti)) fits = false
    value ??= ti
    const sol = E.eq(E.v(param), E.num(ti))
    const direct = a[i] === 0 && v[i] === 1
    steps.push(
      direct
        ? t.say(`${KL}.step.component-direct`, { c: COORDS[i], sol })
        : t.say(`${KL}.step.component`, { c: COORDS[i], eq, sol }),
    )
  }
  return { steps, fits, ...(value === undefined ? {} : { value }) }
}

/** A + t·v = (a₁ + t·v₁, …) = result, as LaTeX. */
export function pointAtLatex(t: Toolkit, a: V3, v: V3, k: number | Rational): string {
  const parts = AXES.map((i) => E.add(numE(a[i]), E.mul(valueE(k), valueE(v[i])))) as [
    Expr,
    Expr,
    Expr,
  ]
  const kn = typeof k === 'number' ? k : R.toNumber(k)
  const result = add3(a, scale3(kn, v))
  return `${vecLatex(t, a)} + ${t.latex(valueE(k))} \\cdot ${vecLatex(t, v)} = ${columnLatex(
    t,
    parts,
  )} = ${vecLatex(t, result)}`
}
