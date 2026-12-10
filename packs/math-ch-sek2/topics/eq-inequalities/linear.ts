/**
 * Linear inequalities (theory.md, skill eq.ineq.linear). Way A of section 8:
 * solve like an equation, with one extra rule; the sign turns round when both
 * sides are divided by a negative number. Every solution ends with a check
 * (Probe) with one number of the solution set.
 *
 * Levels (section 7): 1 is x = n a solution (yes/no) or a one-step inequality
 * with a positive factor; 2 divides by a negative number; 3 has x on both
 * sides; 4 brackets and fractions (boundaries integers or halves); 5 the
 * largest or smallest whole number and word problems (marks, ski pass,
 * heaters); 6 "all x" or "no x". Answers are set choices (no set or interval
 * answer exists), yes/no, or a whole number.
 */
import {
  E,
  R,
  rat,
  toRappen,
  type Equation,
  type Expr,
  type Rational,
  type Rng,
} from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  bdOf,
  flip,
  holds,
  isBelow,
  isStrict,
  optionBugs,
  ray,
  relSaid,
  relSign,
  rightIndex,
  setOptions,
  setSaid,
  toggle,
  valueExpr,
  x,
  type IneqSet,
  type Rel,
  type SetOption,
} from './sets.ts'

type Stage = 1 | 2 | 3 | 4 | 5 | 6

interface LinearLevel extends LevelDef {
  readonly stage: Stage
}

const LINEAR_LEVELS: readonly LinearLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Zahlen testen, ein Schritt',
      'Tester des nombres, une étape',
      'Provare numeri, un passo',
      'Testing numbers, one step',
      'Testar dumbers, in pass',
    ),
  },
  {
    b: -0.6,
    stage: 2,
    names: localized(
      'Durch eine negative Zahl dividieren',
      'Diviser par un nombre négatif',
      'Dividere per un numero negativo',
      'Dividing by a negative number',
      'Divider tras in dumber negativ',
    ),
  },
  {
    b: 0,
    stage: 3,
    names: localized(
      'x auf beiden Seiten',
      'x des deux côtés',
      'x in entrambi i membri',
      'x on both sides',
      'x sin omaduas varts',
    ),
  },
  {
    b: 0.5,
    stage: 4,
    names: localized(
      'Klammern und Brüche',
      'Parenthèses et fractions',
      'Parentesi e frazioni',
      'Brackets and fractions',
      'Parantesas e fracziuns',
    ),
  },
  {
    b: 1,
    stage: 5,
    names: localized(
      'Ganze Zahlen und Sachaufgaben',
      'Nombres entiers et problèmes',
      'Numeri interi e problemi',
      'Whole numbers and word problems',
      'Dumbers entirs e problems',
    ),
  },
  {
    b: 1.3,
    stage: 6,
    names: localized(
      'Alle x oder kein x',
      'Tous les x ou aucun x',
      'Tutti gli x o nessun x',
      'All x or no x',
      'Tut ils x u nagin x',
    ),
  },
]

export const LINEAR_TAG = {
  signNotReversed: 'eq.ineq.linear.sign-not-reversed',
  reversedForNegative: 'eq.ineq.linear.reversed-for-negative-number',
  strictness: 'eq.ineq.linear.strictness-changed',
  moved: 'eq.ineq.linear.moved-without-sign',
  boundaryAsInteger: 'eq.ineq.linear.boundary-as-integer',
} as const

// Data -----------------------------------------------------------------------------------

/** c·x; a number c; k(x + m); (p·x + m)/d. */
export type Part =
  | { readonly t: 'x'; readonly c: number }
  | { readonly t: 'n'; readonly c: number }
  | { readonly t: 'b'; readonly k: number; readonly m: number }
  | { readonly t: 'f'; readonly p: number; readonly m: number; readonly d: number }

/** Word problems of section 7 and 11. Marks are halves (3.5). */
export type WordData =
  | { readonly ctx: 'marks'; readonly marks: readonly number[] }
  | { readonly ctx: 'ski'; readonly pass: number; readonly day: number }
  | { readonly ctx: 'heater'; readonly watt: number; readonly amp: number }

export type LinearForm = 'set' | 'test' | 'largest' | 'smallest' | 'word'

export interface LinearData {
  readonly form: LinearForm
  readonly l: readonly Part[]
  readonly r: readonly Part[]
  readonly rel: Rel
  /** 'test': the number to try. */
  readonly test?: number
  /** 'set': turns the options. */
  readonly rot?: number
  readonly word?: WordData
}

const xP = (c: number): Part => ({ t: 'x', c })
const nP = (c: number): Part => ({ t: 'n', c })
const bP = (k: number, m: number): Part => ({ t: 'b', k, m })
const fP = (p: number, m: number, d: number): Part => ({ t: 'f', p, m, d })

// Algebra --------------------------------------------------------------------------------

/** a·x + b. */
interface Lin {
  readonly a: Rational
  readonly b: Rational
}

