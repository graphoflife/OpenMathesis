/**
 * How a line's result is shown, inserted and announced (Rechenblatt, PLAN.md
 * section 12). Pure: a result, the locale and the translate function in, plain
 * data out. School notation per locale comes from core (`NOTATION`, `toLatex`).
 *
 * A fraction result is also shown as a mixed number (when it is more than 1)
 * and as a decimal: exact when it terminates within 8 places, else rounded
 * with "≈". A line written with decimals shows the decimal first.
 */
import {
  E,
  formatNumber,
  fractionExpr,
  mixedExpr,
  NOTATION,
  parseNumber,
  R,
  toLatex,
  toText,
  type Expr,
  type Locale,
  type Notation,
  type Rational,
} from '@openmathesis/core'
import { speakMath, speakNumber } from '@openmathesis/pack-sdk'
import type { Translate } from '../i18n/translator.ts'
import type { LineResult } from './evaluate.ts'

export interface ResultView {
  /** LaTeX parts, each with its relation: ["= \\frac{7}{4}", "= 1\\frac{3}{4}", "= 1.75"]. */
  readonly math: readonly string[]
  /** A sentence in rich text (math between dollars), shown before the math. */
  readonly text?: string
  /** A small word after the result ("gemerkt"). */
  readonly label?: string
  /** `value`: a result to use; `note`: something the sheet cannot do (yet); `hint`: how to write it. */
  readonly tone: 'value' | 'note' | 'hint'
  /** What a tap inserts into a line; `compound` asks for brackets next to other symbols. */
  readonly insert?: { readonly text: string; readonly compound: boolean }
  /** The main result as plain text ("11/12", "x = 4"), for tests and the line's description. */
  readonly plain: string
  /** What a screen reader announces. */
  readonly spoken: string
}

/** Decimal places beyond which an exact decimal is shown rounded instead. */
const MAX_EXACT_PLACES = 8
/** Usual places of a rounded decimal; small values get more, up to the maximum. */
const ROUNDED_PLACES = 4
const MAX_ROUNDED_PLACES = 12

/** The locale's notation without digit groups: what the parser reads back without doubt. */
function inputNotation(locale: Locale): Notation {
  return { ...NOTATION[locale], group: '', groupMinDigits: Infinity }
}

/** The value rounded for display: four places, more for small values (0.000033). */
function rounded(value: Rational): Rational {
  const size = Math.abs(R.toNumber(value))
  let places = ROUNDED_PLACES
  while (places < MAX_ROUNDED_PLACES && size > 0 && size * 10 ** places < 100) places++
  const text = formatNumber(value, inputNotation('en'), { maxFractionDigits: places })
  const parsed = parseNumber(text)
  return parsed.ok ? parsed.value : value
}

interface Form {
  readonly rel: '=' | '\\approx'
  readonly latex: string
}

interface NumberShape {
  readonly forms: readonly Form[]
  /** The first form as plain text. */
  readonly plain: string
  readonly insert: { readonly text: string; readonly compound: boolean }
  readonly spoken: string
}

/** The forms of a number: fraction, mixed number and decimal, or the decimal first. */
function numberShape(value: Rational, decimalFirst: boolean, locale: Locale): NumberShape {
  const notation = NOTATION[locale]
  const plainNotation = inputNotation(locale)
  const negative = value.n < 0
  if (R.isInteger(value)) {
    const text = formatNumber(value, plainNotation)
    return {
      forms: [{ rel: '=', latex: toLatex(E.num(value), notation) }],
      plain: text,
      insert: { text, compound: negative },
      spoken: speakNumber(value, locale),
    }
  }
  const places = R.decimalPlaces(value)
  const exact = places !== undefined && places <= MAX_EXACT_PLACES
  const decimal: Form = exact
    ? { rel: '=', latex: toLatex(E.num(value), notation) }
    : { rel: '\\approx', latex: toLatex(E.num(rounded(value)), notation) }
  const fraction: Form = { rel: '=', latex: toLatex(fractionExpr(value), notation) }
  const fractionText = `${negative ? '−' : ''}${Math.abs(value.n)}/${value.d}`
  if (decimalFirst && exact) {
    const text = formatNumber(value, plainNotation)
    return {
      forms: [decimal, fraction],
      plain: text,
      insert: { text, compound: negative },
      spoken: speakNumber(value, locale),
    }
  }
  const mixed: Form[] =
    Math.abs(value.n) > value.d ? [{ rel: '=', latex: toLatex(mixedExpr(value), notation) }] : []
  return {
    forms: [fraction, ...mixed, decimal],
    plain: fractionText,
    insert: { text: fractionText, compound: true },
    spoken: speakMath(fractionExpr(value), locale),
  }
}

const formLatex = (form: Form): string => `${form.rel} ${form.latex}`

