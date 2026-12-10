/**
 * The learner state and its update after each attempt (PLAN.md 8.1, 8.2,
 * 8.7). Pure: every function returns a new state.
 */
import {
  BUG_SUBSKILL_WEIGHT,
  G_STEP_SHARE,
  INFER_KNOWN_P,
  PROBE_SPREAD,
  PRIOR_SLOPE,
  RECENT_SCORES,
  U_LEARNING,
  type Challenge,
} from './config.ts'
import { isTopLevel, skillOfTag } from './curriculum.ts'
import { factGrade, factKey, reviewFact } from './facts.ts'
import {
  areaAbility,
  EMPTY_SKILL,
  effectiveCount,
  priorAbility,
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
  type SkillLevel,
} from './model.ts'
import { failReview, isDue, passReview, startReview } from './review.ts'
import { newTraits, targetP, traitsAfterAttempt } from './traits.ts'
import type {
  AreaState,
  Attempt,
  Curriculum,
  EngineContext,
  Goal,
  LearnerState,
  Level,
  SkillState,
} from './types.ts'

/** A new learner: G of every area at the student's place in the school year. */
export function newLearner(
  curriculum: Curriculum,
  ctx: EngineContext,
  challenge: Challenge = 'balanced',
): LearnerState {
  const areas: Record<string, AreaState> = {}
  for (const id of curriculum.areas.keys())
    areas[id] = { g: priorAbility(curriculum, ctx, id), n: 0 }
  return {
    v: 1,
    areas,
    skills: {},
    facts: {},
    traits: newTraits(challenge),
    goals: [],
    twins: [],
    snapshots: [],
    days: [],
  }
}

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

const withSkill = (learner: LearnerState, id: string, st: SkillState): LearnerState => ({
  ...learner,
  skills: { ...learner.skills, [id]: st },
})

