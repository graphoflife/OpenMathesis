/**
 * @openmathesis/engine: the learning engine (PLAN.md section 8). Pure
 * TypeScript: time, school year and randomness are passed in. Spec:
 * docs/specs/engine.md; architecture: docs/architecture/engine.md.
 *
 * The barrel holds what the app, the simulator and the tools import, and the data model
 * (types.ts); the engine's modules import each other directly.
 */
export * as config from './config.ts'
export type { Challenge, Slot } from './config.ts'
export * from './types.ts'
export { curriculumFromOutlines, curriculumFromPacks, isPracticable } from './curriculum.ts'
export { cardCoverage, expectedYear, isExpected, LEVELS, levelRank, skillLevel } from './model.ts'
export {
  newLearner,
  recordExpansion,
  resetAreas,
  setChallenge,
  setDriftOff,
  setGoal,
  removeGoal,
} from './learner.ts'
export { recordAttempt } from './record.ts'
export { factKey, factDue } from './facts.ts'
export { factEntries, introduceFact, type FactEntry } from './words.ts'
export { targetP } from './traits.ts'
export {
  startSession,
  nextItem,
  afterAttempt,
  answerItem,
  scriptedChoice,
  type Answered,
  sessionProgress,
  testOut,
  evidenceOf,
  goalStatus,
} from './scheduler/index.ts'
export { pickFact } from './pick.ts'
export {
  areasToCalibrate,
  startCalibration,
  nextCalibrationItem,
  recordCalibration,
  finishCalibration,
  maxCalibrationItems,
  startFromZero,
  placeUnasked,
  placeLike,
} from './calibration.ts'
export {
  summarizeProgress,
  summarizeSession,
  endSession,
  cardCollected,
  type ProgressSummary,
  type TopicProgress,
  type SessionSummary,
} from './progress.ts'
export { suggestExamDates } from './exams.ts'
export { dayOf, dateOf, MS_PER_DAY, yearFraction } from './calendar.ts'
export * from './codec/index.ts'
export { expectedMs, recordSkip, SKIP_LIMITS, skipRule, type SkipLimit } from './skip.ts'
export { collectAfterRound, EMPTY_COLLECTION, type CollectState } from './collect.ts'
