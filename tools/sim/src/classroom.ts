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

export interface ClassOptions {
  readonly years?: readonly [number, number]
  readonly salt?: string
  /** A topic some students find hard: their true ability on its skills is lowered. */
  readonly weak?: { readonly topic: string; readonly share: number; readonly logits: number }
  /** Sessions inside one topic first, as when the class works on it. */
  readonly focus?: { readonly topic: string; readonly sessions: number }
}

/** `size` students, each with `sessions` sessions of practice (after the focus sessions). */
export function simulatedClass(
  size: number,
  sessions: number,
  options: ClassOptions = {},
): SimPupil[] {
  const { years = [1, 9], salt = '', weak, focus } = options
  const rng = createRng(`class${salt}`)
  const out: SimPupil[] = []
  for (let i = 0; i < size; i++) {
    const s = randomStudent(rng, years, [0.6, 9.6], 0.8)
    const run = newRun(`pupil${salt}-${i}`, { ...s, learning: true })
    if (weak && i < Math.round(size * weak.share)) {
      for (const info of CURRICULUM.skills.values()) {
        if (info.topic === weak.topic) {
          run.student.theta.set(info.id, run.student.theta.get(info.id)! - weak.logits)
        }
      }
    }
    calibrate(run)
    for (let k = 0; k < (focus?.sessions ?? 0); k++) {
      session(run, { mode: 'rounds', items: 20, topic: focus!.topic })
    }
    for (let k = 0; k < sessions; k++) session(run)
    const ctx = ctxOf(run.day, s.schoolYear)
    const id = Array.from({ length: 6 }, () => hex(rng.int(0, 255))).join('')
    const data = buildExport(
      {
        profile: { id, name: `Kind ${i + 1}`, schoolYear: s.schoolYear, locale: 'de-CH' },
        learner: run.learner,
        progress: summarizeProgress(CURRICULUM, run.learner, ctx),
        day: run.day,
      },
      INDEX,
    )
    out.push({ run, export: data })
  }
  return out
}
