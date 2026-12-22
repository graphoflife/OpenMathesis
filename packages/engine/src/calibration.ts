/**
 * Calibration (PLAN.md 8.5): a short adaptive placement per area. Items come
 * from the area's skills, chosen so that the predicted success under the
 * current estimate of G is about one half (the first ones easier, as if
 * starting a year below). The estimate is the posterior mean of G on a grid,
 * with a prior centred on the student's place in the school year; each answer
 * moves it by up to a school year at first. At the end the result spreads
 * through the prerequisite graph: a success makes the prerequisites probably
 * known, a miss makes the dependents probably not known.
 */
import type { Rng } from '@openmathesis/core'
import {
  CALIBRATION_FIRST_ITEMS,
  CALIBRATION_FIRST_TARGET_P,
  CALIBRATION_MAX_ITEMS,
  CALIBRATION_MAX_ITEMS_YOUNG,
  CALIBRATION_MIN_ITEMS,
  CALIBRATION_PRIOR_SD,
  FREE_PRIOR_SD,
  CALIBRATION_STOP_MISSES,
  CALIBRATION_STOP_SD,
  SHARED_PRIOR_SD,
  ZERO_BELOW_FIRST_SKILL,
  CALIBRATION_TARGET_P,
  INFER_KNOWN_P,
  INFER_UNKNOWN_P,
} from './config.ts'
import { ancestors, descendants, isPracticable } from './curriculum.ts'
import { recordAttempt } from './record.ts'
import { EMPTY_SKILL, expectedYear, logit, predictAt, priorAbility, priorTheta } from './model.ts'
import type {
  Attempt,
  CalibrationState,
  Choice,
  Curriculum,
  EngineContext,
  LearnerState,
  SkillState,
} from './types.ts'

/** Areas that have practicable skills and are not calibrated yet. */
export function areasToCalibrate(curriculum: Curriculum, learner: LearnerState): string[] {
  return [...curriculum.areas.keys()].filter(
    (area) =>
      learner.areas[area]?.calibrated === undefined &&
      [...curriculum.skills.values()].some(
        (s) => s.area === area && isPracticable(curriculum, s.id),
      ),
  )
}

export function maxCalibrationItems(schoolYear: number | undefined): number {
  return schoolYear !== undefined && schoolYear <= 2
    ? CALIBRATION_MAX_ITEMS_YOUNG
    : CALIBRATION_MAX_ITEMS
}

/**
 * Starts calibrating an area. The prior is centred on the school year (the
 * position reached so far this year) unless `start` gives a better guess, such
 * as the teacher's starting point for the class (8.5); it only speeds up
 * calibration, the answers decide. `ahead`: "Ich kann schon viel", the check starts one spread
 * above that guess (PLAN.md 18 A).
 */
export function startCalibration(
  curriculum: Curriculum,
  area: string,
  ctx: EngineContext,
  start?: { readonly g: number; readonly sd: number },
  ahead = false,
): CalibrationState {
  const free = expectedYear(curriculum, ctx, area) === undefined
  const wide = free ? FREE_PRIOR_SD : CALIBRATION_PRIOR_SD
  const priorSd = Math.max(CALIBRATION_STOP_SD, start?.sd ?? wide)
  const prior = (start?.g ?? priorAbility(curriculum, ctx, area)) + (ahead ? priorSd : 0)
  return {
    area,
    schoolYear: ctx.schoolYear,
    prior,
    priorSd,
    responses: [],
    g: prior,
    sd: priorSd,
    done: false,
  }
}

/** The next calibration item; undefined when the area has nothing left to ask. */
export function nextCalibrationItem(
  curriculum: Curriculum,
  cal: CalibrationState,
  rng: Rng,
): Choice | undefined {
  const asked = new Map<string, number>()
  for (const r of cal.responses) asked.set(r.skill, (asked.get(r.skill) ?? 0) + 1)
  const target =
    cal.responses.length < CALIBRATION_FIRST_ITEMS
      ? CALIBRATION_FIRST_TARGET_P
      : CALIBRATION_TARGET_P
  const options: { skill: string; generator: string; level: number; p: number; cost: number }[] = []
  for (const info of curriculum.skills.values()) {
    if (info.area !== cal.area || !isPracticable(curriculum, info.id)) continue
    const times = asked.get(info.id) ?? 0
    if (times >= 2) continue
    const theta = priorTheta(cal.g, info)
    for (const generator of info.generators) {
      const levels = curriculum.generators.get(generator)!.levels
      for (let level = 0; level < levels.length; level++) {
        const p = predictAt(curriculum, theta, generator, level)
        // Choose by the chance of knowing it, not of guessing it: with two options every
        // student has p ≥ 0.5, and a lucky guess far above the student would lift all its
        // prerequisites.
        const k = curriculum.generators.get(generator)!.choices
        const floor = k && k > 1 ? 1 / k : 0
        const known = (p - floor) / (1 - floor)
        options.push({
          skill: info.id,
          generator,
          level,
          p,
          cost: Math.abs(known - target) + 0.15 * times,
        })
      }
    }
  }
  if (!options.length) return undefined
  options.sort((a, b) => a.cost - b.cost)
  const best = options.slice(0, 3)
  const o = best[rng.int(0, best.length - 1)]!
  return {
    skill: o.skill,
    generator: o.generator,
    level: o.level,
    p: o.p,
    slot: 'stretch',
    reason: 'calibration',
  }
}