function partLin(p: Part): Lin {
  switch (p.t) {
    case 'x':
      return { a: rat(p.c), b: rat(0) }
    case 'n':
      return { a: rat(0), b: rat(p.c) }
    case 'b':
      return { a: rat(p.k), b: rat(p.k * p.m) }
    case 'f':
      return { a: rat(p.p, p.d), b: rat(p.m, p.d) }
  }
}

function sideLin(parts: readonly Part[]): Lin {
  return parts.map(partLin).reduce((s, p) => ({ a: R.add(s.a, p.a), b: R.add(s.b, p.b) }), {
    a: rat(0),
    b: rat(0),
  })
}

const linAt = (l: Lin, v: number): Rational => R.add(R.mul(l.a, rat(v)), l.b)

/** k·x ⋚ m after collecting: k = left x − right x, m = right number − left number. */
function collected(d: LinearData): { k: Rational; m: Rational } {
  const l = sideLin(d.l)
  const r = sideLin(d.r)
  return { k: R.sub(l.a, r.a), m: R.sub(r.b, l.b) }
}

/** k·x ⋚ m with the fractions cleared (both sides times the common denominator). */
function integerCollected(d: LinearData): { k: Rational; m: Rational } {
  const L = [...d.l, ...d.r].reduce(
    (acc, p) => (p.t === 'f' ? (acc * p.d) / gcdOf(acc, p.d) : acc),
    1,
  )
  const { k, m } = collected(d)
  return { k: R.mul(k, rat(L)), m: R.mul(m, rat(L)) }
}

export function linearSolution(d: LinearData): IneqSet {
  const { k, m } = collected(d)
  if (R.sign(k) === 0) return holds(d.rel, -R.sign(m)) ? { k: 'all' } : { k: 'none' }
  const rel = R.sign(k) < 0 ? flip(d.rel) : d.rel
  return ray(rel, bdOf(R.div(m, k)))
}

/** The boundary of a ray solution. */
function boundary(d: LinearData): Rational {
  const { k, m } = collected(d)
  return R.sign(k) === 0 ? rat(0) : R.div(m, k)
}

const inSet = (d: LinearData, v: number): boolean => {
  const { k, m } = collected(d)
  return holds(d.rel, R.sign(R.sub(R.mul(k, rat(v)), m)))
}

/** Largest (below) or smallest (above) whole number of a ray. */
function extremeWhole(rel: Rel, r: Rational): number {
  const fl = R.floor(r)
  const int = R.isInteger(r)
  switch (rel) {
    case 'lt':
      return int ? fl - 1 : fl
    case 'le':
      return fl
    case 'gt':
      return fl + 1
    case 'ge':
      return int ? fl : fl + 1
  }
}

// Writing --------------------------------------------------------------------------------

const valueFactor = (v: number): Expr => (v < 0 ? E.group(E.num(v)) : E.num(v))

/** c times base, as the first summand or after a plus/minus. */
function term(c: number, base: Expr, first: boolean): Expr {
  const abs = Math.abs(c)
  const positive = abs === 1 ? base : E.mul(E.num(abs), base)
  if (c > 0) return positive
  if (!first) return E.neg(positive)
  return abs === 1 ? E.neg(base) : E.mul(E.num(c), base)
}

function partExpr(p: Part, first: boolean, at?: number): Expr {
  const base = at === undefined ? x : valueFactor(at)
  switch (p.t) {
    case 'x':
      return term(p.c, base, first)
    case 'n':
      return E.num(p.c)
    case 'b': {
      const inner = E.group(E.add(base, E.num(p.m)))
      if (p.k === 1) return inner
      if (p.k === -1) return E.neg(inner)
      if (p.k > 0 || first) return E.mul(E.num(p.k), inner)
      return E.neg(E.mul(E.num(-p.k), inner))
    }
    case 'f': {
      const top = term(p.p, base, true)
      return E.frac(p.m === 0 ? top : E.add(top, E.num(p.m)), E.num(p.d))
    }
  }
}

export function sideExpr(parts: readonly Part[], at?: number): Expr {
  if (parts.length === 0) return E.num(0)
  const terms = parts.map((p, i) => partExpr(p, i === 0, at))
  return terms.length === 1 ? terms[0]! : E.add(...terms)
}

/** A·x + B with integer (or rational) coefficients, 0 when both vanish. */
function linExpr(a: Rational, b: Rational): Expr {
  const terms: Expr[] = []
  if (R.sign(a) !== 0) {
    terms.push(R.isInteger(a) ? term(a.n, x, true) : E.mul(valueExpr(a), x))
  }
  if (R.sign(b) !== 0 || terms.length === 0) terms.push(valueExpr(b))
  return terms.length === 1 ? terms[0]! : E.add(...terms)
}

export const ineqSaid = (t: Toolkit, d: LinearData): Said =>
  relSaid(t, [sideExpr(d.l), d.rel, sideExpr(d.r)])

// Generation -----------------------------------------------------------------------------