/** Update after one finished problem. */
export function recordAttempt(
  curriculum: Curriculum,
  learner: LearnerState,
  attempt: Attempt,
  ctx: EngineContext,
): AttemptOutcome {
  const info = curriculum.skills.get(attempt.skill)
  const gen = curriculum.generators.get(attempt.generator)
  if (!info || !gen) return { learner, events: [], s: 0 }
  const day = attempt.day
  const before: SkillLevel = skillLevel(curriculum, learner, attempt.skill, ctx)
  const { s, weight, guess } = scoreOf(attempt)
  // Evidence, not practice: a calibration answer or a check in the feed.
  const evidence = attempt.calibration === true || attempt.check === true

  // θ of the skill (calibration takes large steps: U = 1).
  const st = skillState(learner, attempt.skill)
  const theta0 = thetaOf(curriculum, learner, attempt.skill, ctx).theta
  const p = predictAt(curriculum, theta0, attempt.generator, attempt.level)
  // While a skill is being learned its ability moves; the step never falls below U_LEARNING.
  // A skill being learned: feed practice before mastery. It gains from practice (8.1).
  const learning = !evidence && !st.review
  const u = evidence
    ? 1
    : Math.max(st.review ? 0 : U_LEARNING, stepSize(effectiveCount(st.n, st.lastDay, day)))
  // A test-out check solved at the first try at the top level shows the skill: at least the bound
  // the level check infers for the skills below an answered one (PLAN.md 18 A).
  const shown =
    attempt.testOut && s >= 1 && isTopLevel(gen.levels, attempt.level)
      ? info.bTop + logit(INFER_KNOWN_P)
      : -Infinity
  const firstTry = s >= 1
  let skill: SkillState = {
    ...st,
    theta: Math.max(shown, theta0 + u * weight * (s - p) + (learning ? learner.traits.gain : 0)),
    n: st.n + 1,
    practice: st.practice + (evidence ? 0 : 1),
    lastDay: day,
    recent: [...st.recent, s].slice(-RECENT_SCORES),
    top: st.top + (isTopLevel(gen.levels, attempt.level) ? 1 : 0),
    attempts: st.attempts + 1,
    firstTry: st.firstTry + (firstTry ? 1 : 0),
    hints: st.hints + attempt.hints,
    solutions: st.solutions + (attempt.solution ? 1 : 0),
    skims: st.skims + (attempt.skims ?? 0),
    guesses: st.guesses + (guess ? 1 : 0),
    bugs: attempt.bug ? { ...st.bugs, [attempt.bug]: (st.bugs[attempt.bug] ?? 0) + 1 } : st.bugs,
    times: firstTry ? [...st.times, attempt.ms].slice(-RECENT_SCORES) : st.times,
  }
  delete (skill as { floor?: number }).floor
  delete (skill as { ceil?: number }).ceil

  let next: LearnerState = withSkill(learner, attempt.skill, skill)

  // G of the area moves at two fifths of the step (G_STEP_SHARE), measured against the prior alone.
  if (!attempt.calibration) {
    const area = learner.areas[info.area] ?? {
      g: areaAbility(curriculum, learner, info.area, ctx),
      n: 0,
    }
    const pG = predictAt(curriculum, priorTheta(area.g, info), attempt.generator, attempt.level)
    const uG = stepSize(effectiveCount(area.n, area.lastDay, day))
    // While the placement is unsure (spread in years, from the level check), a check moves G by
    // what it tells about G, as in a Glicko update; practice, by the Elo step. Only checks tell
    // about the placement: what was practised tells about the practice (PLAN.md 18 A).
    const discount = weight * guessDiscount(curriculum, attempt.generator, pG)
    const elo = (G_STEP_SHARE * uG * discount * (s - pG)) / PRIOR_SLOPE
    const unsure =
      attempt.check && area.spread !== undefined && area.spread >= PROBE_SPREAD
        ? area.spread
        : undefined
    const narrowed =
      unsure === undefined
        ? undefined
        : Math.sqrt(1 / (1 / unsure ** 2 + PRIOR_SLOPE ** 2 * pG * (1 - pG) * discount))
    const sure = narrowed === undefined ? 0 : narrowed ** 2 * PRIOR_SLOPE * discount * (s - pG)
    const spread = narrowed ?? area.spread
    const g = area.g + (Math.abs(sure) > Math.abs(elo) ? sure : elo)
    next = {
      ...next,
      areas: {
        ...next.areas,
        [info.area]: { ...area, g, n: area.n + 1, lastDay: day, ...(spread ? { spread } : {}) },
      },
    }
  }

  // A misconception of another skill counts a little against that skill.
  if (attempt.bug && s < 1) {
    const sub = skillOfTag(curriculum, attempt.bug)
    if (sub && sub !== attempt.skill) {
      const subState = skillState(next, sub)
      const subTheta = thetaOf(curriculum, next, sub, ctx).theta
      const subInfo = curriculum.skills.get(sub)!
      const pSub = sigmoid(subTheta - subInfo.bTop)
      const uSub = stepSize(effectiveCount(subState.n, subState.lastDay, day))
      next = withSkill(next, sub, {
        ...subState,
        theta: subTheta - uSub * BUG_SUBSKILL_WEIGHT * pSub,
      })
    }
  }

  // Facts: one ts-fsrs card per fact. Only the first answer of a day moves the card; repeats
  // within the day move it through the session's relearning queue (words.ts).
  const card =
    attempt.fact && gen.facts ? next.facts[factKey(attempt.skill, attempt.fact)] : undefined
  if (attempt.fact && gen.facts && card?.day !== day) {
    const choice = (attempt.format ?? gen.format) === 'choice'
    const grade = factGrade(s, attempt.ms, fluentMs(ctx.schoolYear), choice)
    const reviewed = reviewFact(card, grade, attempt.at)
    // Collected: right at the first try, typed, or chosen on a later day than the first meeting
    // (a choice on a card never seen can be a guess).
    const collect = firstTry && (!choice || card !== undefined)
    const known = card?.known ?? (collect ? attempt.at : undefined)
    const state = { ...reviewed, gen: attempt.generator, day }
    next = {
      ...next,
      facts: {
        ...next.facts,
        [factKey(attempt.skill, attempt.fact)]: known === undefined ? state : { ...state, known },
      },
    }
  }

  // Mastery and the review ladder.
  const events: LearnerEvent[] = []
  if (!evidence) {
    skill = next.skills[attempt.skill]!
    if (skill.review) {
      if (s <= 0) {
        skill = { ...skill, review: failReview(skill.review, day), shaky: true }
        if (!st.shaky) events.push({ kind: 'shaky', skill: attempt.skill })
      } else if (isDue(skill.review, day)) {
        skill = { ...skill, review: passReview(skill.review, day) }
        events.push({ kind: 'reviewed', skill: attempt.skill })
      }
      next = withSkill(next, attempt.skill, skill)
      if (skill.shaky && s > 0 && meetsMastery(curriculum, next, attempt.skill, ctx)) {
        next = withSkill(next, attempt.skill, { ...skill, shaky: false })
        events.push({ kind: 'recovered', skill: attempt.skill })
      }
    } else if (meetsMastery(curriculum, next, attempt.skill, ctx)) {
      next = withSkill(next, attempt.skill, { ...skill, review: startReview(day), shaky: false })
      events.push({ kind: 'mastered', skill: attempt.skill })
    }
  }

  next = {
    ...next,
    traits: traitsAfterAttempt(
      next.traits,
      {
        s,
        hints: attempt.hints,
        solution: attempt.solution,
        skims: attempt.skims ?? 0,
        guess,
        calibration: evidence,
        ...(learning ? { residual: weight * (s - p) } : {}),
      },
      targetP(next.traits, ctx.schoolYear),
    ),
    days: next.days.at(-1) === day ? next.days : [...next.days, day].slice(-56),
  }

  const after = skillLevel(curriculum, next, attempt.skill, ctx)
  if (after.level !== before.level || after.inferred !== before.inferred) {
    events.push({ kind: 'level', skill: attempt.skill, from: before.level, to: after.level })
  }
  return { learner: next, events, s }
}