/** G from 0 to year 15 (the last school year, a Gymnasium's or a language's top level). */
const GRID = Array.from({ length: 301 }, (_, i) => i * 0.05)

/** Posterior mean and standard deviation of G given the responses. */
export function posterior(
  curriculum: Curriculum,
  prior: number,
  responses: CalibrationState['responses'],
  priorSd: number = CALIBRATION_PRIOR_SD,
): { g: number; sd: number } {
  const logs = GRID.map((g) => {
    let log = -((g - prior) ** 2) / (2 * priorSd ** 2)
    for (const r of responses) {
      const info = curriculum.skills.get(r.skill)
      if (!info) continue
      const p = Math.min(
        0.999,
        Math.max(0.001, predictAt(curriculum, priorTheta(g, info), r.generator, r.level, 0)),
      )
      // P predicts a first-try success; a second-try success (score 0.5) would bias G upward.
      log += r.s >= 1 ? Math.log(p) : Math.log(1 - p)
    }
    return log
  })
  const max = Math.max(...logs)
  const weights = logs.map((l) => Math.exp(l - max))
  const total = weights.reduce((a, b) => a + b, 0)
  const mean = GRID.reduce((a, g, i) => a + g * weights[i]!, 0) / total
  const variance = GRID.reduce((a, g, i) => a + (g - mean) ** 2 * weights[i]!, 0) / total
  return { g: mean, sd: Math.sqrt(variance) }
}

function shouldStop(curriculum: Curriculum, cal: CalibrationState): boolean {
  const n = cal.responses.length
  if (n >= maxCalibrationItems(cal.schoolYear)) return true
  if (n >= CALIBRATION_MIN_ITEMS && cal.sd < CALIBRATION_STOP_SD) return true
  // Three misses in a row at the lowest year tried: nothing easier to learn from.
  const last = cal.responses.slice(-CALIBRATION_STOP_MISSES)
  if (last.length === CALIBRATION_STOP_MISSES && last.every((r) => r.s <= 0)) {
    const year = (id: string) => curriculum.skills.get(id)?.year ?? 0
    const lowest = Math.min(...cal.responses.map((r) => year(r.skill)))
    if (last.every((r) => year(r.skill) <= lowest + 0.25)) return true
  }
  return false
}

/** Records a calibration answer; the area's G follows the running estimate. */
export function recordCalibration(
  curriculum: Curriculum,
  learner: LearnerState,
  cal: CalibrationState,
  attempt: Attempt,
  ctx: EngineContext,
): { learner: LearnerState; calibration: CalibrationState } {
  const outcome = recordAttempt(curriculum, learner, { ...attempt, evidence: 'calibration' }, ctx)
  const responses = [
    ...cal.responses,
    { skill: attempt.skill, generator: attempt.generator, level: attempt.level, s: outcome.s },
  ]
  const { g, sd } = posterior(curriculum, cal.prior, responses, cal.priorSd)
  let next: CalibrationState = { ...cal, responses, g, sd }
  next = { ...next, done: shouldStop(curriculum, next) }
  const area = outcome.learner.areas[cal.area] ?? { g, n: 0 }
  return {
    learner: {
      ...outcome.learner,
      areas: { ...outcome.learner.areas, [cal.area]: { ...area, g } },
    },
    calibration: next,
  }
}

/**
 * Ends calibration: G is set, the asked skills get their own θ from the
 * final estimate plus one large step per answer, and the graph inference
 * bounds the skills around them.
 */
