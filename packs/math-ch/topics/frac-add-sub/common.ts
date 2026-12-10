/** Helpers shared by the generators of frac-add-sub. */
import { gcd } from '@openmathesis/core'

/** Proper reduced numerators for a denominator. */
export function numerators(d: number): number[] {
  const out: number[] = []
  for (let n = 1; n < d; n++) if (gcd(n, d) === 1) out.push(n)
  return out
}
