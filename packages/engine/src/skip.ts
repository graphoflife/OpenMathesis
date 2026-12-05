/**
 * Skipping a problem (PLAN.md 8.4). By default a student may skip as often as
 * they like, at once. A teacher who sees a student skip too often can set a
 * limit for that student with a personal code (10.1): then the skip button
 * opens only after a share of the time the problem usually takes (longer for
 * long problems, shorter for quick ones), and only a few problems per
 * session may be skipped. A teacher practising has no limit.
 *
 * A skip is no answer: the skill's estimate does not move, only the skip
 * rate (`Traits.skip`), which the export shows the teacher.
 */
import { traitsAfterSkip } from './traits.ts'
import type { Curriculum, LearnerState } from './types.ts'

/** 0 free (default), 1 some, 2 few, 3 none. */
export type SkipLimit = 0 | 1 | 2 | 3
export const SKIP_LIMITS: readonly SkipLimit[] = [0, 1, 2, 3]

/** Typical seconds for a first answer, by input kind; each level above the first adds a share. */
const BASE_SECONDS: Readonly<Record<string, number>> = {
  choice: 15,
  number: 25,
  fraction: 40,
  expression: 60,
  equation: 60,
  ink: 40,
}
const DEFAULT_SECONDS = 30
const LEVEL_FACTOR = 0.25
/** Facts are recalled, not worked out. */
const FACT_SECONDS = 8

/** About how long a problem of this generator and level takes, in ms. */
export function expectedMs(curriculum: Curriculum, generator: string, level: number): number {
  const info = curriculum.generators.get(generator)
  if (!info) return DEFAULT_SECONDS * 1000
  if (info.facts) return FACT_SECONDS * 1000
  const base = BASE_SECONDS[info.format] ?? DEFAULT_SECONDS
  return Math.round(base * (1 + LEVEL_FACTOR * level) * 1000)
}

/** Share of the expected time after which the skip button opens. */
const WAIT_SHARE: Readonly<Record<SkipLimit, number>> = { 0: 0, 1: 0.5, 2: 1, 3: Infinity }
/** One skip per this many problems served in the session (plus one); 0: unlimited. */
const PER_PROBLEMS: Readonly<Record<SkipLimit, number>> = { 0: 0, 1: 4, 2: 10, 3: Infinity }

export interface SkipRule {
  /** Whether a skip button is shown at all. */
  readonly offered: boolean
  /** Milliseconds after the problem appears until the button opens. */
  readonly afterMs: number
}

/**
 * The rule for the current problem: `served` problems so far in the session
 * (this one included), `skipped` of them skipped.
 */
export function skipRule(
  limit: SkipLimit,
  expected: number,
  served: number,
  skipped: number,
): SkipRule {
  if (limit === 0) return { offered: true, afterMs: 0 }
  if (limit === 3) return { offered: false, afterMs: Infinity }
  const budget = Math.floor(served / PER_PROBLEMS[limit]) + 1
  if (skipped >= budget) return { offered: false, afterMs: Infinity }
  return { offered: true, afterMs: Math.round(expected * WAIT_SHARE[limit]) }
}

/** The learner after skipping a problem. */
export function recordSkip(learner: LearnerState): LearnerState {
  return { ...learner, traits: traitsAfterSkip(learner.traits) }
}
