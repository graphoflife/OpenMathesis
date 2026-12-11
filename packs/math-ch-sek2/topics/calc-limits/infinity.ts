/**
 * calc.limit.infinity.basic (theory.md sections 3 and 7): behaviour at infinity.
 *
 * L1 k + c·g(x) for a basic function g (1/xⁿ, xⁿ, eˣ, e⁻ˣ, ln x, √x) as a choice of 0, a number,
 * +∞ and −∞; L2 a rational function with a smaller numerator degree (limit 0, as a choice); L3 equal
 * degrees: the ratio of the leading coefficients; L4 the horizontal asymptote y = c (the number c)
 * or the vertical asymptote x = a after cancelling a common factor (the number a); L5 any degrees up
 * to 3: which case, as a choice of 0, a/b, +∞ and −∞.
 */
import {
  E,
  EULER,
  R,
  rat,
  UP,
  type AnswerSpec,
  type Expr,
  type Rational,
  type Rng,
  type UPoly,
} from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Rich,
  type Said,
  type Step,
  type Toolkit,
  numberValue,
  rotate,
} from '@openmathesis/pack-sdk'
import {
  bug,
  equals,
  factor,
  fx,
  infinity,
  lim,
  linExpr,
  nonzero,
  poly,
  rotatedIndex,
  value,
  withValue,
  x,
  type Coeffs,
  type LimitValue,
} from './shared.ts'

export type Basic =
  'inv1' | 'inv2' | 'inv3' | 'pow1' | 'pow2' | 'pow3' | 'exp' | 'expneg' | 'ln' | 'sqrt'
export type Dir = 'inf' | '-inf'

export type CalcLimitInfinityData =
  /** L1: k + c·g(x). */
  | {
      readonly form: 'basic'
      readonly g: Basic
      readonly c: number
      readonly k: number
      readonly to: Dir
    }
  /** L2 (degree num < den, choice), L3 (equal degrees), L5 (any degrees, choice). */
  | {
      readonly form: 'smaller' | 'equal' | 'mixed'
      readonly num: Coeffs
      readonly den: Coeffs
      readonly to: Dir
      readonly rot: number
    }
  /** L4: the horizontal asymptote y = c of num/den (degree num ≤ den). */
  | { readonly form: 'horizontal'; readonly num: Coeffs; readonly den: Coeffs }
  /** L4: k(x − r)(x − s) / ((x − r)(x − a)), s null: k(x − r) / ((x − r)(x − a)). */
  | {
      readonly form: 'vertical'
      readonly k: number
      readonly r: number
      readonly s: number | null
      readonly a: number
    }

type Form = CalcLimitInfinityData['form']
type Rational2 = CalcLimitInfinityData & { form: 'smaller' | 'equal' | 'mixed' | 'horizontal' }

interface InfinityLevel extends LevelDef {
  readonly stage: 1 | 2 | 3 | 4 | 5
}

const LEVELS: readonly InfinityLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Grundfunktionen',
      'Fonctions de base',
      'Funzioni di base',
      'Basic functions',
      'Funcziuns da basa',
    ),
  },
  {
    b: -0.5,
    stage: 2,
    names: localized(
      'Zählergrad kleiner',
      'Degré du numérateur plus petit',
      'Grado del numeratore minore',
      'Smaller numerator degree',
      'Grad dal dumbrader pli pitschen',
    ),
  },
  {
    b: 0.1,
    stage: 3,
    names: localized('Gleicher Grad', 'Même degré', 'Stesso grado', 'Equal degrees', 'Medem grad'),
  },
  {
    b: 0.7,
    stage: 4,
    names: localized('Asymptoten', 'Asymptotes', 'Asintoti', 'Asymptotes', 'Asimptotas'),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized('Welcher Fall?', 'Quel cas ?', 'Quale caso?', 'Which case?', 'Tge cas?'),
  },
]

const FORMS: Record<InfinityLevel['stage'], readonly Form[]> = {
  1: ['basic'],
  2: ['smaller'],
  3: ['equal'],
  4: ['horizontal', 'vertical'],
  5: ['mixed'],
}

export const INFINITY_TAG = {
  leading: 'calc.limit.infinity.degree-leading',
  reciprocal: 'calc.limit.infinity.reciprocal-ratio',
  lower: 'calc.limit.infinity.lower-term',
  smallerOne: 'calc.limit.infinity.degree-smaller-one',
  hole: 'calc.limit.infinity.hole-as-pole',
} as const

