/**
 * Helpers of the topic num.multiples-divisors (theory.md section 1): divisors,
 * primes, prime factors, lists of numbers and yes/no options.
 */
import { E, type Equation, type Expr } from '@openmathesis/core'
import type { Rich, Said, Toolkit } from '@openmathesis/pack-sdk'

export { same } from '../num-times-tables/helpers.ts'

export const n = (v: number): Expr => E.num(v)

/** All divisors of v in order: 36 → 1, 2, 3, 4, 6, 9, 12, 18, 36. */
export function divisorsOf(v: number): number[] {
  const out: number[] = []
  for (let d = 1; d <= v; d++) if (v % d === 0) out.push(d)
  return out
}

export function isPrime(v: number): boolean {
  if (v < 2) return false
  for (let p = 2; p * p <= v; p++) if (v % p === 0) return false
  return true
}

/** The smallest divisor above 1 (v itself for a prime). */
export function smallestPrime(v: number): number {
  for (let p = 2; p * p <= v; p++) if (v % p === 0) return p
  return v
}

/** The prime factors of v in order, with repeats: 60 → 2, 2, 3, 5. */
export function primeFactors(v: number): number[] {
  const out: number[] = []
  let x = v
  for (let p = 2; x > 1; p++) {
    while (x % p === 0) {
      out.push(p)
      x /= p
    }
  }
  return out
}

/** Primes from `from` to `to`. */
export const primesBetween = (from: number, to: number): number[] =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i).filter(isPrime)

/** "1, 2, 3, 6" in the locale's notation, as text and speech. */
export function listSaid(t: Toolkit, values: readonly number[]): Said {
  const text = values.map((v) => t.num(v)).join(', ')
  return { text, spoken: text }
}

/** Several expressions in a row, "1 · 36, 2 · 18", read one after the other. */
export function mathList(t: Toolkit, items: readonly (Expr | Equation)[]): Said {
  return {
    text: items.map((e) => t.math(e)).join(', '),
    spoken: items.map((e) => t.speak(e)).join(', '),
  }
}

/** A product of factors, `2 · 2 · 3 · 5`. */
export const productExpr = (factors: readonly number[]): Expr =>
  factors.length === 1 ? n(factors[0]!) : E.mul(...factors.map(n))

/** Yes and no as choice options (index 0 = yes). */
export const yesNo = (t: Toolkit): Rich[] => [
  t.msg('num.multiples-divisors.yes'),
  t.msg('num.multiples-divisors.no'),
]

/** "36 = 4 · □", read "36 ist 4 mal wie viel?". */
export function missingFactorSaid(t: Toolkit, product: number, factor: number): Said {
  return {
    text: `$${t.latex(n(product))} = ${t.latex(n(factor))} \\cdot \\square$`,
    spoken: t.say('num.multiples-divisors.read-factor', { n: product, a: factor }).spoken,
  }
}