export function finishCalibration(
  curriculum: Curriculum,
  learner: LearnerState,
  cal: CalibrationState,
  ctx: EngineContext,
): LearnerState {
  const skills: Record<string, SkillState> = { ...learner.skills }
  const asked = new Set(cal.responses.map((r) => r.skill))

  for (const id of asked) {
    const info = curriculum.skills.get(id)
    if (!info) continue
    let theta = priorTheta(cal.g, info)
    for (const r of cal.responses.filter((x) => x.skill === id)) {
      theta += r.s - predictAt(curriculum, theta, r.generator, r.level)
    }
    skills[id] = { ...(skills[id] ?? EMPTY_SKILL), theta }
  }

  const bound = (id: string, kind: 'floor' | 'ceil', value: number) => {
    const info = curriculum.skills.get(id)
    const st = skills[id] ?? EMPTY_SKILL
    if (!info || st.theta !== undefined) return
    if (kind === 'floor') {
      const floor = Math.max(st.floor ?? -Infinity, value)
      const next: SkillState = { ...st, floor }
      if (next.ceil !== undefined && next.ceil < floor) delete (next as { ceil?: number }).ceil
      skills[id] = next
    } else if (st.floor === undefined || st.floor < value) {
      skills[id] = { ...st, ceil: Math.min(st.ceil ?? Infinity, value) }
    }
  }
  // Misses first, so that successes win where they disagree.
  for (const r of cal.responses.filter((x) => x.s <= 0)) {
    for (const d of descendants(curriculum, r.skill)) {
      bound(d, 'ceil', curriculum.skills.get(d)!.bTop + logit(INFER_UNKNOWN_P))
    }
  }
  for (const r of cal.responses.filter((x) => x.s > 0)) {
    for (const a of ancestors(curriculum, r.skill)) {
      bound(a, 'floor', curriculum.skills.get(a)!.bTop + logit(INFER_KNOWN_P))
    }
  }

  const area = learner.areas[cal.area]
  return {
    ...learner,
    skills,
    areas: {
      ...learner.areas,
      [cal.area]: {
        g: cal.g,
        n: area?.n ?? 0,
        lastDay: ctx.day,
        calibrated: ctx.day,
        spread: cal.sd,
      },
    },
  }
}

/**
 * G of someone who knows nothing of an area: half a year below the earliest skill it builds on,
 * its own or a prerequisite in another area (decimals build on the numbers of year 1, so a
 * beginner's decimals are not placed at year 5). Undefined for an area without skills.
 */
function zeroOf(curriculum: Curriculum, area: string): number | undefined {
  const own = [...curriculum.skills.values()].filter((s) => s.area === area)
  if (own.length === 0) return undefined
  const years = own.flatMap((s) => [
    s.year,
    ...[...ancestors(curriculum, s.id)].map((a) => curriculum.skills.get(a)!.year),
  ])
  return Math.min(...years) - ZERO_BELOW_FIRST_SKILL
}

/**
 * "I start from zero" (user, 2026-12-10): the area is placed at its very first skills instead of
 * being tested. G is half a year below the lowest skill year of the area, with the narrow spread
 * of a finished calibration: nothing counts as known, the feed begins with the first skills (and
 * their lessons) and moves up as the answers come in.
 */
export function startFromZero(
  curriculum: Curriculum,
  learner: LearnerState,
  area: string,
  ctx: EngineContext,
): LearnerState {
  const zero = zeroOf(curriculum, area)
  if (zero === undefined) return learner
  const g = zero
  const cal = startCalibration(curriculum, area, ctx, { g, sd: CALIBRATION_STOP_SD })
  return finishCalibration(curriculum, learner, { ...cal, done: true }, ctx)
}

/**
 * Places an area without asking anything, when the student stops the level check before reaching
 * it. A teacher's starting point or the school year is the estimate; where neither says anything
 * (a free area: a language with CEFR levels, or a profile without a school year) the area starts
 * from zero, so that a guess never marks skills as known (user, 2026-12-10).
 */
export function placeUnasked(
  curriculum: Curriculum,
  learner: LearnerState,
  area: string,
  ctx: EngineContext,
  start?: { g: number; sd: number },
): LearnerState {
  if (!start && expectedYear(curriculum, ctx, area) === undefined) {
    return startFromZero(curriculum, learner, area, ctx)
  }
  return finishCalibration(curriculum, learner, startCalibration(curriculum, area, ctx, start), ctx)
}

/**
 * One level check per subject (PLAN.md 18 A): another area of the same subject is placed from the
 * check just finished instead of being tested again. It moves from its own starting guess (the
 * teacher's start, the school year or the middle of a free scale) by as much as the answers moved
 * the checked area, never below its first skills. Nothing counts as known from this alone: the
 * feed checks a prerequisite before building on it (scheduler rules, `unverified`).
 */
export function placeLike(
  curriculum: Curriculum,
  learner: LearnerState,
  area: string,
  ctx: EngineContext,
  from: CalibrationState,
  start?: { g: number; sd: number },
): LearnerState {
  if (from.responses.length === 0) return placeUnasked(curriculum, learner, area, ctx, start)
  const zero = zeroOf(curriculum, area)
  if (zero === undefined) return learner
  const base = start?.g ?? priorAbility(curriculum, ctx, area)
  const g = Math.max(zero, base + from.g - from.prior)
  const cal = startCalibration(curriculum, area, ctx, { g, sd: SHARED_PRIOR_SD })
  return finishCalibration(curriculum, learner, { ...cal, done: true }, ctx)
}
