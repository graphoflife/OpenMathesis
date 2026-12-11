/**
 * Shared pieces of geo.trig-right: rounding, angle names as core variables, lengths and angles in
 * running text, and the right-triangle pictures (theory.md section 4).
 */
import { E, R, type AnswerValue, type Expr, type Rational } from '@openmathesis/core'
import type { FigureScene, Point, Said, Toolkit } from '@openmathesis/pack-sdk'
import { NBSP, numberValue, roundTo } from '@openmathesis/pack-sdk'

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

/** x rounded to `places` decimals, as a number. */
export const round = (x: number, places: number): number => R.toNumber(roundTo(x, places))
export const Q = (x: number): Rational => R.fromNumber(x)
/** A number answer value for a (rounded) decimal. */
export const val = (x: number): AnswerValue => numberValue(Q(x))
/** The other two functions: sin ↔ cos; tan has no partner here. */
export const partner = (fn: Fn): Fn => (fn === 'sin' ? 'cos' : fn === 'cos' ? 'sin' : 'tan')

// Math as core expressions ---------------------------------------------------------------

export type Greek = 'alpha' | 'beta' | 'gamma' | 'delta' | 'epsilon' | 'phi'
export const GREEK_SYMBOL: Readonly<Record<Greek, string>> = {
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  delta: 'δ',
  epsilon: 'ε',
  phi: 'φ',
}

/** An angle's name as a variable: core writes it \alpha and reads it "Alpha". */
export const greekE = (g: Greek): Expr => E.v(GREEK_SYMBOL[g])
/** A (rounded) decimal of this topic as a number. */
export const numE = (x: number): Expr => E.num(Q(x))
/** An angle of this topic in degrees (a rounded decimal). */
export const degE = (x: number): Expr => E.deg(numE(x))

const K = 'geo.trig-right'

// Running text ---------------------------------------------------------------------------

/** "35°" in running text. */
export const degSaid = (t: Toolkit, x: number): Said => t.say(`${K}.deg`, { n: x })
/** "12.5 m" in running text. */
export function lenSaid(t: Toolkit, x: number, unit: 'cm' | 'm'): Said {
  const u = t.unit(unit)
  return { text: `${t.num(Q(x))}${NBSP}${u.text}`, spoken: `${t.speak(Q(x))} ${u.spoken}` }
}
/** "a = 12.5 cm" in running text. */
export function namedLen(t: Toolkit, name: string, x: number, unit: 'cm' | 'm'): Said {
  const u = t.unit(unit)
  const eq = E.eq(E.v(name), E.num(Q(x)))
  return { text: `${t.math(eq)}${NBSP}${u.text}`, spoken: `${t.speak(eq)} ${u.spoken}` }
}

/** Figure labels (plain text). */
export const degLabel = (t: Toolkit, x: number) => `${t.num(Q(x))}°`
export const lenLabel = (t: Toolkit, x: number, unit: 'cm' | 'm') =>
  `${t.num(Q(x))} ${t.unit(unit).text}`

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
