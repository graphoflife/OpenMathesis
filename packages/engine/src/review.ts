/**
 * The review ladder for mastered procedures and concepts (PLAN.md 8.2):
 * reviews after 1, 3, 7, 16, 35, 75 and 150 days. A passed review moves up a
 * rung; a failed one moves down two rungs and marks the skill shaky.
 */
import { REVIEW_FAIL_DROP, REVIEW_LADDER_DAYS } from './config.ts'
import type { ReviewState } from './types.ts'

const LAST = REVIEW_LADDER_DAYS.length - 1

export function startReview(day: number): ReviewState {
  return { since: day, rung: 0, due: day + REVIEW_LADDER_DAYS[0] }
}

export function passReview(review: ReviewState, day: number): ReviewState {
  const rung = Math.min(LAST, review.rung + 1)
  return { ...review, rung, due: day + REVIEW_LADDER_DAYS[rung]! }
}

export function failReview(review: ReviewState, day: number): ReviewState {
  const rung = Math.max(0, review.rung - REVIEW_FAIL_DROP)
  return { ...review, rung, due: day + REVIEW_LADDER_DAYS[rung]! }
}

export function isDue(review: ReviewState | undefined, day: number): boolean {
  return review !== undefined && review.due <= day
}
