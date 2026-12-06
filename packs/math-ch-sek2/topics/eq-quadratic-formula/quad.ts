/**
 * Shared helpers of the quadratic-formula topic (theory.md sections 1, 6 and 7): exact solutions
 * p ± q·√s of a·x² + b·x + c = 0, the solution sets of the typical mistakes, polynomials as written,
 * and solution sets for choice items. There is no answer kind for a set of numbers or an ordered
 * pair of fractions, so an item asks for one named solution or offers sets to choose from.
 */
import { E, R, rat, type Expr, type Rational, type Rng } from '@openmathesis/core'
import type { Said, Toolkit } from '@openmathesis/pack-sdk'

export type Q = Rational
export type QSet = readonly Q[]

export const x = E.v('x')
export const xSquared = E.pow(x, 2)

/** Which solution an item asks for; `set` offers solution sets to choose from. */
export type Ask = 'larger' | 'smaller' | 'set'

// Exact solutions ------------------------------------------------------------------------

/** p + q·√s with s squarefree; q = 0 and s = 1 for a rational number. */
export interface Surd {
  readonly p: Q
  readonly q: Q
  readonly s: number
}

/** n = k²·s with s squarefree (n ≥ 0). */
export function splitSquare(n: number): [number, number] {
  if (n === 0) return [0, 1]
  let k = 1
  let s = n
  for (let f = 2; f * f <= s; f++) {
    while (s % (f * f) === 0) {
      s /= f * f
      k *= f
    }
  }
  return [k, s]
}

export const isSquare = (n: number) => n >= 0 && splitSquare(n)[1] === 1

export const surdValue = (u: Surd) => R.toNumber(u.p) + R.toNumber(u.q) * Math.sqrt(u.s)
export const surdEq = (u: Surd, v: Surd) => R.eq(u.p, v.p) && R.eq(u.q, v.q) && u.s === v.s
export const isRationalSurd = (u: Surd) => R.sign(u.q) === 0

const rational = (p: Q): Surd => ({ p, q: rat(0), s: 1 })

/** Sorted from small to large, without duplicates. */
export function sortSurds(list: readonly Surd[]): Surd[] {
  const out: Surd[] = []
  for (const u of [...list].sort((a, b) => surdValue(a) - surdValue(b))) {
    if (!out.some((o) => surdEq(o, u))) out.push(u)
  }
  return out
}

/** √D = k·√s / m for a rational D ≥ 0: [k/m, s]. */
function rootOf(D: Q): [Q, number] {
  const [k, s] = splitSquare(D.n * D.d)
  return [rat(k, D.d), s]
}

/** The numbers p ± scale·√D: none for D < 0, one for D = 0, two otherwise. */
export function pm(p: Q, D: Q, scale: Q): Surd[] {
  if (R.sign(D) < 0) return []
  const [k, s] = rootOf(D)
  const q = R.abs(R.mul(scale, k))
  if (R.sign(q) === 0) return [rational(p)]
  if (s === 1) return sortSurds([rational(R.sub(p, q)), rational(R.add(p, q))])
  return [
    { p, q: R.neg(q), s },
    { p, q, s },
  ]
}

/** p + scale·√D only (the "+" of ±); undefined for D < 0. */
export function plusOnly(p: Q, D: Q, scale: Q): Surd | undefined {
  if (R.sign(D) < 0) return undefined
  const [k, s] = rootOf(D)
  const q = R.mul(scale, k)
  if (R.sign(q) === 0 || s === 1) return rational(R.add(p, q))
  return { p, q, s }
}

/** √D written simply: 8, 2√3, √(5/2) stays √(…) only for non-integer D. */
export function sqrtExpr(D: Q): Expr {
  const [k, s] = rootOf(D)
  if (s === 1) return qExpr(k)
  if (D.d !== 1) return E.fn('sqrt', qExpr(D, true))
  return R.eq(k, R.ONE) ? E.fn('sqrt', E.num(s)) : E.mul(qExpr(k), E.fn('sqrt', E.num(s)))
}

