/**
 * Helpers shared by the generators of geo.pythagoras: triples and numbers, text, pictures, the
 * triangles of the hyp and leg items, and the feedback for the mistakes of section 6.
 */
import { E, R, type Expr, type Rational, type Rng } from '@openmathesis/core'
import type { FigureScene, Point, Said, Step, Toolkit } from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'

/** A length (integer or terminating decimal) as an exact rational. */
export const Q = (x: number): Rational => R.fromNumber(x)
export const sq = (x: number): Rational => R.mul(Q(x), Q(x))
export const round2 = (x: number) => Math.round(x * 100) / 100
/** R(x) of the note: rounded to one decimal, what a student types after a calculator. */
export const r1 = (x: number) => Math.round(x * 10) / 10
export const sumSq = (...xs: number[]): Rational => xs.reduce((s, x) => R.add(s, sq(x)), R.ZERO)
export const isRight = (p: number, q: number, r: number) => R.eq(sumSq(p, q), sq(r))

export type Triple = readonly [number, number, number]

const PRIMITIVE: readonly Triple[] = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
]

const scaleTriple = (t: Triple, k: number): Triple => [
  round2(t[0] * k),
  round2(t[1] * k),
  round2(t[2] * k),
]

/** Small triples for the first levels: 3-4-5 up to four times, 5-12-13, 8-15-17. */
export const SMALL: readonly Triple[] = [
  [3, 4, 5],
  [6, 8, 10],
  [9, 12, 15],
  [12, 16, 20],
  [5, 12, 13],
  [8, 15, 17],
]

export const MEDIUM: readonly Triple[] = [
  ...SMALL,
  [7, 24, 25],
  [10, 24, 26],
  [15, 20, 25],
  [15, 36, 39],
]

/** Whole triples with legs up to 100 (factors 1–10). */
export const LARGE: readonly Triple[] = PRIMITIVE.flatMap((t) =>
  Array.from({ length: 10 }, (_, i) => scaleTriple(t, i + 1)),
).filter((t) => t[2] <= 100 && t[2] >= 10)

/** Decimal triples: times 0.1, 0.2, 0.5 (lengths in m). */
export const DECIMAL: readonly Triple[] = PRIMITIVE.flatMap((t) =>
  [0.1, 0.2, 0.5].map((k) => scaleTriple(t, k)),
).filter((t) => t[2] <= 15)

export type Unit = 'mm' | 'cm' | 'm'

const isWhole = (x: number) => Number.isInteger(x)
export const tripleUnit = (rng: Rng, t: Triple): Unit =>
  t.every(isWhole) ? rng.pick(['cm', 'cm', 'm', 'mm'] as const) : 'm'

// Text -----------------------------------------------------------------------------------

interface M {
  readonly latex: string
  readonly spoken: string
}

export const mx = (t: Toolkit, e: Expr): M => ({ latex: t.latex(e), spoken: t.speak(e) })
export const num = (x: number | Rational): Expr => E.num(typeof x === 'number' ? Q(x) : x)
export const squareOf = (x: number | string): Expr =>
  E.pow(typeof x === 'string' ? E.v(x) : num(x), 2)

export function mRoot(t: Toolkit, v: Rational): M {
  return {
    latex: `\\sqrt{${t.latex(E.num(v))}}`,
    spoken: t.say('geo.pythagoras.root', { x: v }).spoken,
  }
}

/** a = b = c as one piece of math, spoken with the locale's "equals". */
export function chain(t: Toolkit, parts: readonly M[]): Said {
  return {
    text: `$${parts.map((p) => p.latex).join(' = ')}$`,
    spoken: parts.map((p) => p.spoken).join(` ${t.msg('geo.pythagoras.equals')} `),
  }
}

const unitSaid = (t: Toolkit, u: Unit) => t.say(`geo.pythagoras.unit.${u}`)

/** "9 cm" for running text. */
export function len(t: Toolkit, x: number | Rational, u: Unit): Said {
  const unit = unitSaid(t, u)
  const v = typeof x === 'number' ? Q(x) : x
  return { text: `${t.num(v)}${NBSP}${unit.text}`, spoken: `${t.speak(v)} ${unit.spoken}` }
}

/** "a = 9 cm" for running text. */
export function named(t: Toolkit, name: string, x: number, u: Unit): Said {
  const unit = unitSaid(t, u)
  const eq = E.eq(E.v(name), num(x))
  return { text: `${t.math(eq)}${NBSP}${unit.text}`, spoken: `${t.speak(eq)} ${unit.spoken}` }
}

