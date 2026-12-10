/**
 * Which answers are typed or written into boxes, and which boxes they have.
 * The keypad layout (AnswerInput) and the pen layout (PenAnswer) both draw
 * the boxes from `boxesOf`, so a box has one name, label and number type.
 */
import type { NumberType } from '@openmathesis/ink'
import type { InputSpec } from '@openmathesis/pack-sdk'
import { partName, type FieldName } from './draft.ts'
import { withUnit, type InputLabels } from './labels.ts'

type Kind = InputSpec['kind']

/** Every answer kind is either filled into boxes or tapped (choices, cards, words). */
const KIND_GROUP = {
  number: 'box',
  fraction: 'box',
  quotientRemainder: 'box',
  point: 'box',
  compound: 'box',
  expression: 'box',
  choice: 'tap',
  sort: 'tap',
  order: 'tap',
  text: 'tap',
  tiles: 'tap',
} as const satisfies Record<Kind, 'box' | 'tap'>

type BoxKind = { [K in Kind]: (typeof KIND_GROUP)[K] extends 'box' ? K : never }[Kind]
export type BoxSpec = Extract<InputSpec, { kind: BoxKind }>
export type TapSpec = Exclude<InputSpec, BoxSpec>

export const isBoxSpec = (spec: InputSpec): spec is BoxSpec => KIND_GROUP[spec.kind] === 'box'

export interface BoxDef {
  readonly name: FieldName
  /** The accessible name, with the unit. */
  readonly label: string
  /** What the pen reads in it; `undefined` for a free-form term (Ink B). */
  readonly type: NumberType | undefined
  /** A narrow box (numerator, denominator, vector component). */
  readonly compact: boolean
}

export function boxesOf(spec: BoxSpec, labels: InputLabels): readonly BoxDef[] {
  const box = (name: FieldName, label: string, type: NumberType | undefined, compact = false) => ({
    name,
    label,
    type,
    compact,
  })
  switch (spec.kind) {
    case 'number':
      return [
        box(
          'text',
          withUnit(labels.answer, spec.unit?.text),
          spec.keypad === 'decimal' || spec.keypad === 'signed' || spec.keypad === 'signedDecimal'
            ? spec.keypad
            : 'digits',
        ),
      ]
    case 'fraction': {
      const unit = (name: string) => withUnit(name, spec.unit?.text)
      return [
        ...(spec.mixed ? [box('whole', unit(labels.whole), 'signed')] : []),
        box('num', unit(labels.numerator), 'signed', true),
        box('den', unit(labels.denominator), 'digits', true),
      ]
    }
    case 'quotientRemainder':
      return [
        box('quotient', labels.quotient, 'digits'),
        box('remainder', labels.remainder, 'digits'),
      ]
    case 'point':
      return [
        box('x', labels.xCoordinate, 'signedDecimal'),
        box('y', labels.yCoordinate, 'signedDecimal'),
      ]
    case 'compound': {
      const vector = spec.layout === 'vector'
      return spec.units.map((unit, i) =>
        box(
          partName(i),
          withUnit(labels.answer, unit),
          vector || spec.signed ? 'signedDecimal' : 'decimal',
          vector,
        ),
      )
    }
    case 'expression':
      return [box('text', labels.answer, undefined)]
  }
}