const K = 'calc.limit.infinity'

/** A limit: a number, or +∞ / −∞. */
type Lim = { readonly v: Rational } | { readonly inf: 1 | -1 }

// The mathematics ------------------------------------------------------------------------

const deg = (c: Coeffs) => c.length - 1
const lead = (c: Coeffs) => c[0]!
const constant = (c: Coeffs) => c[c.length - 1]!
const sgn = (to: Dir): 1 | -1 => (to === 'inf' ? 1 : -1)

/** The limit of g alone: 0 (tends to 0), 1 (+∞) or −1 (−∞). */
function basicG(g: Basic, to: Dir): 0 | 1 | -1 {
  switch (g) {
    case 'inv1':
    case 'inv2':
    case 'inv3':
      return 0
    case 'pow1':
    case 'pow3':
      return sgn(to)
    case 'pow2':
      return 1
    case 'exp':
      return to === 'inf' ? 1 : 0
    case 'expneg':
      return to === 'inf' ? 0 : 1
    case 'ln':
    case 'sqrt':
      return 1
  }
}

/** The limit of num/den at ±∞. */
function rationalLimit(num: Coeffs, den: Coeffs, to: Dir): Lim {
  const m = deg(num)
  const n = deg(den)
  if (m < n) return { v: rat(0) }
  if (m === n) return { v: rat(lead(num), lead(den)) }
  const s = Math.sign(lead(num) * lead(den)) * ((m - n) % 2 === 1 ? sgn(to) : 1)
  return { inf: s > 0 ? 1 : -1 }
}

function limitOf(d: CalcLimitInfinityData): Lim | undefined {
  switch (d.form) {
    case 'basic': {
      const g = basicG(d.g, d.to)
      return g === 0 ? { v: rat(d.k) } : { inf: g * Math.sign(d.c) > 0 ? 1 : -1 }
    }
    case 'smaller':
    case 'equal':
    case 'mixed':
      return rationalLimit(d.num, d.den, d.to)
    case 'horizontal':
      return rationalLimit(d.num, d.den, 'inf')
    case 'vertical':
      return undefined
  }
}

/** The second finite option of a basic item: the summand k, else the coefficient c. */
const basicOther = (d: CalcLimitInfinityData & { form: 'basic' }) => (d.k !== 0 ? d.k : d.c)

/** Choice options of a basic, smaller or mixed item, in their original order. */
function optionLims(d: CalcLimitInfinityData): Lim[] {
  const second =
    d.form === 'basic'
      ? rat(basicOther(d))
      : d.form === 'smaller' || d.form === 'mixed'
        ? rat(lead(d.num), lead(d.den))
        : rat(1)
  return [{ v: rat(0) }, { v: second }, { inf: 1 }, { inf: -1 }]
}

const sameLim = (a: Lim, b: Lim) =>
  'v' in a ? 'v' in b && R.eq(a.v, b.v) : 'inf' in b && a.inf === b.inf

const isChoice = (d: CalcLimitInfinityData) =>
  d.form === 'basic' || d.form === 'smaller' || d.form === 'mixed'

const rotOf = (d: CalcLimitInfinityData) => (d.form === 'smaller' ? d.rot : 0)

/** The index of the right option, after rotation. */
function correctIndex(d: CalcLimitInfinityData): number {
  const l = limitOf(d)!
  const i = optionLims(d).findIndex((o) => sameLim(o, l))
  return rotatedIndex(i, 4, rotOf(d))
}

// Generating -----------------------------------------------------------------------------

/** A polynomial of the given degree: leading coefficient `head`, the rest in −9…9, some 0. */
function randomPoly(rng: Rng, degree: number, head: number): number[] {
  const out = [head]
  for (let i = 0; i < degree; i++) out.push(rng.chance(0.3) ? 0 : rng.int(-9, 9))
  return out
}

const dir = (rng: Rng, minus = 0.3): Dir => (rng.chance(minus) ? '-inf' : 'inf')

