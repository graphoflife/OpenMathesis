/**
 * The learner state's life apart from answers (record.ts): a new learner, "find my level again",
 * settings and goals (PLAN.md 8.1, 8.7, 8.9). Pure: every function returns a new state.
 */
import type { Challenge } from './config.ts'
import { isPracticable } from './curriculum.ts'
import { EMPTY_SKILL, priorAbility } from './model.ts'
import { newTraits } from './traits.ts'
import type { AreaState, Curriculum, EngineContext, Goal, LearnerState } from './types.ts'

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

/**
 * The student opened a sub-step of a skill that counted as known: a sign
 * that it needs review (PLAN.md 7.3). A mastered skill becomes due today.
 */
export function recordExpansion(learner: LearnerState, skill: string, day: number): LearnerState {
  const st = learner.skills[skill] ?? EMPTY_SKILL
  const after = {
    ...st,
    expanded: st.expanded + 1,
    ...(st.review ? { review: { ...st.review, due: Math.min(st.review.due, day) } } : {}),
  }
  return { ...learner, skills: { ...learner.skills, [skill]: after } }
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
    .filter((id) => isPracticable(curriculum, id))
    .filter((id) => !wanted || wanted.has(id))
}
