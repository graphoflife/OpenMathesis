/**
 * Shared pieces of geo.trig-right: rounding, math that is shown and read aloud (sin 35°, fractions,
 * inverse functions), and the right-triangle pictures (theory.md section 4).
 */
import { E, R, type AnswerValue, type Rational } from '@openmathesis/core'
import type { FigureScene, Point, Said, Toolkit } from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'

// Numbers --------------------------------------------------------------------------------

export type Fn = 'sin' | 'cos' | 'tan'

export const RAD = Math.PI / 180
/** sin, cos or tan of an angle in degrees. */
export const trig = (fn: Fn, deg: number) => Math[fn](deg * RAD)
/** sin⁻¹, cos⁻¹ or tan⁻¹ in degrees. */
export const inverse = (fn: Fn, q: number) =>
  (fn === 'sin' ? Math.asin(q) : fn === 'cos' ? Math.acos(q) : Math.atan(q)) / RAD
/** sin⁻¹ … in radians: what a calculator in RAD mode shows. */
export const inverseRad = (fn: Fn, q: number) =>
  fn === 'sin' ? Math.asin(q) : fn === 'cos' ? Math.acos(q) : Math.atan(q)

export const round = (x: number, places: number) => {
  const f = 10 ** places
  return Math.round(x * f) / f
}
export const Q = (x: number): Rational => R.fromNumber(x)
/** A number answer value for a (rounded) decimal. */
export const val = (x: number): AnswerValue => ({ kind: 'number', value: Q(x) })
/** The other two functions: sin ↔ cos; tan has no partner here. */
export const partner = (fn: Fn): Fn => (fn === 'sin' ? 'cos' : fn === 'cos' ? 'sin' : 'tan')

// Math that is shown and spoken ------------------------------------------------------------

export interface M {
  readonly latex: string
  readonly spoken: string
}

export type Greek = 'alpha' | 'beta' | 'gamma' | 'delta' | 'epsilon' | 'phi'
export const GREEK_SYMBOL: Readonly<Record<Greek, string>> = {
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  delta: 'δ',
  epsilon: 'ε',
  phi: 'φ',
}

const K = 'geo.trig-right'
const word = (t: Toolkit, key: string) => t.say(`${K}.${key}`).spoken

export const mNum = (t: Toolkit, x: number): M => ({
  latex: t.latex(E.num(Q(x))),
  spoken: t.speak(Q(x)),
})
export const mVar = (t: Toolkit, name: string): M => ({
  latex: t.latex(E.v(name)),
  spoken: t.speak(E.v(name)),
})
export const mGreek = (t: Toolkit, g: Greek): M => ({
  latex: `\\${g}`,
  spoken: word(t, `greek.${g}`),
})
export const mDeg = (t: Toolkit, x: number): M => ({
  latex: `${t.latex(E.num(Q(x)))}^\\circ`,
  spoken: t.say(`${K}.deg`, { n: x }).spoken,
})
export const mFn = (t: Toolkit, fn: Fn, arg: M): M => ({
  latex: `\\${fn} ${arg.latex}`,
  spoken: `${word(t, `fn.${fn}`)} ${arg.spoken}`,
})
export const mInv = (t: Toolkit, fn: Fn, arg: M): M => ({
  latex: `\\${fn}^{-1}\\left(${arg.latex}\\right)`,
  spoken: `${word(t, `inv.${fn}`)} ${arg.spoken}`,
})
export const mFrac = (t: Toolkit, a: M, b: M): M => ({
  latex: `\\frac{${a.latex}}{${b.latex}}`,
  spoken: `${a.spoken} ${word(t, 'over')} ${b.spoken}`,
})
export const mMul = (t: Toolkit, a: M, b: M): M => ({
  latex: `${a.latex} ${t.notation.times === '×' ? '\\times' : '\\cdot'} ${b.latex}`,
  spoken: `${a.spoken} ${word(t, 'times')} ${b.spoken}`,
})
export const mOp = (t: Toolkit, a: M, op: '+' | '-', b: M): M => ({
  latex: `${a.latex} ${op === '+' ? '+' : '-'} ${b.latex}`,
  spoken: `${a.spoken} ${word(t, op === '+' ? 'plus' : 'minus')} ${b.spoken}`,
})
export const mParen = (a: M): M => ({ latex: `\\left(${a.latex}\\right)`, spoken: a.spoken })
/** An expression from core (exact values with roots). */
export const mExpr = (t: Toolkit, e: Parameters<Toolkit['latex']>[0]): M => ({
  latex: t.latex(e),
  spoken: t.speak(e),
})

