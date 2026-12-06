/**
 * Generators of geo.trig-right (theory.md). Sides are named from the marked angle: Gegenkathete
 * (opp), Ankathete (adj), Hypotenuse (hyp).
 *
 * - trig.ratios.basic: which side is the Gegen-/Ankathete/Hypotenuse (α and β); sin, cos, tan as a
 *   fraction from a triple; turned triangles with other letters and "x/h is … of α"; exact values at
 *   30°, 45°, 60°; cos and tan from a given sin (or sin and tan from cos).
 * - trig.solve-right.basic: a leg from the hypotenuse with the ratio values given; then with the own
 *   calculator (unknown in the numerator); unknown in the denominator; an angle from two sides; mixed
 *   items, also text only with α or β; exact results at 30°, 45°, 60°.
 * - trig.apply.basic: slope in percent and degrees; ladder and Höhenwinkel; Tiefenwinkel and the eye
 *   height; isosceles triangles (roof, compasses) and rafters; two Höhenwinkel (two steps).
 */
import { E, R, rat, type AnswerValue, type Expr, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  type BugDef,
  type FigureItem,
  type FigureScene,
  type LevelDef,
  type Point,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  asSaid,
  chain,
  degLabel,
  degSaid,
  GREEK_SYMBOL,
  greekSaid,
  inverse,
  inverseRad,
  lenLabel,
  lenSaid,
  mDeg,
  mExpr,
  mFn,
  mFrac,
  mGreek,
  mInv,
  mMul,
  mNum,
  mOp,
  mParen,
  mVar,
  namedLen,
  partner,
  Q,
  RAD,
  rightTriangle,
  round,
  trig,
  val,
  varSaid,
  type Fn,
  type Greek,
  type M,
} from './trig.ts'

const K = 'geo.trig-right'

/** Several sentences as one. */
function join(...parts: readonly (Said | undefined)[]): Said {
  const ps = parts.filter((p): p is Said => p !== undefined)
  return { text: ps.map((p) => p.text).join(' '), spoken: ps.map((p) => p.spoken).join(' ') }
}

const LENGTH_TOLERANCE = rat(1, 100)
const ANGLE_TOLERANCE = rat(1, 10)

/**
 * distinctBugs for a rounded number answer checked with a tolerance: a bug within the tolerance
 * would be judged correct, so it is dropped as well.
 */
