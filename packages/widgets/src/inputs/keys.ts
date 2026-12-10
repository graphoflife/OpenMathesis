/**
 * Keypad keys and layouts. One keypad serves every input: it types into the
 * focused box (text boxes) or sends commands to the math field (MathLive).
 */
import { NOTATION, type Locale } from '@openmathesis/core'
import type { InputSpec } from '@openmathesis/pack-sdk'
import type { BoxSpec } from './boxes.ts'
import { INPUT_LABELS } from './labels.ts'

export type Key =
  /** Types `text` into a box, or `latex` into the math field. `name` is the accessible name. */
  | {
      readonly kind: 'insert'
      readonly text: string
      readonly latex: string
      readonly label: string
      readonly name?: string
    }
  | { readonly kind: 'delete' }
  | { readonly kind: 'left' }
  | { readonly kind: 'right' }

const digit = (d: number): Key => ({
  kind: 'insert',
  text: String(d),
  latex: String(d),
  label: String(d),
})
const DELETE: Key = { kind: 'delete' }

/** The decimal separator of the locale as a key. */
function decimalKey(locale: Locale): Key {
  const labels = INPUT_LABELS[locale]
  const sep = NOTATION[locale].decimal
  return {
    kind: 'insert',
    text: sep,
    latex: sep === ',' ? '{,}' : '.',
    label: sep,
    name: sep === ',' ? labels.comma : labels.point,
  }
}

/** The keypad for an input, as rows; `null` leaves a gap. Choice, sort and order inputs have none. */
export function keypadFor(spec: InputSpec, locale: Locale): (Key | null)[][] {
  const labels = INPUT_LABELS[locale]
  // As on a calculator: 7 8 9 on top, 1 2 3 at the bottom, 0 below.
  const digits = [
    [digit(7), digit(8), digit(9)],
    [digit(4), digit(5), digit(6)],
    [digit(1), digit(2), digit(3)],
  ]
  switch (spec.kind) {
    // Words (text, tiles): the device keyboard, with a row of accented letters (WordsInput).
    case 'choice':
    case 'sort':
    case 'order':
    case 'text':
    case 'tiles':
      return []
    case 'number': {
      let extra: Key | null = null
      if (spec.keypad === 'decimal') {
        extra = decimalKey(locale)
      } else if (spec.keypad === 'signed') {
        extra = { kind: 'insert', text: '−', latex: '-', label: '−', name: labels.minus }
      } else if (spec.keypad === 'signedDecimal') {
        const minus: Key = { kind: 'insert', text: '−', latex: '-', label: '−', name: labels.minus }
        return [...digits, [minus, digit(0), decimalKey(locale)], [null, null, DELETE]]
      }
      return [...digits, [extra, digit(0), DELETE]]
    }
    case 'fraction':
    case 'quotientRemainder':
      return [...digits, [null, digit(0), DELETE]]
    case 'point':
    case 'compound': {
      if (spec.kind === 'compound' && spec.layout !== 'vector' && !spec.signed) {
        return [...digits, [decimalKey(locale), digit(0), DELETE]]
      }
      // Coordinates of a point or a vector can be negative.
      const minus: Key = { kind: 'insert', text: '−', latex: '-', label: '−', name: labels.minus }
      return [...digits, [minus, digit(0), decimalKey(locale)], [null, null, DELETE]]
    }
    case 'expression': {
      const op = (label: string, latex: string, name: string, text = label): Key => ({
        kind: 'insert',
        text,
        latex,
        label,
        name,
      })
      const notation = NOTATION[locale]
      const vars = spec.variables.map((v): Key => ({ kind: 'insert', text: v, latex: v, label: v }))
      return [
        [digit(7), digit(8), digit(9), op('+', '+', labels.plus), op('−', '-', labels.minus)],
        [
          digit(4),
          digit(5),
          digit(6),
          op(notation.times, '\\cdot', labels.times),
          op(notation.divide, ':', labels.divide),
        ],
        [digit(1), digit(2), digit(3), op('(', '(', labels.open), op(')', ')', labels.close)],
        [
          digit(0),
          ...vars,
          op('a/b', '\\frac{#@}{#?}', labels.fraction, '/'),
          op('xⁿ', '^{#?}', labels.power, '^'),
        ],
        [{ kind: 'left' }, { kind: 'right' }, DELETE],
      ]
    }
  }
}

/** Characters a box accepts from a hardware keyboard (the checker reads the rest). */
export function allowedChars(spec: BoxSpec): RegExp {
  switch (spec.kind) {
    case 'number':
      if (spec.keypad === 'decimal') return /[0-9.,'’ ]/
      if (spec.keypad === 'signed') return /[0-9\-−+]/
      if (spec.keypad === 'signedDecimal') return /[0-9.,\-−]/
      return /[0-9'’ ]/
    case 'fraction':
      return /[0-9\-−]/
    case 'point':
      return /[0-9.,\-−]/
    case 'compound':
      return spec.layout === 'vector' || spec.signed ? /[0-9.,\-−]/ : /[0-9.,'’ ]/
    case 'quotientRemainder':
    case 'expression':
      return /[0-9]/
  }
}
