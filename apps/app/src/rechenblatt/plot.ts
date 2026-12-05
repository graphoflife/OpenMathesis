/**
 * Numbers for the graph and the value table of a function line (Rechenblatt
 * v2): the term evaluated exactly at each x, then as a decimal for drawing.
 * A point where the term is undefined (division by 0) is a gap.
 */
import { evaluate, R, type Expr, type Rational } from '@openmathesis/core'

/** The drawn window: x and y from −10 to 10, one unit per grid line. */
export const WINDOW = { min: -10, max: 10 } as const
/** Samples across the window: enough for a smooth parabola, cheap enough to redraw while sliding. */
export const SAMPLES = 161

/** The value at x, or undefined where the term has no value. */
export function valueAt(expr: Expr, x: Rational): Rational | undefined {
  try {
    return evaluate(expr, { x })
  } catch {
    return undefined
  }
}

/** Points of the graph; `null` breaks the line (no value, or far outside the window). */
export function sample(expr: Expr, samples = SAMPLES): ([number, number] | null)[] {
  const out: ([number, number] | null)[] = []
  const span = WINDOW.max - WINDOW.min
  for (let i = 0; i < samples; i++) {
    // Steps of 1/8 keep every x exact and include the whole numbers.
    const x = R.rat(Math.round((WINDOW.min + (span * i) / (samples - 1)) * 8), 8)
    const y = valueAt(expr, x)
    const n = y === undefined ? NaN : R.toNumber(y)
    out.push(Number.isFinite(n) && Math.abs(n) < 1e4 ? [R.toNumber(x), n] : null)
  }
  return out
}

/** The x values of the value table. */
export const TABLE_X = [-3, -2, -1, 0, 1, 2, 3] as const