function farBugs(correct: number, tolerance: number, bugs: readonly (BugDef | undefined)[]) {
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

const PRIMITIVE: readonly Triple[] = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
]
const scaled = (t: Triple, k: number): Triple => [t[0] * k, t[1] * k, t[2] * k]
const SMALL: readonly Triple[] = [
  [3, 4, 5],
  [6, 8, 10],
  [9, 12, 15],
  [5, 12, 13],
  [8, 15, 17],
]
const MEDIUM: readonly Triple[] = PRIMITIVE.flatMap((t) =>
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

const STANDARD_NAMES = ['b', 'a', 'c'] as const
const LETTER_SETS: readonly (readonly [string, string, string])[] = [
  ['r', 's', 't'],
  ['e', 'f', 'g'],
  ['u', 'v', 'w'],
  ['k', 'm', 'n'],
]
const OTHER_ANGLES: readonly Greek[] = ['alpha', 'beta', 'epsilon', 'phi']

/** The side (CA, CB or AB) that has a role seen from the marked angle. */
type Side = 'ca' | 'cb' | 'ab'
function sideOf(tri: Tri, role: Role): Side {
  if (role === 'hyp') return 'ab'
  if (role === 'opp') return tri.at === 'A' ? 'cb' : 'ca'
  return tri.at === 'A' ? 'ca' : 'cb'
}
const SIDE_INDEX: Readonly<Record<Side, 0 | 1 | 2>> = { ca: 0, cb: 1, ab: 2 }
const nameOf = (tri: Tri, role: Role) => tri.names[SIDE_INDEX[sideOf(tri, role)]]

function makeTri(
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

function triProblems(tri: Tri, letters: 'standard' | 'any', orients: readonly number[]): string[] {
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
function byRole(tri: Tri, opp: number, adj: number, hyp: number): Record<Side, number> {
  return tri.at === 'A' ? { ca: adj, cb: opp, ab: hyp } : { ca: opp, cb: adj, ab: hyp }
}

/** The picture: side labels by role (null: the letter only), the marked angle's label. */
function triFigure(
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

const ALL_ORIENTS = [0, 1, 2, 3, 4, 5, 6, 7] as const

// Words ----------------------------------------------------------------------------------

const roleSaid = (t: Toolkit, role: Role) => t.say(`${K}.role.${role}`)
const fnFor = (a: Role, b: Role): Fn => {
  const s = new Set([a, b])
  if (s.has('opp') && s.has('hyp')) return 'sin'
  if (s.has('adj') && s.has('hyp')) return 'cos'
  return 'tan'
}
const NUMERATOR: Readonly<Record<Fn, Role>> = { sin: 'opp', cos: 'adj', tan: 'opp' }
const DENOMINATOR: Readonly<Record<Fn, Role>> = { sin: 'hyp', cos: 'hyp', tan: 'adj' }

/** "Von α aus: a ist die Gegenkathete, b die Ankathete, c die Hypotenuse." */
function nameStep(t: Toolkit, tri: Tri): Said {
  return t.say(`${K}.step.name`, {
    angle: greekSaid(t, tri.angle),
    opp: varSaid(t, nameOf(tri, 'opp')),
    adj: varSaid(t, nameOf(tri, 'adj')),
    hyp: varSaid(t, nameOf(tri, 'hyp')),
  })
}

/** sin α = a / c with letters. */
function definitionM(t: Toolkit, tri: Tri, fn: Fn): Said {
  return chain(t, mFn(t, fn, mGreek(t, tri.angle)), [
    '=',
    mFrac(t, mVar(t, nameOf(tri, NUMERATOR[fn])), mVar(t, nameOf(tri, DENOMINATOR[fn]))),
  ])
}

// trig.ratios ----------------------------------------------------------------------------

/** Exact values: k · √r. */
type Exact = readonly [Rational, 1 | 2 | 3]
const EXACT: Readonly<Record<Fn, Readonly<Record<30 | 45 | 60, Exact>>>> = {
  sin: { 30: [rat(1, 2), 1], 45: [rat(1, 2), 2], 60: [rat(1, 2), 3] },
  cos: { 30: [rat(1, 2), 3], 45: [rat(1, 2), 2], 60: [rat(1, 2), 1] },
  tan: { 30: [rat(1, 3), 3], 45: [rat(1), 1], 60: [rat(1), 3] },
}
/** 1 / (k · √r) = (1 / (k · r)) · √r. */
const reciprocal = ([k, r]: Exact): Exact => [R.div(R.ONE, R.mul(k, rat(r))), r]
const timesExact = (n: number, [k, r]: Exact): Exact => [R.mul(rat(n), k), r]

export function exactExpr([k, r]: Exact): Expr {
  const numE = (x: Rational) => E.num(x)
  if (r === 1) return k.d === 1 ? numE(k) : E.frac(E.num(k.n), E.num(k.d))
  const root = E.fn('sqrt', E.num(r))
  const top = k.n === 1 ? root : E.mul(E.num(k.n), root)
  return k.d === 1 ? top : E.frac(top, E.num(k.d))
}
const exactValue = (x: Exact): AnswerValue => ({ kind: 'expression', value: exactExpr(x) })

export type RatiosData =
  | { readonly form: 'name'; readonly tri: Tri; readonly t: Triple; readonly side: Role }
  | { readonly form: 'ratio'; readonly tri: Tri; readonly t: Triple; readonly fn: Fn }
  | {
      readonly form: 'which'
      readonly tri: Tri
      readonly t: Triple
      readonly num: Role
      readonly den: Role
    }
  | { readonly form: 'exact'; readonly fn: Fn; readonly deg: 30 | 45 | 60 }
  | {
      readonly form: 'identity'
      readonly given: 'sin' | 'cos'
      readonly ask: Fn
      /** Gegenkathete, Ankathete, Hypotenuse: a primitive triple. */
      readonly t: Triple
    }

type RatiosForm = RatiosData['form']

interface RatiosLevel extends LevelDef {
  readonly forms: readonly RatiosForm[]
  readonly pool: readonly Triple[]
  readonly letters: 'standard' | 'any'
  readonly orients: readonly number[]
}

const RATIOS_LEVELS: readonly RatiosLevel[] = [
  {
    b: -1.2,
    forms: ['name'],
    pool: SMALL,
    letters: 'standard',
    orients: ALL_ORIENTS,
    names: localized(
      'Gegenkathete, Ankathete, Hypotenuse',
      'Cathète opposée, cathète adjacente, hypoténuse',
      'Cateto opposto, cateto adiacente, ipotenusa',
      'Opposite, adjacent, hypotenuse',
      'Catheta opposta, catheta adiacenta, ipotenusa',
    ),
  },
  {
    b: -0.6,
    forms: ['ratio'],
    pool: SMALL,
    letters: 'standard',
    orients: [0, 1, 2, 3],
    names: localized(
      'Sinus, Kosinus, Tangens als Bruch',
      'Sinus, cosinus, tangente en fraction',
      'Seno, coseno, tangente come frazione',
      'Sine, cosine, tangent as a fraction',
      'Sinus, cosinus, tangens sco fracziun',
    ),
  },
  {
    b: 0,
    forms: ['ratio', 'which', 'name'],
    pool: MEDIUM,
    letters: 'any',
    orients: ALL_ORIENTS,
    names: localized(
      'Gedrehte Dreiecke, andere Buchstaben',
      'Triangles tournés, autres lettres',
      'Triangoli ruotati, altre lettere',
      'Turned triangles, other letters',
      'Triangels girads, autras letras',
    ),
  },
  {
    b: 0.6,
    forms: ['exact'],
    pool: [],
    letters: 'standard',
    orients: [0],
    names: localized(
      'Exakte Werte bei 30°, 45°, 60°',
      'Valeurs exactes à 30°, 45°, 60°',
      'Valori esatti a 30°, 45°, 60°',
      'Exact values at 30°, 45°, 60°',
      'Valurs exactas tar 30°, 45°, 60°',
    ),
  },
  {
    b: 1.2,
    forms: ['identity'],
    pool: PRIMITIVE,
    letters: 'standard',
    orients: [0],
    names: localized(
      'Aus sin α die anderen Werte',
      'Les autres valeurs à partir de sin α',
      'Gli altri valori da sin α',
      'The other values from sin α',
      'Las autras valurs da sin α',
    ),
  },
]

const WHICH_PAIRS: readonly (readonly [Role, Role])[] = [
  ['opp', 'hyp'],
  ['adj', 'hyp'],
  ['opp', 'adj'],
  ['adj', 'opp'],
  ['hyp', 'opp'],
  ['hyp', 'adj'],
]
/** Choice index of "x / y is … of α": sin, cos, tan, none. */
function whichIndex(num: Role, den: Role): number {
  if (num === 'opp' && den === 'hyp') return 0
  if (num === 'adj' && den === 'hyp') return 1
  if (num === 'opp' && den === 'adj') return 2
  return 3
}

const roleLength = (tr: Triple, role: Role) =>
  role === 'opp' ? tr[0] : role === 'adj' ? tr[1] : tr[2]
const ratioOf = (tr: Triple, fn: Fn) =>
  rat(roleLength(tr, NUMERATOR[fn]), roleLength(tr, DENOMINATOR[fn]))

/** Choice options of a name item: the three letters in alphabetical order. */
const letterOptions = (tri: Tri) => [...tri.names].sort()
const nameIndex = (tri: Tri, role: Role) => letterOptions(tri).indexOf(nameOf(tri, role))

function ratiosFigure(t: Toolkit, d: { tri: Tri; t: Triple }, values: boolean): FigureScene {
  const [o, a, h] = d.t
  const lengths = byRole(d.tri, o, a, h)
  const labels: Partial<Record<Role, string>> = values
    ? {
        opp: `${nameOf(d.tri, 'opp')} = ${t.num(o)}`,
        adj: `${nameOf(d.tri, 'adj')} = ${t.num(a)}`,
        hyp: `${nameOf(d.tri, 'hyp')} = ${t.num(h)}`,
      }
    : {}
  const standard = d.tri.names.join() === STANDARD_NAMES.join()
  return triFigure(d.tri, lengths, labels, GREEK_SYMBOL[d.tri.angle], {
    other: standard ? GREEK_SYMBOL[d.tri.at === 'A' ? 'beta' : 'alpha'] : null,
  })
}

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

const exactLhs = (t: Toolkit, fn: Fn, deg: number) => mFn(t, fn, mDeg(t, deg))

export const ratiosGenerator = defineGenerator({
  id: 'trig.ratios.basic',
  skill: 'trig.ratios',
  levels: RATIOS_LEVELS,
  generate(level, rng): RatiosData {
    const form = rng.pick(level.forms)
    if (form === 'exact') {
      return {
        form,
        fn: rng.pick(['sin', 'cos', 'tan'] as const),
        deg: rng.pick([30, 45, 60] as const),
      }
    }
    const base = rng.pick(level.pool)
    const tr: Triple = rng.chance(0.5) ? base : [base[1], base[0], base[2]]
    if (form === 'identity') {
      const given = rng.pick(['sin', 'cos'] as const)
      return { form, given, ask: rng.pick([partner(given), 'tan'] as const), t: tr }
    }
    const tri = makeTri(rng, level.letters, level.orients, true)
    if (form === 'name')
      return { form, tri, t: tr, side: rng.pick(['opp', 'adj', 'opp', 'adj', 'hyp'] as const) }
    if (form === 'ratio') return { form, tri, t: tr, fn: rng.pick(['sin', 'cos', 'tan'] as const) }
    const [num, den] = rng.pick(WHICH_PAIRS)
    return { form, tri, t: tr, num, den }
  },
  check(d, level) {
    const out: string[] = []
    if (!level.forms.includes(d.form)) out.push('item form not in the level')
    if (d.form === 'exact') return out
    const [o, a, h] = d.t
    if (o * o + a * a !== h * h) out.push('sides must form a right triangle')
    const inPool = level.pool.some(
      (p) => p[2] === h && [p[0], p[1]].sort().join() === [o, a].sort().join(),
    )
    if (!inPool) out.push('triple not in the level')
    if (d.form !== 'identity') out.push(...triProblems(d.tri, level.letters, level.orients))
    if (d.form === 'identity' && d.ask === d.given) out.push('asks for the given value')
    return out
  },
  answer(d) {
    switch (d.form) {
      case 'name':
        return { kind: 'choice', count: 3, correct: nameIndex(d.tri, d.side) }
      case 'which':
        return { kind: 'choice', count: 4, correct: whichIndex(d.num, d.den) }
      case 'ratio':
        return { kind: 'fraction', value: ratioOf(d.t, d.fn) }
      case 'identity':
        return { kind: 'fraction', value: ratioOf(d.t, d.ask) }
      case 'exact':
        return { kind: 'expression', value: exactExpr(EXACT[d.fn][d.deg]) }
    }
  },
  bugs(d) {
    const frac = (x: Rational): AnswerValue => ({ kind: 'fraction', value: x })
    switch (d.form) {
      case 'name':
        if (d.side === 'hyp') return []
        return [
          {
            tag: 'trig.ratios.sin-cos-swapped',
            answer: { kind: 'choice', index: nameIndex(d.tri, d.side === 'opp' ? 'adj' : 'opp') },
          },
        ]
      case 'which': {
        const correct = whichIndex(d.num, d.den)
        const pick = (tag: string, index: number) =>
          index === correct ? undefined : { tag, answer: { kind: 'choice', index } as AnswerValue }
        if (d.num === 'opp' && d.den === 'hyp') return [pick('trig.ratios.sin-cos-swapped', 1)!]
        if (d.num === 'adj' && d.den === 'hyp') return [pick('trig.ratios.sin-cos-swapped', 0)!]
        if (d.num === 'adj' && d.den === 'opp') return [pick('trig.ratios.tan-inverted', 2)!]
        if (d.num === 'hyp' && d.den === 'opp') return [pick('trig.ratios.hyp-in-numerator', 0)!]
        if (d.num === 'hyp' && d.den === 'adj') return [pick('trig.ratios.hyp-in-numerator', 1)!]
        return []
      }
      case 'ratio': {
        const [o, a, h] = d.t
        const correct = frac(ratioOf(d.t, d.fn))
        if (d.fn === 'tan')
          return distinctBugs(correct, [
            { tag: 'trig.ratios.tan-inverted', answer: frac(rat(a, o)) },
          ])
        return distinctBugs(correct, [
          {
            tag: 'trig.ratios.sin-cos-swapped',
            answer: frac(d.fn === 'sin' ? rat(a, h) : rat(o, h)),
          },
          {
            tag: 'trig.ratios.hyp-in-numerator',
            answer: frac(d.fn === 'sin' ? rat(h, o) : rat(h, a)),
          },
        ])
      }
      case 'identity': {
        const [o, a, h] = d.t
        const correct = frac(ratioOf(d.t, d.ask))
        const p = d.given === 'sin' ? o : a
        if (d.ask === 'tan') {
          return distinctBugs(correct, [
            { tag: 'trig.ratios.tan-inverted', answer: frac(rat(a, o)) },
          ])
        }
        return distinctBugs(correct, [
          { tag: 'trig.ratios.no-squares', answer: frac(rat(h - p, h)) },
          { tag: 'trig.ratios.sin-cos-swapped', answer: frac(rat(p, h)) },
        ])
      }
      case 'exact': {
        const correct = exactValue(EXACT[d.fn][d.deg])
        const comp = (90 - d.deg) as 30 | 45 | 60
        return distinctBugs(correct, [
          { tag: 'trig.ratios.exact-complement', answer: exactValue(EXACT[d.fn][comp]) },
        ])
      }
    }
  },
  render(d, t) {
    switch (d.form) {
      case 'name':
        return {
          ...t.say(`${K}.ratios.prompt.name`, {
            role: roleSaid(t, d.side),
            angle: greekSaid(t, d.tri.angle),
          }),
          scenes: [ratiosFigure(t, d, false)],
          input: { kind: 'choice', options: letterOptions(d.tri).map((n) => t.math(E.v(n))) },
        }
      case 'which': {
        const ratio = asSaid(mFrac(t, mVar(t, nameOf(d.tri, d.num)), mVar(t, nameOf(d.tri, d.den))))
        const angle = mGreek(t, d.tri.angle)
        return {
          ...t.say(`${K}.ratios.prompt.which`, { ratio, angle: greekSaid(t, d.tri.angle) }),
          scenes: [ratiosFigure(t, d, false)],
          input: {
            kind: 'choice',
            options: [
              `$${mFn(t, 'sin', angle).latex}$`,
              `$${mFn(t, 'cos', angle).latex}$`,
              `$${mFn(t, 'tan', angle).latex}$`,
              t.msg(`${K}.ratios.none`),
            ],
          },
        }
      }
      case 'ratio':
        return {
          ...t.say(`${K}.ratios.prompt.ratio`, {
            fn: asSaid(mFn(t, d.fn, mGreek(t, d.tri.angle))),
          }),
          scenes: [ratiosFigure(t, d, true)],
          input: {
            kind: 'fraction',
            before: `$${mFn(t, d.fn, mGreek(t, d.tri.angle)).latex} =$`,
          },
        }
      case 'identity': {
        const [o, a, h] = d.t
        const p = d.given === 'sin' ? o : a
        const alpha = mGreek(t, 'alpha')
        return {
          ...t.say(`${K}.ratios.prompt.identity`, {
            given: chain(t, mFn(t, d.given, alpha), ['=', mFrac(t, mNum(t, p), mNum(t, h))]),
            ask: asSaid(mFn(t, d.ask, alpha)),
          }),
          input: { kind: 'fraction', before: `$${mFn(t, d.ask, alpha).latex} =$` },
        }
      }
      case 'exact':
        return {
          ...t.say(`${K}.ratios.prompt.exact`, { fn: asSaid(exactLhs(t, d.fn, d.deg)) }),
          input: {
            kind: 'expression',
            variables: [],
            before: `$${exactLhs(t, d.fn, d.deg).latex} =$`,
          },
        }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'name':
        return [
          { ...nameStep(t, d.tri), scene: ratiosFigure(t, d, false) },
          t.say(`${K}.ratios.step.name-result`, {
            role: roleSaid(t, d.side),
            x: varSaid(t, nameOf(d.tri, d.side)),
          }),
        ]
      case 'which': {
        const idx = whichIndex(d.num, d.den)
        const ratio = asSaid(mFrac(t, mVar(t, nameOf(d.tri, d.num)), mVar(t, nameOf(d.tri, d.den))))
        return [
          { ...nameStep(t, d.tri), scene: ratiosFigure(t, d, false) },
          t.say(`${K}.ratios.step.which-roles`, {
            ratio,
            num: roleSaid(t, d.num),
            den: roleSaid(t, d.den),
          }),
          idx === 3
            ? t.say(`${K}.ratios.step.which-none`, { ratio })
            : t.say(`${K}.ratios.step.which-result`, {
                def: definitionM(t, d.tri, (['sin', 'cos', 'tan'] as const)[idx]!),
              }),
        ]
      }
      case 'ratio': {
        const [o, a, h] = d.t
        const lengths: Record<Role, number> = { opp: o, adj: a, hyp: h }
        const num = lengths[NUMERATOR[d.fn]]
        const den = lengths[DENOMINATOR[d.fn]]
        const value = rat(num, den)
        const lhs = mFn(t, d.fn, mGreek(t, d.tri.angle))
        const parts: (readonly ['=' | '≈', M])[] = [
          [
            '=',
            mFrac(
              t,
              mVar(t, nameOf(d.tri, NUMERATOR[d.fn])),
              mVar(t, nameOf(d.tri, DENOMINATOR[d.fn])),
            ),
          ],
          ['=', mFrac(t, mNum(t, num), mNum(t, den))],
        ]
        if (value.d !== den) parts.push(['=', mExpr(t, E.frac(E.num(value.n), E.num(value.d)))])
        return [
          { ...nameStep(t, d.tri), scene: ratiosFigure(t, d, true) },
          t.say(`${K}.ratios.step.ratio-rule`, {
            fn: t.say(`${K}.fn-name.${d.fn}`),
            num: roleSaid(t, NUMERATOR[d.fn]),
            den: roleSaid(t, DENOMINATOR[d.fn]),
          }),
          t.say(`${K}.ratios.step.ratio-result`, { chain: chain(t, lhs, ...parts) }),
        ]
      }
      case 'identity': {
        const [o, a, h] = d.t
        const p = d.given === 'sin' ? o : a
        const other = d.given === 'sin' ? a : o
        const alpha = mGreek(t, 'alpha')
        const known: Role = d.given === 'sin' ? 'opp' : 'adj'
        const missing: Role = d.given === 'sin' ? 'adj' : 'opp'
        const lengths = { ca: a, cb: o, ab: h }
        const scene = rightTriangle(lengths.ca, lengths.cb, 0, {
          ca: d.given === 'sin' ? '?' : t.num(a),
          ab: t.num(h),
          bc: d.given === 'sin' ? t.num(o) : '?',
          atA: 'α',
          atB: null,
        })
        const value = ratioOf(d.t, d.ask)
        return [
          {
            ...t.say(`${K}.ratios.step.identity-draw`, {
              known: roleSaid(t, known),
              p,
              h,
            }),
            scene,
          },
          t.say(`${K}.ratios.step.identity-pyth`, {
            missing: roleSaid(t, missing),
            chain: chain(
              t,
              mExpr(t, E.fn('sqrt', E.sub(E.pow(E.num(h), 2), E.pow(E.num(p), 2)))),
              ['=', mExpr(t, E.fn('sqrt', E.num(h * h - p * p)))],
              ['=', mNum(t, other)],
            ),
          }),
          t.say(`${K}.ratios.step.identity-result`, {
            chain: chain(
              t,
              mFn(t, d.ask, alpha),
              [
                '=',
                mFrac(
                  t,
                  mNum(t, roleLength(d.t, NUMERATOR[d.ask])),
                  mNum(t, roleLength(d.t, DENOMINATOR[d.ask])),
                ),
              ],
              ...(value.d === roleLength(d.t, DENOMINATOR[d.ask])
                ? []
                : [['=', mExpr(t, E.frac(E.num(value.n), E.num(value.d)))] as const]),
            ),
          }),
        ]
      }
      case 'exact': {
        const value = EXACT[d.fn][d.deg]
        return [
          {
            ...t.say(
              d.deg === 45 ? `${K}.ratios.step.exact-square` : `${K}.ratios.step.exact-half`,
            ),
            scene: specialTriangle(d.deg),
          },
          t.say(`${K}.ratios.step.exact-result`, {
            chain: chain(t, exactLhs(t, d.fn, d.deg), ['=', mExpr(t, exactExpr(value))]),
          }),
        ]
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'name':
      case 'which':
        return [t.say(`${K}.ratios.hint.mark`), t.say(`${K}.ratios.hint.roles`)]
      case 'ratio':
        return [
          t.say(`${K}.ratios.hint.mark`),
          t.say(`${K}.ratios.hint.def`, { def: definitionM(t, d.tri, d.fn) }),
        ]
      case 'identity':
        return [t.say(`${K}.ratios.hint.identity-draw`), t.say(`${K}.ratios.hint.identity-pyth`)]
      case 'exact':
        return [
          t.say(d.deg === 45 ? `${K}.ratios.hint.exact-square` : `${K}.ratios.hint.exact-half`),
          t.say(`${K}.ratios.hint.exact-read`),
        ]
    }
  },
  feedback(tag, d, t) {
    const suffix = tag.slice('trig.ratios.'.length)
    if (suffix === 'sin-cos-swapped' && d.form !== 'exact' && d.form !== 'identity')
      return t.say(`${K}.ratios.feedback.sin-cos-swapped`, { angle: greekSaid(t, d.tri.angle) })
    if (suffix === 'sin-cos-swapped') return t.say(`${K}.ratios.feedback.sin-cos-swapped-identity`)
    if (suffix === 'exact-complement' && d.form === 'exact')
      return t.say(`${K}.ratios.feedback.exact-complement`, {
        deg: degSaid(t, d.deg),
        other: degSaid(t, 90 - d.deg),
      })
    return t.say(`${K}.ratios.feedback.${suffix}`)
  },
})

// trig.solve-right -----------------------------------------------------------------------

export type SolveData =
  | {
      readonly form: 'side'
      readonly tri: Tri
      readonly alpha: number
      readonly given: Role
      readonly len: number
      readonly asked: Role
      /** The ratio values stand in the prompt (no calculator). */
      readonly values: boolean
      /** Text only, standard letters, γ = 90°. */
      readonly bare: boolean
    }
  | {
      readonly form: 'angle'
      readonly tri: Tri
      /** The two given sides: numerator and denominator of the ratio. */
      readonly num: Role
      readonly numLen: number
      readonly den: Role
      readonly denLen: number
      readonly bare: boolean
    }
  | {
      readonly form: 'exact'
      readonly tri: Tri
      readonly alpha: 30 | 45 | 60
      readonly given: 'hyp' | 'adj'
      readonly len: number
      readonly asked: Role
    }

type SolveKind = 'given-values' | 'numerator' | 'denominator' | 'angle' | 'mixed' | 'exact'

interface SolveLevel extends LevelDef {
  readonly kind: SolveKind
}

const SOLVE_LEVELS: readonly SolveLevel[] = [
  {
    b: -1.2,
    kind: 'given-values',
    names: localized(
      'Kathete aus der Hypotenuse, Werte gegeben',
      'Une cathète à partir de l’hypoténuse, valeurs données',
      'Un cateto dall’ipotenusa, valori dati',
      'A leg from the hypotenuse, values given',
      'Ina catheta da l’ipotenusa, valurs dadas',
    ),
  },
  {
    b: -0.6,
    kind: 'numerator',
    names: localized(
      'Unbekannte im Zähler, mit Taschenrechner',
      'Inconnue au numérateur, avec calculatrice',
      'Incognita al numeratore, con calcolatrice',
      'Unknown in the numerator, with a calculator',
      'Incognita en il numeratur, cun maschina da quintar',
    ),
  },
  {
    b: 0,
    kind: 'denominator',
    names: localized(
      'Unbekannte im Nenner',
      'Inconnue au dénominateur',
      'Incognita al denominatore',
      'Unknown in the denominator',
      'Incognita en il denominatur',
    ),
  },
  {
    b: 0.5,
    kind: 'angle',
    names: localized(
      'Winkel aus zwei Seiten',
      'Un angle à partir de deux côtés',
      'Un angolo da due lati',
      'An angle from two sides',
      'In angul da duas varts',
    ),
  },
  {
    b: 0.9,
    kind: 'mixed',
    names: localized(
      'Gemischt, auch ohne Bild',
      'Mélangé, aussi sans figure',
      'Misto, anche senza figura',
      'Mixed, also without a picture',
      'Maschadà, er senza maletg',
    ),
  },
  {
    b: 1.3,
    kind: 'exact',
    names: localized(
      'Exakt bei 30°, 45°, 60°',
      'Exact à 30°, 45°, 60°',
      'Esatto a 30°, 45°, 60°',
      'Exact at 30°, 45°, 60°',
      'Exact tar 30°, 45°, 60°',
    ),
  },
]

/** [given, asked] pairs: the unknown in the numerator (multiply) or the denominator (divide). */
const NUMERATOR_PAIRS: readonly (readonly [Role, Role])[] = [
  ['hyp', 'opp'],
  ['hyp', 'adj'],
  ['adj', 'opp'],
]
const DENOMINATOR_PAIRS: readonly (readonly [Role, Role])[] = [
  ['opp', 'hyp'],
  ['adj', 'hyp'],
  ['opp', 'adj'],
]
const isMult = (given: Role, asked: Role) => NUMERATOR[fnFor(given, asked)] === asked

/** An angle 20°–70°, not within 3° of 45° (the sin/cos swap would be invisible). */
function pickAngle(rng: Rng): number {
  const a = rng.int(20, 63)
  return a >= 42 ? a + 7 : a
}
const angleOk = (a: number) => a >= 20 && a <= 70 && Math.abs(a - 45) > 3

/** Opposite, adjacent and hypotenuse from α and one side. */
function solveSides(alpha: number, given: Role, len: number): Record<Role, number> {
  const s = trig('sin', alpha)
  const c = trig('cos', alpha)
  const hyp = given === 'hyp' ? len : given === 'opp' ? len / s : len / c
  return { opp: hyp * s, adj: hyp * c, hyp }
}

/** The exact (unrounded) result of a side item. */
function sideResult(alpha: number, given: Role, len: number, asked: Role): number {
  return solveSides(alpha, given, len)[asked]
}

/** The formula with another function value f: given · f or given / f. */
function sideWith(len: number, f: number, mult: boolean) {
  return mult ? len * f : len / f
}

function anglePair(d: { num: Role; den: Role }): Fn {
  return fnFor(d.num, d.den)
}
function angleExact(d: { num: Role; numLen: number; den: Role; denLen: number }) {
  return inverse(anglePair(d), d.numLen / d.denLen)
}

/** A side length with one decimal, 5.0–30.0 (hypotenuse) or legs scaled to fit. */
const decimal = (rng: Rng, lo: number, hi: number) => rng.int(lo * 10, hi * 10) / 10

function solveTri(rng: Rng, standard: boolean, bare: boolean): Tri {
  return makeTri(rng, standard || bare ? 'standard' : 'any', ALL_ORIENTS, true)
}

function makeSide(rng: Rng, kind: SolveKind): SolveData {
  const pairs =
    kind === 'given-values'
      ? NUMERATOR_PAIRS.slice(0, 2)
      : kind === 'numerator'
        ? NUMERATOR_PAIRS
        : kind === 'denominator'
          ? DENOMINATOR_PAIRS
          : [...NUMERATOR_PAIRS, ...DENOMINATOR_PAIRS]
  const [given, asked] = rng.pick(pairs)
  const alpha = pickAngle(rng)
  const len = given === 'hyp' ? decimal(rng, 5, 30) : decimal(rng, 3, 20)
  const bare = kind === 'mixed' && rng.chance(0.5)
  const tri = solveTri(rng, kind === 'given-values' || kind === 'numerator', bare)
  return { form: 'side', tri, alpha, given, len, asked, values: kind === 'given-values', bare }
}

function makeAngle(rng: Rng, kind: SolveKind): SolveData {
  const [num, den] = rng.pick(WHICH_PAIRS.slice(0, 3))
  const fn = fnFor(num, den)
  const denLen = decimal(rng, fn === 'tan' ? 3 : 8, fn === 'tan' ? 30 : 40)
  // Ratio between the values at 20° and 70°, angle not within 2° of 45°, not a whole-degree hit.
  const lo =
    fn === 'tan' ? Math.tan(20 * RAD) : fn === 'sin' ? Math.sin(20 * RAD) : Math.cos(70 * RAD)
  const hi =
    fn === 'tan' ? Math.tan(70 * RAD) : fn === 'sin' ? Math.sin(70 * RAD) : Math.cos(20 * RAD)
  const min = Math.ceil(denLen * lo * 10)
  const max = Math.floor(denLen * hi * 10)
  let numLen = rng.int(min, max) / 10
  const a = inverse(fn, numLen / denLen)
  if (Math.abs(a - 45) <= 2) {
    // Move about 5° away from 45°: a smaller ratio means a smaller angle, except for cos.
    const down = a < 45 !== (fn === 'cos')
    numLen = round(numLen + ((down ? -1 : 1) * Math.ceil(denLen * 0.6)) / 10, 1)
  }
  const bare = kind === 'mixed' && rng.chance(0.5)
  const tri = solveTri(rng, false, bare)
  return { form: 'angle', tri, num, numLen, den, denLen, bare }
}

const solveUnit = 'cm' as const

/** The answer of a solve item as a number (rounded) or an exact term. */
function solveAnswer(d: SolveData): number | Exact {
  if (d.form === 'side') return round(sideResult(d.alpha, d.given, d.len, d.asked), 2)
  if (d.form === 'angle') return round(angleExact(d), 1)
  const fn = fnFor(d.given, d.asked)
  const f = EXACT[fn][d.alpha]
  return timesExact(d.len, isMult(d.given, d.asked) ? f : reciprocal(f))
}

/** Side lengths CA, CB, AB for the picture. */
function solveLengths(d: SolveData): Record<Side, number> {
  if (d.form === 'angle') {
    const alpha = angleExact(d)
    const known = d.den === 'hyp' ? d.denLen : d.numLen
    const sides = solveSides(alpha, d.den === 'hyp' ? 'hyp' : d.num, known)
    return byRole(d.tri, sides.opp, sides.adj, sides.hyp)
  }
  const sides = solveSides(d.alpha, d.given, d.len)
  return byRole(d.tri, sides.opp, sides.adj, sides.hyp)
}

function solveFigure(t: Toolkit, d: SolveData, solved: boolean): FigureScene {
  const lengths = solveLengths(d)
  const named = (role: Role, x: number) => `${nameOf(d.tri, role)} = ${lenLabel(t, x, solveUnit)}`
  if (d.form === 'angle') {
    const labels: Partial<Record<Role, string>> = {
      [d.num]: named(d.num, d.numLen),
      [d.den]: named(d.den, d.denLen),
    }
    const angle = solved ? `≈ ${degLabel(t, round(angleExact(d), 1))}` : '= ?'
    return triFigure(d.tri, lengths, labels, `${GREEK_SYMBOL[d.tri.angle]} ${angle}`)
  }
  const answer = solveAnswer(d)
  const labels: Partial<Record<Role, string>> = {
    [d.given]: named(d.given, d.len),
    [d.asked]:
      solved && typeof answer === 'number'
        ? named(d.asked, answer)
        : `${nameOf(d.tri, d.asked)} = ?`,
  }
  return triFigure(d.tri, lengths, labels, degLabel(t, d.alpha))
}

/** "α = 35°" or "β = 35°". */
const angleIs = (t: Toolkit, tri: Tri, x: number): Said =>
  chain(t, mGreek(t, tri.angle), ['=', mDeg(t, x)])

function solveSidePrompt(t: Toolkit, d: Extract<SolveData, { form: 'side' | 'exact' }>): Said {
  const x = varSaid(t, nameOf(d.tri, d.asked))
  if (d.form === 'side' && d.bare) {
    return t.say(`${K}.solve.prompt.bare-side`, {
      angle: angleIs(t, d.tri, d.alpha),
      given: namedLen(t, nameOf(d.tri, d.given), d.len, solveUnit),
      x,
    })
  }
  return t.say(`${K}.solve.prompt.side`, { x })
}

const roundSaid = (t: Toolkit, places: 1 | 2) => t.say(`${K}.round${places}`)
const calculatorSaid = (t: Toolkit) => t.say(`${K}.calculator`)

function valuesSaid(t: Toolkit, alpha: number): Said {
  const v = (fn: Fn) =>
    chain(t, mFn(t, fn, mDeg(t, alpha)), ['≈', mNum(t, round(trig(fn, alpha), 4))])
  return t.say(`${K}.solve.prompt.values`, { sin: v('sin'), cos: v('cos'), tan: v('tan') })
}

export const solveGenerator = defineGenerator({
  id: 'trig.solve-right.basic',
  skill: 'trig.solve-right',
  levels: SOLVE_LEVELS,
  generate(level, rng): SolveData {
    switch (level.kind) {
      case 'angle':
        return makeAngle(rng, level.kind)
      case 'mixed':
        return rng.chance(0.4) ? makeAngle(rng, level.kind) : makeSide(rng, level.kind)
      case 'exact': {
        const alpha = rng.pick([30, 45, 60] as const)
        const given = rng.pick(['hyp', 'hyp', 'adj'] as const)
        const asked: Role = given === 'adj' ? 'opp' : rng.pick(['opp', 'adj'] as const)
        const tri = makeTri(rng, 'any', ALL_ORIENTS, true)
        return { form: 'exact', tri, alpha, given, len: rng.int(2, 20), asked }
      }
      default:
        return makeSide(rng, level.kind)
    }
  },
  check(d, level) {
    const out: string[] = []
    const kind = level.kind
    if (kind === 'exact') {
      if (d.form !== 'exact') return ['exact items only']
      if (d.len < 2 || d.len > 20 || !Number.isInteger(d.len)) out.push('whole side 2–20')
      return out
    }
    if (d.form === 'exact') return ['no exact items in the level']
    if (d.form === 'angle') {
      if (kind !== 'angle' && kind !== 'mixed') out.push('no angle items in the level')
      const a = angleExact(d)
      if (a < 19.5 || a > 70.5) out.push('angle 20°–70°')
      if (Math.abs(a - 45) <= 1.5) out.push('not near 45°')
      if (d.numLen >= d.denLen && d.den === 'hyp') out.push('hypotenuse is the longest side')
    } else {
      if (kind === 'angle') out.push('angle items only')
      if (!angleOk(d.alpha)) out.push('α 20°–70°, not near 45°')
      const mult = isMult(d.given, d.asked)
      if ((kind === 'given-values' || kind === 'numerator') && !mult)
        out.push('unknown in the numerator')
      if (kind === 'denominator' && mult) out.push('unknown in the denominator')
      if (kind === 'given-values' && (d.given !== 'hyp' || !d.values))
        out.push('hypotenuse given, values in the prompt')
      if (kind !== 'given-values' && d.values) out.push('own calculator')
      if (d.given === d.asked) out.push('asks for the given side')
    }
    if (d.bare && kind !== 'mixed') out.push('no text-only items in the level')
    if (
      (kind === 'given-values' || kind === 'numerator') &&
      d.tri.names.join() !== STANDARD_NAMES.join()
    )
      out.push('letters a, b, c')
    return out
  },
  answer(d) {
    const a = solveAnswer(d)
    if (typeof a !== 'number') return { kind: 'expression', value: exactExpr(a) }
    return d.form === 'angle'
      ? { kind: 'number', value: Q(a), places: 1, tolerance: ANGLE_TOLERANCE }
      : { kind: 'number', value: Q(a), places: 2, tolerance: LENGTH_TOLERANCE }
  },
  bugs(d) {
    if (d.form === 'exact') {
      const fn = fnFor(d.given, d.asked)
      const mult = isMult(d.given, d.asked)
      const f = EXACT[fn][d.alpha]
      const swapped: Exact = fn === 'tan' ? reciprocal(f) : EXACT[partner(fn)][d.alpha]
      const correct = exactValue(timesExact(d.len, mult ? f : reciprocal(f)))
      return distinctBugs(correct, [
        {
          tag: 'trig.solve-right.sin-cos-swapped',
          answer: exactValue(timesExact(d.len, mult ? swapped : reciprocal(swapped))),
        },
        {
          tag: 'trig.solve-right.inverted-equation',
          answer: exactValue(timesExact(d.len, mult ? reciprocal(f) : f)),
        },
      ])
    }
    if (d.form === 'angle') {
      const fn = anglePair(d)
      const q = d.numLen / d.denLen
      const exact = inverse(fn, q)
      return farBugs(round(exact, 1), 0.1, [
        { tag: 'trig.solve-right.complement', answer: val(round(90 - exact, 1)) },
        { tag: 'trig.solve-right.radians', answer: val(round(inverseRad(fn, q), 1)) },
        { tag: 'trig.solve-right.ratio-as-angle', answer: val(round(q, 1)) },
      ])
    }
    const fn = fnFor(d.given, d.asked)
    const mult = isMult(d.given, d.asked)
    const f = trig(fn, d.alpha)
    const fRad = Math[fn](d.alpha)
    const swapped = fn === 'tan' ? 1 / f : trig(partner(fn), d.alpha)
    return farBugs(round(sideWith(d.len, f, mult), 2), 0.01, [
      d.values
        ? undefined
        : { tag: 'trig.solve-right.radians', answer: val(round(sideWith(d.len, fRad, mult), 2)) },
      {
        tag: 'trig.solve-right.sin-cos-swapped',
        answer: val(round(sideWith(d.len, swapped, mult), 2)),
      },
      {
        tag: 'trig.solve-right.inverted-equation',
        answer: val(round(sideWith(d.len, f, !mult), 2)),
      },
    ])
  },
  render(d, t) {
    const unit = { text: t.msg(`${K}.unit.${solveUnit}`) }
    if (d.form === 'exact') {
      return {
        ...join(solveSidePrompt(t, d), t.say(`${K}.solve.prompt.exact`)),
        scenes: [solveFigure(t, d, false)],
        input: {
          kind: 'expression',
          variables: [],
          before: `${t.math(E.v(nameOf(d.tri, d.asked)))} =`,
        },
      }
    }
    if (d.form === 'angle') {
      const angle = greekSaid(t, d.tri.angle)
      const text = d.bare
        ? t.say(`${K}.solve.prompt.bare-angle`, {
            g1: namedLen(t, nameOf(d.tri, d.num), d.numLen, solveUnit),
            g2: namedLen(t, nameOf(d.tri, d.den), d.denLen, solveUnit),
            angle,
          })
        : t.say(`${K}.solve.prompt.angle`, { angle })
      return {
        ...join(text, calculatorSaid(t), roundSaid(t, 1)),
        ...(d.bare ? {} : { scenes: [solveFigure(t, d, false)] }),
        input: {
          kind: 'number',
          keypad: 'decimal',
          before: `$${mGreek(t, d.tri.angle).latex} =$`,
          unit: { text: '°' },
        },
      }
    }
    return {
      ...join(
        solveSidePrompt(t, d),
        d.values ? valuesSaid(t, d.alpha) : calculatorSaid(t),
        roundSaid(t, 2),
      ),
      ...(d.bare ? {} : { scenes: [solveFigure(t, d, false)] }),
      input: {
        kind: 'number',
        keypad: 'decimal',
        before: `${t.math(E.v(nameOf(d.tri, d.asked)))} =`,
        unit,
      },
    }
  },
  explain(d, t): Step[] {
    const steps: Step[] = []
    const first = nameStep(t, d.tri)
    steps.push({ ...first, scene: solveFigure(t, d, false) })
    const angleM = mGreek(t, d.tri.angle)
    if (d.form === 'angle') {
      const fn = anglePair(d)
      const q = d.numLen / d.denLen
      const qR = round(q, 4)
      const exact = angleExact(d)
      steps.push(
        t.say(`${K}.solve.step.pick-angle`, {
          s1: roleSaid(t, d.num),
          s2: roleSaid(t, d.den),
          fn: t.say(`${K}.fn-name.${fn}`),
        }),
        t.say(`${K}.solve.step.ratio`, {
          chain: chain(
            t,
            mFn(t, fn, angleM),
            ['=', mFrac(t, mNum(t, d.numLen), mNum(t, d.denLen))],
            ['≈', mNum(t, qR)],
          ),
        }),
        t.say(`${K}.solve.step.inverse`, {
          chain: chain(t, angleM, ['=', mInv(t, fn, mNum(t, qR))], ['≈', mDeg(t, round(exact, 1))]),
        }),
        {
          ...t.say(`${K}.solve.step.check-angle`, {
            res: chain(t, angleM, ['≈', mDeg(t, round(exact, 1))]),
          }),
          scene: solveFigure(t, d, true),
        },
      )
      return steps
    }
    const fn = fnFor(d.given, d.asked)
    const mult = isMult(d.given, d.asked)
    const x = mVar(t, nameOf(d.tri, d.asked))
    const g = mNum(t, d.len)
    const angleVal = mDeg(t, d.alpha)
    const fM = mFn(t, fn, angleVal)
    steps.push(
      t.say(`${K}.solve.step.pick`, {
        s1: roleSaid(t, d.given),
        s2: roleSaid(t, d.asked),
        fn: t.say(`${K}.fn-name.${fn}`),
      }),
      t.say(`${K}.solve.step.equation`, {
        chain: chain(t, fM, ['=', mult ? mFrac(t, x, g) : mFrac(t, g, x)]),
      }),
    )
    if (d.form === 'exact') {
      const result = solveAnswer(d) as Exact
      const f = EXACT[fn][d.alpha]
      steps.splice(1, 0, {
        ...t.say(d.alpha === 45 ? `${K}.ratios.step.exact-square` : `${K}.ratios.step.exact-half`),
        scene: specialTriangle(d.alpha),
      })
      steps.push(
        t.say(`${K}.solve.step.solve`, {
          chain: chain(
            t,
            x,
            ['=', mult ? mMul(t, g, fM) : mFrac(t, g, fM)],
            ['=', mult ? mMul(t, g, mExpr(t, exactExpr(f))) : mFrac(t, g, mExpr(t, exactExpr(f)))],
            ['=', mExpr(t, exactExpr(result))],
          ),
        }),
      )
      return steps
    }
    const result = solveAnswer(d) as number
    steps.push(
      t.say(`${K}.solve.step.solve`, {
        chain: chain(t, x, ['=', mult ? mMul(t, g, fM) : mFrac(t, g, fM)], ['≈', mNum(t, result)]),
      }),
    )
    const sides = solveSides(d.alpha, d.given, d.len)
    steps.push({
      ...t.say(`${K}.solve.step.check-side`, {
        res: namedLen(t, nameOf(d.tri, d.asked), result, solveUnit),
        hyp: lenSaid(t, round(sides.hyp, 2), solveUnit),
      }),
      scene: solveFigure(t, d, true),
    })
    return steps
  },
  hints(d, t) {
    if (d.form === 'angle') return [t.say(`${K}.solve.hint.pick`), t.say(`${K}.solve.hint.inverse`)]
    const fn = fnFor(d.given, d.asked)
    return [
      t.say(`${K}.solve.hint.pick`),
      t.say(`${K}.solve.hint.equation`, {
        def: definitionM(t, d.tri, fn),
      }),
    ]
  },
  feedback(tag, d, t) {
    const suffix = tag.slice('trig.solve-right.'.length)
    if (suffix === 'sin-cos-swapped') {
      if (d.form === 'angle') return undefined
      return t.say(`${K}.solve.feedback.sin-cos-swapped`, {
        angle: greekSaid(t, d.tri.angle),
        s1: roleSaid(t, d.given),
        s2: roleSaid(t, d.asked),
      })
    }
    return t.say(`${K}.solve.feedback.${suffix}`)
  },
})

// trig.apply -----------------------------------------------------------------------------

export type ApplyData =
  | { readonly form: 'slope-angle'; readonly p: number }
  | { readonly form: 'slope-percent'; readonly alpha: number }
  | {
      readonly form: 'ladder'
      readonly len: number
      readonly alpha: number
      readonly ask: 'height' | 'foot'
    }
  | {
      readonly form: 'elevation'
      readonly d: number
      readonly eps: number
      /** Eye height in m; 0: measured from the ground. */
      readonly eye: number
      readonly thing: 'tower' | 'tree'
    }
  | {
      readonly form: 'depression'
      readonly h: number
      readonly delta: number
      readonly place: 'summit' | 'bridge' | 'plane'
    }
  | {
      readonly form: 'iso'
      readonly s: number
      readonly gamma: number
      readonly ctx: 'gable' | 'compass'
    }
  | { readonly form: 'rafter'; readonly w: number; readonly alpha: number }
  | {
      readonly form: 'twostep'
      readonly d: number
      /** Höhenwinkel at the far point, then at the near point. */
      readonly a1: number
      readonly a2: number
    }

type ApplyForm = ApplyData['form']

interface ApplyLevel extends LevelDef {
  readonly forms: readonly ApplyForm[]
  readonly eye: boolean
}

const APPLY_LEVELS: readonly ApplyLevel[] = [
  {
    b: -1.2,
    forms: ['slope-angle', 'slope-percent'],
    eye: false,
    names: localized(
      'Steigung in Prozent und Grad',
      'Pente en pour cent et en degrés',
      'Pendenza in percento e in gradi',
      'Gradient in percent and degrees',
      'Pendenza en pertschient ed en grads',
    ),
  },
  {
    b: -0.6,
    forms: ['ladder', 'elevation'],
    eye: false,
    names: localized(
      'Leiter und Höhenwinkel',
      'Échelle et angle d’élévation',
      'Scala e angolo di elevazione',
      'Ladder and angle of elevation',
      'Stgala ed angul d’elevaziun',
    ),
  },
  {
    b: 0,
    forms: ['depression', 'elevation'],
    eye: true,
    names: localized(
      'Tiefenwinkel und Augenhöhe',
      'Angle de dépression et hauteur des yeux',
      'Angolo di depressione e altezza degli occhi',
      'Angle of depression and eye height',
      'Angul da depressiun ed autezza dals egls',
    ),
  },
  {
    b: 0.6,
    forms: ['iso', 'rafter'],
    eye: false,
    names: localized(
      'Gleichschenklige Dreiecke und Dächer',
      'Triangles isocèles et toits',
      'Triangoli isosceli e tetti',
      'Isosceles triangles and roofs',
      'Triangels isoscels e tetgs',
    ),
  },
  {
    b: 1.2,
    forms: ['twostep'],
    eye: false,
    names: localized(
      'Zwei Höhenwinkel: in zwei Schritten',
      'Deux angles d’élévation : en deux étapes',
      'Due angoli di elevazione: in due passi',
      'Two angles of elevation: in two steps',
      'Dus anguls d’elevaziun: en dus pass',
    ),
  },
]

type ApplyUnit = 'm' | 'cm'
const applyUnit = (d: ApplyData): ApplyUnit =>
  d.form === 'iso' && d.ctx === 'compass' ? 'cm' : 'm'

function applyExact(d: ApplyData): number {
  switch (d.form) {
    case 'slope-angle':
      return inverse('tan', d.p / 100)
    case 'slope-percent':
      return 100 * trig('tan', d.alpha)
    case 'ladder':
      return d.len * trig(d.ask === 'height' ? 'sin' : 'cos', d.alpha)
    case 'elevation':
      return d.d * trig('tan', d.eps) + d.eye
    case 'depression':
      return d.h / trig('tan', d.delta)
    case 'iso':
      return 2 * d.s * trig('sin', d.gamma / 2)
    case 'rafter':
      return d.w / trig('cos', d.alpha)
    case 'twostep': {
      const t1 = trig('tan', d.a1)
      const t2 = trig('tan', d.a2)
      return (d.d * t1 * t2) / (t2 - t1)
    }
  }
}
const isAngleLike = (d: ApplyData) => d.form === 'slope-angle' || d.form === 'slope-percent'
const applyAnswer = (d: ApplyData) => round(applyExact(d), isAngleLike(d) ? 1 : 2)

/** Horizontal distance of the near point in a two-step item. */
const twostepNear = (d: { d: number; a1: number; a2: number }) => {
  const t1 = trig('tan', d.a1)
  const t2 = trig('tan', d.a2)
  return (d.d * t1) / (t2 - t1)
}

// Pictures of the applications --------------------------------------------------------------

/** Scales points so the larger extent is `size` and rounds them. */
function fit(points: readonly Point[], size = 12): Point[] {
  const maxX = Math.max(...points.map((p) => p[0]))
  const maxY = Math.max(...points.map((p) => p[1]))
  const s = size / Math.max(maxX, maxY)
  return points.map((p) => [round(p[0] * s, 2), round(p[1] * s, 2)])
}

/** A right triangle lying on the ground: foot A at the left, right angle at C below the top B. */
function groundTriangle(
  run: number,
  rise: number,
  labels: { run: string | null; rise: string | null; slant: string | null; angle: string },
): FigureScene {
  const [A, C, B] = fit([
    [0, 0],
    [run, 0],
    [run, rise],
  ]) as [Point, Point, Point]
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [C, B, A],
        sideLabels: [labels.rise, labels.slant, labels.run],
        rightAngles: [0],
        angleLabels: [null, null, labels.angle],
      },
    ],
  }
}

function eyeFigure(
  d: number,
  eps: number,
  eye: number,
  labels: { d: string; eye: string; eps: string; h: string },
): FigureScene {
  const top = d * trig('tan', eps) + eye
  // The eye is drawn at least a little above the ground so it can be seen.
  const s = 12 / Math.max(d, top)
  const e = Math.max(eye * s, 0.8)
  const W = round(d * s, 2)
  const H = round(Math.max(top * s, e + 1), 2)
  const items: FigureItem[] = [
    { kind: 'segment', from: [0, 0], to: [W, 0], label: labels.d },
    { kind: 'segment', from: [0, 0], to: [0, round(e, 2)], label: labels.eye },
    { kind: 'segment', from: [0, round(e, 2)], to: [W, round(e, 2)], dashed: true },
    { kind: 'segment', from: [W, 0], to: [W, H], label: labels.h },
    { kind: 'segment', from: [0, round(e, 2)], to: [W, H], dashed: true },
    {
      kind: 'angle',
      vertex: [0, round(e, 2)],
      from: [W, round(e, 2)],
      to: [W, H],
      label: labels.eps,
    },
    { kind: 'angle', vertex: [W, 0], from: [W, H], to: [0, 0], right: true },
  ]
  return { type: 'figure', items }
}

function depressionFigure(
  h: number,
  dist: number,
  labels: { h: string; dist: string; delta: string },
): FigureScene {
  const [F, T, S, X] = fit([
    [0, 0],
    [dist, 0],
    [0, h],
    [dist, h],
  ]) as [Point, Point, Point, Point]
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [F, T, S],
        sideLabels: [labels.dist, null, labels.h],
        rightAngles: [0],
      },
      { kind: 'segment', from: S, to: X, dashed: true },
      { kind: 'angle', vertex: S, from: X, to: T, label: labels.delta },
    ],
  }
}

