/**
 * Personal traits (PLAN.md 8.7): about a dozen numbers per profile, kept on
 * the device, shown to the student on the "How I learn" screen and
 * overridable there.
 */
import {
  DRIFT_GUESS_RATE,
  DRIFT_QUIT_RATE,
  DRIFT_SOLUTION_RATE,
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
    hint: 0,
    solution: 0,
    skim: 0,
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
export function targetP(traits: Traits, schoolYear: number): number {
  const base =
    traits.challenge === 'balanced' && schoolYear <= 2 ? TARGET_P_YOUNG : TARGET_P[traits.challenge]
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
  if (drift === 0 && t.items >= 100 && t.hint < 0.03 && t.quitAfterError < 0.05) drift = -0.03
  return clamp(drift, -TARGET_DRIFT_MAX, TARGET_DRIFT_MAX)
}

export interface AttemptTraitInput {
  readonly s: number
  readonly hints: number
  readonly solution: boolean
  readonly skims: number
  readonly guess: boolean
}

export function traitsAfterAttempt(t: Traits, a: AttemptTraitInput): Traits {
  const next: Traits = {
    ...t,
    items: t.items + 1,
    success: ema(t.success, a.s >= 1 ? 1 : 0, TRAIT_EMA),
    hint: ema(t.hint, a.hints > 0 ? 1 : 0, TRAIT_EMA),
    solution: ema(t.solution, a.solution ? 1 : 0, TRAIT_EMA),
    skim: ema(t.skim, a.skims > 0 ? 1 : 0, TRAIT_EMA),
    guess: ema(t.guess, a.guess ? 1 : 0, TRAIT_EMA),
  }
  return { ...next, drift: driftOf(next) }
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