const sign = (rng: Rng) => (rng.chance(0.5) ? -1 : 1)
const nonZero = (rng: Rng, max: number) => sign(rng) * rng.int(1, max)
const pickRel = (rng: Rng): Rel => rng.pick(['lt', 'le', 'gt', 'ge'] as const)

/** Stage 1: x + a ⋚ c or a·x ⋚ c with a > 0, boundary −20…20 (not 0). */
function oneStep(rng: Rng): Pick<LinearData, 'l' | 'r' | 'rel'> {
  const r = nonZero(rng, 20)
  const rel = pickRel(rng)
  if (rng.chance(0.4)) {
    const a = nonZero(rng, 15)
    return { l: [xP(1), nP(a)], r: [nP(r + a)], rel }
  }
  const a = rng.int(2, 9)
  return { l: [xP(a)], r: [nP(a * r)], rel }
}

/** Stage 2: a negative coefficient (or a positive one and a negative right side). */
function negative(rng: Rng): Pick<LinearData, 'l' | 'r' | 'rel'> {
  const r = nonZero(rng, 10)
  const rel = pickRel(rng)
  if (rng.chance(0.25)) {
    // 3x + 4 > −8: positive factor, negative number on the right.
    const a = rng.int(2, 9)
    const b = rng.chance(0.5) ? 0 : nonZero(rng, 12)
    const rNeg = -rng.int(1, 10)
    return { l: b === 0 ? [xP(a)] : [xP(a), nP(b)], r: [nP(a * rNeg + b)], rel }
  }
  const a = -rng.int(2, 9)
  const b = rng.chance(0.3) ? 0 : nonZero(rng, 15)
  const left = b === 0 ? [xP(a)] : rng.chance(0.5) ? [nP(b), xP(a)] : [xP(a), nP(b)]
  return { l: left, r: [nP(a * r + b)], rel }
}

/** Stage 3: a·x + b ⋚ c·x + d, boundary −10…10 (not 0). */
function bothSides(rng: Rng): Pick<LinearData, 'l' | 'r' | 'rel'> {
  const r = nonZero(rng, 10)
  const k = nonZero(rng, 6) || 2
  const c = nonZero(rng, 7)
  const a = c + (Math.abs(k) === 1 ? 2 * k : k)
  const b = nonZero(rng, 15)
  const dd = (a - c) * r + b
  const left = rng.chance(0.3) ? [nP(b), xP(a)] : [xP(a), nP(b)]
  if (a === 0 || dd === 0)
    return { l: [xP(5), nP(-2)], r: [xP(2), nP(3 * r - 2)], rel: pickRel(rng) }
  return { l: left, r: [xP(c), nP(dd)], rel: pickRel(rng) }
}

/** Stage 4: brackets or fractions; boundary an integer or a half. */
function bracketsFractions(rng: Rng): Pick<LinearData, 'l' | 'r' | 'rel'> {
  const rel = pickRel(rng)
  for (let i = 0; i < 300; i++) {
    let l: Part[]
    let r: Part[]
    if (rng.chance(0.5)) {
      // 2(x − 3) > 5x + 3 or 10 − 3(x + 2) ≤ x + 4
      const k = nonZero(rng, 5)
      if (Math.abs(k) === 1) continue
      l = rng.chance(0.4) ? [nP(rng.int(2, 20)), bP(k, nonZero(rng, 9))] : [bP(k, nonZero(rng, 9))]
      r = [xP(nonZero(rng, 6)), nP(nonZero(rng, 20))]
    } else {
      // x/2 − 1 ≤ (x + 4)/3 or (x + 1)/4 > (2x − 3)/3
      const p = rng.int(2, 6)
      let q = rng.int(2, 6)
      if (q === p) q = p === 6 ? 5 : p + 1
      l = rng.chance(0.5)
        ? [fP(1, 0, p), nP(nonZero(rng, 6))]
        : [fP(rng.int(1, 2), nonZero(rng, 9), p)]
      r = [fP(rng.int(1, 3), nonZero(rng, 9), q)]
    }
    // No fraction that cancels down, such as (2x − 2)/2.
    if ([...l, ...r].some((p) => p.t === 'f' && gcdOf(gcdOf(p.p, p.m), p.d) !== 1)) continue
    const data = { form: 'set' as const, l, r, rel }
    const { k } = collected(data)
    if (R.sign(k) === 0) continue
    const b = boundary(data)
    if (R.sign(b) === 0 || ![1, 2].includes(b.d) || Math.abs(R.toNumber(b)) > 20) continue
    return { l, r, rel }
  }
  return { l: [fP(1, 0, 2), nP(-1)], r: [fP(1, 4, 3)], rel: 'le' }
}

/** Stage 5 (whole numbers): x on both sides, boundary a fraction or an integer. */
function wholeNumber(rng: Rng): Pick<LinearData, 'l' | 'r' | 'rel'> {
  for (let i = 0; i < 300; i++) {
    const a = nonZero(rng, 9)
    const c = rng.chance(0.5) ? 0 : nonZero(rng, 5)
    if (a === c) continue
    const b = nonZero(rng, 20)
    const dd = nonZero(rng, 30)
    const data = {
      form: 'set' as const,
      l: [xP(a), nP(b)],
      r: c === 0 ? [nP(dd)] : [xP(c), nP(dd)],
      rel: pickRel(rng),
    }
    const r = boundary(data)
    if (R.sign(r) === 0 || Math.abs(R.toNumber(r)) > 15) continue
    return data
  }
  return { l: [nP(3), xP(-2)], r: [nP(-7)], rel: 'gt' }
}