function isoFigure(
  s: number,
  gamma: number,
  labels: { base: string; leg: string; gamma: string | null; baseAngle?: string },
): FigureScene {
  const half = s * trig('sin', gamma / 2)
  const h = s * trig('cos', gamma / 2)
  const [L, Rt, P, M] = fit([
    [0, 0],
    [2 * half, 0],
    [half, h],
    [half, 0],
  ]) as [Point, Point, Point, Point]
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [L, Rt, P],
        sideLabels: [labels.base, labels.leg, labels.leg],
        angleLabels: [labels.baseAngle ?? null, null, labels.gamma],
      },
      { kind: 'segment', from: P, to: M, dashed: true },
      { kind: 'angle', vertex: M, from: Rt, to: P, right: true },
    ],
  }
}

function rafterFigure(
  w: number,
  alpha: number,
  labels: { w: string; rafter: string; alpha: string },
): FigureScene {
  const h = w * trig('tan', alpha)
  const [L, M, P, Rt] = fit([
    [0, 0],
    [w, 0],
    [w, h],
    [2 * w, 0],
  ]) as [Point, Point, Point, Point]
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [M, L, P],
        sideLabels: [labels.w, labels.rafter, null],
        rightAngles: [0],
        angleLabels: [null, labels.alpha, null],
      },
      { kind: 'segment', from: P, to: Rt },
      { kind: 'segment', from: M, to: Rt },
    ],
  }
}

