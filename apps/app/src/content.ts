import { MATH_PACK } from '@openmathesis/pack-math-ch'
import { SUBJECTS } from '@openmathesis/subjects'

/**
 * Installed content packs. In phase 0 only the built-in mathematics pack;
 * phase 8 adds imported packs (PLAN.md section 13).
 */
export const INSTALLED_PACKS = [MATH_PACK] as const

export { SUBJECTS }

/** A subject is available when at least one installed pack provides content for it. */
export function isSubjectAvailable(subjectId: string): boolean {
  return INSTALLED_PACKS.some((pack) => pack.subject === subjectId)
}
