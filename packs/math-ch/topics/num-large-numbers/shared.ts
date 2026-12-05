/**
 * Helpers of the topic num.large-numbers (theory.md): digits and groups of
 * three, place-value tables, a number "as heard" (205 Tausend 30) and the
 * sign between two numbers.
 */
import { E, type Rational } from '@openmathesis/core'
import type { PlaceValueTableScene, Said, Toolkit } from '@openmathesis/pack-sdk'

export { same } from '../num-times-tables/helpers.ts'

export const n = (v: number | Rational) => E.num(v)

/** Digits from the left: 4560 → [4, 5, 6, 0]. */
export const digitsOf = (v: number): number[] => [...String(v)].map(Number)

export const digitCount = (v: number): number => String(v).length

/** The digit of v at place p (10^p). */
export const digitAt = (v: number, p: number): number => Math.floor(v / 10 ** p) % 10

/** Zeros at the end of v (z_v in theory.md section 6); 0 for v = 0. */
export function trailingZeros(v: number): number {
  let z = 0
  let x = v
  while (x > 0 && x % 10 === 0) {
    x /= 10
    z++
  }
  return z
}

/** Groups of three from the left: 3'000'250'000 → [3, 0, 250, 0]. */
export function groupsOf(v: number): number[] {
  const out: number[] = []
  let x = v
  do {
    out.unshift(x % 1000)
    x = Math.floor(x / 1000)
  } while (x > 0)
  return out
}

/** The number written by its groups: [3, 0, 250, 0] → 3'000'250'000. */
export const fromGroups = (groups: readonly number[]): number =>
  groups.reduce((sum, g) => sum * 1000 + g, 0)

/** A group as written after the first one: 30 → "030". */
export const padded = (g: number): string => String(g).padStart(3, '0')

/** The digits of v written one after the other: 205 and 30 → 20530. */
export const concat = (...parts: readonly (number | string)[]): number => Number(parts.join(''))

/** Places from 10^top down to the ones: [5, 4, 3, 2, 1, 0]. */
export const placesFrom = (top: number): number[] =>
  Array.from({ length: top + 1 }, (_, i) => top - i)

/** The digits of v in the columns `places`; places above its first digit stay empty. */
export function tableDigits(v: number, places: readonly number[]): (number | null)[] {
  const top = digitCount(v) - 1
  return places.map((p) => (p > top ? null : digitAt(v, p)))
}

/** A place-value table of one number (concealed when the item asks for the number). */
export function tableScene(v: number, top: number, conceal = false): PlaceValueTableScene {
  const places = placesFrom(top)
  return {
    type: 'place-value-table',
    places,
    rows: [{ digits: tableDigits(v, places) }],
    ...(conceal ? { conceal: true } : {}),
  }
}

/** Group names of a number as heard, from the left: billions, millions, thousands, ones. */
export const GROUP_UNITS = ['ones', 'th', 'mio', 'mrd'] as const

/**
 * A number as heard, group by group: "3 Milliarden 250 Tausend",
 * "205 Tausend 30". Empty groups are not said.
 */
export function heardSaid(t: Toolkit, groups: readonly number[]): Said {
  const parts = groups
    .map((k, i) => ({ k, unit: GROUP_UNITS[groups.length - 1 - i]! }))
    .filter((g) => g.k > 0)
    .map((g) => t.say('num.large.group', { k: g.k, unit: g.unit }))
  return {
    text: parts.map((p) => p.text).join(' '),
    spoken: parts.map((p) => p.spoken).join(' '),
  }
}

export type Rel = 'lt' | 'gt' | 'eq'
export const relOf = (a: number, b: number): Rel => (a < b ? 'lt' : a > b ? 'gt' : 'eq')
const SIGN: Readonly<Record<Rel, string>> = { lt: '<', gt: '>', eq: '=' }
/** Choice options for a sign: <, >, = (the answer is the index). */
export const SIGNS: readonly Rel[] = ['lt', 'gt', 'eq']
export const SIGN_OPTIONS: readonly string[] = ['$<$', '$>$', '$=$']

/** Two sides with a box between them, "98'500 □ 102'000"; read "98'500 und 102'000". */
export function boxedPair(t: Toolkit, left: Said, right: Said): Said {
  return {
    text: `${left.text} $\\square$ ${right.text}`,
    spoken: t.say('num.large.pair', { a: left, b: right }).spoken,
  }
}

/** "98'500 < 102'000", read "98'500 ist kleiner als 102'000". */
export function relationSaid(t: Toolkit, left: Said, right: Said, rel: Rel): Said {
  return {
    text: `${left.text} $${SIGN[rel]}$ ${right.text}`,
    spoken: t.say('num.large.read', { a: left, b: right, rel }).spoken,
  }
}

/** A number as a Said (math in the text, digits in the spoken form). */
export const numSaid = (t: Toolkit, v: number): Said => ({ text: t.math(n(v)), spoken: t.speak(v) })