function twostepFigure(
  d: { d: number; a1: number; a2: number },
  labels: { d: string; a1: string; a2: string; h: string },
): FigureScene {
  const x = twostepNear(d)
  const h = x * trig('tan', d.a2)
  const [P, Qp, F, T] = fit([
    [0, 0],
    [d.d, 0],
    [d.d + x, 0],
    [d.d + x, h],
  ]) as [Point, Point, Point, Point]
  return {
    type: 'figure',
    items: [
      { kind: 'segment', from: P, to: Qp, label: labels.d },
      { kind: 'segment', from: Qp, to: F },
      { kind: 'segment', from: F, to: T, label: labels.h },
      { kind: 'segment', from: P, to: T, dashed: true },
      { kind: 'segment', from: Qp, to: T, dashed: true },
      { kind: 'angle', vertex: P, from: F, to: T, label: labels.a1 },
      { kind: 'angle', vertex: Qp, from: F, to: T, label: labels.a2 },
      { kind: 'angle', vertex: F, from: T, to: P, right: true },
    ],
  }
}

function applyFigure(t: Toolkit, d: ApplyData, solved: boolean): FigureScene {
  const u = applyUnit(d)
  const L = (x: number) => lenLabel(t, x, u)
  const ans = applyAnswer(d)
  const q = (text: string) => (solved ? text : '?')
  switch (d.form) {
    case 'slope-angle':
      return groundTriangle(100, d.p, {
        run: L(100),
        rise: L(d.p),
        slant: null,
        angle: solved ? `α ≈ ${degLabel(t, ans)}` : 'α = ?',
      })
    case 'slope-percent':
      return groundTriangle(100, 100 * trig('tan', d.alpha), {
        run: L(100),
        rise: q(`≈ ${L(ans)}`),
        slant: null,
        angle: degLabel(t, d.alpha),
      })
    case 'ladder': {
      const run = d.len * trig('cos', d.alpha)
      const rise = d.len * trig('sin', d.alpha)
      return groundTriangle(run, rise, {
        run: d.ask === 'foot' ? q(`≈ ${L(ans)}`) : null,
        rise: d.ask === 'height' ? q(`≈ ${L(ans)}`) : null,
        slant: L(d.len),
        angle: degLabel(t, d.alpha),
      })
    }
    case 'elevation':
      if (d.eye === 0)
        return groundTriangle(d.d, d.d * trig('tan', d.eps), {
          run: L(d.d),
          rise: q(`≈ ${L(ans)}`),
          slant: null,
          angle: `ε = ${degLabel(t, d.eps)}`,
        })
      return eyeFigure(d.d, d.eps, d.eye, {
        d: L(d.d),
        eye: L(d.eye),
        eps: `ε = ${degLabel(t, d.eps)}`,
        h: q(`≈ ${L(ans)}`),
      })
    case 'depression':
      return depressionFigure(d.h, applyExact(d), {
        h: L(d.h),
        dist: q(`≈ ${L(ans)}`),
        delta: `δ = ${degLabel(t, d.delta)}`,
      })
    case 'iso':
      return isoFigure(d.s, d.gamma, {
        base: q(`≈ ${L(ans)}`),
        leg: L(d.s),
        gamma: `γ = ${degLabel(t, d.gamma)}`,
      })
    case 'rafter':
      return rafterFigure(d.w, d.alpha, {
        w: L(d.w),
        rafter: q(`≈ ${L(ans)}`),
        alpha: degLabel(t, d.alpha),
      })
    case 'twostep':
      return twostepFigure(d, {
        d: L(d.d),
        a1: degLabel(t, d.a1),
        a2: degLabel(t, d.a2),
        h: q(`≈ ${L(ans)}`),
      })
  }
}