const MARKS = [3, 3.5, 4, 4.5, 5, 5.5]

function wordProblem(rng: Rng): WordData {
  const ctx = rng.pick(['marks', 'ski', 'heater'] as const)
  if (ctx === 'marks') {
    for (let i = 0; i < 100; i++) {
      const count = rng.int(2, 3)
      const marks = Array.from({ length: count }, () => rng.pick(MARKS))
      const need = 4 * (count + 1) - marks.reduce((s, m) => s + m, 0)
      if (need >= 3.5 && need <= 6) return { ctx, marks }
    }
    return { ctx, marks: [3.5, 4, 3.5] }
  }
  if (ctx === 'ski') {
    return {
      ctx,
      pass: rng.pick([360, 420, 480, 540, 600, 650, 720]),
      day: rng.pick([45, 52, 58, 62, 65, 69, 72, 79]),
    }
  }
  return {
    ctx,
    watt: rng.pick([400, 600, 700, 750, 800, 900, 1200, 1500]),
    amp: rng.pick([10, 13, 16]),
  }
}

/** Stage 6: the x-terms cancel: 2(x + 1) > 2x + 5. */
function special(rng: Rng): Pick<LinearData, 'l' | 'r' | 'rel'> {
  const k = rng.int(2, 6)
  const m = nonZero(rng, 9)
  const extra = rng.chance(0.5) ? 0 : nonZero(rng, 4)
  const rel = pickRel(rng)
  let dd = k * m + nonZero(rng, 8)
  if (rng.chance(0.5) && dd === k * m) dd += 1
  const l = extra === 0 ? [bP(k, m)] : [bP(k, m), xP(extra)]
  const coef = k + extra
  const r = coef === 0 ? [nP(dd)] : [xP(coef), nP(dd)]
  return { l, r, rel }
}

function generateLinear(level: LinearLevel, rng: Rng): LinearData {
  const rot = rng.int(0, 3)
  switch (level.stage) {
    case 1: {
      if (rng.chance(0.4)) {
        // 3x − 5 < 7: is n a solution?
        const a = rng.int(2, 5)
        const r = nonZero(rng, 10)
        const b = nonZero(rng, 12)
        const rel = pickRel(rng)
        const test = rng.chance(0.35) ? r : r + nonZero(rng, 3)
        return { form: 'test', l: [xP(a), nP(b)], r: [nP(a * r + b)], rel, test }
      }
      return { form: 'set', ...oneStep(rng), rot }
    }
    case 2:
      return { form: 'set', ...negative(rng), rot }
    case 3:
      return { form: 'set', ...bothSides(rng), rot }
    case 4:
      return { form: 'set', ...bracketsFractions(rng), rot }
    case 5: {
      if (rng.chance(0.5)) return { form: 'word', l: [], r: [], rel: 'ge', word: wordProblem(rng) }
      const base = wholeNumber(rng)
      const sol = linearSolution({ form: 'set', ...base })
      const below = sol.k === 'ray' && isBelow(sol.rel)
      return { l: base.l, r: base.r, rel: base.rel, form: below ? 'largest' : 'smallest' }
    }
    case 6:
      return { form: 'set', ...special(rng), rot }
  }
}

function checkLinear(d: LinearData, level: LinearLevel): string[] {
  const problems: string[] = []
  if (d.form === 'word') {
    if (level.stage !== 5) problems.push('word problems only at level 5')
    if (d.word?.ctx === 'marks') {
      const need = 4 * (d.word.marks.length + 1) - d.word.marks.reduce((s, m) => s + m, 0)
      if (need < 3.5 || need > 6) problems.push('needed mark 3.5–6')
    }
    return problems
  }
  const { k } = collected(d)
  const r = boundary(d)
  const special = R.sign(k) === 0
  if (level.stage === 6) {
    if (!special) problems.push('the x-terms cancel')
    return problems
  }
  if (special) return ['the x-terms must not cancel']
  if (R.sign(r) === 0) problems.push('boundary not 0')
  const parts = [...d.l, ...d.r]
  const hasBF = parts.some((p) => p.t === 'b' || p.t === 'f')
  const xSides = [d.l, d.r].filter((s) => s.some((p) => p.t !== 'n')).length
  switch (level.stage) {
    case 1:
      if (!R.isInteger(r) || Math.abs(r.n) > 20) problems.push('integer boundary −20…20')
      if (R.sign(k) < 0) problems.push('positive factor')
      if (d.form === 'test' && d.test === undefined) problems.push('a number to test')
      break
    case 2:
      if (!R.isInteger(r) || Math.abs(r.n) > 10) problems.push('integer boundary −10…10')
      if (R.sign(k) > 0 && R.sign(collected(d).m) >= 0)
        problems.push('negative factor or negative right side')
      break
    case 3:
      if (!R.isInteger(r) || Math.abs(r.n) > 10) problems.push('integer boundary −10…10')
      if (xSides !== 2) problems.push('x on both sides')
      break
    case 4:
      if (!hasBF) problems.push('brackets or fractions')
      if (![1, 2].includes(r.d)) problems.push('boundary an integer or a half')
      break
    case 5:
      if (d.form !== 'largest' && d.form !== 'smallest') problems.push('whole-number question')
      break
  }
  return problems
}