/** A rational number as written: integers, decimals in decimal mode, fractions otherwise. */
export function qExpr(v: Q, decimal = false): Expr {
  if (v.d === 1 || decimal) return E.num(v)
  const f = E.frac(E.num(Math.abs(v.n)), E.num(v.d))
  return v.n < 0 ? E.neg(f) : f
}

/** q·√s for q > 0: √3, 2√3, √3/2, 3√3/4. */
export function rootTerm(q: Q, s: number): Expr {
  const root = E.fn('sqrt', E.num(s))
  const top = q.n === 1 ? root : E.mul(E.num(q.n), root)
  return q.d === 1 ? top : E.frac(top, E.num(q.d))
}

/** p ± q√s as an expression: 2 + √3, 1 − 2√5, −√2. */
export function surdExpr(u: Surd): Expr {
  if (isRationalSurd(u)) return qExpr(u.p)
  const term = rootTerm(R.abs(u.q), u.s)
  if (R.sign(u.p) === 0) return R.sign(u.q) < 0 ? E.neg(term) : term
  return R.sign(u.q) < 0 ? E.sub(qExpr(u.p), term) : E.add(qExpr(u.p), term)
}

/** The named solution of a set (larger or smaller); undefined for the empty set. */
export function namedOf(list: readonly Surd[], ask: 'larger' | 'smaller'): Surd | undefined {
  const sorted = sortSurds(list)
  return ask === 'larger' ? sorted[sorted.length - 1] : sorted[0]
}

// The formula and its mistakes -----------------------------------------------------------

/** Coefficients a, b, c of a·x² + b·x + c = 0 (rationals, as the student uses them). */
export interface Coeffs {
  readonly a: Q
  readonly b: Q
  readonly c: Q
}

export const coeffs = (a: Q | number, b: Q | number, c: Q | number): Coeffs => ({
  a: typeof a === 'number' ? rat(a) : a,
  b: typeof b === 'number' ? rat(b) : b,
  c: typeof c === 'number' ? rat(c) : c,
})

const four = rat(4)

/** D = b² − 4ac. */
export const discriminant = ({ a, b, c }: Coeffs): Q => R.sub(R.mul(b, b), R.mul(four, R.mul(a, c)))

/** The solutions (−b ± √D)/(2a). */
export const solve = (k: Coeffs): Surd[] =>
  pm(R.div(R.neg(k.b), R.mul(rat(2), k.a)), discriminant(k), R.inv(R.mul(rat(2), k.a)))

export const TAG = {
  signOfB: 'eq.quad.formula.sign-of-b-kept',
  bSquared: 'eq.quad.formula.b-squared-negative',
  minus4ac: 'eq.quad.formula.minus-4ac-sign',
  halfDivided: 'eq.quad.formula.half-divided',
  denominatorA: 'eq.quad.formula.denominator-a',
  rightSide: 'eq.quad.formula.right-side-not-moved',
  onlyPlus: 'eq.quad.formula.only-plus',
  zeroNone: 'eq.quad.discriminant.zero-means-none',
  forgot4a: 'eq.quad.discriminant.forgot-4a',
  negativeKept: 'eq.quad.word.negative-kept',
  otherQuantity: 'eq.quad.word.other-quantity',
} as const

/** b² read as −b² (only for b < 0): −b² − 4ac. */
export const dSquaredNegative = ({ a, b, c }: Coeffs): Q =>
  R.sub(R.neg(R.mul(b, b)), R.mul(four, R.mul(a, c)))
/** The sign of c lost in −4ac: b² + 4ac. */
export const dPlus4ac = ({ a, b, c }: Coeffs): Q => R.add(R.mul(b, b), R.mul(four, R.mul(a, c)))

/**
 * The solution sets of the mistakes of section 6 for a·x² + b·x + c = 0 as the student uses it.
 * `k`: the number on the right of a·x² + b·x = k, if the item is written that way.
 */
