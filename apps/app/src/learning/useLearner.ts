import { useState, useSyncExternalStore } from 'react'
import { newLearner, type LearnerState } from '@openmathesis/engine'
import { useApp } from '../data/StoreProvider.tsx'
import { selectActiveProfile } from '../data/store.ts'
import { engineContext, getCurriculum } from './engine.ts'

export interface LearnerHandle {
  readonly learner: LearnerState
  readonly schoolYear: number
  /** Saved with the profile after every problem; kept in memory only in teacher mode. */
  readonly save: (state: LearnerState) => void
}

/** School year the teacher's practice learner starts from (no profile, no school year). */
const TEACHER_SCHOOL_YEAR = 5

// The teacher's practice learner lives in memory for the app session and is never saved.
let teacherLearner: LearnerState | undefined
const teacherListeners = new Set<() => void>()
function setTeacherLearner(state: LearnerState) {
  teacherLearner = state
  for (const listener of teacherListeners) listener()
}
function subscribeTeacher(listener: () => void) {
  teacherListeners.add(listener)
  return () => void teacherListeners.delete(listener)
}

/**
 * The learner state of the active student profile. Without a stored state it
 * starts fresh (a new device, or lost data: calibration finds the level again,
 * PLAN.md 8.5). In teacher mode there is no profile: a learner in memory, so a
 * teacher can try everything a student sees.
 */
export function useLearner(): LearnerHandle {
  const profile = useApp(selectActiveProfile)
  const stored = useApp((s) => (profile ? s.learners[profile.id] : undefined))
  const saveLearner = useApp((s) => s.saveLearner)
  const teacher = useSyncExternalStore(subscribeTeacher, () => teacherLearner)
  const schoolYear = profile?.schoolYear ?? TEACHER_SCHOOL_YEAR
  const [fresh] = useState(() => newLearner(getCurriculum(), engineContext(schoolYear)))
  if (profile) {
    return {
      learner: stored ?? fresh,
      schoolYear,
      save: (state) => void saveLearner(profile.id, state),
    }
  }
  return { learner: teacher ?? fresh, schoolYear, save: setTeacherLearner }
}
