/**
 * Helpers of qty.proportion: money in running text, scene labels and answer boxes. Money is kept in
 * Rappen (whole numbers) inside the data, so all arithmetic stays exact.
 */
import { rat, type AnswerSpec, type AnswerValue } from '@openmathesis/core'
import type { InputSpec, Said, Toolkit } from '@openmathesis/pack-sdk'

/** "Fr. 7.20", "Fr. 8.–" (de-CH), read "7 Franken 20". */
export function money(t: Toolkit, rp: number): Said {
  const fr = Math.floor(rp / 100)
  const cents = rp - 100 * fr
  return t.say('qty.prop.money', {
    x: moneyLabel(t, rp),
    fr,
    rp: cents,
    cents: cents === 0 ? 'none' : fr === 0 ? 'only' : 'some',
  })
}

/** The number of a money amount for a scene label or table cell: "7.20", "8" (locale notation). */
export const moneyLabel = (t: Toolkit, rp: number): string =>
  t.num(rat(rp, 100), rp % 100 === 0 ? {} : { minFractionDigits: 2 })

/** A money answer: two places unless it is whole francs. */
export const moneyAnswer = (rp: number): AnswerSpec => ({
  kind: 'number',
  value: rat(rp, 100),
  ...(rp % 100 === 0 ? {} : { places: 2 }),
})

/** A money value for a bug answer. */
export const moneyValue = (rp: number): AnswerValue => ({ kind: 'number', value: rat(rp, 100) })

/** The answer box for money: "Fr. □". */
export const moneyInput = (t: Toolkit): InputSpec => ({
  kind: 'number',
  keypad: 'decimal',
  unit: { text: t.msg('qty.prop.unit.fr'), before: true },
})

/** The answer box with a unit after it: "□ cm". */
export const unitInput = (unit: string): InputSpec => ({
  kind: 'number',
  keypad: 'decimal',
  unit: { text: unit },
})

/** Integers from lo to hi in steps of `step`. */
export function range(lo: number, hi: number, step = 1): number[] {
  const out: number[] = []
  for (let v = lo; v <= hi; v += step) out.push(v)
  return out
}