/** The value as an expression for an equation's sides: fraction or decimal. */
function valueExpr(value: Rational, decimalFirst: boolean): Expr {
  const terminates = R.decimalPlaces(value) !== undefined
  return decimalFirst && terminates ? E.num(value) : fractionExpr(value)
}

const SUPERSCRIPTS = '⁰¹²³⁴⁵⁶⁷⁸⁹'

/** A term as text the parser reads back: superscripts become "^". */
function termInput(e: Expr, locale: Locale): string {
  return toText(e, inputNotation(locale)).replace(
    /⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,
    (sup) =>
      '^' + [...sup].map((c) => (c === '⁻' ? '-' : String(SUPERSCRIPTS.indexOf(c)))).join(''),
  )
}

/** Rich text without the dollars, for what is read aloud. */
const unmath = (text: string): string => text.replace(/\$/g, '')

/** How a result is shown; undefined for an empty or unfinished line, which shows nothing. */
export function describeResult(
  result: LineResult,
  locale: Locale,
  t: Translate,
): ResultView | undefined {
  const notation = NOTATION[locale]
  switch (result.kind) {
    case 'empty':
    case 'unfinished':
      return undefined
    case 'number': {
      const shape = numberShape(result.value, result.decimal, locale)
      return {
        math: shape.forms.map(formLatex),
        tone: 'value',
        insert: shape.insert,
        plain: shape.plain,
        spoken: t('rechenblatt.say.result', { value: shape.spoken }),
      }
    }
    case 'term':
      return {
        math: [`= ${toLatex(result.expr, notation)}`],
        tone: 'value',
        insert: {
          text: termInput(result.expr, locale),
          compound: result.expr.t === 'add' || result.expr.t === 'neg',
        },
        plain: toText(result.expr, notation),
        spoken: t('rechenblatt.say.result', { value: speakMath(result.expr, locale) }),
      }
    case 'function': {
      const label = t('rechenblatt.graph')
      const said = speakMath(E.eq(E.v('y'), result.expr), locale)
      return {
        math: [`y = ${toLatex(result.expr, notation)}`],
        label,
        tone: 'value',
        insert: {
          text: termInput(result.expr, locale),
          compound: result.expr.t === 'add' || result.expr.t === 'neg',
        },
        plain: `y = ${toText(result.expr, notation)}`,
        spoken: `${said}, ${label}`,
      }
    }
    case 'assign':
    case 'solution': {
      const name = result.kind === 'assign' ? result.name : result.variable
      const shape = numberShape(result.value, result.decimal, locale)
      const [first, ...rest] = shape.forms
      const label = result.kind === 'assign' ? t('rechenblatt.stored') : undefined
      const said = speakMath(E.eq(E.v(name), valueExpr(result.value, result.decimal)), locale)
      return {
        math: [`${name} ${first!.rel} ${first!.latex}`, ...rest.map(formLatex)],
        ...(label ? { label } : {}),
        tone: 'value',
        insert: shape.insert,
        plain: `${name} = ${shape.plain}`,
        spoken: label ? `${said}, ${label}` : said,
      }
    }
    case 'noSolution':
    case 'allNumbers': {
      const key = result.kind === 'noSolution' ? 'rechenblatt.noSolution' : 'rechenblatt.allNumbers'
      const text = t(key, { variable: result.variable })
      return { math: [], text, tone: 'value', plain: result.kind, spoken: unmath(text) }
    }
    case 'statement': {
      if (result.holds) {
        const text = t('rechenblatt.true')
        return { math: [], text, tone: 'value', plain: 'true', spoken: text }
      }
      const left = valueExpr(result.left, result.decimal)
      const right = valueExpr(result.right, result.decimal)
      const text = t('rechenblatt.false')
      return {
        math: [`${toLatex(left, notation)} \\neq ${toLatex(right, notation)}`],
        text,
        tone: 'value',
        plain: 'false',
        spoken: `${text} ${speakMath(left, locale)}, ${speakMath(right, locale)}`,
      }
    }
    case 'cannot': {
      const text = t(`rechenblatt.cannot.${result.reason}`)
      return { math: [], text, tone: 'note', plain: result.reason, spoken: text }
    }
    case 'unreadable': {
      const text =
        result.hint === 'char'
          ? t('rechenblatt.hint.char', { char: result.char ?? '' })
          : t(`rechenblatt.hint.${result.hint}`)
      return { math: [], text, tone: 'hint', plain: result.hint, spoken: unmath(text) }
    }
  }
}

/** What a stored letter shows in the list of letters: "a = 3/4" as LaTeX. */
export function variableLatex(name: string, value: Rational, decimal: boolean, locale: Locale) {
  return toLatex(E.eq(E.v(name), valueExpr(value, decimal)), NOTATION[locale])
}