export const applyGenerator = defineGenerator({
  id: 'trig.apply.basic',
  skill: 'trig.apply',
  levels: APPLY_LEVELS,
  generate(level, rng): ApplyData {
    const form = rng.pick(level.forms)
    switch (form) {
      case 'slope-angle':
        return { form, p: rng.int(4, 30) }
      case 'slope-percent':
        return { form, alpha: rng.int(2, 20) }
      case 'ladder':
        return {
          form,
          len: rng.int(6, 24) / 2,
          alpha: rng.int(60, 80),
          ask: rng.pick(['height', 'foot'] as const),
        }
      case 'elevation':
        return {
          form,
          d: rng.int(20, 200),
          eps: rng.int(10, 60),
          eye: level.eye ? rng.int(15, 18) / 10 : 0,
          thing: rng.pick(['tower', 'tree'] as const),
        }
      case 'depression': {
        const place = rng.pick(['summit', 'bridge', 'plane'] as const)
        const h =
          place === 'bridge'
            ? rng.int(5, 15) * 10
            : place === 'summit'
              ? rng.int(10, 80) * 25
              : rng.int(10, 40) * 50
        // The horizontal distance stays below 5000 m.
        const minDelta = Math.max(3, Math.ceil(Math.atan(h / 5000) / RAD))
        return { form, h, delta: rng.int(minDelta, 30), place }
      }
      case 'iso': {
        const ctx = rng.pick(['gable', 'compass'] as const)
        return ctx === 'gable'
          ? { form, ctx, s: rng.int(8, 24) / 2, gamma: rng.int(70, 140) }
          : { form, ctx, s: rng.int(8, 16), gamma: rng.int(20, 100) }
      }
      case 'rafter':
        return { form, w: rng.int(30, 80) / 10, alpha: rng.int(20, 50) }
      case 'twostep': {
        const a1 = rng.int(25, 45)
        return { form, d: rng.int(4, 20) * 5, a1, a2: rng.int(a1 + 8, 55) }
      }
    }
  },
  check(d, level) {
    const out: string[] = []
    if (!level.forms.includes(d.form)) out.push('item form not in the level')
    switch (d.form) {
      case 'slope-angle':
        if (d.p < 4 || d.p > 30) out.push('4 %–30 %')
        break
      case 'slope-percent':
        if (d.alpha < 2 || d.alpha > 20) out.push('2°–20°')
        break
      case 'ladder':
        if (d.len < 3 || d.len > 12 || d.alpha < 60 || d.alpha > 80)
          out.push('ladder 3–12 m, 60°–80°')
        break
      case 'elevation':
        if (d.d < 20 || d.d > 200 || d.eps < 10 || d.eps > 60)
          out.push('distance 20–200 m, 10°–60°')
        if (level.eye !== d.eye > 0) out.push('eye height from level 3 on')
        if (d.eye > 0 && (d.eye < 1.5 || d.eye > 1.8)) out.push('eye 1.5–1.8 m')
        break
      case 'depression': {
        if (d.h < 50 || d.h > 2000 || d.delta < 3 || d.delta > 30)
          out.push('height 50–2000 m, 3°–30°')
        if (applyExact(d) > 5000) out.push('distance at most 5000 m')
        break
      }
      case 'iso':
        if (d.gamma < 20 || d.gamma > 140) out.push('apex 20°–140°')
        break
      case 'rafter':
        if (d.alpha < 20 || d.alpha > 50) out.push('pitch 20°–50°')
        break
      case 'twostep':
        if (d.a1 < 25 || d.a2 > 55 || d.a2 - d.a1 < 8) out.push('angles 25°–55°, 8° apart')
        if (d.d < 20 || d.d > 100) out.push('distance 20–100 m')
        break
    }
    const a = applyAnswer(d)
    if (!isAngleLike(d) && (a < 0.5 || a > 5000)) out.push('result 0.5–5000 m')
    return out
  },
  answer(d) {
    const a = applyAnswer(d)
    if (isAngleLike(d))
      return { kind: 'number', value: Q(a), places: 1, tolerance: ANGLE_TOLERANCE }
    // Two steps: rounding the middle result may move the last digit a little more.
    const tolerance = d.form === 'twostep' ? rat(5, 100) : LENGTH_TOLERANCE
    return { kind: 'number', value: Q(a), places: 2, tolerance }
  },
  bugs(d) {
    const correct = applyAnswer(d)
    const tol = isAngleLike(d) ? 0.1 : d.form === 'twostep' ? 0.05 : 0.01
    switch (d.form) {
      case 'slope-angle':
        return farBugs(correct, tol, [
          { tag: 'trig.apply.percent-as-degrees', answer: val(d.p) },
          { tag: 'trig.apply.percent-sin', answer: val(round(inverse('sin', d.p / 100), 1)) },
        ])
      case 'slope-percent':
        return farBugs(correct, tol, [
          { tag: 'trig.apply.percent-as-degrees', answer: val(d.alpha) },
        ])
      case 'elevation':
        if (d.eye === 0) return []
        return farBugs(correct, tol, [
          {
            tag: 'trig.apply.eye-height-forgotten',
            answer: val(round(d.d * trig('tan', d.eps), 2)),
          },
        ])
      case 'depression':
        return farBugs(correct, tol, [
          {
            tag: 'trig.apply.depression-from-vertical',
            answer: val(round(d.h * trig('tan', d.delta), 2)),
          },
        ])
      case 'iso':
        return farBugs(correct, tol, [
          { tag: 'trig.apply.not-doubled', answer: val(round(d.s * trig('sin', d.gamma / 2), 2)) },
          d.gamma < 90
            ? {
                tag: 'trig.apply.half-angle-missed',
                answer: val(round(2 * d.s * trig('sin', d.gamma), 2)),
              }
            : undefined,
        ])
      default:
        return []
    }
  },
  render(d, t) {
    const u = applyUnit(d)
    const L = (x: number) => lenSaid(t, x, u)
    const unit = { text: t.msg(`${K}.unit.${u}`) }
    const scenes = [applyFigure(t, d, false)]
    const lengthInput = { kind: 'number' as const, keypad: 'decimal' as const, unit }
    const tail = (places: 1 | 2) => join(calculatorSaid(t), roundSaid(t, places))
    switch (d.form) {
      case 'slope-angle':
        return {
          ...join(t.say(`${K}.apply.prompt.slope-angle`, { p: d.p }), tail(1)),
          scenes,
          input: { kind: 'number', keypad: 'decimal', unit: { text: '°' } },
        }
      case 'slope-percent':
        return {
          ...join(
            t.say(`${K}.apply.prompt.slope-percent`, { alpha: degSaid(t, d.alpha) }),
            tail(1),
          ),
          scenes,
          input: { kind: 'number', keypad: 'decimal', unit: { text: '%' } },
        }
      case 'ladder':
        return {
          ...join(
            t.say(`${K}.apply.prompt.ladder-${d.ask}`, {
              len: L(d.len),
              alpha: degSaid(t, d.alpha),
            }),
            tail(2),
          ),
          scenes,
          input: lengthInput,
        }
      case 'elevation':
        return {
          ...join(
            t.say(`${K}.apply.prompt.elevation-${d.thing}`, { d: L(d.d), eps: degSaid(t, d.eps) }),
            d.eye > 0 ? t.say(`${K}.apply.prompt.eye`, { eye: L(d.eye) }) : undefined,
            tail(2),
          ),
          scenes,
          input: lengthInput,
        }
      case 'depression':
        return {
          ...join(
            t.say(`${K}.apply.prompt.depression-${d.place}`, {
              h: L(d.h),
              delta: degSaid(t, d.delta),
            }),
            tail(2),
          ),
          scenes,
          input: lengthInput,
        }
      case 'iso':
        return {
          ...join(
            t.say(`${K}.apply.prompt.iso-${d.ctx}`, { s: L(d.s), gamma: degSaid(t, d.gamma) }),
            tail(2),
          ),
          scenes,
          input: lengthInput,
        }
      case 'rafter':
        return {
          ...join(
            t.say(`${K}.apply.prompt.rafter`, { w: L(d.w), alpha: degSaid(t, d.alpha) }),
            tail(2),
          ),
          scenes,
          input: lengthInput,
        }
      case 'twostep':
        return {
          ...join(
            t.say(`${K}.apply.prompt.twostep`, {
              d: L(d.d),
              a1: degSaid(t, d.a1),
              a2: degSaid(t, d.a2),
            }),
            tail(2),
          ),
          scenes,
          input: lengthInput,
        }
    }
  },
  explain(d, t): Step[] {
    const u = applyUnit(d)
    const ans = applyAnswer(d)
    const res = mNum(t, ans)
    const n = (x: number) => mNum(t, x)
    const deg = (x: number) => mDeg(t, x)
    const solvedScene = applyFigure(t, d, true)
    const v = (name: string) => mVar(t, name)
    switch (d.form) {
      case 'slope-angle':
        return [
          t.say(`${K}.apply.step.slope-meaning`, { p: d.p }),
          t.say(`${K}.apply.step.slope-tan`, {
            chain: chain(
              t,
              mFn(t, 'tan', mGreek(t, 'alpha')),
              ['=', mFrac(t, n(d.p), n(100))],
              ['=', n(d.p / 100)],
            ),
          }),
          {
            ...t.say(`${K}.apply.step.slope-angle`, {
              chain: chain(
                t,
                mGreek(t, 'alpha'),
                ['=', mInv(t, 'tan', n(d.p / 100))],
                ['≈', deg(ans)],
              ),
            }),
            scene: solvedScene,
          },
        ]
      case 'slope-percent':
        return [
          t.say(`${K}.apply.step.slope-meaning-percent`),
          t.say(`${K}.apply.step.slope-rise`, {
            chain: chain(
              t,
              v('h'),
              ['=', mMul(t, n(100), mFn(t, 'tan', deg(d.alpha)))],
              ['≈', res],
            ),
          }),
          { ...t.say(`${K}.apply.step.slope-percent`, { p: ans }), scene: solvedScene },
        ]
      case 'ladder': {
        const fn: Fn = d.ask === 'height' ? 'sin' : 'cos'
        return [
          t.say(`${K}.apply.step.ladder-${d.ask}`),
          {
            ...t.say(`${K}.apply.step.result`, {
              chain: chain(
                t,
                v(d.ask === 'height' ? 'h' : 'x'),
                ['=', mMul(t, n(d.len), mFn(t, fn, deg(d.alpha)))],
                ['≈', res],
              ),
              unit: t.say(`${K}.unit.${u}`),
            }),
            scene: solvedScene,
          },
        ]
      }
      case 'elevation': {
        const above = round(d.d * trig('tan', d.eps), 2)
        const steps: Step[] = [
          t.say(d.eye > 0 ? `${K}.apply.step.elevation-eye` : `${K}.apply.step.elevation`),
          t.say(`${K}.apply.step.elevation-tan`, {
            chain: chain(
              t,
              v(d.eye > 0 ? 'x' : 'h'),
              ['=', mMul(t, n(d.d), mFn(t, 'tan', deg(d.eps)))],
              ['≈', n(above)],
            ),
          }),
        ]
        if (d.eye > 0)
          steps.push(
            t.say(`${K}.apply.step.add-eye`, {
              chain: chain(t, v('h'), ['≈', mOp(t, n(above), '+', n(d.eye))], ['≈', res]),
            }),
          )
        steps.push({
          ...t.say(`${K}.apply.step.answer`, { res: lenSaid(t, ans, u) }),
          scene: solvedScene,
        })
        return steps
      }
      case 'depression':
        return [
          t.say(`${K}.apply.step.depression`, { delta: degSaid(t, d.delta) }),
          t.say(`${K}.apply.step.depression-tan`, {
            chain: chain(t, mFn(t, 'tan', deg(d.delta)), ['=', mFrac(t, n(d.h), v('x'))]),
          }),
          {
            ...t.say(`${K}.apply.step.result`, {
              chain: chain(
                t,
                v('x'),
                ['=', mFrac(t, n(d.h), mFn(t, 'tan', deg(d.delta)))],
                ['≈', res],
              ),
              unit: t.say(`${K}.unit.${u}`),
            }),
            scene: solvedScene,
          },
        ]
      case 'iso': {
        const half = round(d.s * trig('sin', d.gamma / 2), 2)
        return [
          t.say(`${K}.apply.step.iso-split`, { half: degSaid(t, d.gamma / 2) }),
          t.say(`${K}.apply.step.iso-half`, {
            chain: chain(
              t,
              v('x'),
              ['=', mMul(t, n(d.s), mFn(t, 'sin', deg(d.gamma / 2)))],
              ['≈', n(half)],
            ),
          }),
          {
            ...t.say(`${K}.apply.step.iso-double`, {
              chain: chain(
                t,
                v('g'),
                ['=', mMul(t, n(2), mMul(t, n(d.s), mFn(t, 'sin', deg(d.gamma / 2))))],
                ['≈', res],
              ),
              unit: t.say(`${K}.unit.${u}`),
            }),
            scene: solvedScene,
          },
        ]
      }
      case 'rafter':
        return [
          t.say(`${K}.apply.step.rafter`),
          t.say(`${K}.apply.step.rafter-cos`, {
            chain: chain(t, mFn(t, 'cos', deg(d.alpha)), ['=', mFrac(t, n(d.w), v('s'))]),
          }),
          {
            ...t.say(`${K}.apply.step.result`, {
              chain: chain(
                t,
                v('s'),
                ['=', mFrac(t, n(d.w), mFn(t, 'cos', deg(d.alpha)))],
                ['≈', res],
              ),
              unit: t.say(`${K}.unit.${u}`),
            }),
            scene: solvedScene,
          },
        ]
      case 'twostep': {
        const x = twostepNear(d)
        const t1 = mFn(t, 'tan', deg(d.a1))
        const t2 = mFn(t, 'tan', deg(d.a2))
        return [
          t.say(`${K}.apply.step.twostep-unknowns`),
          t.say(`${K}.apply.step.twostep-equations`, {
            near: chain(t, v('h'), ['=', mMul(t, v('x'), t2)]),
            far: chain(t, v('h'), ['=', mMul(t, mParen(mOp(t, v('x'), '+', n(d.d))), t1)]),
          }),
          t.say(`${K}.apply.step.twostep-x`, {
            chain: chain(
              t,
              v('x'),
              ['=', mFrac(t, mMul(t, n(d.d), t1), mOp(t, t2, '-', t1))],
              ['≈', n(round(x, 2))],
            ),
          }),
          {
            ...t.say(`${K}.apply.step.twostep-h`, {
              chain: chain(t, v('h'), ['=', mMul(t, v('x'), t2)], ['≈', res]),
              unit: t.say(`${K}.unit.${u}`),
            }),
            scene: solvedScene,
          },
        ]
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'slope-angle':
      case 'slope-percent':
        return [t.say(`${K}.apply.hint.slope`), t.say(`${K}.apply.hint.slope-tan`)]
      case 'depression':
        return [t.say(`${K}.apply.hint.sketch`), t.say(`${K}.apply.hint.depression`)]
      case 'elevation':
        return [
          t.say(`${K}.apply.hint.sketch`),
          t.say(d.eye > 0 ? `${K}.apply.hint.eye` : `${K}.apply.hint.elevation`),
        ]
      case 'iso':
        return [t.say(`${K}.apply.hint.sketch`), t.say(`${K}.apply.hint.iso`)]
      case 'twostep':
        return [t.say(`${K}.apply.hint.twostep`), t.say(`${K}.apply.hint.twostep-equations`)]
      default:
        return [t.say(`${K}.apply.hint.sketch`), t.say(`${K}.apply.hint.pick`)]
    }
  },
  feedback(tag, _d, t) {
    return t.say(`${K}.apply.feedback.${tag.slice('trig.apply.'.length)}`)
  },
})

export const generators = [ratiosGenerator, solveGenerator, applyGenerator]
