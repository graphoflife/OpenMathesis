/**
 * Session lifecycle and what a session may serve (PLAN.md 8.3): start, closing, progress ring,
 * scope and the skills the session may serve.
 */
import { MS_PER_MINUTE } from '../calendar.ts'
import { DEFAULT_ROUND_ITEMS, DEFAULT_SESSION_MINUTES, TEST_OUT_ITEMS } from '../config.ts'
import { isPracticable } from '../curriculum.ts'
import { skillLevel } from '../model.ts'
import type {
  ChoiceReason,
  Curriculum,
  EngineContext,
  Evidence,
  LearnerState,
  Level,
  SessionItem,
  SessionPlan,
  SessionState,
} from '../types.ts'

export function startSession(
  curriculum: Curriculum,
  learner: LearnerState,
  plan: SessionPlan,
  ctx: EngineContext,
): SessionState {
  const before: Record<string, Level> = {}
  for (const id of curriculum.skillOrder)
    before[id] = skillLevel(curriculum, learner, id, ctx).level
  const scope = scopeOf(curriculum, plan)
  return {
    plan,
    started: ctx.now,
    day: ctx.day,
    items: [],
    parked: [],
    misses: {},
    twins: [],
    carried: learner.twins.filter(
      (t) => curriculum.generators.has(t.generator) && (!scope || scope.has(t.skill)),
    ),
    relearn: [],
    newFacts: 0,
    introduced: 0,
    introStreak: 0,
    over: false,
    before,
    breakHints: 0,
    fatigueHint: false,
  }
}

/** The next item is the session's last (an easy one). */
export function isClosing(session: SessionState, now: number): boolean {
  const { plan } = session
  if (plan.mode === 'timed') {
    return now - session.started >= (plan.minutes ?? DEFAULT_SESSION_MINUTES) * MS_PER_MINUTE
  }
  if (plan.mode === 'rounds') return session.items.length >= (plan.items ?? DEFAULT_ROUND_ITEMS) - 1
  return false
}

/** Share of the session done, for the progress ring (no countdown). Endless: undefined. */
export function sessionProgress(session: SessionState, now: number): number | undefined {
  const { plan } = session
  if (plan.mode === 'timed') {
    const total = (plan.minutes ?? DEFAULT_SESSION_MINUTES) * MS_PER_MINUTE
    return Math.min(1, (now - session.started) / total)
  }
  if (plan.mode === 'rounds') return session.items.length / (plan.items ?? DEFAULT_ROUND_ITEMS)
  return undefined
}

function scopeOf(curriculum: Curriculum, plan: SessionPlan): Set<string> | undefined {
  if (!plan.topic && !plan.skills) return undefined
  const scope = new Set<string>(plan.skills ?? [])
  if (plan.topic) for (const id of curriculum.topics.get(plan.topic)?.skills ?? []) scope.add(id)
  return scope
}

/** Skills the session may serve: with a generator, not parked, inside its scope. */
export function allowedSkills(curriculum: Curriculum, session: SessionState): string[] {
  const scope = scopeOf(curriculum, session.plan)
  const parked = new Set(session.parked)
  return curriculum.skillOrder.filter(
    (id) => isPracticable(curriculum, id) && !parked.has(id) && (!scope || scope.has(id)),
  )
}

/**
 * A viewed solution is practised once more on a similar item. Not after a twin itself, and not
 * after a check: a failed one makes the skill one to learn, with its lesson.
 */
export function needsTwin(item: SessionItem): boolean {
  return item.solution && item.reason !== 'twin' && !evidenceOf(item.reason)
}

/** The answer to a choice with this reason as evidence, or undefined when it is practice. */
export function evidenceOf(reason: ChoiceReason): Evidence | undefined {
  return reason === 'check' || reason === 'testOut' || reason === 'calibration' ? reason : undefined
}

/** Items at the end of the session that were not solved at the first try. */
export function trailingFailures(items: readonly SessionItem[]): number {
  let n = 0
  for (let i = items.length - 1; i >= 0 && items[i]!.s < 1; i--) n++
  return n
}

/** "Kenne ich schon" on the lesson of `skill`: the next items test it out (rules.ts `testOut`). */
export function testOut(session: SessionState, skill: string): SessionState {
  return { ...session, testOut: { skill, left: TEST_OUT_ITEMS } }
}
