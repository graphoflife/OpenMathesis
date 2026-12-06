/**
 * Shared pieces of geo.trig-general: angles in degrees, exact values on the unit circle, the general
 * triangle and the unit circle as pictures (theory.md section 4). Shown and spoken math comes from
 * geo.trig-right (trig.ts), whose messages are part of the same pack.
 */
import { E, R, rat, type AnswerValue, type Expr, type Rational, type Rng } from '@openmathesis/core'
import type { FigureItem, FigureScene, Point, Said, Toolkit } from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'
import { RAD, round, type M } from '../geo-trig-right/trig.ts'

export const KG = 'geo.trig-general'

// Numbers --------------------------------------------------------------------------------

export const sinD = (x: number) => Math.sin(x * RAD)
export const cosD = (x: number) => Math.cos(x * RAD)
const clamp = (q: number) => Math.max(-1, Math.min(1, q))
export const asinD = (q: number) => Math.asin(clamp(q)) / RAD
export const acosD = (q: number) => Math.acos(clamp(q)) / RAD

/** Third side from two sides and the angle between them (cosine rule). */
export const sideSWS = (a: number, b: number, gamma: number) =>
  Math.sqrt(a * a + b * b - 2 * a * b * cosD(gamma))
/** The angle facing side `x` in a triangle with sides x, y, z (cosine rule). */
export const angleFacing = (x: number, y: number, z: number) =>
  acosD((y * y + z * z - x * x) / (2 * y * z))

/** A whole number lo..hi tenths as a decimal with one place. */
export const tenths = (rng: Rng, lo: number, hi: number) =>
  rng.int(Math.round(lo * 10), Math.round(hi * 10)) / 10

// Exact values ----------------------------------------------------------------------------

/** A signed exact value sign · k · √r. */
export interface Exact {
  readonly sign: -1 | 0 | 1
  readonly k: Rational
  readonly r: 1 | 2 | 3
}

/** The reference angle (0°–90°) of φ in 0°–360°. */
export function refAngle(phi: number): number {
  const p = ((phi % 360) + 360) % 360
  if (p <= 90) return p
  if (p <= 180) return 180 - p
  if (p <= 270) return p - 180
  return 360 - p
}

/** The quadrant 1–4 of φ (an angle on an axis belongs to none: 0). */
export function quadrant(phi: number): 0 | 1 | 2 | 3 | 4 {
  const p = ((phi % 360) + 360) % 360
  if (p % 90 === 0) return 0
  return (Math.floor(p / 90) + 1) as 1 | 2 | 3 | 4
}

const SIN_REF: Readonly<Record<number, readonly [Rational, 1 | 2 | 3]>> = {
  0: [rat(0), 1],
  30: [rat(1, 2), 1],
  45: [rat(1, 2), 2],
  60: [rat(1, 2), 3],
  90: [rat(1), 1],
}
const TAN_REF: Readonly<Record<number, readonly [Rational, 1 | 2 | 3]>> = {
  0: [rat(0), 1],
  30: [rat(1, 3), 3],
  45: [rat(1), 1],
  60: [rat(1), 3],
}

const signOf = (x: number): -1 | 0 | 1 => (Math.abs(x) < 1e-9 ? 0 : x > 0 ? 1 : -1)

/** sin, cos or tan of a multiple of 30° or 45° exactly (tan at 90° and 270° is undefined). */
export function exactValue(fn: 'sin' | 'cos' | 'tan', phi: number): Exact | undefined {
  const ref = refAngle(phi)
  const s = signOf(fn === 'sin' ? sinD(phi) : fn === 'cos' ? cosD(phi) : Math.tan(phi * RAD))
  if (fn === 'tan') {
    if (ref === 90) return undefined
    const v = TAN_REF[ref]
    return v ? { sign: s, k: v[0], r: v[1] } : undefined
  }
  const v = SIN_REF[fn === 'sin' ? ref : 90 - ref]
  return v ? { sign: s, k: v[0], r: v[1] } : undefined
}

