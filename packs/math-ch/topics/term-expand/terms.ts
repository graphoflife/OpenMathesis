/**
 * Monomials and sums for the term.expand topic: a monomial is a signed
 * coefficient and a letter key as in term-simplify ('x', 'ab', 'x2' for x²),
 * so products can be handed to term.collect as worked sub-examples.
 */
import { E, R, gcd, simplify, type Expr, type Rational } from '@openmathesis/core'
import type { Said, Toolkit } from '@openmathesis/pack-sdk'
import { keyOf, letterFactors, lettersOf, monoExpr } from '../term-simplify/generators.ts'
import type { CollectData } from '../term-simplify/generators.ts'

export interface Mono {
  readonly c: number
  readonly v: string
}

export const mono = (c: number, v = ''): Mono => ({ c, v: keyOf(v) })
export const neg = (m: Mono): Mono => ({ c: -m.c, v: m.v })
export const times = (a: Mono, b: Mono): Mono => ({ c: a.c * b.c, v: keyOf(a.v + b.v) })

/** A monomial on its own or first in a sum ("−3x"), or later in a sum (" − 3x"). */
export const monoAt = (m: Mono, first: boolean): Expr => monoExpr(m.c, m.v, first)
export const monoOf = (m: Mono): Expr => monoAt(m, true)

/** A monomial as a factor: negative ones in brackets, "(−2)" or "(−x)". */
export const factorOf = (m: Mono): Expr => (m.c < 0 ? E.group(monoOf(m)) : monoOf(m))

/** The size of a monomial without its sign, its parts flat for a product. */
export function bodyParts(m: Mono): Expr[] {
  const letters = letterFactors(m.v)
  const abs = Math.abs(m.c)
  if (letters.length === 0) return [E.num(abs)]
  return abs === 1 ? letters : [E.num(abs), ...letters]
}

export function sumOf(ms: readonly Mono[]): Expr {
  const parts = ms.map((m, i) => monoAt(m, i === 0))
  return parts.length === 1 ? parts[0]! : E.add(...parts)
}

export const bracket = (ms: readonly Mono[]): Expr => E.group(sumOf(ms))

/**
 * k·(b) as written: "3(x + 4)", "−2(x − 5)", "x(x + 3)", "−(2x + 3)", "(x + 4)"
 * for k = 1. `first` decides whether a negative product carries its minus as a
 * sum would ("− 2(x + 1)") or stands alone.
 */
export function productOf(k: Mono, b: readonly Mono[]): Expr {
  return productWith(k, bracket(b))
}

/** k times an expression (a bracket, a power or a box), flat: "2x(x + 1)", "3(x + 2)²". */
export function productWith(k: Mono, ...rest: readonly Expr[]): Expr {
  if (k.v === '' && Math.abs(k.c) === 1) {
    const body = rest.length === 1 ? rest[0]! : E.mul(...rest)
    return k.c < 0 ? E.neg(body) : body
  }
  const body = E.mul(...bodyParts(k), ...rest)
  return k.c < 0 ? E.neg(body) : body
}

/** The expanded summands of k·(b), one product per summand. */
export const expandOne = (k: Mono, b: readonly Mono[]): Mono[] => b.map((s) => times(k, s))

/** The collected form of a list of monomials, in school order. */
export function collected(ms: readonly Mono[]): Expr {
  return simplify(sumOf(ms.length > 0 ? ms : [mono(0)])) ?? E.num(0)
}

/** Like terms added: the coefficients per key, without zeros. */
export function collect(ms: readonly Mono[]): Mono[] {
  const out = new Map<string, number>()
  for (const m of ms) out.set(m.v, (out.get(m.v) ?? 0) + m.c)
  return [...out].filter(([, c]) => c !== 0).map(([v, c]) => ({ c, v }))
}

/** True if two monomials are like terms that would need collecting. */
export const needsCollect = (ms: readonly Mono[]) => new Set(ms.map((m) => m.v)).size < ms.length

/** CollectData for term.collect.basic: the expanded summands as written. */
export function collectData(ms: readonly Mono[]): CollectData {
  return {
    items: ms.map((m) => ({ s: m.c < 0 ? -1 : 1, f: [{ c: Math.abs(m.c), v: m.v }] })),
  }
}

/** One product k·s written out with a dot: "3 · x", "(−2) · (−5)", "2x · 3x". */
export function productLatex(t: Toolkit, k: Mono, s: Mono): string {
  return `${t.latex(factorOf(k))} \\cdot ${t.latex(factorOf(s))}`
}

/** The products of k·(b) as one LaTeX line: "3 \cdot x + 3 \cdot 4". */
export function productsLatex(t: Toolkit, k: Mono, b: readonly Mono[]): string {
  return b.map((s) => productLatex(t, k, s)).join(' + ')
}

/** Greatest common divisor of the coefficients. */
export const gcdOf = (ms: readonly Mono[]) => ms.reduce((g, m) => gcd(g, Math.abs(m.c)), 0)

/** Each letter with the smallest power it has in every monomial ('' if none is common). */
export function commonLetters(ms: readonly Mono[]): string {
  const maps = ms.map((m) => new Map(lettersOf(m.v)))
  const first = maps[0] ?? new Map<string, number>()
  let key = ''
  for (const [letter] of first) {
    const p = Math.min(...maps.map((mp) => mp.get(letter) ?? 0))
    if (p > 0) key += p === 1 ? letter : `${letter}${p}`
  }
  return keyOf(key)
}

/** m divided by k (k divides m). */
export function divide(m: Mono, k: Mono): Mono {
  const powers = new Map(lettersOf(m.v))
  for (const [letter, p] of lettersOf(k.v)) powers.set(letter, (powers.get(letter) ?? 0) - p)
  const key = [...powers]
    .filter(([, p]) => p > 0)
    .map(([l, p]) => (p === 1 ? l : `${l}${p}`))
    .join('')
  return { c: m.c / k.c, v: keyOf(key) }
}

/** The letters used by monomials, sorted. */
export const lettersIn = (ms: readonly Mono[]) =>
  [...new Set(ms.flatMap((m) => lettersOf(m.v).map(([l]) => l)))].sort()

/** Largest coefficient size. */
export const maxCoef = (ms: readonly Mono[]) => Math.max(0, ...ms.map((m) => Math.abs(m.c)))

/** Values for a test with a number (not 0, 1 or 2). */
export const TEST: Readonly<Record<string, number>> = { x: 4, y: 3, a: 4, b: 3, m: 4, n: 3 }
export const testValues = (letters: readonly string[]): Record<string, Rational> =>
  Object.fromEntries(letters.map((l) => [l, R.fromNumber(TEST[l] ?? 4)]))

/** The box □ as a letter: shown as a box, spoken as the locale's word for it. */
const BOX = '{\\square}'
export const box = E.v(BOX)

/** An equation with a box, as a message argument (a box cannot be read aloud). */
export function boxSaid(t: Toolkit, e: Parameters<Toolkit['math']>[0], word: string): Said {
  const spoken = t.speak(e).replaceAll(BOX, word)
  return { text: t.math(e), spoken }
}
