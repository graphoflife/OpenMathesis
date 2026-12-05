/**
 * Solution sets for quadratic equations (theory.md section 6). There is no
 * answer kind for a set of numbers (decision log, phase 4), so an item either
 * offers sets to choose from or asks for one named solution. The options mix
 * sets with no, one and two elements, so the count of solutions is not given
 * away.
 */
import { E, R, rat, type Equation, type Expr, type Rational, type Rng } from '@openmathesis/core'
import type { Said, Toolkit } from '@openmathesis/pack-sdk'

export type Q = Rational
export type QSet = readonly Q[]

/** Which solution an item asks for; `set` offers solution sets to choose from. */
export type Ask = 'set' | 'positive' | 'negative' | 'larger' | 'smaller'

export const x = E.v('x')
export const xSquared = E.pow(x, 2)

/** Sorted, without duplicates. */
export function sortSet(s: readonly Q[]): Q[] {
  const out: Q[] = []
  for (const v of [...s].sort((a, b) => R.compare(a, b))) {
    if (!out.some((o) => R.eq(o, v))) out.push(v)
  }
  return out
}

export const sameSet = (a: QSet, b: QSet) =>
  a.length === b.length && sortSet(a).every((v, i) => R.eq(v, sortSet(b)[i]!))

const intSqrt = (n: number): number | undefined => {
  if (n < 0) return undefined
  const r = Math.round(Math.sqrt(n))
  return r * r === n ? r : undefined
}

/** The root of a rational square (9/4 → 3/2), or undefined. */
export function sqrtQ(q: Q): Q | undefined {
  const n = intSqrt(q.n)
  const d = intSqrt(q.d)
  return n === undefined || d === undefined ? undefined : rat(n, d)
}

/** Rational roots of A·x² + B·x + C = 0 (A ≠ 0); undefined if they are not rational. */
export function solveQuadratic(A: Q, B: Q, C: Q): Q[] | undefined {
  const D = R.sub(R.mul(B, B), R.mul(rat(4), R.mul(A, C)))
  if (R.sign(D) < 0) return []
  const root = sqrtQ(D)
  if (!root) return undefined
  const twoA = R.mul(rat(2), A)
  return sortSet([R.div(R.sub(R.neg(B), root), twoA), R.div(R.add(R.neg(B), root), twoA)])
}

export const isIntegerSet = (s: QSet) => s.every((v) => v.d === 1)

/** L = {−5; 5} or L = { } (the letter and the separator from the messages). */
export function setLatex(t: Toolkit, s: QSet): string {
  const letter = t.msg('eq.quadratic.set.letter')
  if (s.length === 0) return `${letter} = \\{\\,\\}`
  return `${letter} = \\{${sortSet(s)
    .map((v) => t.latex(E.num(v.n, v.d)))
    .join(';\\ ')}\\}`
}

/** A set as shown and read aloud. */
export function setSaid(t: Toolkit, s: QSet): Said {
  const sorted = sortSet(s)
  const size = sorted.length === 0 ? 'none' : sorted.length === 1 ? 'one' : 'two'
  const spoken = t.say('eq.quadratic.set.read', {
    size,
    a: sorted[0] ?? 0,
    b: sorted[1] ?? 0,
  }).spoken
  return { text: `$${setLatex(t, sorted)}$`, spoken }
}

/** The value written in place of x, in brackets when negative. */
export const valueOf = (v: Q): Expr => {
  const n = E.num(v.n, v.d)
  return R.sign(v) < 0 ? E.group(n) : n
}

export const num = (v: Q | number): Expr => (typeof v === 'number' ? E.num(v) : E.num(v.n, v.d))

/**
 * The options of a choice item: the correct set, the bug sets, then the
 * extras, four in all; at least two different sizes, preferring the empty set
 * and sets of other sizes than the correct one. Shuffled.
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
  for (const b of bugs) add(b)
  const sizes = () => new Set(chosen.map((c) => c.length))
  // First an extra of a size not yet present, then the rest in order.
  for (const e of extras) if (!sizes().has(sortSet(e).length)) add(e)
  for (const e of extras) add(e)
  return rng.shuffle(chosen)
}

export const indexOfSet = (options: readonly QSet[], s: QSet) =>
  options.findIndex((o) => sameSet(o, s))

/** Lines of a written solution with the step after the bar. */
export function barMath(
  t: Toolkit,
  before: Equation,
  after: Equation,
  op: string | undefined,
): string {
  const line = (e: Equation) => `${t.latex(e.left)} &= ${t.latex(e.right)}`
  const bar = op ? ` &&\\vert\\; ${op}` : ''
  return `\\begin{aligned}${line(before)}${bar}\\\\${line(after)}\\end{aligned}`
}

/** What is written after the bar: −9, +20, :3 (÷ in the en notation). */
export function opBar(t: Toolkit, kind: 'add' | 'sub' | 'div', n: Expr): string {
  if (kind === 'div') return `${t.notation.divide === '÷' ? '\\div' : '{:}\\,'}${t.latex(n)}`
  return `${kind === 'add' ? '+' : '-'}${t.latex(n)}`
}

/** "x = 3 or x = −5" as one Said. */
export function orSaid(t: Toolkit, s: QSet): Said {
  const sorted = sortSet(s)
  if (sorted.length === 1) return t.say('eq.quadratic.step.only', { eq: E.eq(x, num(sorted[0]!)) })
  return t.say('eq.quadratic.step.or', {
    a: E.eq(x, num(sorted[1]!)),
    b: E.eq(x, num(sorted[0]!)),
  })
}

/** The named solution of a two-element set. */
export function named(s: QSet, ask: Exclude<Ask, 'set'>): Q {
  const sorted = sortSet(s)
  return ask === 'positive' || ask === 'larger' ? sorted[sorted.length - 1]! : sorted[0]!
}