export const letter = (t: Toolkit, name: string): Said => ({
  text: t.math(E.v(name)),
  spoken: t.speak(E.v(name)),
})

/** A label for a picture: "a = 9 cm" when it fits, else "9 cm". */
export function label(t: Toolkit, name: string | undefined, x: number, u: Unit): string {
  const value = `${t.num(Q(x))} ${t.msg(`geo.pythagoras.unit.${u}`)}`
  const full = name ? `${name} = ${value}` : value
  return full.length <= 12 ? full : value
}

/** The steps "add the squares" (or subtract) and "take the root", with the root as sub-step. */
export function pythSteps(
  t: Toolkit,
  asked: string,
  given: readonly [number, number],
  mode: 'add' | 'sub',
): Step[] {
  const [x, y] = given
  const value = mode === 'add' ? sumSq(x, y) : R.sub(sq(x), sq(y))
  const result = Math.sqrt(R.toNumber(value))
  const op = mode === 'add' ? E.add : E.sub
  const squares = chain(t, [
    mx(t, squareOf(asked)),
    mx(t, op(squareOf(x), squareOf(y))),
    mx(t, op(num(sq(x)), num(sq(y)))),
    mx(t, num(value)),
  ])
  return [
    t.say(mode === 'add' ? 'geo.pythagoras.step.add' : 'geo.pythagoras.step.subtract', {
      chain: squares,
    }),
    {
      ...t.say('geo.pythagoras.step.root', {
        chain: chain(t, [mx(t, E.v(asked)), mRoot(t, value), mx(t, num(round2(result)))]),
      }),
      uses: 'root.square',
      sub: {
        skill: 'root.square',
        generator: 'root.square.basic',
        data: { form: 'root', a: value, fraction: false },
      },
    },
  ]
}

// Pictures -------------------------------------------------------------------------------

/**
 * Corners [C, A, B] of a right triangle with legs CA = p, CB = q (scaled to fit), in one of six
 * positions: 0–3 the legs along the axes with the right angle at each corner, 4 and 5 the
 * hypotenuse lying flat at the bottom or the top.
 */
function trianglePoints(p: number, q: number, orient: number): [Point, Point, Point] {
  const r = Math.hypot(p, q)
  if (orient >= 4) {
    const s = 14 / r
    const a = p * s
    const h = (p * q * s * s) / (r * s)
    const cx = (a * a) / (r * s)
    const flip = (y: number) => (orient === 5 ? round2(h - y) : round2(y))
    return [
      [round2(cx), flip(h)],
      [0, flip(0)],
      [round2(r * s), flip(0)],
    ]
  }
  const s = 10 / Math.max(p, q)
  const P = round2(p * s)
  const H = round2(q * s)
  const fx = (x: number) => (orient === 1 || orient === 3 ? round2(P - x) : x)
  const fy = (y: number) => (orient === 2 || orient === 3 ? round2(H - y) : y)
  return [
    [fx(0), fy(0)],
    [fx(P), fy(0)],
    [fx(0), fy(H)],
  ]
}

/** A right triangle with its right-angle mark; labels of leg p, the hypotenuse and leg q. */
function rightTriangle(
  p: number,
  q: number,
  orient: number,
  labels: readonly [string | null, string | null, string | null],
): FigureScene {
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: trianglePoints(p, q, orient),
        sideLabels: [labels[0], labels[1], labels[2]],
        rightAngles: [0],
      },
    ],
  }
}

/** Squares on the three sides of a right triangle with legs a, b, on squared paper. */
export function squaresFigure(a: number, b: number, conceal: boolean): FigureScene {
  const C: Point = [b, a]
  const A: Point = [b + a, a]
  const B: Point = [b, a + b]
  return {
    type: 'figure',
    grid: { width: a + 2 * b, height: 2 * a + b },
    ...(conceal ? { conceal: true } : {}),
    items: [
      { kind: 'polygon', points: [C, A, [b + a, 0], [b, 0]], fill: true, tone: 'a' },
      { kind: 'polygon', points: [C, B, [0, a + b], [0, a]], fill: true, tone: 'b' },
      { kind: 'polygon', points: [A, B, [2 * b, 2 * a + b], [a + 2 * b, 2 * a]], tone: 'c' },
      {
        kind: 'polygon',
        points: [C, A, B],
        sideLabels: ['a', 'c', 'b'],
        rightAngles: [0],
      },
    ],
  }
}

// Triangles in hyp and leg items ---------------------------------------------------------

