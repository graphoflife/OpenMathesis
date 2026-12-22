/**
 * Theory whenever something is new (PLAN.md phase 18 B): simulated students, some calibrated and
 * some starting without a level check, practise for two weeks. Every first item of a skill that
 * has a lesson must carry it (`Choice.lesson`), whichever rule served it.
 */
import { createRng } from '@openmathesis/core'
import { evidenceOf } from '@openmathesis/engine'
import { CURRICULUM, calibrate, newRun, randomStudent, session } from './run.ts'

export function lessonsExperiment(students: number, days = 10, salt = '') {
  let first = 0
  let taught = 0
  const missing = new Set<string>()
  for (let k = 0; k < students; k++) {
    const rng = createRng(`${salt}lessons-${k}`)
    const run = newRun(`${salt}lessons-${k}`, {
      ...randomStudent(rng, [1, 8], [0.5, 8], 1),
      learning: true,
    })
    if (k % 2 === 0) calibrate(run)
    for (let d = 0; d < days; d++) {
      session(run, undefined, (skill, choice, learner) => {
        // A check asks whether the skill is known already; the lesson comes with its first practice.
        if ((learner.skills[skill]?.practice ?? 0) > 0 || evidenceOf(choice.reason)) return
        if (!CURRICULUM.skills.get(skill)!.lesson) return
        first++
        if (choice.lesson) taught++
        else missing.add(`${skill} (${choice.reason})`)
      })
    }
  }
  return { first, taught, share: first ? taught / first : 1, missing: [...missing] }
}
