/**
 * Quadratic inequalities (theory.md, skill eq.ineq.quadratic). Way C of
 * section 8: where is the parabola below or above the x-axis? Bring
 * everything to one side, make a positive (times −1 reverses the sign), find
 * the zeros, read between or outside, boundaries in or out by ≤ or <.
 *
 * Levels (section 7): 1 pure x² ⋚ d; 2 factored (x − p)(x − q) ⋚ 0; 3 normal
 * form with integer zeros; 4 a < 0, a common factor x (x² > 4x) and half
 * zeros; 5 touching parabolas (D = 0) and no zeros (D < 0) mixed with normal
 * ones; 6 roots as boundaries. Answers: the solution set as a choice, or the
 * number of whole solutions. The note's "two boundaries (compound)" form is
 * not used (see the report in theory.md section 10).
 */
import { E, R, rat, type Expr, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  localized,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  between,
  bdExpr,
  bdOf,
  bdValue,
  flip,
  holds,
  isBelow,
  isExactInteger,
  isStrict,
  optionBugs,
  outside,
  ray,
  relSaid,
  relSign,
  rightIndex,
  setOptions,
  setSaid,
  swapped,
  toggled,
  valueExpr,
  x,
  type Bd,
  type IneqSet,
  type Rel,
  type SetOption,
} from './sets.ts'

type Stage = 1 | 2 | 3 | 4 | 5 | 6

interface QuadLevel extends LevelDef {
  readonly stage: Stage
}

const QUAD_LEVELS: readonly QuadLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Reine Fälle x² < d',
      'Cas purs x² < d',
      'Casi puri x² < d',
      'Pure cases x² < d',
      'Cas purs x² < d',
    ),
  },
  {
    b: -0.6,
    stage: 2,
    names: localized(
      'Faktorisierte Form',
      'Forme factorisée',
      'Forma fattorizzata',
      'Factored form',
      'Furma factorisada',
    ),
  },
  {
    b: 0,
    stage: 3,
    names: localized(
      'Normalform',
      'Forme développée',
      'Forma normale',
      'Normal form',
      'Furma normala',
    ),
  },
  {
    b: 0.5,
    stage: 4,
    names: localized(
      'Negatives a, Faktor x, Brüche',
      'a négatif, facteur x, fractions',
      'a negativo, fattore x, frazioni',
      'Negative a, factor x, fractions',
      'a negativ, factur x, fracziuns',
    ),
  },
  {
    b: 1,
    stage: 5,
    names: localized(
      'Berühren und keine Nullstellen',
      'Contact et aucun zéro',
      'Tangenza e nessuno zero',
      'Touching and no zeros',
      'Tutgar e nagins puncts zero',
    ),
  },
  {
    b: 1.3,
    stage: 6,
    names: localized(
      'Wurzeln als Grenzen',
      'Racines comme bornes',
      'Radici come estremi',
      'Roots as boundaries',
      'Ragischs sco cunfins',
    ),
  },
]

export const QUAD_TAG = {
  swapped: 'eq.ineq.quadratic.inside-outside-swapped',
  oneSide: 'eq.ineq.quadratic.one-side-only',
  aNegative: 'eq.ineq.quadratic.a-negative-not-reversed',
  dividedByX: 'eq.ineq.quadratic.divided-by-x',
  noZeros: 'eq.ineq.quadratic.no-zeros-no-solution',
} as const

/**
 * How the inequality is written: pure x² ⋚ d; factored (x − p)(x − q) ⋚ 0;
 * xfactor a·x² ⋚ k·x; all others a·x² + b·x + c ⋚ 0.
 */
export type QuadKind =
  'pure' | 'factored' | 'normal' | 'neg' | 'xfactor' | 'half' | 'touch' | 'nozero' | 'root'

export interface QuadData {
  readonly kind: QuadKind
  readonly form: 'set' | 'count'
  /** Everything on the left: a·x² + b·x + c ⋚ 0. */
  readonly a: number
  readonly b: number
  readonly c: number
  readonly rel: Rel
  readonly rot: number
}

// Algebra --------------------------------------------------------------------------------

const disc = (d: QuadData) => d.b * d.b - 4 * d.a * d.c

