import { useMemo } from 'react'
import {
  expectedYear,
  LEVELS,
  levelRank,
  summarizeProgress,
  type EngineContext,
  type ProgressSummary,
} from '@openmathesis/engine'
import { engineContext, getCurriculum, subjectAreas } from './engine.ts'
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
 * One subject's ring on the home page (PLAN.md 12): the mean level of its practicable skills up to
 * the expected year (`expectedYear`; all of them without one, as for Dutch), and how many of them
 * are secure, the ring's label. Undefined for a subject without practicable skills.
 */
export function subjectProgress(
  summary: ProgressSummary,
  ctx: EngineContext,
  subject: string,
): { value: number; secure: number; total: number } | undefined {
  const curriculum = getCurriculum()
  const areas = new Set(subjectAreas(subject))
  const expected = Object.values(summary.skills).filter((s) => {
    const info = curriculum.skills.get(s.id)
    if (!s.practicable || !info || !areas.has(info.area)) return false
    const year = expectedYear(curriculum, ctx, info.area)
    return year === undefined || info.year < year + 1
  })
  if (expected.length === 0) return undefined
  const top = LEVELS.length - 1
  const value = expected.reduce((sum, s) => sum + levelRank(s.level) / top, 0) / expected.length
  const secure = expected.filter((s) => s.level === 'secure' || s.level === 'mastered').length
  return { value, secure, total: expected.length }
}
