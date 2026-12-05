/** Random sets of coins and notes for an amount (values in rappen), built without retries. */
import type { Rng } from '@openmathesis/core'
import { greedy } from './common.ts'

/** How a piece can be changed into smaller real pieces (50 Rp. = 20 + 20 + 10 Rp.). */
const SPLIT: Readonly<Record<number, readonly number[]>> = {
  5000: [2000, 2000, 1000],
  2000: [1000, 1000],
  1000: [500, 500],
  500: [200, 200, 100],
  200: [100, 100],
  100: [50, 50],
  50: [20, 20, 10],
  20: [10, 10],
  10: [5, 5],
}

/**
 * Pieces worth `amount`, from `values` only: the fewest pieces first, then
 * some pieces changed into smaller ones (at least `min`, at most `max`
 * pieces), in random order. The greedy split must have at most `max` pieces.
 */
export function makePieces(
  rng: Rng,
  amount: number,
  values: readonly number[],
  min: number,
  max: number,
): number[] {
  const pieces = greedy(amount, values)
  const splittable = () =>
    pieces
      .map((p, i) => ({ i, parts: SPLIT[p] }))
      .filter(
        (s): s is { i: number; parts: readonly number[] } =>
          s.parts !== undefined &&
          s.parts.every((v) => values.includes(v)) &&
          pieces.length - 1 + s.parts.length <= max,
      )
  let extra = rng.int(0, 2)
  for (;;) {
    const options = splittable()
    if (options.length === 0 || (pieces.length >= min && extra <= 0)) break
    const { i, parts } = rng.pick(options)
    pieces.splice(i, 1, ...parts)
    extra--
  }
  return rng.shuffle(pieces)
}
