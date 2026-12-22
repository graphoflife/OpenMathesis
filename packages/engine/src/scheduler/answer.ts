/**
 * One answered item as one step (PLAN.md 18 E): the answer becomes evidence where the choice was a
 * check (`evidenceOf`), the learner model learns from it (`recordAttempt`) and the session moves on
 * (`afterAttempt`). The app's session, the simulator and any later caller run this one function
 * instead of writing the chain out again.
 */
import { recordAttempt, type AttemptOutcome } from '../record.ts'
import { predictAt, thetaOf } from '../model.ts'
import type {
  Attempt,
  Choice,
  Curriculum,
  EngineContext,
  LearnerState,
  SessionState,
} from '../types.ts'
import { afterAttempt, type SessionStep } from './after.ts'
import { evidenceOf } from './session.ts'

export interface Answered extends SessionStep, AttemptOutcome {
  /** The attempt as recorded (a check's answer is marked as evidence). */
  readonly attempt: Attempt
}

export function answerItem(
  curriculum: Curriculum,
  learner: LearnerState,
  session: SessionState,
  choice: Choice,
  attempt: Attempt,
  ctx: EngineContext,
): Answered {
  const evidence = evidenceOf(choice.reason)
  const recorded = evidence ? { ...attempt, evidence } : attempt
  const out = recordAttempt(curriculum, learner, recorded, ctx)
  const step = afterAttempt(curriculum, session, choice, recorded, out.s)
  return { ...out, ...step, attempt: recorded }
}

/**
 * A fixed item (a playlist, PLAN.md 8.10) as a choice: the level the teacher chose, the success the
 * model predicts for it, and the lesson first when the skill has not been practised yet.
 */
export function scriptedChoice(
  curriculum: Curriculum,
  learner: LearnerState,
  item: { readonly skill: string; readonly generator: string; readonly level: number },
  ctx: EngineContext,
): Choice {
  const theta = thetaOf(curriculum, learner, item.skill, ctx).theta
  const first = (learner.skills[item.skill]?.practice ?? 0) === 0
  const lesson = first && curriculum.skills.get(item.skill)?.lesson === true
  return {
    skill: item.skill,
    generator: item.generator,
    level: item.level,
    slot: 'learn',
    reason: 'script',
    p: predictAt(curriculum, theta, item.generator, item.level),
    ...(lesson ? { lesson: 'full' as const } : {}),
  }
}