/** a = b ≈ c: each part after the first with its relation. */
export function chain(t: Toolkit, first: M, ...rest: readonly (readonly ['=' | '≈', M])[]): Said {
  let latex = first.latex
  let spoken = first.spoken
  for (const [rel, m] of rest) {
    latex += rel === '=' ? ` = ${m.latex}` : ` \\approx ${m.latex}`
    spoken += ` ${word(t, rel === '=' ? 'equals' : 'approx')} ${m.spoken}`
  }
  return { text: `$${latex}$`, spoken }
}

export const asSaid = (m: M): Said => ({ text: `$${m.latex}$`, spoken: m.spoken })

/** "35°" in running text. */
export const degSaid = (t: Toolkit, x: number): Said => t.say(`${K}.deg`, { n: x })
/** "12.5 m" in running text. */
export function lenSaid(t: Toolkit, x: number, unit: 'cm' | 'm'): Said {
  const u = t.say(`${K}.unit.${unit}`)
  return { text: `${t.num(Q(x))}${NBSP}${u.text}`, spoken: `${t.speak(Q(x))} ${u.spoken}` }
}
/** "a = 12.5 cm" in running text. */
export function namedLen(t: Toolkit, name: string, x: number, unit: 'cm' | 'm'): Said {
  const u = t.say(`${K}.unit.${unit}`)
  const eq = E.eq(E.v(name), E.num(Q(x)))
  return { text: `${t.math(eq)}${NBSP}${u.text}`, spoken: `${t.speak(eq)} ${u.spoken}` }
}
export const varSaid = (t: Toolkit, name: string): Said => asSaid(mVar(t, name))
export const greekSaid = (t: Toolkit, g: Greek): Said => asSaid(mGreek(t, g))

/** Figure labels (plain text). */
export const degLabel = (t: Toolkit, x: number) => `${t.num(Q(x))}°`
export const lenLabel = (t: Toolkit, x: number, unit: 'cm' | 'm') =>
  `${t.num(Q(x))} ${t.msg(`${K}.unit.${unit}`)}`

// Pictures -------------------------------------------------------------------------------

const r2 = (x: number) => round(x, 2)

/**
 * Corners [C, A, B] of a right triangle with the right angle at C, leg CA = p and leg CB = q
 * (scaled so the longer leg is 10), in one of eight positions: the legs along the axes, mirrored
 * (bits 0 and 1) and turned by 90° (bit 2).
 */
export function trianglePoints(p: number, q: number, orient: number): [Point, Point, Point] {
  const s = 10 / Math.max(p, q)
  const P = r2(p * s)
  const H = r2(q * s)
  const turn = (orient & 4) !== 0
  const W = turn ? H : P
  const Ht = turn ? P : H
  const place = (x: number, y: number): Point => {
    const [u, v] = turn ? [y, x] : [x, y]
    return [orient & 1 ? r2(W - u) : u, orient & 2 ? r2(Ht - v) : v]
  }
  return [place(0, 0), place(P, 0), place(0, H)]
}

/** The labels of a right triangle C, A, B: sides CA, AB, BC and the angles at A and B. */
export interface TriLabels {
  readonly ca: string | null
  readonly ab: string | null
  readonly bc: string | null
  readonly atA: string | null
  readonly atB: string | null
}

export function rightTriangle(
  p: number,
  q: number,
  orient: number,
  labels: TriLabels,
  conceal = false,
): FigureScene {
  return {
    type: 'figure',
    ...(conceal ? { conceal: true } : {}),
    items: [
      {
        kind: 'polygon',
        points: trianglePoints(p, q, orient),
        sideLabels: [labels.ca, labels.ab, labels.bc],
        rightAngles: [0],
        angleLabels: [null, labels.atA, labels.atB],
      },
    ],
  }
}
