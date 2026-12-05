/**
 * The student's export code (PLAN.md 10.1, docs/specs/export-codec.md): built
 * from the learner state on the device, shown as one QR code or saved as a
 * file. The teacher's device reads it with the same codec index.
 */
import {
  buildExport,
  codecIndex,
  encodeExport,
  summarizeProgress,
  type CodecIndex,
  type LearnerState,
} from '@openmathesis/engine'
import type { Profile } from '../data/model.ts'
import { engineContext, getCurriculum } from './engine.ts'

let index: CodecIndex | undefined

/** The codec index of the installed packs; both devices must have the same one. */
export function getCodecIndex(): CodecIndex {
  index ??= codecIndex(getCurriculum())
  return index
}

export function exportCode(profile: Profile, learner: LearnerState, now = Date.now()): string {
  const curriculum = getCurriculum()
  const ctx = engineContext(profile.schoolYear, now)
  const data = buildExport(
    {
      profile: {
        id: profile.id,
        name: profile.name,
        schoolYear: profile.schoolYear,
        locale: profile.locale,
      },
      learner,
      progress: summarizeProgress(curriculum, learner, ctx),
      day: ctx.day,
    },
    getCodecIndex(),
  )
  return encodeExport(data, getCodecIndex())
}

/** File name of a saved export: only letters and digits of the name, and the date. */
export function exportFileName(name: string, isoDate: string): string {
  const safe = name
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[^A-Za-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return `openmathesis-${safe || 'export'}-${isoDate}.txt`
}