// Answers and bugs -----------------------------------------------------------------------

/** moved-without-sign: b + a·x ⋚ c read as a·x ⋚ c + b. */
function movedSet(d: LinearData): IneqSet | undefined {
  if (d.r.length !== 1 || d.r[0]!.t !== 'n' || d.l.length !== 2) return undefined
  const xp = d.l.find((p) => p.t === 'x')
  const np = d.l.find((p) => p.t === 'n')
  if (!xp || !np || xp.t !== 'x' || np.t !== 'n') return undefined
  const a = xp.c
  return ray(a < 0 ? flip(d.rel) : d.rel, bdOf(rat(d.r[0]!.c + np.c, a)))
}

/** The tag of the reversed set, by the rules of section 6. */
function flipTag(d: LinearData): string | undefined {
  const { k, m } = collected(d)
  if (R.sign(k) < 0) return LINEAR_TAG.signNotReversed
  if (R.sign(k) > 0 && !R.eq(k, rat(1)) && R.sign(m) < 0) return LINEAR_TAG.reversedForNegative
  return undefined
}

function linearOptions(d: LinearData): SetOption[] {
  const right = linearSolution(d)
  if (right.k !== 'ray') {
    const { m } = collected(d)
    return setOptions(
      right,
      [{ set: { k: 'all' } }, { set: { k: 'none' } }, { set: ray(d.rel, bdOf(m)) }],
      d.rot ?? 0,
      3,
    )
  }
  const moved = movedSet(d)
  return setOptions(
    right,
    [
      { set: ray(flip(right.rel), right.r), tag: flipTag(d) },
      { set: ray(toggle(right.rel), right.r), tag: LINEAR_TAG.strictness },
      moved && { set: moved, tag: LINEAR_TAG.moved },
      { set: ray(flip(toggle(right.rel)), right.r) },
    ],
    d.rot ?? 0,
  )
}

/** Wrong sets a student may have in mind, for yes/no items. */
function bugSets(d: LinearData): SetOption[] {
  const right = linearSolution(d)
  if (right.k !== 'ray') return []
  return [
    { set: ray(toggle(right.rel), right.r), tag: LINEAR_TAG.strictness },
    { set: ray(flip(right.rel), right.r), tag: flipTag(d) },
  ]
}

const contains = (s: IneqSet, v: number): boolean => {
  if (s.k === 'ray') return holds(s.rel, R.sign(R.sub(rat(v), s.r.v)))
  return s.k === 'all'
}

function wordAnswer(w: WordData): Rational {
  switch (w.ctx) {
    case 'marks':
      return R.fromNumber(4 * (w.marks.length + 1) - w.marks.reduce((s, m) => s + m, 0))
    case 'ski':
      return rat(Math.floor(w.pass / w.day) + 1)
    case 'heater':
      return rat(Math.floor((230 * w.amp) / w.watt))
  }
}

function linearAnswer(d: LinearData) {
  switch (d.form) {
    case 'set': {
      const options = linearOptions(d)
      return {
        kind: 'choice' as const,
        count: options.length,
        correct: rightIndex(options, linearSolution(d)),
      }
    }
    case 'test':
      return { kind: 'choice' as const, count: 2, correct: inSet(d, d.test ?? 0) ? 0 : 1 }
    case 'largest':
    case 'smallest': {
      const s = linearSolution(d)
      return { kind: 'number' as const, value: rat(s.k === 'ray' ? extremeWhole(s.rel, s.r.v) : 0) }
    }
    case 'word':
      return { kind: 'number' as const, value: wordAnswer(d.word!) }
  }
}

