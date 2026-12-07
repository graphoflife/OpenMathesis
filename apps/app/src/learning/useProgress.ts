import { useMemo } from 'react'
import { FREE_YEAR } from '@openmathesis/core'
import { summarizeProgress, type EngineContext, type ProgressSummary } from '@openmathesis/engine'
import { engineContext, getCurriculum } from './engine.ts'
import { useLearner, type LearnerHandle } from './useLearner.ts'

export interface ProgressHandle extends LearnerHandle {
  readonly summary: ProgressSummary
  readonly ctx: EngineContext
}

/**
 * Where the learner stands (PLAN.md section 12): `summarizeProgress` over the
 * active learner, recomputed whenever the learner state changes. The overview
 * pages and the home tiles read from it.
 */
export function useProgress(): ProgressHandle {
  const handle = useLearner()
  const { learner, schoolYear } = handle
  const { summary, ctx } = useMemo(() => {
    const ctx = engineContext(schoolYear)
    return { ctx, summary: summarizeProgress(getCurriculum(), learner, ctx) }
  }, [learner, schoolYear])
  return { ...handle, summary, ctx }
}

/**
 * Practicable skills up to the school year (all of them without a year), and
 * how many of them are secure: the ring's label.
 */
export function subjectCounts(summary: ProgressSummary, schoolYear: number, ctx?: EngineContext) {
  // Skills of a subject with its own levels (CEFR) are not expected by a school year.
  const free = ctx?.freeAreas
  const expected = Object.values(summary.skills).filter(
    (s) =>
      s.practicable &&
      (schoolYear === FREE_YEAR ||
        (!free?.has(getCurriculum().skills.get(s.id)?.area ?? '') && s.year < schoolYear + 1)),
  )
  const secure = expected.filter((s) => s.level === 'secure' || s.level === 'mastered')
  return { secure: secure.length, total: expected.length }
}
