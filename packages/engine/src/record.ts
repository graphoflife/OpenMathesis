/**
 * What one finished problem changes in the learner state (PLAN.md 8.1, 8.2): the skill's ability,
 * the area's placement, the skill behind a misconception, the card, mastery and reviews, traits.
 * One function per part, in the order `recordAttempt` runs them. Pure.
 */
import {
  BUG_SUBSKILL_WEIGHT,
  G_STEP_SHARE,
  INFER_KNOWN_P,
  PRIOR_SLOPE,
  PROBE_SPREAD,
  RECENT_SCORES,
  U_LEARNING,
} from './config.ts'
import { isTopLevel, skillOfTag } from './curriculum.ts'
import { factGrade, factKey, reviewFact } from './facts.ts'
import {
  areaAbility,
  effectiveCount,
  fluentMs,
  logit,
  meetsMastery,
  predictAt,
  priorTheta,
  scoreOf,
  sigmoid,
  skillLevel,
  skillState,
  stepSize,
  thetaOf,
} from './model.ts'
import { failReview, isDue, passReview, startReview } from './review.ts'
import { targetP, traitsAfterAttempt } from './traits.ts'
import type {
  AreaState,
  Attempt,
  Curriculum,
  EngineContext,
  GeneratorInfo,
  LearnerState,
  Level,
  SkillInfo,
  SkillState,
} from './types.ts'

export type LearnerEvent =
  | { readonly kind: 'mastered'; readonly skill: string }
  | { readonly kind: 'shaky'; readonly skill: string }
  | { readonly kind: 'recovered'; readonly skill: string }
  | { readonly kind: 'reviewed'; readonly skill: string }
  | { readonly kind: 'level'; readonly skill: string; readonly from: Level; readonly to: Level }

export interface AttemptOutcome {
  readonly learner: LearnerState
  readonly events: readonly LearnerEvent[]
  /** The score that entered the model. */
  readonly s: number
}

/** The attempt with what every part reads: its score, and the prediction it is measured against. */
interface Answer {
  readonly attempt: Attempt
  readonly info: SkillInfo
  readonly gen: GeneratorInfo
  readonly s: number
  readonly weight: number
  readonly guess: boolean
  /** θ of the skill before the answer, and the success it predicted. */
  readonly theta: number
  readonly p: number
  /** Practice of a skill not mastered yet: it gains from practice (8.1). */
  readonly learning: boolean
}

/** Update after one finished problem. */
export function recordAttempt(
  curriculum: Curriculum,
  learner: LearnerState,
  attempt: Attempt,
  ctx: EngineContext,
): AttemptOutcome {
  const { skill, day, evidence } = attempt
  const info = curriculum.skills.get(skill)
  const gen = curriculum.generators.get(attempt.generator)
  if (!info || !gen) return { learner, events: [], s: 0 }
  const { theta } = thetaOf(curriculum, learner, skill, ctx)
  const a: Answer = {
    attempt,
    info,
    gen,
    ...scoreOf(attempt),
    theta,
    p: predictAt(curriculum, theta, attempt.generator, attempt.level),
    learning: !evidence && !learner.skills[skill]?.review,
  }

  let next = withSkill(learner, skill, skillAfter(learner, a))
  // The level check places the area itself (calibration.ts).
  if (evidence !== 'calibration')
    next = {
      ...next,
      areas: { ...next.areas, [info.area]: areaAfter(curriculum, learner, a, ctx) },
    }
  next = misconceptionAfter(curriculum, next, a, ctx)
  next = cardAfter(next, a, ctx)
  const events: LearnerEvent[] = []
  if (!evidence) next = masteryAfter(curriculum, next, a, ctx, events)
  next = {
    ...next,
    traits: traitsAfterAttempt(
      next.traits,
      {
        s: a.s,
        hints: attempt.hints,
        solution: attempt.solution,
        skims: attempt.skims ?? 0,
        guess: a.guess,
        evidence: evidence !== undefined,
        ...(a.learning ? { residual: a.weight * (a.s - a.p) } : {}),
      },
      targetP(next.traits, ctx.schoolYear),
    ),
    days: next.days.at(-1) === day ? next.days : [...next.days, day].slice(-56),
  }

  const before = skillLevel(curriculum, learner, skill, ctx)
  const after = skillLevel(curriculum, next, skill, ctx)
  if (after.level !== before.level || after.inferred !== before.inferred)
    events.push({ kind: 'level', skill, from: before.level, to: after.level })
  return { learner: next, events, s: a.s }
}

