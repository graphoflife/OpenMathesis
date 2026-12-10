/**
 * An answer as text in a locale's notation: the printed answer key, the
 * review sheets and `omp sample` all show it this way, so what a reviewer
 * signs off is what the key prints.
 */
import {
  answerValueOf,
  formatNumber,
  fractionExpr,
  mixedExpr,
  NOTATION,
  toLatex,
  type AnswerSpec,
  type AnswerValue,
  type Locale,
  R,
} from '@openmathesis/core'
import { escapeRich, mathRich } from './rich.ts'
import type { InputSpec, Rich } from './types.ts'

/** A, B, C, … for options and groups. */
const letter = (index: number) => String.fromCharCode(65 + index)

/** The expected answer, with the decimals and the mixed form the spec asks for. */
export function answerRich(spec: AnswerSpec, input: InputSpec, locale: Locale): Rich {
  return valueRich(answerValueOf(spec), input, locale, spec)
}

/**
 * An answer value (the expected one, or a bug's): a number with its unit, a
 * choice as "B: option", sort groups with their items, an order with places.
 */
export function valueRich(
  value: AnswerValue,
  input: InputSpec,
  locale: Locale,
  spec?: AnswerSpec,
): Rich {
  const n = NOTATION[locale]
  const unit = input.kind === 'number' || input.kind === 'fraction' ? input.unit : undefined
  const withUnit = (rich: Rich): Rich =>
    !unit
      ? rich
      : unit.before
        ? `${escapeRich(unit.text)} ${rich}`
        : `${rich} ${escapeRich(unit.text)}`
  switch (value.kind) {
    case 'number': {
      const places = spec?.kind === 'number' ? spec.places : undefined
      // A number that does not terminate reads as a fraction.
      const latex =
        R.decimalPlaces(value.value) === undefined
          ? toLatex(fractionExpr(value.value), n)
          : formatNumber(value.value, n, {
              maxFractionDigits: 12,
              ...(places !== undefined ? { minFractionDigits: places } : {}),
            })
      return withUnit(mathRich(latex))
    }
    case 'fraction': {
      const mixed = spec?.kind === 'fraction' && spec.mixed === 'require'
      return withUnit(
        mathRich(toLatex(mixed ? mixedExpr(value.value) : fractionExpr(value.value), n)),
      )
    }
    case 'expression':
      return mathRich(toLatex(value.value, n))
    case 'choice': {
      const option = input.kind === 'choice' ? input.options[value.index] : undefined
      return `${letter(value.index)}${option ? `: ${option}` : ''}`
    }
    case 'quotientRemainder':
      return mathRich(`${value.quotient}\\ \\mathrm{R}\\ ${value.remainder}`)
    case 'point':
      return mathRich(`(${formatNumber(value.x, n)}\\mid ${formatNumber(value.y, n)})`)
    case 'compound': {
      const units = input.kind === 'compound' ? input.units : []
      const specUnits = spec?.kind === 'compound' ? spec.parts.map((p) => p.unit) : []
      return value.values
        .map((v, i) =>
          [mathRich(formatNumber(v, n)), escapeRich(units[i] ?? specUnits[i] ?? '')]
            .filter(Boolean)
            .join(' '),
        )
        .join(' ')
    }
    case 'sort': {
      // "A (Gemüse): Karotte, Kartoffel; B (Obst): Apfel"
      const items = input.kind === 'sort' ? input.items : []
      const groups = input.kind === 'sort' ? input.groups : []
      return groups
        .map((g, gi) => {
          const members = value.groups.flatMap((at, i) =>
            at === gi ? [items[i]?.label ?? ''] : [],
          )
          return members.length ? `${letter(gi)} (${g.label}): ${members.join(', ')}` : ''
        })
        .filter(Boolean)
        .join('; ')
    }
    case 'order': {
      const items = input.kind === 'order' ? input.items : []
      return value.order.map((i, k) => `${k + 1}. ${items[i]?.label ?? ''}`).join(', ')
    }
    case 'text':
      return escapeRich(value.text)
    case 'tiles':
      return escapeRich(value.words.join(' '))
  }
}
