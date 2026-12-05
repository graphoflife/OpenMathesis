/**
 * Reading a student's export code on the teacher's device (PLAN.md 10.1).
 * Strict: anything that is not a valid export is refused with a reason the
 * scan station turns into a calm message.
 */
import { CodecError, decodeExport, isReadable, kindOf, type ExportData } from '@openmathesis/engine'
import { getCodecIndex } from '../learning/exportCode.ts'

export type ReadResult =
  | {
      readonly ok: true
      readonly code: string
      readonly data: ExportData
      readonly readable: boolean
    }
  /** `notExport`: another kind of code or none of ours; `misread`: damaged; `version`: a newer app. */
  | { readonly ok: false; readonly reason: 'notExport' | 'misread' | 'version' }

export function readExportCode(text: string): ReadResult {
  const code = text.replace(/^[\r\n]+|[\r\n]+$/g, '')
  if (kindOf(code) !== 'E') return { ok: false, reason: 'notExport' }
  try {
    const data = decodeExport(code, getCodecIndex())
    return { ok: true, code, data, readable: isReadable(data, getCodecIndex()) }
  } catch (error) {
    if (error instanceof CodecError) {
      return { ok: false, reason: error.reason === 'version' ? 'version' : 'misread' }
    }
    throw error
  }
}

/** The export codes in a text (a file or pasted lines): one per line. */
export function codesIn(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.replace(/^\uFEFF/, ''))
    .filter((line) => line.startsWith('OM1:'))
}