/** A right triangle: legs[0], legs[1] and the hypotenuse, with their names in that order. */
export interface Tri {
  readonly legs: readonly [number, number]
  readonly hyp: number
  readonly names: readonly [string, string, string]
  /** Position of the picture (trianglePoints). */
  readonly orient: number
  readonly unit: Unit
  /** Text only, no picture. */
  readonly bare: boolean
}

const LETTER_SETS: readonly (readonly [string, string, string])[] = [
  ['a', 'b', 'c'],
  ['r', 's', 't'],
  ['e', 'f', 'g'],
  ['u', 'v', 'w'],
]

export interface TriOptions {
  readonly pool: readonly Triple[]
  readonly letters: 'standard' | 'any'
  readonly orients: readonly number[]
  /** Chance of a text-only item. */
  readonly bare: number
}

export function makeTri(rng: Rng, o: TriOptions): Tri {
  const t = rng.pick(o.pool)
  const legs: [number, number] = rng.chance(0.5) ? [t[0], t[1]] : [t[1], t[0]]
  const names =
    o.letters === 'standard'
      ? (['a', 'b', 'c'] as const)
      : (rng.shuffle(rng.pick(LETTER_SETS)) as unknown as [string, string, string])
  return {
    legs,
    hyp: t[2],
    names,
    orient: rng.pick(o.orients),
    unit: tripleUnit(rng, t),
    bare: rng.chance(o.bare),
  }
}

/** The alphabetically last letter of the set: the one students take for the hypotenuse. */
export const lastLetter = (tri: Tri) => [...tri.names].sort()[2]!
/** Index of the leg carrying the "hypotenuse letter", if a leg carries it. */
export function lastOnLeg(tri: Tri): 0 | 1 | undefined {
  const last = lastLetter(tri)
  if (tri.names[0] === last) return 0
  if (tri.names[1] === last) return 1
  return undefined
}

export function triProblems(tri: Tri, o: TriOptions): string[] {
  const problems: string[] = []
  const [p, q] = tri.legs
  if (!isRight(p, q, tri.hyp)) problems.push('sides must form a right triangle')
  if (!o.pool.some((t) => t[2] === tri.hyp && [p, q].sort().join() === [t[0], t[1]].sort().join()))
    problems.push('triple not in the level')
  if (!o.orients.includes(tri.orient)) problems.push('position not in the level')
  if (o.letters === 'standard' && tri.names.join() !== 'a,b,c') problems.push('letters a, b, c')
  if (new Set(tri.names).size !== 3) problems.push('three different letters')
  if (o.bare === 0 && tri.bare) problems.push('no text-only items in the level')
  return problems
}

/** Picture of a triangle item; `asked` is the side shown as "?" (0, 1 legs, 2 hypotenuse). */
export function triScene(t: Toolkit, tri: Tri, asked: 0 | 1 | 2 | undefined): FigureScene {
  const side = (i: 0 | 1 | 2) => {
    if (asked === undefined) return tri.names[i]
    if (i === asked) return '?'
    return label(t, tri.names[i], i === 2 ? tri.hyp : tri.legs[i], tri.unit)
  }
  return rightTriangle(tri.legs[0], tri.legs[1], tri.orient, [side(0), side(2), side(1)])
}

export function findHypStep(t: Toolkit, tri: Tri): Step {
  return t.say('geo.pythagoras.step.find-hyp', {
    l1: letter(t, tri.names[0]),
    l2: letter(t, tri.names[1]),
    h: letter(t, tri.names[2]),
  })
}

export const ALL_ORIENTS = [0, 1, 2, 3, 4, 5] as const

/** Feedback for the mistakes of section 6; the same words in every generator. */
export function sharedFeedback(tag: string, t: Toolkit): Said | undefined {
  const keys: Readonly<Record<string, string>> = {
    'geo.pyth.hyp.no-root': 'geo.pythagoras.feedback.no-root',
    'geo.pyth.leg.no-root': 'geo.pythagoras.feedback.no-root',
    'geo.pyth.hyp.added': 'geo.pythagoras.feedback.hyp-added',
    'geo.pyth.hyp.doubled': 'geo.pythagoras.feedback.doubled',
    'geo.pyth.leg.added': 'geo.pythagoras.feedback.leg-added',
    'geo.pyth.leg.subtracted': 'geo.pythagoras.feedback.leg-subtracted',
    'geo.pyth.apply.taxicab': 'geo.pythagoras.feedback.taxicab',
    'geo.pyth.apply.full-base': 'geo.pythagoras.feedback.full-base',
  }
  const key = keys[tag]
  return key ? t.say(key) : undefined
}