export function mistakeSets(co: Coeffs, k?: Q): [string, Surd[]][] {
  const { a, b, c } = co
  const D = discriminant(co)
  const twoA = R.mul(rat(2), a)
  const over2a = R.inv(twoA)
  const mid = R.div(R.neg(b), twoA)
  const out: [string, Surd[]][] = []
  out.push([TAG.signOfB, pm(R.neg(mid), D, over2a)])
  if (R.sign(b) < 0) out.push([TAG.bSquared, pm(mid, dSquaredNegative(co), over2a)])
  if (R.sign(R.mul(a, c)) < 0) out.push([TAG.minus4ac, pm(mid, dPlus4ac(co), over2a)])
  out.push([TAG.halfDivided, pm(R.neg(b), D, over2a)])
  out.push([TAG.denominatorA, pm(R.div(R.neg(b), a), D, R.inv(a))])
  if (k !== undefined && R.sign(k) !== 0)
    out.push([TAG.rightSide, pm(mid, R.sub(R.mul(b, b), R.mul(four, R.mul(a, k))), over2a)])
  const plus = plusOnly(mid, D, over2a)
  if (plus && R.sign(D) > 0) out.push([TAG.onlyPlus, [plus]])
  return out
}

// Polynomials as written -----------------------------------------------------------------

/** c2·x² + c1·x + c0. */
export interface Poly {
  readonly c2: Q
  readonly c1: Q
  readonly c0: Q
}

export const poly = (c2: Q | number, c1: Q | number, c0: Q | number): Poly => ({
  c2: typeof c2 === 'number' ? rat(c2) : c2,
  c1: typeof c1 === 'number' ? rat(c1) : c1,
  c0: typeof c0 === 'number' ? rat(c0) : c0,
})

export const polySub = (l: Poly, r: Poly): Poly => ({
  c2: R.sub(l.c2, r.c2),
  c1: R.sub(l.c1, r.c1),
  c0: R.sub(l.c0, r.c0),
})

export const polyScale = (p: Poly, k: Q): Poly => ({
  c2: R.mul(p.c2, k),
  c1: R.mul(p.c1, k),
  c0: R.mul(p.c0, k),
})

export const isZeroPoly = (p: Poly) =>
  R.sign(p.c2) === 0 && R.sign(p.c1) === 0 && R.sign(p.c0) === 0

/** How a coefficient is shown: fractions (1/4) or decimals (0.5). */
export type CoeffStyle = 'fraction' | 'decimal'

/** c·e with the sign in front: x², −x², 3x, 1/4·x², 0.5x². */
function termOf(c: Q, e: Expr, style: CoeffStyle): Expr {
  const a = R.abs(c)
  if (R.eq(a, R.ONE)) return e
  if (a.d !== 1 && style === 'fraction') {
    // x²/4 and 4x/3 rather than 1/4·x² and 4/3·x.
    return E.frac(a.n === 1 ? e : E.mul(E.num(a.n), e), E.num(a.d))
  }
  return E.mul(E.num(a), e)
}

/** The polynomial as written, terms with zero left out. */
export function polyExpr(p: Poly, style: CoeffStyle = 'fraction'): Expr {
  const parts: { neg: boolean; e: Expr }[] = []
  const push = (c: Q, e: Expr | undefined) => {
    if (R.sign(c) === 0) return
    const a = R.abs(c)
    parts.push({
      neg: R.sign(c) < 0,
      e: e === undefined ? (style === 'decimal' ? E.num(a) : qExpr(a)) : termOf(c, e, style),
    })
  }
  push(p.c2, xSquared)
  push(p.c1, x)
  push(p.c0, undefined)
  if (parts.length === 0) return E.num(0)
  const [first, ...rest] = parts
  const head = first!.neg ? E.neg(first!.e) : first!.e
  if (rest.length === 0) return head
  return E.add(head, ...rest.map((t) => (t.neg ? E.neg(t.e) : t.e)))
}