/** The zeros, smaller first (D > 0). Irrational ones only for a = 1 and even b. */
export function zeros(d: QuadData): [Bd, Bd] | undefined {
  const D = disc(d)
  if (D <= 0) return undefined
  const root = Math.round(Math.sqrt(D))
  if (root * root === D) {
    const z1 = rat(-d.b - root, 2 * d.a)
    const z2 = rat(-d.b + root, 2 * d.a)
    return R.compare(z1, z2) < 0 ? [bdOf(z1), bdOf(z2)] : [bdOf(z2), bdOf(z1)]
  }
  const v = rat(-d.b, 2 * d.a)
  const q = D / (4 * d.a * d.a)
  return [
    { v, q, s: -1 },
    { v, q, s: 1 },
  ]
}

const vertex = (d: QuadData): Rational => rat(-d.b, 2 * d.a)

export function quadSolution(d: QuadData): IneqSet {
  const D = disc(d)
  const up = d.a > 0
  // The sign the inequality asks for: below the axis (< 0, ≤ 0) or above.
  const below = isBelow(d.rel)
  if (D < 0) return below === up ? { k: 'none' } : { k: 'all' }
  if (D === 0) {
    const z = bdOf(vertex(d))
    // The parabola touches the axis at z and lies on the side of a elsewhere.
    const wantsSideOfA = below !== up
    if (wantsSideOfA) return isStrict(d.rel) ? { k: 'except', r: z } : { k: 'all' }
    return isStrict(d.rel) ? { k: 'none' } : { k: 'only', r: z }
  }
  const [lo, hi] = zeros(d)!
  const inside = below === up
  return inside ? between(lo, hi, isStrict(d.rel)) : outside(lo, hi, isStrict(d.rel))
}

const negBd = (b: Bd): Bd =>
  b.q ? { v: R.neg(b.v), q: b.q, s: b.s === -1 ? 1 : -1 } : { v: R.neg(b.v) }

/** The set with the zeros' signs changed (reading (x − 3) as the zero −3). */
function negatedZeros(s: IneqSet): IneqSet | undefined {
  if (s.k !== 'in' && s.k !== 'out') return undefined
  return { ...s, lo: negBd(s.hi), hi: negBd(s.lo) }
}

/** Whole numbers in a between set. */
function wholeIn(s: IneqSet): number[] {
  if (s.k !== 'in') return []
  const first = isExactInteger(s.lo) ? s.lo.v.n + (s.strict ? 1 : 0) : Math.ceil(bdValue(s.lo))
  const last = isExactInteger(s.hi) ? s.hi.v.n - (s.strict ? 1 : 0) : Math.floor(bdValue(s.hi))
  const out: number[] = []
  for (let v = first; v <= last; v++) out.push(v)
  return out
}

// Writing --------------------------------------------------------------------------------

function term(c: number, base: Expr, first: boolean): Expr {
  const abs = Math.abs(c)
  const positive = abs === 1 ? base : E.mul(E.num(abs), base)
  if (c > 0) return positive
  if (!first) return E.neg(positive)
  return abs === 1 ? E.neg(base) : E.mul(E.num(c), base)
}

const x2 = E.pow(x, 2)

/** a·x² + b·x + c, zero terms left out. */
export function polyExpr(a: number, b: number, c: number): Expr {
  const terms: Expr[] = []
  if (a !== 0) terms.push(term(a, x2, true))
  if (b !== 0) terms.push(term(b, x, terms.length === 0))
  if (c !== 0 || terms.length === 0) terms.push(E.num(c))
  return terms.length === 1 ? terms[0]! : E.add(...terms)
}

/** x − z as a bracket: (x − 3), (x + 2), (2x − 1). */
function factorExpr(z: Rational): Expr {
  if (z.d === 1) return E.group(E.add(x, E.num(-z.n)))
  return E.group(E.add(term(z.d, x, true), E.num(-z.n)))
}

/** The two sides as written in the prompt. */
function sides(d: QuadData): [Expr, Expr] {
  switch (d.kind) {
    case 'pure':
      return [x2, E.num(-d.c)]
    case 'factored': {
      const [lo, hi] = zeros(d)!
      return [E.mul(factorExpr(lo.v), factorExpr(hi.v)), E.num(0)]
    }
    case 'xfactor':
      return [term(d.a, x2, true), term(-d.b, x, true)]
    default:
      return [polyExpr(d.a, d.b, d.c), E.num(0)]
  }
}

export const quadIneqSaid = (t: Toolkit, d: QuadData): Said => {
  const [l, r] = sides(d)
  return relSaid(t, [l, d.rel, r])
}

// Generation -----------------------------------------------------------------------------

