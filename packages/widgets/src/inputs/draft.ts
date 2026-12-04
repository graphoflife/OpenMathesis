/**
 * What the student has typed so far, in the shape the answer checker reads
 * (core AnswerInput). The inputs edit a draft; the app checks it.
 */
import type { AnswerInput } from '@openmathesis/core'
import type { InputSpec } from '@openmathesis/pack-sdk'

/** An empty draft for an input. */
export function emptyDraft(spec: InputSpec): AnswerInput {
  switch (spec.kind) {
    case 'number':
    case 'expression':
      return { kind: 'text', text: '' }
    case 'fraction':
      return spec.mixed
        ? { kind: 'fraction', whole: '', num: '', den: '' }
        : { kind: 'fraction', num: '', den: '' }
    case 'choice':
      return { kind: 'choice', index: -1 }
    case 'quotientRemainder':
      return { kind: 'quotientRemainder', quotient: '', remainder: '' }
  }
}

/** True when every required box has something in it (the whole part of a mixed number is optional). */
export function isDraftReady(draft: AnswerInput): boolean {
  switch (draft.kind) {
    case 'text':
      return draft.text.trim() !== ''
    case 'fraction':
      return draft.num.trim() !== '' && draft.den.trim() !== ''
    case 'choice':
      return draft.index >= 0
    case 'quotientRemainder':
      return draft.quotient.trim() !== '' && draft.remainder.trim() !== ''
  }
}

/** The editable boxes of a draft, in reading order. */
export type FieldName = 'text' | 'whole' | 'num' | 'den' | 'quotient' | 'remainder'

export function fieldsOf(draft: AnswerInput): FieldName[] {
  switch (draft.kind) {
    case 'text':
      return ['text']
    case 'fraction':
      return draft.whole === undefined ? ['num', 'den'] : ['whole', 'num', 'den']
    case 'choice':
      return []
    case 'quotientRemainder':
      return ['quotient', 'remainder']
  }
}

export function fieldValue(draft: AnswerInput, field: FieldName): string {
  const record = draft as unknown as Record<string, unknown>
  const value = record[field]
  return typeof value === 'string' ? value : ''
}

export function withField(draft: AnswerInput, field: FieldName, value: string): AnswerInput {
  return { ...draft, [field]: value }
}
