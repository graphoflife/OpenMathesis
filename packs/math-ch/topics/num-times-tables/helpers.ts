/**
 * Small helpers for the number-strand topics that build on the times tables
 * (this folder, num-div-1digit, num-mul-semi): localized level names, number
 * sentences with a box, choice options in an order taken from the data.
 */
import { E, type Expr } from '@openmathesis/core'
import type { Said, Toolkit } from '@openmathesis/pack-sdk'

export const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const n = (v: number) => E.num(v)

/** The operator between two numbers in the locale: LaTeX and plain text (" \cdot ", " · "). */
function operator(t: Toolkit, op: 'mul' | 'div'): { latex: string; plain: string } {
  const both = op === 'mul' ? E.mul(n(1), n(2)) : E.divide(n(1), n(2))
  return { latex: t.latex(both).slice(1, -1), plain: t.plain(both).slice(1, -1) }
}

/**
 * A number sentence with one box, "□ · 8 = 56" or "56 : □ = 8"; `null` marks
 * the box. Prompts that show it give their own spoken form (`<key>.spoken`).
 */
export function boxedSentence(
  t: Toolkit,
  op: 'mul' | 'div',
  left: number | null,
  right: number | null,
  result: number | null,
): Said {
  const o = operator(t, op)
  const latex = (v: number | null) => (v === null ? '\\square' : t.latex(n(v)))
  const plain = (v: number | null) => (v === null ? '□' : t.num(v))
  return {
    text: `$${latex(left)}${o.latex}${latex(right)} = ${latex(result)}$`,
    spoken: `${plain(left)}${o.plain}${plain(right)} = ${plain(result)}`,
  }
}

/** a + a + … + a (count addends), the last one replaced by `last` when given. */
export function repeatedSum(count: number, a: number, last = a): Expr {
  return E.add(...Array.from({ length: count }, (_, i) => n(i === count - 1 ? last : a)))
}

/**
 * Choice options in the order shown: the canonical list rotated by `shift`
 * (stored in the data, so the right option is not always in the same place).
 */
export function shown<T>(ids: readonly T[], shift: number): T[] {
  const k = ((shift % ids.length) + ids.length) % ids.length
  return [...ids.slice(k), ...ids.slice(0, k)]
}

/** Where option `id` is shown. */
export const shownAt = <T>(ids: readonly T[], shift: number, id: T): number =>
  shown(ids, shift).indexOf(id)
