/**
 * Personal traits (PLAN.md 8.7): about a dozen numbers per profile, kept on
 * the device, shown to the student on the "How I learn" screen and
 * overridable there.
 */
import {
  DRIFT_BOLD_MISS_RATE,
  DRIFT_GUESS_RATE,
  DRIFT_QUIT_RATE,
  DRIFT_SOLUTION_RATE,
  GAIN_MAX,
  GAIN_RATE,
  PRACTICE_GAIN,
  STEER_INTEGRAL,
  STEER_RANGE,
  TARGET_DRIFT_MAX,
  TARGET_P,
  TARGET_P_YOUNG,
  TRAIT_EMA,
  TRAIT_SESSION_EMA,
  type Challenge,
} from './config.ts'
import type { Traits } from './types.ts'

export function newTraits(challenge: Challenge = 'balanced'): Traits {
  return {
    challenge,
    drift: 0,
    driftOff: false,
    success: 0.75,
    steer: 0,
    gain: PRACTICE_GAIN,
    hint: 0,
    solution: 0,
    miss: 0.2,
    skim: 0,
    skip: 0,
    guess: 0,
    quitAfterError: 0,
    minutes: 15,
    fatigue: 0,
    items: 0,
    sessions: 0,
    lessonVariant: {},
  }
}

/** The target success p* (8.3): the challenge setting, balanced is gentler in years 1–2, plus drift. */
export function targetP(traits: Traits, schoolYear: number | undefined): number {
  const young = schoolYear !== undefined && schoolYear <= 2
  const base =
    traits.challenge === 'balanced' && young ? TARGET_P_YOUNG : TARGET_P[traits.challenge]
  return base + (traits.driftOff ? 0 : traits.drift)
}

const ema = (old: number, value: number, weight: number) => old + weight * (value - old)
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x))

/**
 * Drift of p* from behaviour: frequent quitting after errors, many viewed
 * solutions or many guesses make the feed a little gentler; a student who
 * never needs help gets a little more challenge.
 */
export function driftOf(t: Traits): number {
  if (t.items < 30) return 0
  let drift =
    0.3 * Math.max(0, t.quitAfterError - DRIFT_QUIT_RATE) +
    0.3 * Math.max(0, t.solution - DRIFT_SOLUTION_RATE) +
    0.3 * Math.max(0, t.guess - DRIFT_GUESS_RATE)
  // More challenge only for a student who needs no help, does not quit, and rarely ends up
  // without a solution (fixes most errors on the second try).
  const help = t.hint + t.solution
  if (
    drift === 0 &&
    t.items >= 100 &&
    help < 0.05 &&
    t.quitAfterError < 0.05 &&
    t.miss < DRIFT_BOLD_MISS_RATE
  ) {
    drift = -0.03
  }
  return clamp(drift, -TARGET_DRIFT_MAX, TARGET_DRIFT_MAX)
}

export interface AttemptTraitInput {
  readonly s: number
  readonly hints: number
  readonly solution: boolean
  readonly skims: number
  readonly guess: boolean
  /** Calibration items aim at 50 %: they do not count toward the success rate. */
  readonly calibration?: boolean
  /** Score minus prediction on a skill being learned (feed only): tunes the learning gain. */
  readonly residual?: number
}

/** `pStar`: the target success in force for this item. */
export function traitsAfterAttempt(t: Traits, a: AttemptTraitInput, pStar: number): Traits {
  const ok = a.s >= 1 ? 1 : 0
  const next: Traits = {
    ...t,
    items: t.items + 1,
    ...(a.calibration
      ? {}
      : {
          success: ema(t.success, ok, TRAIT_EMA),
          steer: clamp(t.steer + STEER_INTEGRAL * (pStar - ok), -STEER_RANGE, STEER_RANGE),
        }),
    ...(a.residual === undefined
      ? {}
      : { gain: clamp(t.gain + GAIN_RATE * a.residual, 0, GAIN_MAX) }),
    hint: ema(t.hint, a.hints > 0 ? 1 : 0, TRAIT_EMA),
    solution: ema(t.solution, a.solution ? 1 : 0, TRAIT_EMA),
    miss: ema(t.miss, a.s <= 0 ? 1 : 0, TRAIT_EMA),
    skim: ema(t.skim, a.skims > 0 ? 1 : 0, TRAIT_EMA),
    guess: ema(t.guess, a.guess ? 1 : 0, TRAIT_EMA),
    skip: ema(t.skip ?? 0, 0, TRAIT_EMA),
  }
  return { ...next, drift: driftOf(next) }
}

/** A problem skipped: only the skip rate moves (skipping is no answer, PLAN.md 8.4). */
export function traitsAfterSkip(t: Traits): Traits {
  return { ...t, skip: ema(t.skip ?? 0, 1, TRAIT_EMA) }
}

export interface SessionTraitInput {
  readonly minutes: number
  /** The student left right after a miss. */
  readonly quitAfterError: boolean
  /** Accuracy of the first third minus the last third (undefined for short sessions). */
  readonly fatigue?: number
}

export function traitsAfterSession(t: Traits, s: SessionTraitInput): Traits {
  const next: Traits = {
    ...t,
    sessions: t.sessions + 1,
    minutes: t.sessions === 0 ? s.minutes : ema(t.minutes, s.minutes, TRAIT_SESSION_EMA),
    quitAfterError: ema(t.quitAfterError, s.quitAfterError ? 1 : 0, TRAIT_SESSION_EMA),
    fatigue: s.fatigue === undefined ? t.fatigue : ema(t.fatigue, s.fatigue, TRAIT_SESSION_EMA),
  }
  return { ...next, drift: driftOf(next) }
}
