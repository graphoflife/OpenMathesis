/**
 * Helpers shared by the generators of frac-basics: ranges and sums, coprime numerators, math as a
 * message argument and steps that open a times-table fact.
 */
import { gcd, type Expr } from '@openmathesis/core'
import { type Said, type Step, type Toolkit, speakMath } from '@openmathesis/pack-sdk'
import { factSub, type FactData } from '../num-times-tables/generators.ts'

export const range = (n: number): number[] => Array.from({ length: n }, (_, i) => i)
export const total = (xs: readonly number[]): number => xs.reduce((s, x) => s + x, 0)
export const byValue = (x: number, y: number) => x - y

/** Proper numerators of b that share no divisor with it. */
export function coprime(b: number): number[] {
  return range(b).filter((r) => r > 0 && gcd(r, b) === 1)
}

/**
 * Math as a message argument. A mixed-number node has fields `n` and `d` and
 * would be taken for a Rational (by message arguments and by `t.speak`), so it
 * goes in as finished text, spoken with `speakMath`.
 */
export function mathSaid(t: Toolkit, e: Expr): Said {
  return { text: t.math(e), spoken: speakMath(e, t.locale) }
}

/** A step that can open the times-table fact behind it (only for facts up to 10 · 10). */
export function factStep(said: Said, uses: string, fact: FactData): Step {
  const small = fact.a >= 1 && fact.a <= 10 && fact.b >= 1 && fact.b <= 10
  return small ? { ...said, uses, sub: factSub(fact) } : { ...said, uses }
}