const sign = (rng: Rng) => (rng.chance(0.5) ? -1 : 1)
const nonZero = (rng: Rng, max: number) => sign(rng) * rng.int(1, max)
const pickRel = (rng: Rng): Rel => rng.pick(['lt', 'le', 'gt', 'ge'] as const)

/** Two integer zeros, not 0, distinct, not symmetric (−3 and 3 hide one-side-only). */
function twoZeros(rng: Rng): [number, number] {
  const p = nonZero(rng, 9)
  let q = nonZero(rng, 9)
  while (q === p || q === -p) q = nonZero(rng, 9)
  return [p, q]
}

const fromZeros = (a: number, p: number, q: number) => ({ a, b: -a * (p + q), c: a * p * q })

/** A below or above sign that gives a between set, for counting items. */
const relInside = (rng: Rng, a: number): Rel =>
  a > 0 ? (rng.chance(0.5) ? 'lt' : 'le') : rng.chance(0.5) ? 'gt' : 'ge'

function generateQuad(level: QuadLevel, rng: Rng): QuadData {
  const rot = rng.int(0, 3)
  const count = rng.chance(0.3)
  switch (level.stage) {
    case 1: {
      const s = count ? rng.int(2, 6) : rng.int(2, 12)
      const rel = count ? relInside(rng, 1) : pickRel(rng)
      return { kind: 'pure', form: count ? 'count' : 'set', a: 1, b: 0, c: -s * s, rel, rot }
    }
    case 2: {
      const [p, q] = twoZeros(rng)
      return { kind: 'factored', form: 'set', ...fromZeros(1, p, q), rel: pickRel(rng), rot }
    }
    case 3: {
      const [p, q] = twoZeros(rng)
      const rel = count ? relInside(rng, 1) : pickRel(rng)
      return { kind: 'normal', form: count ? 'count' : 'set', ...fromZeros(1, p, q), rel, rot }
    }
    case 4: {
      const kind = rng.pick(['neg', 'xfactor', 'half'] as const)
      if (kind === 'neg') {
        const [p, q] = twoZeros(rng)
        const a = -rng.int(1, 2)
        return { kind, form: 'set', ...fromZeros(a, p, q), rel: pickRel(rng), rot }
      }
      if (kind === 'xfactor') {
        // a·x² ⋚ k·x: everything left is a·x² − k·x.
        const a = rng.int(1, 3)
        const k = a === 3 ? 3 * nonZero(rng, 4) : nonZero(rng, 12)
        return { kind, form: 'set', a, b: -k, c: 0, rel: pickRel(rng), rot }
      }
      // (2x − u)(x − q): zeros u/2 and q.
      const u = sign(rng) * (2 * rng.int(0, 4) + 1)
      let q = nonZero(rng, 8)
      if (q === -u / 2 || q === u / 2) q += 1
      if (q === 0) q = 2
      return { kind, form: 'set', a: 2, b: -(u + 2 * q), c: u * q, rel: pickRel(rng), rot }
    }
    case 5: {
      const kind = rng.pick(['touch', 'nozero', 'normal', 'neg'] as const)
      if (kind === 'touch') {
        const z = nonZero(rng, 9)
        return { kind, form: 'set', a: 1, b: -2 * z, c: z * z, rel: pickRel(rng), rot }
      }
      if (kind === 'nozero') {
        const h = rng.int(-4, 4)
        return {
          kind,
          form: 'set',
          a: 1,
          b: 2 * h,
          c: h * h + rng.int(1, 9),
          rel: pickRel(rng),
          rot,
        }
      }
      const [p, q] = twoZeros(rng)
      const a = kind === 'neg' ? -1 : 1
      return { kind, form: 'set', ...fromZeros(a, p, q), rel: pickRel(rng), rot }
    }
    case 6: {
      const h = rng.int(-4, 4)
      const q = rng.pick([2, 3, 5, 7])
      const rel = count || rng.chance(0.2) ? relInside(rng, 1) : pickRel(rng)
      const form = count || rng.chance(0.3) ? 'count' : 'set'
      return {
        kind: 'root',
        form: isBelow(rel) ? form : 'set',
        a: 1,
        b: 2 * h,
        c: h * h - q,
        rel,
        rot,
      }
    }
  }
}

const KINDS: Record<Stage, readonly QuadKind[]> = {
  1: ['pure'],
  2: ['factored'],
  3: ['normal'],
  4: ['neg', 'xfactor', 'half'],
  5: ['touch', 'nozero', 'normal', 'neg'],
  6: ['root'],
}