function basic(rng: Rng): CalcLimitInfinityData {
  const g = rng.pick([
    'inv1',
    'inv2',
    'inv3',
    'inv1',
    'pow1',
    'pow2',
    'pow3',
    'exp',
    'expneg',
    'ln',
    'sqrt',
  ] as const)
  const to = g === 'ln' || g === 'sqrt' ? 'inf' : dir(rng, 0.4)
  const c = rng.chance(0.4) ? 1 : nonzero(rng, 5)
  const k = rng.chance(0.5) ? 0 : nonzero(rng, 5)
  return { form: 'basic', g, c, k, to }
}

function smaller(rng: Rng): CalcLimitInfinityData {
  const n = rng.pick([1, 2, 2, 3])
  const m = rng.int(0, n - 1)
  return {
    form: 'smaller',
    num: randomPoly(rng, m, nonzero(rng, 9)),
    den: randomPoly(rng, n, nonzero(rng, 6)),
    to: dir(rng),
    rot: rng.int(0, 3),
  }
}

function equal(rng: Rng): CalcLimitInfinityData {
  const n = rng.pick([1, 1, 2, 2, 3])
  const b = nonzero(rng, 6)
  const a = rng.chance(0.4) ? b * nonzero(rng, 4) : nonzero(rng, 9)
  return {
    form: 'equal',
    num: randomPoly(rng, n, a),
    den: randomPoly(rng, n, b),
    to: dir(rng),
    rot: 0,
  }
}

function asymptote(rng: Rng): CalcLimitInfinityData {
  if (rng.chance(0.5)) {
    const n = rng.pick([1, 1, 2])
    const b = nonzero(rng, 4)
    if (rng.chance(0.25)) {
      return {
        form: 'horizontal',
        num: randomPoly(rng, n - 1, nonzero(rng, 9)),
        den: randomPoly(rng, n, b),
      }
    }
    return {
      form: 'horizontal',
      num: randomPoly(rng, n, b * nonzero(rng, 5)),
      den: randomPoly(rng, n, b),
    }
  }
  const a = rng.int(-6, 6)
  let r = rng.int(-6, 6)
  if (r === a) r = a > 0 ? a - 3 : a + 3
  let s: number | null = rng.chance(0.6) ? rng.int(-6, 6) : null
  if (s === a || s === r) s = null
  return { form: 'vertical', k: rng.pick([1, 1, 2, 3, -1, -2]), r, s, a }
}

function mixed(rng: Rng): CalcLimitInfinityData {
  const n = rng.int(1, 3)
  const m = rng.int(Math.max(0, n - 2), Math.min(3, n + 2))
  return {
    form: 'mixed',
    num: randomPoly(rng, m, nonzero(rng, 9)),
    den: randomPoly(rng, n, nonzero(rng, 6)),
    to: dir(rng),
    rot: 0,
  }
}

function candidate(stage: InfinityLevel['stage'], rng: Rng): CalcLimitInfinityData {
  switch (stage) {
    case 1:
      return basic(rng)
    case 2:
      return smaller(rng)
    case 3:
      return equal(rng)
    case 4:
      return asymptote(rng)
    case 5:
      return mixed(rng)
  }
}

function fits(d: CalcLimitInfinityData, level: InfinityLevel): string[] {
  const p: string[] = []
  if (!FORMS[level.stage].includes(d.form)) p.push(`form ${d.form} not in the level`)
  if (d.form === 'vertical') {
    if (d.r === d.a || d.s === d.a || d.s === d.r) p.push('one common factor only')
    return p
  }
  if (d.form === 'basic') {
    if ((d.g === 'ln' || d.g === 'sqrt') && d.to !== 'inf') p.push('ln and √ only for x → ∞')
    if (d.c === 0) p.push('c ≠ 0')
    return p
  }
  const m = deg(d.num)
  const n = deg(d.den)
  if (lead(d.num) === 0 || lead(d.den) === 0) p.push('nonzero leading coefficients')
  if (n < 1 || n > 3 || m > 3) p.push('degrees up to 3')
  if (d.den.every((c, i) => i === 0 || c === 0)) p.push('a denominator with two terms at least')
  switch (d.form) {
    case 'smaller':
      if (m >= n) p.push('numerator degree smaller')
      break
    case 'equal': {
      const v = rat(lead(d.num), lead(d.den))
      if (m !== n) p.push('equal degrees')
      if (R.sign(v) < 0 && !R.isInteger(v)) p.push('no negative fraction')
      if (v.d > 6) p.push('a short fraction')
      break
    }
    case 'horizontal': {
      const l = limitOf(d)
      if (m > n) p.push('a horizontal asymptote')
      if (!l || !('v' in l) || !R.isInteger(l.v)) p.push('an integer c')
      break
    }
    case 'mixed':
      if (Math.abs(m - n) > 2) p.push('degrees at most 2 apart')
      break
  }
  return p
}

