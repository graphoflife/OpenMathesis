/**
 * @openmathesis/engine: the learning engine (PLAN.md section 8). Pure
 * TypeScript: time, school year and randomness are passed in. Spec:
 * docs/specs/engine.md; architecture: docs/architecture/engine.md.
 */
export * as config from './config.ts'
export type { Challenge, Slot } from './config.ts'
export * from './types.ts'
export {
  buildCurriculum,
  curriculumFromOutlines,
  curriculumFromPacks,
  ancestors,
  descendants,
  skillOfTag,
  isPracticable,
  topCoreIndex,
  isTopLevel,
  type CurriculumInput,
  type FreeSubject,
} from './curriculum.ts'
export {
  predict,
  predictAt,
  pTop,
  thetaOf,
  skillLevel,
  skillStatus,
  expectedYear,
  isExpected,
  satisfiedSet,
  scoreOf,
  meetsMastery,
  cardCoverage,
  skillCards,
  fluentMs,
  LEVELS,
  levelRank,
  sigmoid,
  type SkillLevel,
  type ThetaSource,
} from './model.ts'
export {
  newLearner,
  recordAttempt,
  recordExpansion,
  resetAreas,
  setChallenge,
  setDriftOff,
  setGoal,
  removeGoal,
  openGoals,
  goalSkills,
  type LearnerEvent,
  type AttemptOutcome,
} from './learner.ts'
export { factKey, factRecall, factDue, NEW_FACT_RECALL } from './facts.ts'
export { factEntries, factTarget, introduceFact, newFactBudget, type FactEntry } from './words.ts'
export { targetP, newTraits, driftOf } from './traits.ts'
export {
  startSession,
  nextItem,
  attemptAt,
  afterAttempt,
  answerItem,
  scriptedChoice,
  isClosing,
  sessionProgress,
  testOut,
  goalStatus,
  itemsToSecure,
  isReviewDue,
  daysPerWeek,
  type SessionStep,
  type Answered,
  type GoalStatus,
} from './scheduler/index.ts'
export { pickFact } from './pick.ts'
export {
  areasToCalibrate,
  startCalibration,
  nextCalibrationItem,
  recordCalibration,
  finishCalibration,
  maxCalibrationItems,
  posterior,
  startFromZero,
  placeUnasked,
  placeLike,
} from './calibration.ts'
export {
  summarizeProgress,
  summarizeSession,
  endSession,
  recentActivity,
  cardCollected,
  collectedCards,
  type CardCount,
  type ProgressSummary,
  type SkillProgress,
  type TopicProgress,
  type AreaProgress,
  type SessionSummary,
  type LevelCounts,
} from './progress.ts'
export { suggestExamDates, type ExamSuggestion } from './exams.ts'
export { dayOf, dateOf, schoolYearStart, yearFraction } from './calendar.ts'
export * from './codec/index.ts'
export * from './skip.ts'
export * from './collect.ts'