function checkQuad(d: QuadData, level: QuadLevel): string[] {
  const problems: string[] = []
  if (!KINDS[level.stage].includes(d.kind)) problems.push(`kind ${d.kind} not at this level`)
  const D = disc(d)
  const z = zeros(d)
  const sol = quadSolution(d)
  if (d.form === 'count' && sol.k !== 'in') problems.push('counting needs a between set')
  switch (d.kind) {
    case 'pure': {
      const s = Math.sqrt(-d.c)
      if (d.a !== 1 || d.b !== 0 || !Number.isInteger(s) || s < 2 || s > 12)
        problems.push('x² ⋚ d with d a square 4…144')
      break
    }
    case 'factored':
    case 'normal':
    case 'neg':
    case 'half': {
      if (!z || z.some((b) => b.q)) {
        problems.push('two rational zeros')
        break
      }
      const [lo, hi] = z
      if (R.sign(lo.v) === 0 || R.sign(hi.v) === 0) problems.push('no zero at 0')
      if (R.eq(lo.v, R.neg(hi.v))) problems.push('zeros not symmetric')
      if (d.kind === 'half' && ![lo, hi].some((b) => b.v.d === 2)) problems.push('a half zero')
      if (d.kind !== 'half' && (lo.v.d !== 1 || hi.v.d !== 1)) problems.push('integer zeros')
      if (d.kind === 'neg' ? d.a >= 0 : d.a <= 0) problems.push('sign of a')
      break
    }
    case 'xfactor':
      if (d.c !== 0 || d.b === 0 || d.a <= 0) problems.push('a·x² ⋚ k·x with a > 0')
      if (rat(-d.b, d.a).d > 2) problems.push('zero k/a an integer or a half')
      break
    case 'touch':
      if (D !== 0 || d.a !== 1) problems.push('D = 0')
      break
    case 'nozero':
      if (D >= 0 || d.a !== 1) problems.push('D < 0')
      break
    case 'root':
      if (!z || !z[0].q || ![2, 3, 5, 7].includes(z[0].q))
        problems.push('zeros with √2, √3, √5, √7')
      break
  }
  return problems
}

// Options, answers, bugs -----------------------------------------------------------------

function quadOptions(d: QuadData): SetOption[] {
  const right = quadSolution(d)
  const rot = d.rot
  switch (d.kind) {
    case 'pure': {
      const s = Math.sqrt(-d.c)
      return setOptions(
        right,
        [
          { set: swapped(right), tag: QUAD_TAG.swapped },
          { set: ray(d.rel, bdOf(rat(s))), tag: QUAD_TAG.oneSide },
          { set: ray(d.rel, bdOf(rat(-d.c))) },
          { set: toggled(right) },
        ],
        rot,
      )
    }
    case 'touch': {
      const z = bdOf(vertex(d))
      return setOptions(
        right,
        [
          { set: { k: 'except', r: z } },
          { set: { k: 'only', r: z } },
          { set: { k: 'all' } },
          { set: { k: 'none' } },
        ],
        rot,
      )
    }
    case 'nozero': {
      const v = bdOf(vertex(d))
      const opposite: IneqSet = right.k === 'all' ? { k: 'none' } : { k: 'all' }
      return setOptions(
        right,
        [
          { set: opposite, tag: QUAD_TAG.noZeros },
          { set: { k: 'only', r: v } },
          { set: { k: 'except', r: v } },
        ],
        rot,
      )
    }
    case 'xfactor':
      return setOptions(
        right,
        [
          { set: swapped(right), tag: QUAD_TAG.swapped },
          { set: ray(d.rel, bdOf(rat(-d.b, d.a))), tag: QUAD_TAG.dividedByX },
          { set: toggled(right) },
        ],
        rot,
      )
    default: {
      const neg = negatedZeros(right)
      return setOptions(
        right,
        [
          { set: swapped(right), tag: d.a < 0 ? QUAD_TAG.aNegative : QUAD_TAG.swapped },
          d.kind === 'root' ? undefined : neg && { set: neg },
          d.kind === 'root' ? undefined : neg && { set: swapped(neg) },
          { set: toggled(right) },
          { set: toggled(swapped(right)) },
        ],
        rot,
      )
    }
  }
}

