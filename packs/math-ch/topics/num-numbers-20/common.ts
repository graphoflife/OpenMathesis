/**
 * Helpers shared by the generators of num-numbers-20: the ones of a teen number, the twenty-frame
 * and the number line, lists of numbers and the relation of two numbers (<, =, >) in words.
 */
import { E } from '@openmathesis/core'
import type { NumberLineScene, Said, Toolkit, TwentyFrameScene } from '@openmathesis/pack-sdk'
import { MINUS } from '../num-add-sub-20/generators.ts'

export const n = (value: number) => E.num(value)

/** The ones of a teen number, the ten of 20 counted as 10. */
export const onesOf = (x: number) => (x >= 10 && x < 20 ? x - 10 : x)

/** The Zahlendreher rule: 10·u + 1 for 12–19 (theory.md section 6). */
export const reversed = (x: number) => (x >= 12 && x <= 19 ? 10 * (x - 10) + 1 : undefined)

/** A twenty-frame with groups of counters, filled row by row. */
export function frame(groups: readonly [number, 'a' | 'b'][], conceal = false): TwentyFrameScene {
  const counters = groups.filter(([count]) => count > 0).map(([count, tone]) => ({ count, tone }))
  return conceal ? { type: 'twenty-frame', counters, conceal } : { type: 'twenty-frame', counters }
}

/** The number line 0–20 with a tick per number and labels every five (theory.md section 4). */
export function line(
  extra: Pick<NumberLineScene, 'marks' | 'jumps' | 'conceal'>,
  min = 0,
  max = 20,
  labelEvery = 5,
): NumberLineScene {
  return { type: 'number-line', min, max, tick: 1, labelEvery, ...extra }
}

/** "+2" or "−1" as a jump label. */
export const stepLabel = (k: number) => (k < 0 ? `${MINUS}${-k}` : `+${k}`)

/** A plain list of numbers with the asked place as a box: "8, 9, 10, □". */
export function rowSaid(t: Toolkit, items: readonly (number | null)[]): Said {
  const text = items.map((x) => (x === null ? '□' : t.num(x))).join(', ')
  return { text, spoken: items.map((x) => (x === null ? '…' : t.num(x))).join(', ') }
}

export const relOf = (a: number, b: number) => (a < b ? 'lt' : a > b ? 'gt' : 'eq')
const SIGN = { lt: '<', gt: '>', eq: '=' } as const

/** "12 > 9", read "12 ist grösser als 9". */
export function relation(t: Toolkit, a: number, b: number): Said {
  const rel = relOf(a, b)
  return {
    text: `$${t.latex(n(a))} ${SIGN[rel]} ${t.latex(n(b))}$`,
    spoken: t.say('num.compare20.read', { a, b, rel }).spoken,
  }
}

/** A sorted chain "6 < 9 < 13 < 17", read as the list of numbers. */
export function chain(t: Toolkit, numbers: readonly number[]): Said {
  const sorted = [...numbers].sort((x, y) => x - y)
  return {
    text: `$${sorted.map((x) => t.latex(n(x))).join(' < ')}$`,
    spoken: sorted.map((x) => t.num(x)).join(', '),
  }
}