/** A number written in place of a coefficient, in brackets when negative: (−2), (−1.2). */
export const bracketed = (v: Q, decimal = false): Expr =>
  R.sign(v) < 0 ? E.group(qExpr(v, decimal)) : qExpr(v, decimal)

/** b² − 4·a·c with the numbers put in. */
export function discriminantCalc(co: Coeffs, decimal = false): Expr {
  return E.sub(
    E.pow(bracketed(co.b, decimal), 2),
    E.mul(E.num(4), bracketed(co.a, decimal), bracketed(co.c, decimal)),
  )
}

// Solution sets for choice items ---------------------------------------------------------

export function sortSet(s: QSet): Q[] {
  const out: Q[] = []
  for (const v of [...s].sort((a, b) => R.compare(a, b))) {
    if (!out.some((o) => R.eq(o, v))) out.push(v)
  }
  return out
}

export const sameSet = (a: QSet, b: QSet) => {
  const sa = sortSet(a)
  const sb = sortSet(b)
  return sa.length === sb.length && sa.every((v, i) => R.eq(v, sb[i]!))
}

/** A set of surds as rationals, or undefined if one of them has a root. */
export const asRationalSet = (list: readonly Surd[]): Q[] | undefined =>
  list.every(isRationalSurd) ? sortSet(list.map((u) => u.p)) : undefined

export const indexOfSet = (options: readonly QSet[], s: QSet) =>
  options.findIndex((o) => sameSet(o, s))

/**
 * The four options of a choice item: the correct set, the bug sets, then the extras; at least two
 * different sizes, so the number of solutions is not given away. Shuffled.
 */
export function buildOptions(
  rng: Rng,
  correct: QSet,
  bugs: readonly QSet[],
  extras: readonly QSet[],
): Q[][] {
  const chosen: Q[][] = [sortSet(correct)]
  const add = (s: QSet) => {
    if (chosen.length >= 4 || chosen.some((c) => sameSet(c, s))) return
    chosen.push(sortSet(s))
  }
  for (const b of bugs.slice(0, 2)) add(b)
  const sizes = () => new Set(chosen.map((c) => c.length))
  for (const e of extras) if (!sizes().has(sortSet(e).length)) add(e)
  for (const b of bugs) add(b)
  for (const e of extras) add(e)
  return rng.shuffle(chosen)
}

/** Extra sets: the empty set, each solution alone, one sign changed. */
export function extraSets(correct: QSet): Q[][] {
  const out: Q[][] = [[]]
  for (const v of correct) out.push([v])
  if (correct.length === 2) out.push(sortSet([correct[0]!, R.neg(correct[1]!)]))
  if (correct.length === 1) out.push(sortSet([correct[0]!, R.neg(correct[0]!)]))
  return out
}

/** L = {−3; 5} or L = { } (the letter from the messages). */
export function setLatex(t: Toolkit, s: QSet): string {
  const letter = t.msg('eq.quad.set.letter')
  if (s.length === 0) return `${letter} = \\{\\,\\}`
  return `${letter} = \\{${sortSet(s)
    .map((v) => t.latex(qExpr(v)))
    .join(';\\ ')}\\}`
}

/** A set as shown and read aloud. */
export function setSaid(t: Toolkit, s: QSet): Said {
  const sorted = sortSet(s)
  const size = sorted.length === 0 ? 'none' : sorted.length === 1 ? 'one' : 'two'
  const spoken = t.say('eq.quad.set.read', {
    size,
    a: sorted[0] ? qExpr(sorted[0]) : 0,
    b: sorted[1] ? qExpr(sorted[1]) : 0,
  }).spoken
  return { text: `$${setLatex(t, sorted)}$`, spoken }
}

/** A number rounded to two decimals, as a rational. */
export const round2 = (v: number): Q => rat(Math.round(v * 100), 100)