function linearBugs(d: LinearData): BugDef[] {
  switch (d.form) {
    case 'set':
      return optionBugs(linearOptions(d))
    case 'test': {
      const n = d.test ?? 0
      const right = inSet(d, n)
      const tagged = bugSets(d).find((b) => b.tag && contains(b.set, n) !== right)
      return tagged?.tag
        ? [{ tag: tagged.tag, answer: { kind: 'choice', index: right ? 1 : 0 } }]
        : []
    }
    case 'largest':
    case 'smallest': {
      const s = linearSolution(d)
      if (s.k !== 'ray') return []
      const r = s.r.v
      const largest = d.form === 'largest'
      const correct = numberValue(extremeWhole(s.rel, r))
      const int = R.isInteger(r)
      const asInteger = int
        ? isStrict(s.rel)
          ? r.n
          : undefined
        : largest
          ? R.floor(r) + 1
          : R.floor(r)
      const strictness = int && !isStrict(s.rel) ? (largest ? r.n - 1 : r.n + 1) : undefined
      return distinctBugs(correct, [
        asInteger === undefined
          ? undefined
          : { tag: LINEAR_TAG.boundaryAsInteger, answer: numberValue(asInteger) },
        strictness === undefined
          ? undefined
          : { tag: LINEAR_TAG.strictness, answer: numberValue(strictness) },
      ])
    }
    case 'word': {
      const w = d.word!
      if (w.ctx === 'ski') {
        return distinctBugs(numberValue(wordAnswer(w)), [
          { tag: LINEAR_TAG.boundaryAsInteger, answer: numberValue(Math.floor(w.pass / w.day)) },
        ])
      }
      if (w.ctx === 'heater') {
        return distinctBugs(numberValue(wordAnswer(w)), [
          {
            tag: LINEAR_TAG.boundaryAsInteger,
            answer: numberValue(Math.ceil((230 * w.amp) / w.watt)),
          },
        ])
      }
      return []
    }
  }
}

// Rendering ------------------------------------------------------------------------------

const n = E.v('n')

function renderWord(w: WordData, t: Toolkit) {
  switch (w.ctx) {
    case 'marks': {
      const shown = w.marks.map((m) => t.num(m))
      return {
        ...t.say('eq.ineq.word.marks.prompt', {
          list: shown.slice(0, -1).join(', '),
          last: shown[shown.length - 1]!,
        }),
        input: { kind: 'number' as const, keypad: 'decimal' as const },
      }
    }
    case 'ski':
      return {
        ...t.say('eq.ineq.word.ski.prompt', {
          pass: t.money(toRappen(w.pass)),
          day: t.money(toRappen(w.day)),
        }),
        input: {
          kind: 'number' as const,
          keypad: 'digits' as const,
          unit: { text: t.msg('eq.ineq.word.unit.days') },
        },
      }
    case 'heater':
      return {
        ...t.say('eq.ineq.word.heater.prompt', {
          amp: w.amp,
          watt: w.watt,
          power: 230 * w.amp,
        }),
        input: { kind: 'number' as const, keypad: 'digits' as const },
      }
  }
}

function renderLinear(d: LinearData, t: Toolkit) {
  switch (d.form) {
    case 'set':
      return {
        ...t.say('eq.ineq.linear.prompt.set', { ineq: ineqSaid(t, d) }),
        input: {
          kind: 'choice' as const,
          options: linearOptions(d).map((o) => setSaid(t, o.set).text),
        },
      }
    case 'test':
      return {
        ...t.say('eq.ineq.linear.prompt.test', {
          eqx: E.eq(x, E.num(d.test ?? 0)),
          ineq: ineqSaid(t, d),
        }),
        input: {
          kind: 'choice' as const,
          options: [t.msg('eq.ineq.option.yes'), t.msg('eq.ineq.option.no')],
        },
      }
    case 'largest':
    case 'smallest':
      return {
        ...t.say(`eq.ineq.linear.prompt.${d.form}`, { x, ineq: ineqSaid(t, d) }),
        input: { kind: 'number' as const, keypad: 'signed' as const, before: `${t.math(x)} =` },
      }
    case 'word':
      return renderWord(d.word!, t)
  }
}

// Explaining -----------------------------------------------------------------------------

const step = (t: Toolkit, op: Said, ineq: Said): Step => t.say('eq.ineq.step', { op, ineq })

/** The solving steps from the inequality to x ⋚ r (or to "all x" / "no x"). */
export function solveSteps(d: LinearData, t: Toolkit): Step[] {
  const steps: Step[] = []
  const parts = [...d.l, ...d.r]
  const L = parts.reduce((acc, p) => (p.t === 'f' ? (acc * p.d) / gcdOf(acc, p.d) : acc), 1)
  const l = sideLin(d.l)
  const r = sideLin(d.r)
  let A = R.mul(l.a, rat(L))
  let B = R.mul(l.b, rat(L))
  let C = R.mul(r.a, rat(L))
  let D = R.mul(r.b, rat(L))
  let rel = d.rel
  const line = () => relSaid(t, [linExpr(A, B), rel, linExpr(C, D)])
  if (L > 1) steps.push(step(t, t.say('eq.ineq.op.mul-pos', { n: L }), line()))
  else if (parts.some((p) => p.t === 'b')) steps.push(step(t, t.say('eq.ineq.op.expand'), line()))
  if (R.sign(C) !== 0) {
    const op =
      R.sign(C) > 0
        ? t.say('eq.ineq.op.sub', { n: linExpr(C, rat(0)) })
        : t.say('eq.ineq.op.add', { n: linExpr(R.neg(C), rat(0)) })
    A = R.sub(A, C)
    C = rat(0)
    steps.push(step(t, op, line()))
  }
  if (R.sign(A) === 0) {
    const stmt = relSaid(t, [valueExpr(B), rel, valueExpr(D)])
    const truth = holds(rel, R.sign(R.sub(B, D)))
    steps.push(t.say(truth ? 'eq.ineq.step.cancel-true' : 'eq.ineq.step.cancel-false', { x, stmt }))
    return steps
  }
  if (R.sign(B) !== 0) {
    const op =
      R.sign(B) > 0 ? t.say('eq.ineq.op.sub', { n: B }) : t.say('eq.ineq.op.add', { n: R.neg(B) })
    D = R.sub(D, B)
    B = rat(0)
    steps.push(step(t, op, line()))
  }
  if (!R.eq(A, rat(1))) {
    const negativeA = R.sign(A) < 0
    const k = A
    if (negativeA) rel = flip(rel)
    D = R.div(D, A)
    A = rat(1)
    steps.push(
      step(t, t.say(negativeA ? 'eq.ineq.op.div-neg' : 'eq.ineq.op.div-pos', { n: k }), line()),
    )
  }
  steps.push(checkStep(d, t))
  return steps
}