// Writing --------------------------------------------------------------------------------

/** k + c·g(x). */
function basicBody(d: CalcLimitInfinityData & { form: 'basic' }): Expr {
  const g = gOf(d.g)
  const abs = Math.abs(d.c)
  let cg: Expr
  if (d.g.startsWith('inv')) {
    const n = Number(d.g.slice(3))
    cg = E.frac(abs, UP.xPow(n))
  } else cg = abs === 1 ? g : E.mul(E.num(abs), g)
  if (d.c < 0) cg = E.neg(cg)
  return d.k === 0 ? cg : E.add(E.num(d.k), cg)
}

function gOf(g: Basic): Expr {
  switch (g) {
    case 'inv1':
      return E.frac(1, x)
    case 'inv2':
      return E.frac(1, E.pow(x, 2))
    case 'inv3':
      return E.frac(1, E.pow(x, 3))
    case 'pow1':
      return x
    case 'pow2':
      return E.pow(x, 2)
    case 'pow3':
      return E.pow(x, 3)
    case 'exp':
      return E.pow(EULER, x)
    case 'expneg':
      return E.pow(EULER, E.neg(x))
    case 'ln':
      return E.fn('ln', x)
    case 'sqrt':
      return E.fn('sqrt', x)
  }
}

/** k(x − r)(x − s) or k(x − r). */
const vertNum = (d: CalcLimitInfinityData & { form: 'vertical' }): UPoly =>
  UP.fromRoots(d.k, d.s === null ? [d.r] : [d.r, d.s])
/** (x − r)(x − a). */
const vertDen = (d: CalcLimitInfinityData & { form: 'vertical' }): UPoly =>
  UP.fromRoots(1, [d.r, d.a])

function body(d: CalcLimitInfinityData): Expr {
  switch (d.form) {
    case 'basic':
      return basicBody(d)
    case 'vertical':
      return E.frac(UP.toExpr(vertNum(d)), UP.toExpr(vertDen(d)))
    default:
      return E.frac(poly(d.num), poly(d.den))
  }
}

const toOf = (d: CalcLimitInfinityData): Dir =>
  d.form === 'horizontal' || d.form === 'vertical' ? 'inf' : d.to

const limitExpr = (d: CalcLimitInfinityData): Expr => lim(body(d), toOf(d))

const limValue = (l: Lim): LimitValue => ('v' in l ? E.fractionExpr(l.v) : infinity(l.inf))

const limRich = (t: Toolkit, l: Lim): Rich => withValue(t, limValue(l)).text

/** a·xᵐ as a term. */
const leadTerm = (c: Coeffs): Expr => E.term(lead(c), deg(c) === 0 ? undefined : UP.xPow(deg(c)))!

function prompt(d: CalcLimitInfinityData, t: Toolkit): Said {
  switch (d.form) {
    case 'horizontal':
      return t.say(`${K}.prompt.horizontal`, { f: E.eq(fx, body(d)) })
    case 'vertical':
      return t.say(`${K}.prompt.vertical`, { f: E.eq(fx, body(d)) })
    default:
      return t.say(`${K}.prompt.limit`, { lim: limitExpr(d) })
  }
}

function rationalSteps(t: Toolkit, d: Rational2): Step[] {
  const m = deg(d.num)
  const n = deg(d.den)
  const to = d.form === 'horizontal' ? 'inf' : d.to
  const l = rationalLimit(d.num, d.den, to)
  const ratio = E.frac(leadTerm(d.num), leadTerm(d.den))
  const steps: Step[] = [t.say(`${K}.step.degrees`, { m, n })]
  if (m < n) {
    steps.push(t.say(`${K}.step.smaller`, { xn: UP.xPow(n), b: lead(d.den) }))
  } else if (m === n) {
    steps.push(
      t.say(`${K}.step.equal`, { eq: E.eq(ratio, E.fractionExpr(rat(lead(d.num), lead(d.den)))) }),
    )
  } else {
    const k = rat(lead(d.num), lead(d.den))
    const rest = E.term(k, UP.xPow(m - n))!
    steps.push(
      t.say(`${K}.step.larger`, {
        eq: E.eq(ratio, rest),
        to: to === 'inf' ? 'plus' : 'minus',
      }),
    )
  }
  steps.push(t.say(`${K}.step.result`, { eq: equals(t, lim(body(d), to), limValue(l)) }))
  if (d.form === 'horizontal' && 'v' in l)
    steps.push(t.say(`${K}.step.horizontal`, { eq: E.eq(E.v('y'), E.fractionExpr(l.v)) }))
  return steps
}

