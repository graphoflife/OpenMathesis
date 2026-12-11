/**
 * Helpers of qty.proportion: money values and answer boxes. Money is kept in Rappen (whole numbers)
 * inside the data, so all arithmetic stays exact; it is written with `t.money`.
 */
import { rat, type AnswerValue } from '@openmathesis/core'
import { numberValue } from '@openmathesis/pack-sdk'
import type { InputSpec } from '@openmathesis/pack-sdk'

/** A money value for a bug answer. */
export const moneyValue = (rp: number): AnswerValue => numberValue(rat(rp, 100))

/** The answer box with a word after it: "□ Seiten" (units of measure: `unitInput` of the SDK). */
export const labelInput = (label: string): InputSpec => ({
  kind: 'number',
  keypad: 'decimal',
  unit: { text: label },
})

/** Integers from lo to hi in steps of `step`. */
export function range(lo: number, hi: number, step = 1): number[] {
  const out: number[] = []
  for (let v = lo; v <= hi; v += step) out.push(v)
  return out
}