function gcdOf(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcdOf(b, a % b)
}

/** A whole number of the solution set, 0 if it is in it. */
function sampleValue(d: LinearData): number {
  const s = linearSolution(d)
  if (s.k !== 'ray') return 0
  if (contains(s, 0) && R.sign(s.r.v) !== 0) return 0
  // A whole number inside, not the boundary itself.
  return extremeWhole(isBelow(s.rel) ? 'lt' : 'gt', s.r.v)
}

function checkStep(d: LinearData, t: Toolkit): Step {
  const v = sampleValue(d)
  const left = linAt(sideLin(d.l), v)
  const right = linAt(sideLin(d.r), v)
  return t.say('eq.ineq.step.check', {
    eqx: E.eq(x, E.num(v)),
    left,
    right,
    stmt: relSaid(t, [valueExpr(left), d.rel, valueExpr(right)]),
  })
}

function testSteps(d: LinearData, t: Toolkit): Step[] {
  const v = d.test ?? 0
  const left = linAt(sideLin(d.l), v)
  const right = linAt(sideLin(d.r), v)
  const shown = (parts: readonly Part[], value: Rational): Expr | Equation =>
    parts.some((p) => p.t !== 'n') ? E.eq(sideExpr(parts, v), valueExpr(value)) : valueExpr(value)
  const truth = holds(d.rel, R.sign(R.sub(left, right)))
  return [
    t.say('eq.ineq.step.insert', {
      eqx: E.eq(x, E.num(v)),
      left: shown(d.l, left),
      right: shown(d.r, right),
    }),
    t.say(truth ? 'eq.ineq.step.test-yes' : 'eq.ineq.step.test-no', {
      stmt: relSaid(t, [valueExpr(left), d.rel, valueExpr(right)]),
      n: v,
    }),
  ]
}

function wordSteps(w: WordData, t: Toolkit): Step[] {
  switch (w.ctx) {
    case 'marks': {
      const count = w.marks.length + 1
      const sum = R.fromNumber(w.marks.reduce((s, m) => s + m, 0))
      const need = wordAnswer(w)
      return [
        t.say('eq.ineq.word.marks.step-setup', {
          x,
          count,
          ineq: relSaid(t, [E.frac(E.add(E.num(sum), x), E.num(count)), 'ge', E.num(4)]),
        }),
        step(
          t,
          t.say('eq.ineq.op.mul-pos', { n: count }),
          relSaid(t, [E.add(E.num(sum), x), 'ge', E.num(4 * count)]),
        ),
        step(t, t.say('eq.ineq.op.sub', { n: sum }), relSaid(t, [x, 'ge', E.num(need)])),
        t.say('eq.ineq.word.marks.step-result', { mark: need }),
      ]
    }
    case 'ski': {
      const ratio = rat(w.pass, w.day)
      const ans = Math.floor(w.pass / w.day) + 1
      return [
        t.say('eq.ineq.word.ski.step-setup', {
          n,
          ineq: relSaid(t, [E.mul(E.num(w.day), n), 'gt', E.num(w.pass)]),
        }),
        step(t, t.say('eq.ineq.op.div-pos', { n: w.day }), relSaid(t, [n, 'gt', valueExpr(ratio)])),
        R.isInteger(ratio)
          ? t.say('eq.ineq.word.ski.step-result-equal', { r: ratio, ans })
          : t.say('eq.ineq.word.ski.step-result', {
              approx: t.num(Math.round((w.pass / w.day) * 10) / 10),
              ans,
            }),
      ]
    }
    case 'heater': {
      const power = 230 * w.amp
      const ratio = rat(power, w.watt)
      return [
        t.say('eq.ineq.word.heater.step-setup', {
          n,
          ineq: relSaid(t, [E.mul(E.num(w.watt), n), 'le', E.num(power)]),
        }),
        step(
          t,
          t.say('eq.ineq.op.div-pos', { n: w.watt }),
          relSaid(t, [n, 'le', valueExpr(ratio)]),
        ),
        t.say('eq.ineq.word.heater.step-result', {
          approx: t.num(Math.round((power / w.watt) * 10) / 10),
          ans: Math.floor(power / w.watt),
        }),
      ]
    }
  }
}