export const absExact = (x: Exact): Exact => ({ ...x, sign: x.sign === 0 ? 0 : 1 })
export const negExact = (x: Exact): Exact => ({ ...x, sign: (-x.sign || 0) as -1 | 0 | 1 })
export const exactNumber = (x: Exact) => x.sign * R.toNumber(x.k) * Math.sqrt(x.r)

/** k · √n as a term: 3, √2, 3√2, √3/2, 3√6/2. */
export function rootTerm(k: Rational, n: number): Expr {
  if (n === 1) return k.d === 1 ? E.num(k) : E.frac(E.num(k.n), E.num(k.d))
  const root = E.fn('sqrt', E.num(n))
  const top = k.n === 1 ? root : E.mul(E.num(k.n), root)
  return k.d === 1 ? top : E.frac(top, E.num(k.d))
}

export function exactExpr(x: Exact): Expr {
  if (x.sign === 0 || x.k.n === 0) return E.num(0)
  const body = rootTerm(x.k, x.r)
  return x.sign < 0 ? E.neg(body) : body
}
export const exactAnswer = (x: Exact): AnswerValue => ({ kind: 'expression', value: exactExpr(x) })

// Words ----------------------------------------------------------------------------------

/** "12.5 cm²" in running text. */
export function areaSaid(t: Toolkit, x: number): Said {
  const u = t.say(`${KG}.unit.cm2`)
  return {
    text: `${t.num(R.fromNumber(x))}${NBSP}${u.text}`,
    spoken: `${t.speak(R.fromNumber(x))} ${u.spoken}`,
  }
}

/** x² as shown and spoken math. */
export const mSq = (t: Toolkit, x: M): M => ({
  latex: `${x.latex}^2`,
  spoken: `${x.spoken} ${t.say(`${KG}.squared`).spoken}`,
})
/** √(…) as shown and spoken math. */
export const mRoot = (t: Toolkit, x: M): M => ({
  latex: `\\sqrt{${x.latex}}`,
  spoken: `${t.say(`${KG}.root`).spoken} ${x.spoken}`,
})
/** A product of several factors with the locale's multiplication sign. */
export function mProd(t: Toolkit, ...xs: readonly M[]): M {
  const dot = t.notation.times === '×' ? '\\times' : '\\cdot'
  const times = t.say('geo.trig-right.times').spoken
  return {
    latex: xs.map((x) => x.latex).join(` ${dot} `),
    spoken: xs.map((x) => x.spoken).join(` ${times} `),
  }
}
/** A sum and difference: first, then [op, term] pairs. */
export function mSum(t: Toolkit, first: M, ...rest: readonly (readonly ['+' | '-', M])[]): M {
  let latex = first.latex
  let spoken = first.spoken
  for (const [op, m] of rest) {
    latex += ` ${op} ${m.latex}`
    spoken += ` ${t.say(op === '+' ? 'geo.trig-right.plus' : 'geo.trig-right.minus').spoken} ${m.spoken}`
  }
  return { latex, spoken }
}
/** Plain LaTeX that reads the same as it is written (a letter, a symbol). */
export const mRaw = (latex: string, spoken: string): M => ({ latex, spoken })

// Pictures -------------------------------------------------------------------------------

const r2 = (x: number) => round(x, 2)

/** Labels of a triangle ABC: sides a = BC, b = CA, c = AB and the angles at A, B, C. */
export interface TriLabels {
  readonly a?: string | null
  readonly b?: string | null
  readonly c?: string | null
  readonly alpha?: string | null
  readonly beta?: string | null
  readonly gamma?: string | null
}

/** Corners A, B, C of the triangle with sides a, b, c, scaled to 12 units, A left (mirrored: right). */
export function triangleCorners(
  a: number,
  b: number,
  c: number,
  mirror: boolean,
): [Point, Point, Point] {
  const alpha = angleFacing(a, b, c)
  const cx = b * cosD(alpha)
  const cy = b * sinD(alpha)
  const minX = Math.min(0, cx)
  const maxX = Math.max(c, cx)
  const s = 12 / Math.max(maxX - minX, cy)
  const w = (maxX - minX) * s
  const place = (x: number, y: number): Point => {
    const u = (x - minX) * s
    return [r2(mirror ? w - u : u), r2(y * s)]
  }
  return [place(0, 0), place(c, 0), place(cx, cy)]
}

