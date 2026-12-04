/**
 * Suggested exam dates (PLAN.md 8.9): for a school year, one date per topic
 * taught in it, a few weeks after its last skill of that year is taught. A
 * skill at year 6.2 is taught about 20 % into year 6. The teacher moves,
 * merges or deletes them and sends the chosen ones as goals.
 */
import { dayAtFraction, schoolYearStart } from './calendar.ts'
import type { Curriculum } from './types.ts'

/** Teaching time between the last skill and the exam, as a share of the year (about three weeks). */
const EXAM_DELAY = 0.08
const LATEST = 0.95

export interface ExamSuggestion {
  readonly topic: string
  /** The topic's skills taught in this school year. */
  readonly skills: readonly string[]
  readonly day: number
}

/** Suggestions for the school year that contains `day`, in date order. */
export function suggestExamDates(
  curriculum: Curriculum,
  schoolYear: number,
  day: number,
): ExamSuggestion[] {
  const start = schoolYearStart(day)
  const result: ExamSuggestion[] = []
  for (const topic of curriculum.topics.values()) {
    const skills = topic.skills.filter((id) => {
      const year = curriculum.skills.get(id)!.year
      return year >= schoolYear && year < schoolYear + 1
    })
    if (!skills.length) continue
    const last = Math.max(...skills.map((id) => curriculum.skills.get(id)!.year - schoolYear))
    result.push({
      topic: topic.id,
      skills,
      day: dayAtFraction(start, Math.min(LATEST, last + EXAM_DELAY)),
    })
  }
  return result.sort((a, b) => a.day - b.day || a.topic.localeCompare(b.topic))
}