function explainLinear(d: LinearData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'test':
      return testSteps(d, t)
    case 'word':
      return wordSteps(d.word!, t)
    case 'set':
      return [
        ...solveSteps(d, t),
        t.say('eq.ineq.step.result', { set: setSaid(t, linearSolution(d)) }),
      ]
    case 'largest':
    case 'smallest': {
      const s = linearSolution(d)
      const steps = solveSteps(d, t)
      if (s.k !== 'ray') return steps
      return [
        ...steps,
        t.say(`eq.ineq.step.${d.form}`, {
          x,
          set: setSaid(t, s),
          ans: extremeWhole(s.rel, s.r.v),
        }),
      ]
    }
  }
}

// Hints and feedback ---------------------------------------------------------------------

function hintsLinear(d: LinearData, t: Toolkit): Said[] {
  if (d.form === 'word') {
    return [t.say(`eq.ineq.word.${d.word!.ctx}.hint1`), t.say(`eq.ineq.word.${d.word!.ctx}.hint2`)]
  }
  if (d.form === 'test') {
    const v = d.test ?? 0
    return [
      t.say('eq.ineq.linear.hint.insert', { eqx: E.eq(x, E.num(v)) }),
      t.say('eq.ineq.linear.hint.sides', {
        left: linAt(sideLin(d.l), v),
        right: linAt(sideLin(d.r), v),
      }),
    ]
  }
  const { k, m } = integerCollected(d)
  const first = t.say('eq.ineq.linear.hint.equation')
  if (R.sign(k) === 0) return [first, t.say('eq.ineq.linear.hint.cancel', { x })]
  if (R.eq(k, rat(1))) return [first, t.say('eq.ineq.linear.hint.numbers', { x })]
  return [
    first,
    t.say(R.sign(k) < 0 ? 'eq.ineq.linear.hint.divide-neg' : 'eq.ineq.linear.hint.divide-pos', {
      ineq: relSaid(t, [linExpr(k, rat(0)), d.rel, valueExpr(m)]),
      k,
    }),
  ]
}

function feedbackLinear(tag: string, d: LinearData, t: Toolkit): Said | undefined {
  const s = linearSolution(d)
  const { k, m } = integerCollected(d)
  switch (tag) {
    case LINEAR_TAG.signNotReversed:
      if (s.k !== 'ray') return undefined
      return t.say('eq.ineq.linear.feedback.sign-not-reversed', {
        before: relSaid(t, [linExpr(k, rat(0)), d.rel, valueExpr(m)]),
        after: setSaid(t, s),
        k,
      })
    case LINEAR_TAG.reversedForNegative:
      if (s.k !== 'ray') return undefined
      return t.say('eq.ineq.linear.feedback.reversed-for-negative-number', {
        k,
        after: setSaid(t, s),
      })
    case LINEAR_TAG.strictness:
      if (d.form === 'word' || s.k !== 'ray') return undefined
      return t.say(
        isStrict(s.rel)
          ? 'eq.ineq.linear.feedback.strictness-out'
          : 'eq.ineq.linear.feedback.strictness-in',
        { sign: relSign(t, s.rel), r: valueExpr(s.r.v) },
      )
    case LINEAR_TAG.moved: {
      const np = d.l.find((p) => p.t === 'n')
      const xp = d.l.find((p) => p.t === 'x')
      if (!np || np.t !== 'n' || !xp || xp.t !== 'x' || d.r[0]?.t !== 'n') return undefined
      return t.say(
        np.c > 0 ? 'eq.ineq.linear.feedback.moved-sub' : 'eq.ineq.linear.feedback.moved-add',
        {
          n: Math.abs(np.c),
          after: relSaid(t, [linExpr(rat(xp.c), rat(0)), d.rel, E.num(d.r[0].c - np.c)]),
        },
      )
    }
    case LINEAR_TAG.boundaryAsInteger:
      if (d.form === 'word') return t.say(`eq.ineq.word.${d.word!.ctx}.feedback`)
      if (s.k !== 'ray') return undefined
      return t.say('eq.ineq.linear.feedback.boundary-as-integer', { set: setSaid(t, s) })
  }
  return undefined
}

// Generator ------------------------------------------------------------------------------

export const linearGenerator = defineGenerator<LinearData, LinearLevel>({
  id: 'eq.ineq.linear.basic',
  skill: 'eq.ineq.linear',
  levels: LINEAR_LEVELS,
  generate: (level, rng) => generateLinear(level, rng),
  check: (d, level) => checkLinear(d, level),
  answer: (d) => linearAnswer(d),
  bugs: (d) => linearBugs(d),
  render: (d, t) => renderLinear(d, t),
  explain: (d, t) => explainLinear(d, t),
  hints: (d, t) => hintsLinear(d, t),
  feedback: (tag, d, t) => feedbackLinear(tag, d, t),
})