/**
 * The student opened a sub-step of a skill that counted as known: a sign
 * that it needs review (PLAN.md 7.3). A mastered skill becomes due today.
 */
export function recordExpansion(learner: LearnerState, skill: string, day: number): LearnerState {
  const st = learner.skills[skill] ?? EMPTY_SKILL
  return withSkill(learner, skill, {
    ...st,
    expanded: st.expanded + 1,
    ...(st.review ? { review: { ...st.review, due: Math.min(st.review.due, day) } } : {}),
  })
}

/**
 * "Find my level again" (PLAN.md 8.5): the areas are forgotten (their G, the
 * abilities and review state of their skills, waiting twins), so the next
 * session calibrates them afresh. Facts, traits, goals and the practice days
 * stay. Counters go too: they described the old estimate.
 */
export function resetAreas(
  curriculum: Curriculum,
  learner: LearnerState,
  areas: readonly string[],
): LearnerState {
  const gone = new Set(areas)
  const inArea = (skill: string) => gone.has(curriculum.skills.get(skill)?.area ?? '')
  return {
    ...learner,
    areas: Object.fromEntries(Object.entries(learner.areas).filter(([id]) => !gone.has(id))),
    skills: Object.fromEntries(Object.entries(learner.skills).filter(([id]) => !inArea(id))),
    twins: learner.twins.filter((t) => !inArea(t.skill)),
  }
}

/** The student or the teacher sets the challenge. */
export function setChallenge(learner: LearnerState, challenge: Challenge): LearnerState {
  return { ...learner, traits: { ...learner.traits, challenge } }
}

/** The student switches the automatic adjustment of p* on or off. */
export function setDriftOff(learner: LearnerState, driftOff: boolean): LearnerState {
  return { ...learner, traits: { ...learner.traits, driftOff } }
}

// Goals (8.9) -----------------------------------------------------------------------------------

/** Adds a goal, replacing one with the same id. */
export function setGoal(learner: LearnerState, goal: Goal): LearnerState {
  return { ...learner, goals: [...learner.goals.filter((g) => g.id !== goal.id), goal] }
}

export function removeGoal(learner: LearnerState, id: string): LearnerState {
  return { ...learner, goals: learner.goals.filter((g) => g.id !== id) }
}

/** Goals whose due day has not passed. */
export function openGoals(learner: LearnerState, day: number): Goal[] {
  return learner.goals.filter((g) => g.due >= day)
}

/** Practicable skills a goal asks for. */
export function goalSkills(curriculum: Curriculum, goal: Goal): string[] {
  const wanted = goal.skills ? new Set(goal.skills) : undefined
  return goal.topics
    .flatMap((t) => curriculum.topics.get(t)?.skills ?? [])
    .filter((id) => (curriculum.skills.get(id)?.generators.length ?? 0) > 0)
    .filter((id) => !wanted || wanted.has(id))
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
