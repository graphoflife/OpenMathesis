/**
 * Shared helpers of the combinatorics topic (theory.md sections 1 and 5): factorials, ordered and
 * unordered counts, and the notation n! and (n over k). Core has no factorial or binomial
 * expression, so both are written as LaTeX and read aloud from a message ("8 factorial", "3 out
 * of 8"); a number argument would be read as a plain number.
 */
import { E } from '@openmathesis/core'
import type { Said, Toolkit } from '@openmathesis/pack-sdk'

/** n! (n ≤ 18 stays an exact JavaScript integer). */
export function fact(n: number): number {
  let r = 1
  for (let i = 2; i <= n; i++) r *= i
  return r
}

/** n · (n − 1) · … · (n − k + 1) = n!/(n − k)!. */
export function falling(n: number, k: number): number {
  let r = 1
  for (let i = 0; i < k; i++) r *= n - i
  return r
}

/** The binomial coefficient C(n, k), exact for the sizes of this topic. */
export function binom(n: number, k: number): number {
  if (k < 0 || k > n) return 0
  const j = Math.min(k, n - k)
  let r = 1
  for (let i = 0; i < j; i++) r = (r * (n - i)) / (i + 1)
  return Math.round(r)
}

/** The factors n, n − 1, …, n − k + 1 as LaTeX: "8 \cdot 7 \cdot 6". */
export const fallingTex = (n: number, k: number) =>
  Array.from({ length: k }, (_, i) => String(n - i)).join(' \\cdot ')

/** A number in the locale's LaTeX notation (5’245’786). */
export const numTex = (t: Toolkit, v: number) => t.latex(E.num(v))

/** A signed number in brackets when negative: (−3). */
export const signedTex = (t: Toolkit, v: number) =>
  v < 0 ? `\\left(${numTex(t, v)}\\right)` : numTex(t, v)

export const binomTex = (n: number, k: number) => `\\binom{${n}}{${k}}`
export const factTex = (n: number) => `${n}!`

/** Rich math with a spoken form from a message. */
export const mathSaid = (tex: string, spoken: Said): Said => ({
  text: `$${tex}$`,
  spoken: spoken.spoken,
})

/** (n over k), read "k out of n". */
export const binomSaid = (t: Toolkit, n: number, k: number): Said =>
  mathSaid(binomTex(n, k), t.say('comb.read.binom', { n, k }))

/** n!, read "n factorial". */
export const factSaid = (t: Toolkit, n: number): Said =>
  mathSaid(factTex(n), t.say('comb.read.fact', { n }))

/** base^exp, read as a power. */
export const powSaid = (t: Toolkit, base: number, exp: number): Said => {
  const e = E.pow(base < 0 ? E.group(E.num(base)) : E.num(base), exp)
  return { text: t.math(e), spoken: t.speak(e) }
}

/** A letter string read letter by letter (ANANAS: "A, N, A, N, A, S"). */
export const wordSaid = (word: string): Said => ({ text: word, spoken: word.split('').join(', ') })

/** How often each letter occurs, most frequent first (ANANAS: [3, 2, 1]). */
export function multiplicities(word: string): number[] {
  const counts = new Map<string, number>()
  for (const ch of word) counts.set(ch, (counts.get(ch) ?? 0) + 1)
  return [...counts.values()].sort((a, b) => b - a)
}

/** 6!/(3! · 2!): the factorials of the repeated letters (1! left out). */
export const wordQuotientTex = (word: string) => {
  const reps = multiplicities(word).filter((m) => m > 1)
  return `\\frac{${factTex(word.length)}}{${reps.map(factTex).join(' \\cdot ')}}`
}

/** The number of different arrangements of a letter string. */
export const wordCount = (word: string) =>
  multiplicities(word).reduce((acc, m) => acc / fact(m), fact(word.length))

/** n! written out: 3 \cdot 2 \cdot 1. */
export const factorialTex = (n: number) => fallingTex(n, n)