/** The foot of the perpendicular from p to the line q1 q2, and where it lies (0 at q1, 1 at q2). */
function foot(p: Point, q1: Point, q2: Point): { at: Point; k: number } {
  const dx = q2[0] - q1[0]
  const dy = q2[1] - q1[1]
  const k = ((p[0] - q1[0]) * dx + (p[1] - q1[1]) * dy) / (dx * dx + dy * dy)
  return { at: [r2(q1[0] + k * dx), r2(q1[1] + k * dy)], k }
}

/**
 * The triangle with sides a, b, c to scale. Unset side labels show the letter; unset angle labels
 * none. `height`: the height from this corner, dashed (and the side extended when it falls outside).
 */
export function triangleScene(
  a: number,
  b: number,
  c: number,
  mirror: boolean,
  labels: TriLabels,
  options: { readonly height?: 'A' | 'B' | 'C'; readonly conceal?: boolean } = {},
): FigureScene {
  const pts = triangleCorners(a, b, c, mirror)
  const side = (x: string | null | undefined, name: string) => (x === undefined ? name : x)
  const items: FigureItem[] = [
    {
      kind: 'polygon',
      points: pts,
      sideLabels: [side(labels.c, 'c'), side(labels.a, 'a'), side(labels.b, 'b')],
      vertexLabels: ['A', 'B', 'C'],
      angleLabels: [labels.alpha ?? null, labels.beta ?? null, labels.gamma ?? null],
    },
  ]
  if (options.height) {
    const i = options.height === 'A' ? 0 : options.height === 'B' ? 1 : 2
    const p = pts[i]
    const q1 = pts[(i + 1) % 3]!
    const q2 = pts[(i + 2) % 3]!
    const { at, k } = foot(p, q1, q2)
    items.push({ kind: 'segment', from: p, to: at, dashed: true, label: 'h', tone: 'a' })
    if (k < 0) items.push({ kind: 'segment', from: q1, to: at, dashed: true })
    if (k > 1) items.push({ kind: 'segment', from: q2, to: at, dashed: true })
  }
  return { type: 'figure', ...(options.conceal ? { conceal: true } : {}), items }
}

const UNIT = 10

/** A point on the unit circle (radius 10 units in the picture). */
export const onCircle = (phi: number): Point => [r2(UNIT * cosD(phi)), r2(UNIT * sinD(phi))]

/**
 * The unit circle with the axes and the radius to each point. The first point gets the angle arc
 * (only up to 180°, where the arc is unambiguous) and, with `drops`, its coordinates as segments.
 */
export function unitCircleScene(
  points: readonly { readonly phi: number; readonly label: string }[],
  options: { readonly arc?: string; readonly drops?: boolean } = {},
): FigureScene {
  const items: FigureItem[] = [
    { kind: 'segment', from: [-12, 0], to: [12, 0] },
    { kind: 'segment', from: [0, -12], to: [0, 12] },
    { kind: 'circle', center: [0, 0], r: UNIT },
  ]
  points.forEach((p, i) => {
    const at = onCircle(p.phi)
    if (i === 0 && options.arc !== undefined && p.phi > 0 && p.phi < 180) {
      items.push({ kind: 'angle', vertex: [0, 0], from: [UNIT, 0], to: at, label: options.arc })
    }
    items.push({ kind: 'segment', from: [0, 0], to: at, ...(i === 0 ? { label: '1' } : {}) })
    if (i === 0 && options.drops) {
      items.push({ kind: 'segment', from: [0, 0], to: [at[0], 0], tone: 'a', label: 'cos φ' })
      items.push({
        kind: 'segment',
        from: [at[0], 0],
        to: at,
        tone: 'b',
        dashed: true,
        label: 'sin φ',
      })
    }
    items.push({ kind: 'point', at, label: p.label, tone: i === 0 ? 'a' : 'b' })
  })
  return { type: 'figure', items }
}
