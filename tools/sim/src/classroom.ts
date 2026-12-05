/**
 * A simulated class for the classroom loop (PLAN.md phase 5): students of
 * several school years calibrate and practise on the full graph, then each
 * builds its export code. Used by the codec budget test and the dashboard
 * check.
 */
import { createRng } from '@openmathesis/core'
import {
  buildExport,
  codecIndex,
  summarizeProgress,
  type CodecIndex,
  type ExportData,
} from '@openmathesis/engine'
import { CURRICULUM, calibrate, ctxOf, newRun, randomStudent, session, type SimRun } from './run.ts'

export const INDEX: CodecIndex = codecIndex(CURRICULUM)

export interface SimPupil {
  readonly run: SimRun
  readonly export: ExportData
}

const hex = (n: number) => n.toString(16).padStart(2, '0')

/** `size` students from years `years`, each with `sessions` sessions of practice. */
export function simulatedClass(
  size: number,
  sessions: number,
  years: readonly [number, number] = [1, 9],
  salt = '',
): SimPupil[] {
  const rng = createRng(`class${salt}`)
  const out: SimPupil[] = []
  for (let i = 0; i < size; i++) {
    const s = randomStudent(rng, years, [0.6, 9.6], 0.8)
    const run = newRun(`pupil${salt}-${i}`, { ...s, learning: true })
    calibrate(run)
    let items = 0
    for (let k = 0; k < sessions; k++) {
      session(run)
      items += run.sessions.at(-1)!.length
    }
    const ctx = ctxOf(run.day, s.schoolYear)
    const id = Array.from({ length: 6 }, () => hex(rng.int(0, 255))).join('')
    const data = buildExport(
      {
        profile: { id, name: `Kind ${i + 1}`, schoolYear: s.schoolYear, locale: 'de-CH' },
        learner: run.learner,
        progress: summarizeProgress(CURRICULUM, run.learner, ctx),
        day: run.day,
        activity: { minutes7: Math.min(5, sessions) * 14, items7: items },
      },
      INDEX,
    )
    out.push({ run, export: data })
  }
  return out
}
