/**
 * The feed scheduler (PLAN.md 8.3, 8.4, 8.9): each next item comes from a slot (learn, mix,
 * confidence, stretch), then a skill inside the slot by softmax, then the level whose predicted
 * success is closest to the target, with jitter. Rhythm rules and goals come before the slot draw
 * (rules.ts, in order).
 *
 * Pure: the caller passes the learner state, the session state, the time and a seeded RNG;
 * `nextItem` returns a choice and `afterAttempt` the new session.
 */
export { afterAttempt, type SessionStep } from './after.ts'
export { answerItem, scriptedChoice, type Answered } from './answer.ts'
export { isReviewDue, learnCandidates } from './candidates.ts'
export { daysPerWeek, goalStatus, itemsToSecure, type GoalStatus } from './goals.ts'
export { attemptAt, nextItem } from './next.ts'
export { isClosing, sessionProgress, startSession, testOut } from './session.ts'
