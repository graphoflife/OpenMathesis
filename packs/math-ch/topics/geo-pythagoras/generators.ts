/**
 * Generators of geo.pythagoras (theory.md). Every length comes from a Pythagorean triple (also
 * scaled, also decimal), so every root is exact.
 *
 * - geo.pyth.hyp.basic: c² from the squares on the legs (squared paper); the hypotenuse with small
 *   triples; "which side is the hypotenuse?" and hypotenuses of turned triangles with other letters;
 *   larger and decimal triples, also as bare text.
 * - geo.pyth.leg.basic: a leg with small triples; turned triangles with other letters; larger and
 *   decimal triples; bare text where the student finds the hypotenuse from the right angle.
 * - geo.pyth.apply.basic: diagonal of a rectangle; ladder and rectangle side; distance of two points
 *   and the converse; height of an isosceles triangle and distances across the axes; all mixed with
 *   larger numbers; extended: the space diagonal of a cuboid.
 */
import { E, R, rat, type Expr, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type FigureItem,
  type FigureScene,
  type LevelDef,
  type PlaneScene,
  type Point,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, NBSP, numberValue } from '../../src/lib.ts'

// Numbers --------------------------------------------------------------------------------

/** A length (integer or terminating decimal) as an exact rational. */
const Q = (x: number): Rational => R.fromNumber(x)
const sq = (x: number): Rational => R.mul(Q(x), Q(x))
const round2 = (x: number) => Math.round(x * 100) / 100
/** R(x) of the note: rounded to one decimal, what a student types after a calculator. */
const r1 = (x: number) => Math.round(x * 10) / 10
const sumSq = (...xs: number[]): Rational => xs.reduce((s, x) => R.add(s, sq(x)), R.ZERO)
const isRight = (p: number, q: number, r: number) => R.eq(sumSq(p, q), sq(r))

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
const SMALL: readonly Triple[] = [
  [3, 4, 5],
  [6, 8, 10],
  [9, 12, 15],
  [12, 16, 20],
  [5, 12, 13],
  [8, 15, 17],
]

const MEDIUM: readonly Triple[] = [...SMALL, [7, 24, 25], [10, 24, 26], [15, 20, 25], [15, 36, 39]]

/** Whole triples with legs up to 100 (factors 1–10). */
const LARGE: readonly Triple[] = PRIMITIVE.flatMap((t) =>
  Array.from({ length: 10 }, (_, i) => scaleTriple(t, i + 1)),
).filter((t) => t[2] <= 100 && t[2] >= 10)

/** Decimal triples: times 0.1, 0.2, 0.5 (lengths in m). */
const DECIMAL: readonly Triple[] = PRIMITIVE.flatMap((t) =>
  [0.1, 0.2, 0.5].map((k) => scaleTriple(t, k)),
).filter((t) => t[2] <= 15)

export type Unit = 'mm' | 'cm' | 'm'

const isWhole = (x: number) => Number.isInteger(x)
const tripleUnit = (rng: Rng, t: Triple): Unit =>
  t.every(isWhole) ? rng.pick(['cm', 'cm', 'm', 'mm'] as const) : 'm'

// Text -----------------------------------------------------------------------------------

interface M {
  readonly latex: string
  readonly spoken: string
}

const mx = (t: Toolkit, e: Expr): M => ({ latex: t.latex(e), spoken: t.speak(e) })
const num = (x: number | Rational): Expr => E.num(typeof x === 'number' ? Q(x) : x)
const squareOf = (x: number | string): Expr => E.pow(typeof x === 'string' ? E.v(x) : num(x), 2)

function mRoot(t: Toolkit, v: Rational): M {
  return {
    latex: `\\sqrt{${t.latex(E.num(v))}}`,
    spoken: t.say('geo.pythagoras.root', { x: v }).spoken,
  }
}

/** a = b = c as one piece of math, spoken with the locale's "equals". */
function chain(t: Toolkit, parts: readonly M[]): Said {
  return {
    text: `$${parts.map((p) => p.latex).join(' = ')}$`,
    spoken: parts.map((p) => p.spoken).join(` ${t.msg('geo.pythagoras.equals')} `),
  }
}

const unitSaid = (t: Toolkit, u: Unit) => t.say(`geo.pythagoras.unit.${u}`)

/** "9 cm" for running text. */
function len(t: Toolkit, x: number | Rational, u: Unit): Said {
  const unit = unitSaid(t, u)
  const v = typeof x === 'number' ? Q(x) : x
  return { text: `${t.num(v)}${NBSP}${unit.text}`, spoken: `${t.speak(v)} ${unit.spoken}` }
}

/** "a = 9 cm" for running text. */
function named(t: Toolkit, name: string, x: number, u: Unit): Said {
  const unit = unitSaid(t, u)
  const eq = E.eq(E.v(name), num(x))
  return { text: `${t.math(eq)}${NBSP}${unit.text}`, spoken: `${t.speak(eq)} ${unit.spoken}` }
}

const letter = (t: Toolkit, name: string): Said => ({
  text: t.math(E.v(name)),
  spoken: t.speak(E.v(name)),
})

/** A label for a picture: "a = 9 cm" when it fits, else "9 cm". */
function label(t: Toolkit, name: string | undefined, x: number, u: Unit): string {
  const value = `${t.num(Q(x))} ${t.msg(`geo.pythagoras.unit.${u}`)}`
  const full = name ? `${name} = ${value}` : value
  return full.length <= 12 ? full : value
}

