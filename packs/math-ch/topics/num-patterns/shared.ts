/**
 * Helpers shared by the generators of num.patterns: level names, number rows
 * with a box, and the facts to 20 a wall or triangle step can open into.
 */
import { E } from '@openmathesis/core'
import type { Said, Step, Toolkit } from '@openmathesis/pack-sdk'
import type { Add20Data } from '../num-add-sub-20/generators.ts'
import type { Sub20CrossData } from '../num-add-sub-20/sub20-cross.ts'

export const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

export const n = (value: number) => E.num(value)

/** The minus sign of plain text and scene labels (U+2212). */
export const MINUS = String.fromCharCode(0x2212)

/** "+5" or "−4" as a jump label. */
export const stepLabel = (k: number) => (k < 0 ? `${MINUS}${-k}` : `+${k}`)

/** A list of numbers with the asked place as a box: "3, 8, □, 18" (spoken "…" for the box). */
export function rowSaid(t: Toolkit, items: readonly (number | null)[]): Said {
  return {
    text: items.map((x) => (x === null ? '□' : t.num(x))).join(', '),
    spoken: items.map((x) => (x === null ? '…' : t.num(x))).join(', '),
  }
}

/**
 * a + b as a step that opens into num.add20.cross when it is one of its facts
 * (both 3–9, different, sum 11–17).
 */
export function addFact(a: number, b: number): Pick<Step, 'uses' | 'sub'> {
  const sum = a + b
  if (a < 3 || b < 3 || a > 9 || b > 9 || a === b || sum < 11 || sum > 17) return {}
  const data: Add20Data = { a, b, missing: 'sum' }
  return {
    uses: 'num.add20.cross',
    sub: { skill: 'num.add20.cross', generator: 'num.add20.cross.basic', data },
  }
}

/** m − s as a step that opens into num.sub20.cross when it is one of its facts. */
export function subFact(m: number, s: number): Pick<Step, 'uses' | 'sub'> {
  const d = m - s
  if (s < 3 || d < 3 || s > 9 || d > 9 || s === d || m < 11) return {}
  const data: Sub20CrossData = { m, s, missing: 'diff', up: false }
  return {
    uses: 'num.sub20.cross',
    sub: { skill: 'num.sub20.cross', generator: 'num.sub20.cross.basic', data },
  }
}

/**
 * The values of a "what happens?" choice in the order shown: ascending, so the
 * right one moves with the data. `c` 0 is "stays the same".
 */
export function changeOptions(values: readonly number[]): number[] {
  return [...new Set(values)].sort((x, y) => x - y)
}