function quadAnswer(d: QuadData) {
  if (d.form === 'count') {
    return { kind: 'number' as const, value: rat(wholeIn(quadSolution(d)).length) }
  }
  const options = quadOptions(d)
  return {
    kind: 'choice' as const,
    count: options.length,
    correct: rightIndex(options, quadSolution(d)),
  }
}

function quadBugs(d: QuadData): BugDef[] {
  if (d.form === 'count') return []
  return optionBugs(quadOptions(d))
}

function renderQuad(d: QuadData, t: Toolkit) {
  const ineq = quadIneqSaid(t, d)
  if (d.form === 'count') {
    return {
      ...t.say('eq.ineq.quadratic.prompt.count', { x, ineq }),
      input: { kind: 'number' as const, keypad: 'digits' as const },
    }
  }
  return {
    ...t.say('eq.ineq.quadratic.prompt.set', { ineq }),
    input: { kind: 'choice' as const, options: quadOptions(d).map((o) => setSaid(t, o.set).text) },
  }
}

// Explaining -----------------------------------------------------------------------------

const zeroOr = (z: Bd) => E.eq(x, bdExpr(z))

function explainQuad(d: QuadData, t: Toolkit): Step[] {
  const steps: Step[] = []
  const D = disc(d)
  // After a < 0 is turned round: the parabola that is read.
  const sa = d.a < 0 ? -1 : 1
  const a = sa * d.a
  const b = sa * d.b
  const c = sa * d.c
  const rel = sa < 0 ? flip(d.rel) : d.rel
  const step = (op: Said, ineq: Said): Step => t.say('eq.ineq.step', { op, ineq })

  if (d.kind === 'xfactor') {
    steps.push(
      step(t.say('eq.ineq.q.op.one-side', { x }), relSaid(t, [polyExpr(a, b, c), rel, E.num(0)])),
    )
    steps.push(
      step(
        t.say('eq.ineq.q.op.factor-x', { x }),
        relSaid(t, [E.mul(x, E.group(polyExpr(0, a, b))), rel, E.num(0)]),
      ),
    )
  }
  if (sa < 0) {
    steps.push(
      step(
        t.say('eq.ineq.q.op.times-minus', { m: -1 }),
        relSaid(t, [polyExpr(a, b, c), rel, E.num(0)]),
      ),
    )
  }
  const z = zeros(d)
  if (D < 0) {
    steps.push(t.say('eq.ineq.q.step.no-zeros', { D }))
    steps.push(t.say('eq.ineq.q.step.up-above'))
  } else if (D === 0) {
    const v = vertex(d)
    steps.push(
      t.say('eq.ineq.q.step.touch', {
        eq: E.eq(polyExpr(a, b, c), E.pow(factorExpr(v), 2)),
        eqz: E.eq(x, valueExpr(v)),
      }),
    )
    steps.push(t.say('eq.ineq.q.step.up-touch'))
  } else if (z) {
    const [lo, hi] = z
    if (d.kind === 'pure') {
      steps.push(
        t.say('eq.ineq.q.step.pure', {
          eq: E.eq(x2, E.num(-d.c)),
          z1: zeroOr(lo),
          z2: zeroOr(hi),
        }),
      )
    } else if (d.kind === 'factored' || d.kind === 'xfactor') {
      steps.push(t.say('eq.ineq.q.step.zeros-product', { z1: zeroOr(lo), z2: zeroOr(hi) }))
    } else {
      steps.push({
        ...t.say('eq.ineq.q.step.zeros', {
          eq: E.eq(polyExpr(a, b, c), E.num(0)),
          z1: zeroOr(lo),
          z2: zeroOr(hi),
        }),
        uses: 'eq.quad.formula',
      })
    }
    steps.push(
      t.say(isBelow(rel) ? 'eq.ineq.q.step.up-between' : 'eq.ineq.q.step.up-outside', { x }),
    )
    steps.push(
      t.say(isStrict(rel) ? 'eq.ineq.q.step.ends-out' : 'eq.ineq.q.step.ends-in', {
        sign: relSign(t, rel),
      }),
    )
  }
  const sol = quadSolution(d)
  steps.push(t.say('eq.ineq.step.result', { set: setSaid(t, sol) }))
  if (d.form === 'count') {
    const whole = wholeIn(sol)
    steps.push(
      t.say('eq.ineq.q.step.count', {
        list: whole.map((v) => t.num(v)).join(', '),
        count: whole.length,
      }),
    )
  }
  return steps
}

