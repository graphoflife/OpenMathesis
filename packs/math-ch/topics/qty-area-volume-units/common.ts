/**
 * Helpers shared by the generators of qty.area-volume-units: decimals, unit pairs, the prompt,
 * steps and hint of a plain conversion.
 */
import { rat, type Rational, type Rng } from '@openmathesis/core'
import type { Said, Step, Toolkit } from '@openmathesis/pack-sdk'
import {
  convert,
  convertSteps,
  factorOf,
  isDown,
  placesOf,
  pow10,
  reasonSteps,
  T,
  tableStep,
  type Unit,
  unitSay,
  unitText,
} from './units.ts'

export type Pair<U extends Unit = Unit> = readonly [U, U]

/** A number with p decimal places (p ≥ 1), the last one not 0, whole part up to `maxWhole`. */
export function decimal(rng: Rng, maxWhole: number, p: number, minWhole = 0): Rational {
  const whole = rng.int(minWhole, maxWhole)
  const tail = rng.int(1, pow10(p) - 1)
  const fixed = tail % 10 === 0 ? tail + 1 : tail
  return rat(whole * pow10(p) + fixed, pow10(p))
}

/** v in `from` such that the answer in `to` is `answer`. */
export const fromAnswer = (answer: Rational, from: Unit, to: Unit): Rational =>
  convert(answer, to, from)

/** A pair in one of its two directions. */
export function oriented<U extends Unit>(rng: Rng, pairs: readonly Pair<U>[]): { from: U; to: U } {
  const [big, small] = rng.pick(pairs)
  return rng.chance(0.5) ? { from: big, to: small } : { from: small, to: big }
}

/** Is the (unordered) pair in the list? */
export const hasPair = (pairs: readonly Pair[], a: Unit, b: Unit): boolean =>
  pairs.some(([x, y]) => (x === a && y === b) || (x === b && y === a))

/** Prompt of a conversion: "How many cm² are in 4 dm²?" with the unit after the box. */
export function convertPrompt(t: Toolkit, key: string, q: Said, to: Unit) {
  return {
    ...t.say(key, { q, to: unitSay(t, to) }),
    input: { kind: 'number' as const, unit: { text: unitText(t, to) } },
  }
}

/** Steps of a plain conversion: why the factor, the unit table for decimals, the calculation. */
export function plainSteps(t: Toolkit, v: Rational, from: Unit, to: Unit): Step[] {
  const decimals = placesOf(v) > 0 || placesOf(convert(v, from, to)) > 0
  const table = decimals ? tableStep(t, v, from, to) : undefined
  return [...reasonSteps(t, from, to), ...(table ? [table] : []), ...convertSteps(t, v, from, to)]
}

export function directionHint(t: Toolkit, from: Unit, to: Unit): Said {
  const down = isDown(from, to)
  const F = factorOf(from, to)
  return t.say(`${T}.hint.${down ? 'down' : 'up'}`, {
    big: unitSay(t, down ? from : to, 1),
    F,
    small: unitSay(t, down ? to : from, F),
  })
}

/** v in `from` that gives `answer` when going down, or the answer itself when going up. */
export const placed = (n: Rational, from: Unit, to: Unit): Rational =>
  isDown(from, to) ? n : fromAnswer(n, from, to)
