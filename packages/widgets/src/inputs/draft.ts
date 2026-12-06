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
    case 'point':
      return { kind: 'point', x: '', y: '' }
    case 'compound':
      return { kind: 'compound', parts: spec.units.map(() => '') }
    case 'sort':
      return { kind: 'sort', groups: spec.items.map(() => null) }
    case 'order':
      return { kind: 'order', order: [] }
    case 'text':
      return { kind: 'text', text: '' }
    case 'tiles':
      return { kind: 'tiles', order: [] }
  }
}

/**
 * True when every required box has something in it (the whole part of a mixed
 * number is optional). Sort, order and tiles are ready once one is placed: the
 * checker asks for the rest (form issue `incomplete`), so the check button
 * never stays grey without a reason.
 */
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
    case 'point':
      return draft.x.trim() !== '' && draft.y.trim() !== ''
    case 'compound':
      return draft.parts.length > 0 && draft.parts.every((p) => p.trim() !== '')
    case 'sort':
      return draft.groups.some((g) => g !== null)
    case 'order':
    case 'tiles':
      return draft.order.length > 0
  }
}

/** The editable boxes of a draft, in reading order. */
export type FieldName =
  'text' | 'whole' | 'num' | 'den' | 'quotient' | 'remainder' | 'x' | 'y' | PartName

/** The boxes of a compound answer, by part (2 or 3). */
export type PartName = 'part0' | 'part1' | 'part2'

export const partName = (index: number) => `part${index}` as PartName
const partIndex = (field: FieldName) =>
  field.startsWith('part') ? Number(field.slice(4)) : undefined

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
    case 'point':
      return ['x', 'y']
    case 'compound':
      return draft.parts.map((_, i) => partName(i))
    case 'sort':
    case 'order':
    case 'tiles':
      return []
  }
}

export function fieldValue(draft: AnswerInput, field: FieldName): string {
  const index = partIndex(field)
  if (draft.kind === 'compound' && index !== undefined) return draft.parts[index] ?? ''
  const record = draft as unknown as Record<string, unknown>
  const value = record[field]
  return typeof value === 'string' ? value : ''
}

export function withField(draft: AnswerInput, field: FieldName, value: string): AnswerInput {
  const index = partIndex(field)
  if (draft.kind === 'compound' && index !== undefined) {
    return { kind: 'compound', parts: draft.parts.map((p, i) => (i === index ? value : p)) }
  }
  return { ...draft, [field]: value }
}
