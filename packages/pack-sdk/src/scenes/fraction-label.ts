/** Labels on a fraction number line, shared by the description and the renderer. */

/** How a fraction scale shows a value: sign, whole part and fraction (num 0 for a whole number). */
export interface FractionLabel {
  readonly negative: boolean
  readonly whole: number
  readonly num: number
  readonly den: number
}

/**
 * The label of a value on a fraction number line: "3/4", "5/4" or, with `mixed`, "1 1/4"; whole
 * numbers stay whole. Undefined when the value is not a multiple of 1/den.
 */
export function fractionLabel(
  value: number,
  den: number,
  mixed = false,
): FractionLabel | undefined {
  const k = Math.round(value * den)
  if (Math.abs(k / den - value) > 1e-9) return undefined
  const a = Math.abs(k)
  const negative = k < 0
  if (a % den === 0) return { negative, whole: a / den, num: 0, den }
  if (mixed) return { negative, whole: Math.floor(a / den), num: a % den, den }
  return { negative, whole: 0, num: a, den }
}
