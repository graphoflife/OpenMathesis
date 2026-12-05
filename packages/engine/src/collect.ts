/**
 * Surprise collectibles (PLAN.md 11: "occasional surprise collectibles for
 * effort and persistence rather than announced prizes"). After each round
 * the effort shown in it adds up: problems worked on, problems solved on the
 * second try, skills mastered, and coming back on a new day. Correctness on
 * the first try is not counted on its own, so a student who struggles earns
 * as fast as one who finds it easy. When the sum passes a threshold that
 * nobody sees, a sticker the student does not have yet turns up; the next
 * threshold is drawn anew. There is no counter, no "3 more to go", no rank.
 */
import type { Rng } from '@openmathesis/core'

export interface CollectState {
  /** Effort since the last find. */
  readonly points: number
  /** Effort needed for the next find (hidden). */
  readonly threshold: number
  /** Day number of the last round, for "came back on a new day". */
  readonly lastDay?: number
  /** Sticker keys found, in order. */
  readonly owned: readonly string[]
}

export interface RoundEffort {
  /** Problems answered (skips do not count). */
  readonly attempts: number
  /** Problems solved after a second try, a hint or the worked solution (summarizeSession). */
  readonly persisted: number
  /** Skills mastered in the round. */
  readonly mastered: number
  /** Today's day number. */
  readonly day: number
}

export const COLLECT = {
  /** The first find comes after the first real round. */
  firstAfterAttempts: 5,
  thresholdMin: 25,
  thresholdMax: 45,
  perAttempt: 1,
  perPersisted: 2,
  perMastered: 5,
  newDay: 4,
} as const

export const EMPTY_COLLECTION: CollectState = {
  points: 0,
  threshold: COLLECT.thresholdMin,
  owned: [],
}

/**
 * Adds a round's effort; returns the new state and the sticker found, if any.
 * `pool` is every sticker key available on the device; one not yet owned is
 * drawn with `rng`. When all are owned, the effort keeps adding up for later
 * (a new theme pack brings new stickers).
 */
export function collectAfterRound(
  state: CollectState,
  effort: RoundEffort,
  pool: readonly string[],
  rng: Rng,
): { state: CollectState; found?: string } {
  if (effort.attempts <= 0) return { state }
  const newDay = state.lastDay !== undefined && effort.day > state.lastDay
  const points =
    state.points +
    effort.attempts * COLLECT.perAttempt +
    effort.persisted * COLLECT.perPersisted +
    effort.mastered * COLLECT.perMastered +
    (newDay ? COLLECT.newDay : 0)
  const next: CollectState = { ...state, points, lastDay: effort.day }
  const owned = new Set(state.owned)
  const open = pool.filter((key) => !owned.has(key))
  const first = state.owned.length === 0 && effort.attempts >= COLLECT.firstAfterAttempts
  if (open.length === 0 || (!first && points < state.threshold)) return { state: next }
  const found = rng.pick(open)
  return {
    found,
    state: {
      ...next,
      points: first ? 0 : points - state.threshold,
      threshold: rng.int(COLLECT.thresholdMin, COLLECT.thresholdMax),
      owned: [...state.owned, found],
    },
  }
}