function hintsQuad(d: QuadData, t: Toolkit): Said[] {
  const first = t.say('eq.ineq.quadratic.hint.sketch')
  if (d.kind === 'xfactor') return [first, t.say('eq.ineq.quadratic.hint.xfactor', { x })]
  if (d.a < 0) return [first, t.say('eq.ineq.quadratic.hint.negative', { m: -1 })]
  const D = disc(d)
  if (D < 0) return [first, t.say('eq.ineq.quadratic.hint.no-zeros')]
  if (D === 0) return [first, t.say('eq.ineq.quadratic.hint.touch')]
  const [lo, hi] = zeros(d)!
  return [first, t.say('eq.ineq.quadratic.hint.zeros', { z1: bdExpr(lo), z2: bdExpr(hi) })]
}

/** A whole number between the zeros, and whether it solves the inequality. */
function insideTest(d: QuadData): { v: Rational; left: Rational; right: Rational } | undefined {
  const z = zeros(d)
  if (!z) return undefined
  const lo = bdValue(z[0])
  const hi = bdValue(z[1])
  // A whole number strictly between the zeros, else the midpoint (zeros 0 and 1).
  const whole = Math.floor(lo) + 1
  const v =
    whole < hi
      ? rat(Math.floor((lo + hi) / 2) > lo ? Math.floor((lo + hi) / 2) : whole)
      : R.div(R.add(z[0].v, z[1].v), rat(2))
  const sq = R.mul(v, v)
  switch (d.kind) {
    case 'pure':
      return { v, left: sq, right: rat(-d.c) }
    case 'xfactor':
      return { v, left: R.mul(rat(d.a), sq), right: R.mul(rat(-d.b), v) }
    default:
      return {
        v,
        left: R.add(R.add(R.mul(rat(d.a), sq), R.mul(rat(d.b), v)), rat(d.c)),
        right: rat(0),
      }
  }
}

function feedbackQuad(tag: string, d: QuadData, t: Toolkit): Said | undefined {
  switch (tag) {
    case QUAD_TAG.swapped: {
      const test = insideTest(d)
      if (!test) return undefined
      const ok = holds(d.rel, R.sign(R.sub(test.left, test.right)))
      return t.say(
        ok ? 'eq.ineq.quadratic.feedback.swapped-in' : 'eq.ineq.quadratic.feedback.swapped-out',
        {
          eqx: E.eq(x, valueExpr(test.v)),
          stmt: relSaid(t, [valueExpr(test.left), d.rel, valueExpr(test.right)]),
        },
      )
    }
    case QUAD_TAG.oneSide: {
      const s = Math.sqrt(-d.c)
      return t.say('eq.ineq.quadratic.feedback.one-side-only', {
        sq: E.eq(E.pow(E.group(E.num(-s - 1)), 2), E.num((s + 1) * (s + 1))),
        neg: -s,
        pos: s,
      })
    }
    case QUAD_TAG.aNegative:
      return t.say('eq.ineq.quadratic.feedback.a-negative-not-reversed', {
        m: -1,
        before: quadIneqSaid(t, d),
        after: relSaid(t, [polyExpr(-d.a, -d.b, -d.c), flip(d.rel), E.num(0)]),
      })
    case QUAD_TAG.dividedByX:
      return t.say('eq.ineq.quadratic.feedback.divided-by-x', {
        x,
        fact: relSaid(t, [E.mul(x, E.group(polyExpr(0, d.a, d.b))), d.rel, E.num(0)]),
      })
    case QUAD_TAG.noZeros:
      return t.say(
        quadSolution(d).k === 'all'
          ? 'eq.ineq.quadratic.feedback.no-zeros-all'
          : 'eq.ineq.quadratic.feedback.no-zeros-none',
        { poly: polyExpr(d.a, d.b, d.c) },
      )
  }
  return undefined
}

export const quadraticGenerator = defineGenerator<QuadData, QuadLevel>({
  id: 'eq.ineq.quadratic.basic',
  skill: 'eq.ineq.quadratic',
  levels: QUAD_LEVELS,
  generate: (level, rng) => generateQuad(level, rng),
  check: (d, level) => checkQuad(d, level),
  answer: (d) => quadAnswer(d),
  bugs: (d) => quadBugs(d),
  render: (d, t) => renderQuad(d, t),
  explain: (d, t) => explainQuad(d, t),
  hints: (d, t) => hintsQuad(d, t),
  feedback: (tag, d, t) => feedbackQuad(tag, d, t),
})