function explain(d: CalcLimitInfinityData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'basic': {
      const gl = basicG(d.g, d.to)
      const l = limitOf(d)!
      const gLim = gl === 0 ? E.num(0) : infinity(gl)
      return [
        t.say(`${K}.step.basic`, { eq: equals(t, lim(gOf(d.g), d.to), gLim) }),
        t.say(`${K}.step.basic-${gl === 0 ? 'zero' : 'inf'}`, {
          k: d.k,
          c: d.c,
          sign: d.c === 1 ? 'one' : d.c > 0 ? 'pos' : 'neg',
        }),
        t.say(`${K}.step.result`, { eq: equals(t, limitExpr(d), limValue(l)) }),
      ]
    }
    case 'vertical': {
      const numF =
        d.s === null
          ? d.k === 1
            ? linExpr(d.r)
            : E.term(d.k, factor(d.r))!
          : E.term(d.k, E.mul(factor(d.r), factor(d.s)))!
      const rest =
        d.s === null
          ? E.frac(d.k, linExpr(d.a))
          : E.frac(d.k === 1 ? linExpr(d.s) : E.term(d.k, factor(d.s))!, linExpr(d.a))
      return [
        t.say(`${K}.step.vertical-factor`, {
          f: E.eq(fx, E.frac(numF, E.mul(factor(d.r), factor(d.a)))),
        }),
        t.say(`${K}.step.vertical-hole`, { f: factor(d.r), r: d.r, rest: E.eq(fx, rest) }),
        t.say(`${K}.step.vertical-pole`, { a: d.a, eq: E.eq(x, E.num(d.a)) }),
      ]
    }
    default:
      return rationalSteps(t, d)
  }
}

function hints(d: CalcLimitInfinityData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'basic':
      return [
        t.say(`${K}.hint.basic`, { g: gOf(d.g), to: d.to === 'inf' ? 'plus' : 'minus' }),
        t.say(`${K}.hint.basic-parts`),
      ]
    case 'vertical':
      return [t.say(`${K}.hint.vertical`), t.say(`${K}.hint.vertical-cancel`)]
    case 'horizontal':
      return [
        t.say(`${K}.hint.horizontal`),
        t.say(`${K}.hint.leading`, { q: E.frac(leadTerm(d.num), leadTerm(d.den)) }),
      ]
    default:
      return [
        t.say(`${K}.hint.degrees`),
        t.say(`${K}.hint.leading`, { q: E.frac(leadTerm(d.num), leadTerm(d.den)) }),
      ]
  }
}

/** A number bug for a number input: only values a student can type (whole or short decimals). */
function numberBug(tag: string, v: Rational | undefined): BugDef | undefined {
  if (v === undefined || R.decimalPlaces(v) === undefined) return undefined
  return { tag, answer: { kind: 'number', value: v } }
}

/** The bugs of equal degrees: a − b, b/a, c₁/c₂. */
function equalBugs(
  d: { num: Coeffs; den: Coeffs },
  make: (tag: string, v: Rational | undefined) => BugDef | undefined,
): (BugDef | undefined)[] {
  const a = lead(d.num)
  const b = lead(d.den)
  const c1 = constant(d.num)
  const c2 = constant(d.den)
  return [
    make(INFINITY_TAG.leading, rat(a - b)),
    make(INFINITY_TAG.reciprocal, rat(b, a)),
    c2 === 0 || deg(d.num) === 0 ? undefined : make(INFINITY_TAG.lower, rat(c1, c2)),
  ]
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], CalcLimitInfinityData>> = {
  1: { form: 'basic', g: 'inv2', c: 5, k: -1, to: '-inf' },
  2: { form: 'smaller', num: [8, 8, -9], den: [-5, 6, -5, -3], to: 'inf', rot: 2 },
  3: { form: 'equal', num: [6, 0, 0, 0], den: [-3, 2, 0, 9], to: '-inf', rot: 0 },
  4: { form: 'vertical', k: 1, r: 0, s: null, a: -2 },
  5: { form: 'mixed', num: [-6, 7], den: [-1, 7, 0, 9], to: '-inf', rot: 0 },
}