const withSkill = (learner: LearnerState, id: string, st: SkillState): LearnerState => ({
  ...learner,
  skills: { ...learner.skills, [id]: st },
})

/** θ and the counters of the skill itself. */
function skillAfter(learner: LearnerState, a: Answer): SkillState {
  const { attempt, s, info } = a
  // Bounds inferred by the level check end with the first answer of the skill's own.
  const { floor: _floor, ceil: _ceil, ...st } = skillState(learner, attempt.skill)
  // Evidence takes a large step (U = 1); while a skill is being learned its ability moves, so the
  // step never falls below U_LEARNING.
  const u = attempt.evidence
    ? 1
    : Math.max(st.review ? 0 : U_LEARNING, stepSize(effectiveCount(st.n, st.lastDay, attempt.day)))
  const top = isTopLevel(a.gen.levels, attempt.level)
  const firstTry = s >= 1
  // A test-out check solved at the first try at the top level shows the skill: at least the bound
  // the level check infers for the skills below an answered one (PLAN.md 18 A).
  const shown =
    attempt.evidence === 'testOut' && firstTry && top ? info.bTop + logit(INFER_KNOWN_P) : -Infinity
  return {
    ...st,
    theta: Math.max(
      shown,
      a.theta + u * a.weight * (s - a.p) + (a.learning ? learner.traits.gain : 0),
    ),
    n: st.n + 1,
    practice: st.practice + (attempt.evidence ? 0 : 1),
    lastDay: attempt.day,
    recent: [...st.recent, s].slice(-RECENT_SCORES),
    top: st.top + (top ? 1 : 0),
    attempts: st.attempts + 1,
    firstTry: st.firstTry + (firstTry ? 1 : 0),
    hints: st.hints + attempt.hints,
    solutions: st.solutions + (attempt.solution ? 1 : 0),
    skims: st.skims + (attempt.skims ?? 0),
    guesses: st.guesses + (a.guess ? 1 : 0),
    bugs: attempt.bug ? { ...st.bugs, [attempt.bug]: (st.bugs[attempt.bug] ?? 0) + 1 } : st.bugs,
    times: firstTry ? [...st.times, attempt.ms].slice(-RECENT_SCORES) : st.times,
  }
}

/** G of the area: two fifths of the step (G_STEP_SHARE), measured against the prior alone. */
function areaAfter(
  curriculum: Curriculum,
  learner: LearnerState,
  { attempt, info, s, weight }: Answer,
  ctx: EngineContext,
): AreaState {
  const area = learner.areas[info.area] ?? {
    g: areaAbility(curriculum, learner, info.area, ctx),
    n: 0,
  }
  const pG = predictAt(curriculum, priorTheta(area.g, info), attempt.generator, attempt.level)
  const uG = stepSize(effectiveCount(area.n, area.lastDay, attempt.day))
  const discount = weight * guessDiscount(curriculum, attempt.generator, pG)
  const elo = (G_STEP_SHARE * uG * discount * (s - pG)) / PRIOR_SLOPE
  const moved = { ...area, g: area.g + elo, n: area.n + 1, lastDay: attempt.day }
  // While the placement is unsure (spread in years, from the level check), a check moves G by
  // what it tells about G, as in a Glicko update; practice, by the Elo step. Only checks tell
  // about the placement: what was practised tells about the practice (PLAN.md 18 A).
  if (!attempt.evidence || area.spread === undefined || area.spread < PROBE_SPREAD) return moved
  const spread = Math.sqrt(1 / (1 / area.spread ** 2 + PRIOR_SLOPE ** 2 * pG * (1 - pG) * discount))
  const sure = spread ** 2 * PRIOR_SLOPE * discount * (s - pG)
  return { ...moved, spread, g: area.g + (Math.abs(sure) > Math.abs(elo) ? sure : elo) }
}