/** The steps "add the squares" (or subtract) and "take the root", with the root as sub-step. */
function pythSteps(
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

interface TriOptions {
  readonly pool: readonly Triple[]
  readonly letters: 'standard' | 'any'
  readonly orients: readonly number[]
  /** Chance of a text-only item. */
  readonly bare: number
}

function makeTri(rng: Rng, o: TriOptions): Tri {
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
const lastLetter = (tri: Tri) => [...tri.names].sort()[2]!
/** Index of the leg carrying the "hypotenuse letter", if a leg carries it. */
function lastOnLeg(tri: Tri): 0 | 1 | undefined {
  const last = lastLetter(tri)
  if (tri.names[0] === last) return 0
  if (tri.names[1] === last) return 1
  return undefined
}

function triProblems(tri: Tri, o: TriOptions): string[] {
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
function triScene(t: Toolkit, tri: Tri, asked: 0 | 1 | 2 | undefined): FigureScene {
  const side = (i: 0 | 1 | 2) => {
    if (asked === undefined) return tri.names[i]
    if (i === asked) return '?'
    return label(t, tri.names[i], i === 2 ? tri.hyp : tri.legs[i], tri.unit)
  }
  return rightTriangle(tri.legs[0], tri.legs[1], tri.orient, [side(0), side(2), side(1)])
}

function findHypStep(t: Toolkit, tri: Tri): Step {
  return t.say('geo.pythagoras.step.find-hyp', {
    l1: letter(t, tri.names[0]),
    l2: letter(t, tri.names[1]),
    h: letter(t, tri.names[2]),
  })
}

// Hypotenuse -----------------------------------------------------------------------------

/**
 * - square: legs a, b (not a triple) on squared paper; c² asked.
 * - hyp: the hypotenuse of a triangle.
 * - which: "Which side is the hypotenuse?" with the letters as choices.
 */
export type HypData =
  | { readonly form: 'square'; readonly a: number; readonly b: number }
  | { readonly form: 'hyp'; readonly tri: Tri }
  | { readonly form: 'which'; readonly tri: Tri }

interface HypLevel extends LevelDef {
  readonly forms: readonly ('square' | 'hyp' | 'which')[]
  readonly tri: TriOptions
}

const ALL_ORIENTS = [0, 1, 2, 3, 4, 5] as const

const HYP_LEVELS: readonly HypLevel[] = [
  {
    b: -1.2,
    forms: ['square'],
    tri: { pool: SMALL, letters: 'standard', orients: [0], bare: 0 },
    names: localized(
      'c² aus den Quadraten über den Katheten',
      'c² à partir des carrés sur les cathètes',
      'c² dai quadrati sui cateti',
      'c² from the squares on the legs',
      'c² dals quadrats sin las cathetas',
    ),
  },
  {
    b: -0.6,
    forms: ['hyp'],
    tri: { pool: SMALL, letters: 'standard', orients: [0, 1, 2, 3], bare: 0 },
    names: localized(
      'Hypotenuse mit kleinen Zahlentripeln',
      'Hypoténuse avec de petits triplets',
      'Ipotenusa con piccole terne',
      'Hypotenuse with small triples',
      'Ipotenusa cun pitschens triplets',
    ),
  },
  {
    b: 0,
    forms: ['which', 'hyp'],
    tri: { pool: MEDIUM, letters: 'any', orients: ALL_ORIENTS, bare: 0 },
    names: localized(
      'Hypotenuse erkennen, gedrehte Dreiecke',
      'Reconnaître l’hypoténuse, triangles tournés',
      'Riconoscere l’ipotenusa, triangoli ruotati',
      'Spotting the hypotenuse, turned triangles',
      'Renconuscher l’ipotenusa, triangels vieuts',
    ),
  },
  {
    b: 0.8,
    forms: ['hyp'],
    tri: { pool: [...LARGE, ...DECIMAL], letters: 'any', orients: ALL_ORIENTS, bare: 0.4 },
    names: localized(
      'Grössere Zahlen und Dezimalzahlen',
      'Nombres plus grands et décimaux',
      'Numeri più grandi e decimali',
      'Larger numbers and decimals',
      'Dumbers pli gronds e decimals',
    ),
  },
]

/** Options of a "which" item: the letters in alphabetical order. */
const whichOptions = (tri: Tri) => [...tri.names].sort()

export const hypGenerator = defineGenerator({
  id: 'geo.pyth.hyp.basic',
  skill: 'geo.pyth.hyp',
  levels: HYP_LEVELS,
  generate(level, rng): HypData {
    const form = rng.pick(level.forms)
    if (form === 'square') {
      const [a, b] = rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2) as [number, number]
      return { form, a, b }
    }
    return { form, tri: makeTri(rng, level.tri) }
  },
  check(d, level) {
    const problems: string[] = []
    if (!level.forms.includes(d.form)) problems.push('item form not in the level')
    if (d.form === 'square') {
      if (d.a === d.b || d.a < 1 || d.b < 1 || d.a > 9 || d.b > 9)
        problems.push('two different legs from 1 to 9')
    } else problems.push(...triProblems(d.tri, level.tri))
    return problems
  },
  answer(d) {
    if (d.form === 'square') return { kind: 'number', value: sumSq(d.a, d.b) }
    if (d.form === 'which')
      return { kind: 'choice', count: 3, correct: whichOptions(d.tri).indexOf(d.tri.names[2]) }
    return { kind: 'number', value: Q(d.tri.hyp) }
  },
  bugs(d) {
    if (d.form === 'square') {
      return distinctBugs(numberValue(sumSq(d.a, d.b)), [
        { tag: 'geo.pyth.hyp.doubled', answer: numberValue(2 * d.a + 2 * d.b) },
      ])
    }
    const tri = d.tri
    const leg = lastOnLeg(tri)
    if (d.form === 'which') {
      return leg === undefined
        ? []
        : [{ tag: 'geo.pyth.hyp.position', answer: { kind: 'choice', index: 2 } }]
    }
    const [p, q] = tri.legs
    // The leg named like a hypotenuse taken as one: the other leg computed from it.
    let position: BugDef | undefined
    if (leg !== undefined) {
      const x = tri.legs[leg]
      const y = tri.legs[1 - leg]!
      if (x > y)
        position = {
          tag: 'geo.pyth.hyp.position',
          answer: numberValue(Q(r1(Math.sqrt(x * x - y * y)))),
        }
    }
    return distinctBugs(numberValue(Q(tri.hyp)), [
      { tag: 'geo.pyth.hyp.no-root', answer: numberValue(sumSq(p, q)) },
      { tag: 'geo.pyth.hyp.added', answer: numberValue(Q(round2(p + q))) },
      { tag: 'geo.pyth.hyp.doubled', answer: numberValue(Q(round2(2 * p + 2 * q))) },
      position,
    ])
  },
  render(d, t) {
    if (d.form === 'square') {
      return {
        ...t.say('geo.pyth.hyp.prompt.square', {
          a: named(t, 'a', d.a, 'cm'),
          b: named(t, 'b', d.b, 'cm'),
          c: letter(t, 'c'),
        }),
        scenes: [squaresFigure(d.a, d.b, true)],
        input: {
          kind: 'number',
          before: t.math(squareOf('c')) + ' =',
          unit: { text: t.msg('geo.pythagoras.unit.cm2') },
        },
      }
    }
    const tri = d.tri
    if (d.form === 'which') {
      return {
        ...t.say('geo.pyth.hyp.prompt.which'),
        scenes: [triScene(t, tri, undefined)],
        input: { kind: 'choice', options: whichOptions(tri).map((n) => t.math(E.v(n))) },
      }
    }
    const unit = { text: t.msg(`geo.pythagoras.unit.${tri.unit}`) }
    if (tri.bare) {
      return {
        ...t.say('geo.pyth.hyp.prompt.bare', {
          l1: letter(t, tri.names[0]),
          l2: letter(t, tri.names[1]),
          g1: named(t, tri.names[0], tri.legs[0], tri.unit),
          g2: named(t, tri.names[1], tri.legs[1], tri.unit),
          h: letter(t, tri.names[2]),
        }),
        input: { kind: 'number', unit },
      }
    }
    return {
      ...t.say('geo.pyth.hyp.prompt.picture'),
      scenes: [triScene(t, tri, 2)],
      input: { kind: 'number', unit },
    }
  },
  explain(d, t) {
    if (d.form === 'square') {
      const total = sumSq(d.a, d.b)
      return [
        t.say('geo.pyth.hyp.step.squares', {
          a2: chain(t, [mx(t, squareOf('a')), mx(t, squareOf(d.a)), mx(t, num(sq(d.a)))]),
          b2: chain(t, [mx(t, squareOf('b')), mx(t, squareOf(d.b)), mx(t, num(sq(d.b)))]),
        }),
        {
          ...t.say('geo.pyth.hyp.step.square-sum', {
            chain: chain(t, [
              mx(t, squareOf('c')),
              mx(t, E.add(squareOf('a'), squareOf('b'))),
              mx(t, E.add(num(sq(d.a)), num(sq(d.b)))),
              mx(t, num(total)),
            ]),
          }),
          scene: squaresFigure(d.a, d.b, false),
        },
      ]
    }
    const tri = d.tri
    if (d.form === 'which') {
      return [
        {
          ...t.say('geo.pyth.hyp.step.which-angle', {
            l1: letter(t, tri.names[0]),
            l2: letter(t, tri.names[1]),
          }),
        },
        t.say('geo.pyth.hyp.step.which-result', { h: letter(t, tri.names[2]) }),
      ]
    }
    const [p, q] = tri.legs
    return [
      findHypStep(t, tri),
      ...pythSteps(t, tri.names[2], [p, q], 'add'),
      t.say('geo.pythagoras.step.check-hyp', {
        res: named(t, tri.names[2], tri.hyp, tri.unit),
        sum: E.eq(E.add(num(p), num(q)), num(round2(p + q))),
      }),
    ]
  },
  hints(d, t) {
    if (d.form === 'square')
      return [
        t.say('geo.pyth.hyp.hint.squares'),
        t.say('geo.pyth.hyp.hint.square-sum', {
          eq: E.eq(squareOf('c'), E.add(squareOf(d.a), squareOf(d.b))),
        }),
      ]
    if (d.form === 'which')
      return [t.say('geo.pyth.hyp.hint.angle'), t.say('geo.pyth.hyp.hint.opposite')]
    const tri = d.tri
    return [
      t.say('geo.pyth.hyp.hint.angle'),
      t.say('geo.pyth.hyp.hint.formula', {
        eq: E.eq(squareOf(tri.names[2]), E.add(squareOf(tri.names[0]), squareOf(tri.names[1]))),
      }),
    ]
  },
  feedback(tag, d, t) {
    if (tag === 'geo.pyth.hyp.position') {
      if (d.form === 'square') return undefined
      return t.say('geo.pythagoras.feedback.position', { c: letter(t, lastLetter(d.tri)) })
    }
    return sharedFeedback(tag, t)
  },
})

// Legs -----------------------------------------------------------------------------------

/** A triangle with the hypotenuse and one leg given; legs[asked] is asked. */
export interface LegData {
  readonly tri: Tri
  readonly asked: 0 | 1
}

interface LegLevel extends LevelDef {
  readonly tri: TriOptions
}

const LEG_LEVELS: readonly LegLevel[] = [
  {
    b: -1.2,
    tri: { pool: SMALL, letters: 'standard', orients: [0, 1, 2, 3], bare: 0 },
    names: localized(
      'Kathete mit kleinen Zahlentripeln',
      'Cathète avec de petits triplets',
      'Cateto con piccole terne',
      'Leg with small triples',
      'Catheta cun pitschens triplets',
    ),
  },
  {
    b: -0.4,
    tri: { pool: MEDIUM, letters: 'any', orients: ALL_ORIENTS, bare: 0 },
    names: localized(
      'Gedrehte Dreiecke, andere Buchstaben',
      'Triangles tournés, autres lettres',
      'Triangoli ruotati, altre lettere',
      'Turned triangles, other letters',
      'Triangels vieuts, autras letras',
    ),
  },
  {
    b: 0.4,
    tri: { pool: [...LARGE, ...DECIMAL], letters: 'any', orients: ALL_ORIENTS, bare: 0 },
    names: localized(
      'Grössere Zahlen und Dezimalzahlen',
      'Nombres plus grands et décimaux',
      'Numeri più grandi e decimali',
      'Larger numbers and decimals',
      'Dumbers pli gronds e decimals',
    ),
  },
  {
    b: 1.1,
    tri: { pool: [...LARGE, ...DECIMAL], letters: 'any', orients: ALL_ORIENTS, bare: 1 },
    names: localized(
      'Ohne Bild: Hypotenuse selbst finden',
      'Sans image : trouver soi-même l’hypoténuse',
      'Senza figura: trovare l’ipotenusa',
      'Without a picture: find the hypotenuse yourself',
      'Senza maletg: chattar sez l’ipotenusa',
    ),
  },
]

export const legGenerator = defineGenerator({
  id: 'geo.pyth.leg.basic',
  skill: 'geo.pyth.leg',
  levels: LEG_LEVELS,
  generate(level, rng): LegData {
    return { tri: makeTri(rng, level.tri), asked: rng.chance(0.5) ? 0 : 1 }
  },
  check(d, level) {
    const problems = triProblems(d.tri, level.tri)
    if (level.tri.bare === 1 && !d.tri.bare) problems.push('text-only items in the level')
    return problems
  },
  answer: (d) => ({ kind: 'number', value: Q(d.tri.legs[d.asked]) }),
  bugs(d) {
    const c = d.tri.hyp
    const b = d.tri.legs[1 - d.asked]!
    return distinctBugs(numberValue(Q(d.tri.legs[d.asked])), [
      { tag: 'geo.pyth.leg.added', answer: numberValue(Q(r1(Math.sqrt(c * c + b * b)))) },
      { tag: 'geo.pyth.leg.no-root', answer: numberValue(R.sub(sq(c), sq(b))) },
      { tag: 'geo.pyth.leg.subtracted', answer: numberValue(Q(round2(c - b))) },
    ])
  },
  render(d, t) {
    const tri = d.tri
    const other = (1 - d.asked) as 0 | 1
    const unit = { text: t.msg(`geo.pythagoras.unit.${tri.unit}`) }
    if (tri.bare) {
      return {
        ...t.say('geo.pyth.leg.prompt.bare', {
          l1: letter(t, tri.names[0]),
          l2: letter(t, tri.names[1]),
          g1: named(t, tri.names[other], tri.legs[other], tri.unit),
          g2: named(t, tri.names[2], tri.hyp, tri.unit),
          x: letter(t, tri.names[d.asked]),
        }),
        input: { kind: 'number', unit },
      }
    }
    return {
      ...t.say('geo.pyth.leg.prompt.picture'),
      scenes: [triScene(t, tri, d.asked)],
      input: { kind: 'number', unit },
    }
  },
  explain(d, t) {
    const tri = d.tri
    const x = tri.names[d.asked]
    const b = tri.legs[1 - d.asked]!
    return [
      findHypStep(t, tri),
      ...pythSteps(t, x, [tri.hyp, b], 'sub'),
      t.say('geo.pythagoras.step.check-leg', {
        res: named(t, x, tri.legs[d.asked], tri.unit),
        c: len(t, tri.hyp, tri.unit),
      }),
    ]
  },
  hints(d, t) {
    const tri = d.tri
    const x = tri.names[d.asked]
    const y = tri.names[1 - d.asked]!
    return [
      t.say('geo.pyth.leg.hint.find'),
      t.say('geo.pyth.leg.hint.formula', {
        eq: E.eq(squareOf(x), E.sub(squareOf(tri.names[2]), squareOf(y))),
      }),
    ]
  },
  feedback: (tag, _d, t) => sharedFeedback(tag, t),
})

// Applications ---------------------------------------------------------------------------

/**
 * - rect: rectangle w × h with diagonal d; the diagonal or (side) the height h asked.
 * - ladder: foot distance, height on the wall, ladder length; the height or the length asked.
 * - dist: distance of the points A and B in the plane.
 * - iso: isosceles triangle with base g and legs s; the height h asked.
 * - converse: three sides; is the triangle right-angled?
 * - space: cuboid a × b × c with space diagonal d (extended).
 */
export type ApplyData =
  | {
      readonly form: 'rect'
      readonly w: number
      readonly h: number
      readonly d: number
      readonly unit: Unit
      readonly ask: 'diag' | 'side'
    }
  | {
      readonly form: 'ladder'
      readonly foot: number
      readonly height: number
      readonly len: number
      readonly ask: 'height' | 'len'
    }
  | { readonly form: 'dist'; readonly from: Point; readonly to: Point }
  | {
      readonly form: 'iso'
      readonly base: number
      readonly leg: number
      readonly height: number
      readonly unit: Unit
    }
  | {
      readonly form: 'converse'
      readonly sides: readonly [number, number, number]
      readonly right: boolean
      readonly unit: Unit
    }
  | {
      readonly form: 'space'
      readonly a: number
      readonly b: number
      readonly c: number
      readonly d: number
      readonly unit: Unit
    }

type Family =
  'rect' | 'rect-side' | 'ladder' | 'dist' | 'dist-across' | 'iso' | 'converse' | 'space'

interface ApplyLevel extends LevelDef {
  readonly families: readonly Family[]
  /** Larger and decimal triples. */
  readonly large?: boolean
}

const APPLY_LEVELS: readonly ApplyLevel[] = [
  {
    b: -1.2,
    families: ['rect'],
    names: localized(
      'Diagonale im Rechteck',
      'Diagonale d’un rectangle',
      'Diagonale del rettangolo',
      'Diagonal of a rectangle',
      'Diagonala dal rectangul',
    ),
  },
  {
    b: -0.5,
    families: ['ladder', 'rect-side'],
    names: localized(
      'Leiter an der Wand, Rechteckseite',
      'Échelle contre un mur, côté d’un rectangle',
      'Scala contro il muro, lato del rettangolo',
      'Ladder against a wall, side of a rectangle',
      'Stgala vi da la paraid, vart dal rectangul',
    ),
  },
  {
    b: 0.1,
    families: ['dist', 'converse'],
    names: localized(
      'Abstand im Koordinatensystem, Umkehrung',
      'Distance dans le repère, réciproque',
      'Distanza nel piano cartesiano, teorema inverso',
      'Distance in the coordinate plane, converse',
      'Distanza en il sistem da coordinatas, inversiun',
    ),
  },
  {
    b: 0.7,
    families: ['iso', 'dist-across'],
    names: localized(
      'Höhe im gleichschenkligen Dreieck, Abstand über die Achsen',
      'Hauteur du triangle isocèle, distance à travers les axes',
      'Altezza del triangolo isoscele, distanza attraverso gli assi',
      'Height of an isosceles triangle, distance across the axes',
      'Autezza dal triangel isoscel, distanza sur ils axs',
    ),
  },
  {
    b: 1.3,
    families: ['rect', 'rect-side', 'ladder', 'dist-across', 'iso', 'converse'],
    large: true,
    names: localized(
      'Alles gemischt, grössere Zahlen',
      'Tout mélangé, nombres plus grands',
      'Tutto misto, numeri più grandi',
      'Everything mixed, larger numbers',
      'Tut maschadà, dumbers pli gronds',
    ),
  },
  {
    b: 1.8,
    extended: true,
    families: ['space'],
    names: localized(
      'Raumdiagonale im Quader',
      'Diagonale d’un pavé droit',
      'Diagonale del parallelepipedo',
      'Space diagonal of a cuboid',
      'Diagonala spaziala dal quader',
    ),
  },
]

/** Ladders [foot, height, length] in m: steep, from scaled triples. */
const LADDERS: readonly Triple[] = [
  [0.7, 2.4, 2.5],
  [1.4, 4.8, 5],
  [2.1, 7.2, 7.5],
  [2.8, 9.6, 10],
  [1.5, 3.6, 3.9],
  [2, 4.8, 5.2],
  [2.5, 6, 6.5],
  [1.6, 3, 3.4],
  [2.4, 4.5, 5.1],
  [4, 7.5, 8.5],
  [1.8, 2.4, 3],
  [2.4, 3.2, 4],
]

/** Cuboids [a, b, c, d] with a whole space diagonal d. */
const CUBOIDS: readonly (readonly [number, number, number, number])[] = [
  [1, 2, 2, 3],
  [2, 3, 6, 7],
  [1, 4, 8, 9],
  [4, 4, 7, 9],
  [2, 6, 9, 11],
  [6, 6, 7, 11],
  [3, 4, 12, 13],
  [2, 10, 11, 15],
  [2, 5, 14, 15],
  [8, 9, 12, 17],
  [4, 6, 12, 14],
  [4, 8, 8, 12],
]

/** Steps (dx, dy) of distance items. */
const STEPS: readonly (readonly [number, number])[] = [
  [3, 4],
  [6, 8],
  [5, 12],
  [8, 15],
  [9, 12],
  [12, 16],
]

const PLANE_MAX = 10

function distItem(rng: Rng, across: boolean): ApplyData {
  const pick = rng.pick(across ? STEPS : STEPS.filter((s) => s[1] <= 12))
  const [ax, ay] = rng.chance(0.5) ? [pick[0], pick[1]] : [pick[1], pick[0]]
  const dx = rng.chance(0.5) ? ax : -ax
  const dy = rng.chance(0.5) ? ay : -ay
  const lo = across ? -PLANE_MAX : 0
  const hi = across ? PLANE_MAX : 13
  for (let i = 0; i < 40; i++) {
    const x1 = rng.int(Math.max(lo, lo - dx), Math.min(hi, hi - dx))
    const y1 = rng.int(Math.max(lo, lo - dy), Math.min(hi, hi - dy))
    const from: Point = [x1, y1]
    const to: Point = [x1 + dx, y1 + dy]
    if (!across || crossesAxis(from, to)) return { form: 'dist', from, to }
  }
  return { form: 'dist', from: [-2, -1], to: [1, 3] }
}

/** The two points lie in different quadrants (or one on an axis): the step crosses an axis. */
const crossesAxis = (a: Point, b: Point) => a[0] * b[0] < 0 || a[1] * b[1] < 0

function triplePool(large: boolean): readonly Triple[] {
  return large ? [...LARGE, ...DECIMAL] : SMALL
}

function converseItem(rng: Rng, large: boolean): ApplyData {
  const t = rng.pick(large ? MEDIUM : SMALL)
  const right = rng.chance(0.5)
  let sides: [number, number, number] = [t[0], t[1], t[2]]
  if (!right) {
    const i = rng.int(0, 2)
    const delta = rng.chance(0.5) ? 1 : -1
    sides = sides.map((s, j) => (j === i ? s + delta : s)) as [number, number, number]
  }
  return {
    form: 'converse',
    sides: rng.shuffle(sides) as [number, number, number],
    right,
    unit: 'cm',
  }
}

function isoItem(rng: Rng, large: boolean): ApplyData {
  const t = rng.pick(large ? MEDIUM : SMALL)
  const [half, height] = rng.chance(0.5) ? [t[0], t[1]] : [t[1], t[0]]
  return { form: 'iso', base: 2 * half, leg: t[2], height, unit: rng.pick(['cm', 'm'] as const) }
}

const sorted3 = (s: readonly number[]) => [...s].sort((x, y) => x - y) as [number, number, number]

/** A triangle with these sides, longest at the bottom, scaled to fit. */
function triangleWithSides(sides: readonly [number, number, number]): Point[] {
  const [x, y, z] = sorted3(sides)
  const s = 14 / z
  const cx = (x * x - y * y + z * z) / (2 * z)
  const cy = Math.sqrt(Math.max(0, x * x - cx * cx))
  return [
    [0, 0],
    [round2(z * s), 0],
    [round2(cx * s), round2(cy * s)],
  ]
}

export const applyGenerator = defineGenerator({
  id: 'geo.pyth.apply.basic',
  skill: 'geo.pyth.apply',
  levels: APPLY_LEVELS,
  generate(level, rng): ApplyData {
    const family = rng.pick(level.families)
    const large = level.large ?? false
    switch (family) {
      case 'rect':
      case 'rect-side': {
        const t = rng.pick(triplePool(large))
        const [w, h] = rng.chance(0.5) ? [t[0], t[1]] : [t[1], t[0]]
        return {
          form: 'rect',
          w,
          h,
          d: t[2],
          unit: tripleUnit(rng, t),
          ask: family === 'rect' ? 'diag' : 'side',
        }
      }
      case 'ladder': {
        const [foot, height, len] = rng.pick(LADDERS)
        return { form: 'ladder', foot, height, len, ask: rng.chance(0.7) ? 'height' : 'len' }
      }
      case 'dist':
        return distItem(rng, false)
      case 'dist-across':
        return distItem(rng, true)
      case 'iso':
        return isoItem(rng, large)
      case 'converse':
        return converseItem(rng, large)
      case 'space': {
        const [a, b, c, d] = rng.pick(CUBOIDS)
        const k = rng.pick([1, 1, 2, 10])
        const [x, y, z] = rng.shuffle([a * k, b * k, c * k])
        return { form: 'space', a: x!, b: y!, c: z!, d: d * k, unit: k === 10 ? 'mm' : 'cm' }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    const fam = level.families
    const large = level.large ?? false
    const inPool = (p: number, q: number, r: number, pool: readonly Triple[]) =>
      pool.some((t) => t[2] === r && [p, q].sort().join() === [t[0], t[1]].sort().join())
    switch (d.form) {
      case 'rect':
        if (!fam.includes(d.ask === 'diag' ? 'rect' : 'rect-side'))
          problems.push('family not in the level')
        if (!inPool(d.w, d.h, d.d, triplePool(large))) problems.push('triple not in the level')
        break
      case 'ladder':
        if (!fam.includes('ladder')) problems.push('family not in the level')
        if (!LADDERS.some((t) => t[0] === d.foot && t[1] === d.height && t[2] === d.len))
          problems.push('not one of the ladders')
        break
      case 'dist': {
        if (fam.includes('dist-across')) {
          if (!crossesAxis(d.from, d.to)) problems.push('the step must cross an axis')
        } else if (!fam.includes('dist')) problems.push('family not in the level')
        const dx = Math.abs(d.to[0] - d.from[0])
        const dy = Math.abs(d.to[1] - d.from[1])
        if (!STEPS.some((s) => (s[0] === dx && s[1] === dy) || (s[0] === dy && s[1] === dx)))
          problems.push('step not from a triple')
        if ([...d.from, ...d.to].some((v) => Math.abs(v) > 13 || !Number.isInteger(v)))
          problems.push('points out of the window')
        break
      }
      case 'iso':
        if (!fam.includes('iso')) problems.push('family not in the level')
        if (!isRight(d.base / 2, d.height, d.leg)) problems.push('not from a triple')
        break
      case 'converse': {
        if (!fam.includes('converse')) problems.push('family not in the level')
        const [x, y, z] = sorted3(d.sides)
        if (isRight(x, y, z) !== d.right) problems.push('right flag does not match')
        if (x + y <= z) problems.push('not a triangle')
        break
      }
      case 'space':
        if (!fam.includes('space')) problems.push('family not in the level')
        if (!R.eq(sumSq(d.a, d.b, d.c), sq(d.d))) problems.push('diagonal not whole')
        break
    }
    return problems
  },
  answer(d) {
    if (d.form === 'converse') return { kind: 'choice', count: 2, correct: d.right ? 0 : 1 }
    return { kind: 'number', value: applyAnswer(d) }
  },
  bugs(d) {
    if (d.form === 'converse') return []
    const correct = numberValue(applyAnswer(d))
    const hypBugs = (p: number, q: number): (BugDef | undefined)[] => [
      { tag: 'geo.pyth.hyp.no-root', answer: numberValue(sumSq(p, q)) },
      { tag: 'geo.pyth.hyp.added', answer: numberValue(Q(round2(p + q))) },
      { tag: 'geo.pyth.hyp.doubled', answer: numberValue(Q(round2(2 * p + 2 * q))) },
    ]
    const legBugs = (c: number, b: number): (BugDef | undefined)[] => [
      { tag: 'geo.pyth.leg.added', answer: numberValue(Q(r1(Math.sqrt(c * c + b * b)))) },
      { tag: 'geo.pyth.leg.no-root', answer: numberValue(R.sub(sq(c), sq(b))) },
      { tag: 'geo.pyth.leg.subtracted', answer: numberValue(Q(round2(c - b))) },
    ]
    switch (d.form) {
      case 'rect':
        return distinctBugs(correct, d.ask === 'diag' ? hypBugs(d.w, d.h) : legBugs(d.d, d.w))
      case 'ladder':
        return distinctBugs(
          correct,
          d.ask === 'len' ? hypBugs(d.foot, d.height) : legBugs(d.len, d.foot),
        )
      case 'dist': {
        const dx = Math.abs(d.to[0] - d.from[0])
        const dy = Math.abs(d.to[1] - d.from[1])
        return distinctBugs(correct, [
          { tag: 'geo.pyth.apply.taxicab', answer: numberValue(dx + dy) },
          { tag: 'geo.pyth.hyp.no-root', answer: numberValue(dx * dx + dy * dy) },
        ])
      }
      case 'iso': {
        const half = d.base / 2
        return distinctBugs(correct, [
          d.leg > d.base
            ? {
                tag: 'geo.pyth.apply.full-base',
                answer: numberValue(Q(r1(Math.sqrt(d.leg * d.leg - d.base * d.base)))),
              }
            : undefined,
          ...legBugs(d.leg, half),
        ])
      }
      case 'space':
        return distinctBugs(correct, [
          { tag: 'geo.pyth.hyp.no-root', answer: numberValue(sumSq(d.a, d.b, d.c)) },
          { tag: 'geo.pyth.hyp.added', answer: numberValue(d.a + d.b + d.c) },
        ])
    }
  },
  render(d, t) {
    const unitOf = (u: Unit) => ({ text: t.msg(`geo.pythagoras.unit.${u}`) })
    switch (d.form) {
      case 'rect':
        return {
          ...t.say(d.ask === 'diag' ? 'geo.pyth.apply.prompt.rect' : 'geo.pyth.apply.prompt.side', {
            w: len(t, d.w, d.unit),
            h: len(t, d.h, d.unit),
            d: len(t, d.d, d.unit),
          }),
          scenes: [rectScene(t, d)],
          input: { kind: 'number', unit: unitOf(d.unit) },
        }
      case 'ladder':
        return {
          ...t.say(
            d.ask === 'height'
              ? 'geo.pyth.apply.prompt.ladder'
              : 'geo.pyth.apply.prompt.ladder-len',
            { len: len(t, d.len, 'm'), foot: len(t, d.foot, 'm'), height: len(t, d.height, 'm') },
          ),
          scenes: [ladderScene(t, d)],
          input: { kind: 'number', unit: unitOf('m') },
        }
      case 'dist':
        return {
          ...t.say('geo.pyth.apply.prompt.dist', {
            A: point(t, 'A', d.from),
            B: point(t, 'B', d.to),
          }),
          scenes: [planeScene(d.from, d.to, false)],
          input: { kind: 'number', before: '$\\overline{AB} =$' },
        }
      case 'iso':
        return {
          ...t.say('geo.pyth.apply.prompt.iso', {
            g: len(t, d.base, d.unit),
            s: len(t, d.leg, d.unit),
          }),
          scenes: [isoScene(t, d)],
          input: { kind: 'number', unit: unitOf(d.unit) },
        }
      case 'converse': {
        const [x, y, z] = d.sides
        return {
          ...t.say('geo.pyth.apply.prompt.converse', {
            x: len(t, x, d.unit),
            y: len(t, y, d.unit),
            z: len(t, z, d.unit),
          }),
          scenes: [
            {
              type: 'figure',
              items: [
                {
                  kind: 'polygon',
                  points: triangleWithSides(d.sides),
                  sideLabels: sorted3(d.sides)
                    .reverse()
                    .map((s) => label(t, undefined, s, d.unit)),
                },
              ],
            },
          ],
          input: {
            kind: 'choice',
            options: [t.msg('geo.pyth.apply.converse.yes'), t.msg('geo.pyth.apply.converse.no')],
          },
        }
      }
      case 'space':
        return {
          ...t.say('geo.pyth.apply.prompt.space', {
            a: named(t, 'a', d.a, d.unit),
            b: named(t, 'b', d.b, d.unit),
            c: named(t, 'c', d.c, d.unit),
          }),
          scenes: [
            {
              type: 'solid',
              kind: 'cuboid',
              labels: {
                a: label(t, undefined, d.a, d.unit),
                b: label(t, undefined, d.b, d.unit),
                c: label(t, undefined, d.c, d.unit),
              },
            },
          ],
          input: { kind: 'number', unit: unitOf(d.unit) },
        }
    }
  },
  explain(d, t) {
    switch (d.form) {
      case 'rect':
        if (d.ask === 'diag')
          return [
            t.say('geo.pyth.apply.step.rect'),
            ...pythSteps(t, 'd', [d.w, d.h], 'add'),
            t.say('geo.pyth.apply.step.rect-result', { len: len(t, d.d, d.unit) }),
          ]
        return [
          t.say('geo.pyth.apply.step.rect-side'),
          ...pythSteps(t, 'h', [d.d, d.w], 'sub'),
          t.say('geo.pyth.apply.step.side-result', { len: len(t, d.h, d.unit) }),
        ]
      case 'ladder':
        if (d.ask === 'height')
          return [
            t.say('geo.pyth.apply.step.ladder'),
            ...pythSteps(t, 'h', [d.len, d.foot], 'sub'),
            t.say('geo.pyth.apply.step.ladder-result', { len: len(t, d.height, 'm') }),
          ]
        return [
          t.say('geo.pyth.apply.step.ladder'),
          ...pythSteps(t, 'l', [d.foot, d.height], 'add'),
          t.say('geo.pyth.apply.step.ladder-len-result', { len: len(t, d.len, 'm') }),
        ]
      case 'dist': {
        const dx = Math.abs(d.to[0] - d.from[0])
        const dy = Math.abs(d.to[1] - d.from[1])
        return [
          {
            ...t.say('geo.pyth.apply.step.dist', { dx, dy }),
            scene: planeScene(d.from, d.to, true),
          },
          ...pythSteps(t, 'd', [dx, dy], 'add'),
          t.say('geo.pyth.apply.step.dist-result', { d: Math.hypot(dx, dy) }),
        ]
      }
      case 'iso': {
        const half = d.base / 2
        return [
          t.say('geo.pyth.apply.step.iso', {
            half: E.eq(E.divide(num(d.base), E.num(2)), num(half)),
          }),
          ...pythSteps(t, 'h', [d.leg, half], 'sub'),
          t.say('geo.pyth.apply.step.iso-result', { len: len(t, d.height, d.unit) }),
        ]
      }
      case 'converse': {
        const [x, y, z] = sorted3(d.sides)
        const sum = sumSq(x, y)
        return [
          t.say('geo.pyth.apply.step.converse-longest', { z: len(t, z, d.unit) }),
          t.say('geo.pyth.apply.step.converse-squares', {
            short: chain(t, [
              mx(t, E.add(squareOf(x), squareOf(y))),
              mx(t, E.add(num(sq(x)), num(sq(y)))),
              mx(t, num(sum)),
            ]),
            long: chain(t, [mx(t, squareOf(z)), mx(t, num(sq(z)))]),
          }),
          d.right
            ? t.say('geo.pyth.apply.step.converse-yes', {
                answer: t.msg('geo.pyth.apply.converse.yes'),
              })
            : t.say('geo.pyth.apply.step.converse-no', {
                answer: t.msg('geo.pyth.apply.converse.no'),
              }),
        ]
      }
      case 'space': {
        const base = sumSq(d.a, d.b)
        const total = sumSq(d.a, d.b, d.c)
        return [
          t.say('geo.pyth.apply.step.space-base', {
            e: letter(t, 'e'),
            chain: chain(t, [
              mx(t, squareOf('e')),
              mx(t, E.add(squareOf(d.a), squareOf(d.b))),
              mx(t, E.add(num(sq(d.a)), num(sq(d.b)))),
              mx(t, num(base)),
            ]),
          }),
          t.say('geo.pyth.apply.step.space-diag', {
            e: letter(t, 'e'),
            c: letter(t, 'c'),
            d: letter(t, 'd'),
            chain: chain(t, [
              mx(t, squareOf('d')),
              mx(t, E.add(squareOf('e'), squareOf(d.c))),
              mx(t, E.add(num(base), num(sq(d.c)))),
              mx(t, num(total)),
            ]),
          }),
          {
            ...t.say('geo.pythagoras.step.root', {
              chain: chain(t, [mx(t, E.v('d')), mRoot(t, total), mx(t, num(d.d))]),
            }),
            uses: 'root.square',
            sub: {
              skill: 'root.square',
              generator: 'root.square.basic',
              data: { form: 'root', a: total, fraction: false },
            },
          },
          t.say('geo.pyth.apply.step.space-result', { len: len(t, d.d, d.unit) }),
        ]
      }
    }
  },
  hints(d, t) {
    const first = t.say('geo.pyth.apply.hint.find')
    switch (d.form) {
      case 'rect':
        return [first, t.say('geo.pyth.apply.hint.rect')]
      case 'ladder':
        return [first, t.say('geo.pyth.apply.hint.ladder')]
      case 'dist':
        return [
          first,
          t.say('geo.pyth.apply.hint.dist', {
            dx: Math.abs(d.to[0] - d.from[0]),
            dy: Math.abs(d.to[1] - d.from[1]),
          }),
        ]
      case 'iso':
        return [first, t.say('geo.pyth.apply.hint.iso', { half: len(t, d.base / 2, d.unit) })]
      case 'converse':
        return [t.say('geo.pyth.apply.hint.converse'), t.say('geo.pyth.apply.hint.longest')]
      case 'space':
        return [
          t.say('geo.pyth.apply.hint.space'),
          t.say('geo.pyth.apply.hint.space-formula', {
            eq: E.eq(squareOf('d'), E.add(squareOf('a'), squareOf('b'), squareOf('c'))),
          }),
        ]
    }
  },
  feedback: (tag, _d, t) => sharedFeedback(tag, t),
})

function applyAnswer(d: Exclude<ApplyData, { form: 'converse' }>): Rational {
  switch (d.form) {
    case 'rect':
      return Q(d.ask === 'diag' ? d.d : d.h)
    case 'ladder':
      return Q(d.ask === 'height' ? d.height : d.len)
    case 'dist':
      return rat(Math.round(Math.hypot(d.to[0] - d.from[0], d.to[1] - d.from[1])))
    case 'iso':
      return Q(d.height)
    case 'space':
      return Q(d.d)
  }
}

function point(t: Toolkit, name: string, p: Point): Said {
  return t.say('geo.pyth.apply.point', { name, x: p[0], y: p[1] })
}

function rectScene(t: Toolkit, d: Extract<ApplyData, { form: 'rect' }>): FigureScene {
  const s = 12 / Math.max(d.w, d.h)
  const W = round2(d.w * s)
  const H = round2(d.h * s)
  const side = d.ask === 'side'
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [
          [0, 0],
          [W, 0],
          [W, H],
          [0, H],
        ],
        sideLabels: [
          label(t, undefined, d.w, d.unit),
          side ? '?' : label(t, undefined, d.h, d.unit),
          null,
          null,
        ],
        rightAngles: [0, 1, 2, 3],
      },
      {
        kind: 'segment',
        from: [0, 0],
        to: [W, H],
        label: side ? label(t, undefined, d.d, d.unit) : '?',
        tone: 'a',
      },
    ],
  }
}

function ladderScene(t: Toolkit, d: Extract<ApplyData, { form: 'ladder' }>): FigureScene {
  const s = 12 / d.height
  const F = round2(d.foot * s)
  const H = 12
  const items: FigureItem[] = [
    { kind: 'segment', from: [1, 0], to: [1, H + 1] },
    { kind: 'segment', from: [0, 0], to: [round2(F + 3), 0] },
    {
      kind: 'polygon',
      points: [
        [1, 0],
        [round2(F + 1), 0],
        [1, H],
      ],
      tone: 'a',
      sideLabels: [
        label(t, undefined, d.foot, 'm'),
        d.ask === 'len' ? '?' : label(t, undefined, d.len, 'm'),
        d.ask === 'height' ? '?' : label(t, undefined, d.height, 'm'),
      ],
      rightAngles: [0],
    },
  ]
  return { type: 'figure', items }
}

function isoScene(t: Toolkit, d: Extract<ApplyData, { form: 'iso' }>): FigureScene {
  const s = 12 / Math.max(d.base, d.height)
  const G = round2(d.base * s)
  const H = round2(d.height * s)
  const M: Point = [round2(G / 2), 0]
  const top: Point = [round2(G / 2), H]
  const legLabel = label(t, undefined, d.leg, d.unit)
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [[0, 0], [G, 0], top],
        sideLabels: [label(t, undefined, d.base, d.unit), legLabel, legLabel],
      },
      { kind: 'segment', from: M, to: top, label: '?', dashed: true, tone: 'a' },
      { kind: 'angle', vertex: M, from: [G, 0], to: top, right: true },
    ],
  }
}

/** A and B with the segment AB; with `steps`, also the step triangle (horizontal, vertical). */
function planeScene(a: Point, b: Point, steps: boolean): PlaneScene {
  const xs = [a[0], b[0], 0]
  const ys = [a[1], b[1], 0]
  const corner: Point = [b[0], a[1]]
  return {
    type: 'plane',
    x: [Math.min(...xs) - 1, Math.max(...xs) + 1],
    y: [Math.min(...ys) - 1, Math.max(...ys) + 1],
    points: [
      { x: a[0], y: a[1], label: 'A' },
      { x: b[0], y: b[1], label: 'B' },
    ],
    lines: [
      { kind: 'segment', from: a, to: b, tone: 'a' },
      ...(steps
        ? [
            { kind: 'segment' as const, from: a, to: corner, tone: 'b' as const },
            { kind: 'segment' as const, from: corner, to: b, tone: 'b' as const },
          ]
        : []),
    ],
  }
}

/** Feedback for the mistakes of section 6; the same words in every generator. */
function sharedFeedback(tag: string, t: Toolkit): Said | undefined {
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

export const generators = [hypGenerator, legGenerator, applyGenerator]
