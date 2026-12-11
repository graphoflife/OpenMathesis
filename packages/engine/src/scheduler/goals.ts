/**
 * Goals with a due day (PLAN.md 8.9): how far a goal is, and the goal that takes its share of the
 * feed now.
 */
import {
  DEFAULT_DAYS_PER_WEEK,
  GAIN_PACING_MIN,
  GOAL_CONFIRM_ITEMS,
  GOAL_LEARN_ITEMS,
  GOAL_REVISION_DAYS,
  GOAL_SHARE_MIN,
  MIX_SHARE_MIN,
  SECURE_P,
  SPINE_WEIGHT_PER_YEAR,
} from '../config.ts'
import { ancestors, isPracticable } from '../curriculum.ts'
import { goalSkills, openGoals } from '../learner.ts'
import { logit, satisfiedSet, skillLevel, thetaOf } from '../model.ts'
import type { Curriculum, EngineContext, Goal, LearnerState } from '../types.ts'
import type { Pools, Scored } from './candidates.ts'

/** Items a typical session holds, for goal pacing. */
const ITEMS_PER_SESSION = 20

/** Practice days per week from the last four weeks; a default until two weeks are known. */
export function daysPerWeek(learner: LearnerState, day: number): number {
  const recent = learner.days.filter((d) => d > day - 28)
  if (learner.days.length === 0 || day - learner.days[0]! < 14) return DEFAULT_DAYS_PER_WEEK
  return Math.max(1, (recent.length / Math.min(28, day - learner.days[0]!)) * 7)
}

export interface GoalStatus {
  readonly goal: Goal
  readonly skills: readonly string[]
  /** Skills that are secure or mastered from the student's own attempts. */
  readonly met: readonly string[]
  /** Items estimated to make every skill secure. */
  readonly need: number
  /** need ÷ items expected until the due day; above 1 the goal is behind. */
  readonly pressure: number
}

/** Items a skill still needs to become secure from the student's own answers (8.9). */
export function itemsToSecure(
  curriculum: Curriculum,
  learner: LearnerState,
  skill: string,
  ctx: EngineContext,
): number {
  const { level, inferred } = skillLevel(curriculum, learner, skill, ctx)
  if (level === 'secure' || level === 'mastered') return inferred ? GOAL_CONFIRM_ITEMS : 0
  const info = curriculum.skills.get(skill)!
  const gap = logit(SECURE_P) - (thetaOf(curriculum, learner, skill, ctx).theta - info.bTop)
  const gain = Math.max(GAIN_PACING_MIN, learner.traits.gain)
  return Math.max(GOAL_LEARN_ITEMS, Math.ceil(gap / gain))
}

/** `satisfied` is `satisfiedSet` of the same learner and context when the caller has it already. */
export function goalStatus(
  curriculum: Curriculum,
  learner: LearnerState,
  goal: Goal,
  ctx: EngineContext,
  satisfied: ReadonlySet<string> = satisfiedSet(curriculum, learner, ctx),
): GoalStatus {
  const skills = goalSkills(curriculum, goal)
  const inGoal = new Set(skills)
  const met: string[] = []
  let need = 0
  const before = new Set<string>()
  for (const id of skills) {
    const items = itemsToSecure(curriculum, learner, id, ctx)
    if (items === 0) met.push(id)
    need += items
    // Prerequisites that are not there yet come first.
    for (const a of ancestors(curriculum, id)) {
      if (!inGoal.has(a) && !satisfied.has(a) && isPracticable(curriculum, a)) {
        before.add(a)
      }
    }
  }
  for (const a of before) need += itemsToSecure(curriculum, learner, a, ctx)
  const daysLeft = Math.max(1, goal.due - ctx.day + 1)
  const practiceDays = Math.max(1, (daysLeft * daysPerWeek(learner, ctx.day)) / 7)
  return { goal, skills, met, need, pressure: need / (practiceDays * ITEMS_PER_SESSION) }
}

export interface GoalPick {
  readonly goal: Goal
  readonly share: number
  readonly candidates: Scored[]
  readonly revision: boolean
}

export function goalPick(
  curriculum: Curriculum,
  learner: LearnerState,
  ctx: EngineContext,
  pools: Pools,
): GoalPick | undefined {
  let best: GoalPick | undefined
  let bestPressure = -1
  const allowed = pools.allowedSet
  for (const goal of openGoals(learner, ctx.day)) {
    const status = goalStatus(curriculum, learner, goal, ctx, pools.satisfied)
    const met = new Set(status.met)
    const unmet = status.skills.filter((id) => !met.has(id) && allowed.has(id))
    let candidates: Scored[]
    let revision = false
    let share: number
    if (unmet.length) {
      // Unmet goal skills whose prerequisites are there; otherwise the frontier toward them.
      const frontier = new Set<string>()
      for (const id of unmet) {
        const info = curriculum.skills.get(id)!
        if (info.prerequisites.every((p) => pools.satisfied.has(p))) frontier.add(id)
        else {
          for (const a of ancestors(curriculum, id)) {
            const ai = curriculum.skills.get(a)!
            if (
              allowed.has(a) &&
              !pools.satisfied.has(a) &&
              ai.prerequisites.every((p) => pools.satisfied.has(p))
            ) {
              frontier.add(a)
            }
          }
        }
      }
      candidates = [...frontier].map((id) => ({
        skill: id,
        score: -SPINE_WEIGHT_PER_YEAR * curriculum.skills.get(id)!.year,
      }))
      share = Math.min(1 - MIX_SHARE_MIN, Math.max(GOAL_SHARE_MIN, status.pressure))
    } else if (goal.due - ctx.day < GOAL_REVISION_DAYS) {
      revision = true
      candidates = status.skills
        .filter((id) => allowed.has(id))
        .map((id) => ({ skill: id, score: 0 }))
      share = 0.3
    } else continue
    if (candidates.length && status.pressure > bestPressure) {
      best = { goal, share, candidates, revision }
      bestPressure = status.pressure
    }
  }
  return best
}