/** A misconception of another skill counts a little against that skill. */
function misconceptionAfter(
  curriculum: Curriculum,
  learner: LearnerState,
  { attempt, s }: Answer,
  ctx: EngineContext,
): LearnerState {
  const sub = attempt.bug && s < 1 ? skillOfTag(curriculum, attempt.bug) : undefined
  if (!sub || sub === attempt.skill) return learner
  const st = skillState(learner, sub)
  const theta = thetaOf(curriculum, learner, sub, ctx).theta
  const p = sigmoid(theta - curriculum.skills.get(sub)!.bTop)
  const u = stepSize(effectiveCount(st.n, st.lastDay, attempt.day))
  return withSkill(learner, sub, { ...st, theta: theta - u * BUG_SUBSKILL_WEIGHT * p })
}

/**
 * Facts: one ts-fsrs card per fact. Only the first answer of a day moves the card; repeats within
 * the day move it through the session's relearning queue (words.ts).
 */
function cardAfter(
  learner: LearnerState,
  { attempt, gen, s }: Answer,
  ctx: EngineContext,
): LearnerState {
  if (!attempt.fact || !gen.facts) return learner
  const key = factKey(attempt.skill, attempt.fact)
  const card = learner.facts[key]
  if (card?.day === attempt.day) return learner
  const choice = (attempt.format ?? gen.format) === 'choice'
  const grade = factGrade(s, attempt.ms, fluentMs(ctx.schoolYear), choice)
  // Collected: right at the first try, typed, or chosen on a later day than the first meeting
  // (a choice on a card never seen can be a guess).
  const collect = s >= 1 && (!choice || card !== undefined)
  const known = card?.known ?? (collect ? attempt.at : undefined)
  const state = {
    ...reviewFact(card, grade, attempt.at),
    gen: attempt.generator,
    day: attempt.day,
    ...(known === undefined ? {} : { known }),
  }
  return { ...learner, facts: { ...learner.facts, [key]: state } }
}

/** Mastery and the review ladder, after practice. */
function masteryAfter(
  curriculum: Curriculum,
  learner: LearnerState,
  { attempt: { skill, day }, s }: Answer,
  ctx: EngineContext,
  events: LearnerEvent[],
): LearnerState {
  const st = learner.skills[skill]!
  if (!st.review) {
    if (!meetsMastery(curriculum, learner, skill, ctx)) return learner
    events.push({ kind: 'mastered', skill })
    return withSkill(learner, skill, { ...st, review: startReview(day), shaky: false })
  }
  if (s <= 0) {
    if (!st.shaky) events.push({ kind: 'shaky', skill })
    return withSkill(learner, skill, { ...st, review: failReview(st.review, day), shaky: true })
  }
  let after = st
  if (isDue(st.review, day)) {
    after = { ...st, review: passReview(st.review, day) }
    events.push({ kind: 'reviewed', skill })
  }
  const next = withSkill(learner, skill, after)
  if (!after.shaky || !meetsMastery(curriculum, next, skill, ctx)) return next
  events.push({ kind: 'recovered', skill })
  return withSkill(learner, skill, { ...after, shaky: false })
}

/**
 * How much an answer says about G when guessing passes 1/k of the time: the
 * gradient of the log-likelihood with a guessing floor, relative to the one
 * without (1 for free answers). A correct answer to a two-option item far
 * above the student is mostly luck and moves G little.
 */
function guessDiscount(curriculum: Curriculum, generator: string, p: number): number {
  const k = curriculum.generators.get(generator)?.choices
  if (!k || k <= 1) return 1
  const floor = 1 / k
  const known = Math.min(1, Math.max(0, (p - floor) / (1 - floor)))
  // (dp/dθ) / (p(1 − p)) with p = f + (1 − f)σ simplifies to σ / p.
  return known / Math.max(1e-6, p)
}