export const calcLimitInfinityGenerator = defineGenerator<CalcLimitInfinityData, InfinityLevel>({
  id: 'calc.limit.infinity.basic',
  skill: 'calc.limit.infinity',
  levels: LEVELS,
  candidate: (level, rng) => candidate(level.stage, rng),
  fallback: (level) => FALLBACK[level.stage],
  attempts: 300,
  check: (d, level) => fits(d, level),
  answer(d): AnswerSpec {
    if (isChoice(d)) return { kind: 'choice', count: 4, correct: correctIndex(d) }
    if (d.form === 'vertical') return { kind: 'number', value: rat(d.a) }
    const l = limitOf(d)!
    const v = 'v' in l ? l.v : rat(0)
    return R.isInteger(v)
      ? { kind: 'number', value: v }
      : { kind: 'fraction', value: v, mixed: 'allow' }
  },
  bugs(d): BugDef[] {
    switch (d.form) {
      case 'basic':
      case 'mixed':
      case 'smaller': {
        if (d.form === 'basic' || deg(d.num) >= deg(d.den)) return []
        const i = rotatedIndex(1, 4, rotOf(d))
        return i === correctIndex(d)
          ? []
          : [{ tag: INFINITY_TAG.smallerOne, answer: { kind: 'choice', index: i } }]
      }
      case 'equal': {
        const l = limitOf(d)!
        return distinctBugs(value('v' in l ? l.v : rat(0)), equalBugs(d, bug))
      }
      case 'horizontal': {
        const l = limitOf(d)!
        const v = 'v' in l ? l.v : rat(0)
        const list =
          deg(d.num) === deg(d.den)
            ? equalBugs(d, numberBug)
            : [numberBug(INFINITY_TAG.smallerOne, rat(lead(d.num), lead(d.den)))]
        return distinctBugs({ kind: 'number', value: v }, list)
      }
      case 'vertical':
        return distinctBugs(numberValue(d.a), [
          { tag: INFINITY_TAG.hole, answer: numberValue(d.r) },
        ])
    }
  },
  render(d, t): Prompt {
    if (isChoice(d)) {
      return {
        ...prompt(d, t),
        input: {
          kind: 'choice',
          options: rotate(optionLims(d), rotOf(d)).map((o) => limRich(t, o)),
        },
      }
    }
    if (d.form === 'vertical' || d.form === 'horizontal') {
      return {
        ...prompt(d, t),
        input: {
          kind: 'number',
          keypad: 'signed',
          before: `${t.math(E.v(d.form === 'vertical' ? 'x' : 'y'))} =`,
        },
      }
    }
    const l = limitOf(d)!
    const v = 'v' in l ? l.v : rat(0)
    const before = `${t.math(limitExpr(d))} =`
    return {
      ...prompt(d, t),
      input: R.isInteger(v)
        ? { kind: 'number', keypad: 'signed', before }
        : { kind: 'fraction', before },
    }
  },
  explain,
  hints,
  feedback(tag, d, t) {
    const nd = d.form === 'basic' || d.form === 'vertical' ? undefined : d
    switch (tag) {
      case INFINITY_TAG.leading:
        return nd
          ? t.say(`${K}.feedback.degree-leading`, { a: lead(nd.num), b: lead(nd.den) })
          : undefined
      case INFINITY_TAG.reciprocal:
        return nd
          ? t.say(`${K}.feedback.reciprocal-ratio`, {
              eq: E.eq(
                E.frac(leadTerm(nd.num), leadTerm(nd.den)),
                E.fractionExpr(rat(lead(nd.num), lead(nd.den))),
              ),
            })
          : undefined
      case INFINITY_TAG.lower:
        return t.say(`${K}.feedback.lower-term`)
      case INFINITY_TAG.smallerOne:
        return t.say(`${K}.feedback.degree-smaller-one`)
      case INFINITY_TAG.hole:
        return d.form === 'vertical'
          ? t.say(`${K}.feedback.hole-as-pole`, { r: d.r, f: factor(d.r) })
          : undefined
      default:
        return undefined
    }
  },
})
