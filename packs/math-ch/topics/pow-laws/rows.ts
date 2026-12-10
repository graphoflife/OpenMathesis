/** Rows of math in running text, separated by commas (10³ = 1000, 10² = 100). */
import type { Equation, Expr } from '@openmathesis/core'
import type { Said, Toolkit } from '@openmathesis/pack-sdk'

/** Several rows, each shown as math and read by core, separated by commas. */
export function list(t: Toolkit, items: readonly (Expr | Equation)[]): Said {
  const said = items.map((e) => t.mathSaid(e))
  return {
    text: said.map((s) => s.text).join(', '),
    spoken: said.map((s) => s.spoken).join(', '),
  }
}
