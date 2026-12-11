/**
 * The locale toolkit `t` that `render`, `explain`, `hints`, `feedback` and
 * lesson cards receive. It is the only way content turns data into words:
 * numbers in the locale's notation, math as LaTeX, and messages from the
 * pack's catalog, each with a display and a spoken form.
 */
import {
  formatMoney,
  formatNumber,
  fractionExpr,
  frenchTypography,
  NOTATION,
  pluralCategory,
  R,
  speakMoney,
  toLatex,
  toText,
  UNIT_SPACE,
  unitWords,
  type Equation,
  type Expr,
  type FormatOptions,
  type Locale,
  type LocalizedText,
  type MoneyFormatOptions,
  type MoneySpeechOptions,
  type Notation,
  type Rational,
  type UnitId,
} from '@openmathesis/core'
import { formatMessage, type MessageFormatter } from './messages.ts'
import { escapeRich, inLanguage, mathRich } from './rich.ts'
import { speakMath, speakNumber } from './speech.ts'
import type { Messages, Rich, Said } from './types.ts'

/**
 * A message argument. Strings are inserted as they are; numbers and rationals
 * in the locale's notation (non-decimal rationals as fractions); expressions
 * as inline math; a `Said` with its text or its spoken form.
 */
export type MessageArg = string | number | Rational | Expr | Equation | Said
export type MessageArgs = Readonly<Record<string, MessageArg>>

/** How `t.money` writes and reads an amount. */
export type MoneyOptions = MoneyFormatOptions & MoneySpeechOptions

export interface Toolkit {
  readonly locale: Locale
  readonly notation: Notation
  /** A number for running text, e.g. "1’250" or "3,5". */
  num(value: number | Rational, options?: FormatOptions): string
  /** Inline math as rich text: `$…$`. */
  math(e: Expr | Equation): Rich
  /** LaTeX without dollars, for `Step.math`. */
  latex(e: Expr | Equation): string
  /** Plain Unicode text of an expression, e.g. "x² − 3". */
  plain(e: Expr | Equation): string
  /** Spoken form of math or a number. */
  speak(x: Expr | Equation | Rational | number): string
  /** Math as a `Said`: inline math (`$…$`) with its spoken form, e.g. for a hint or a list. */
  mathSaid(e: Expr | Equation): Said
  /**
   * A message with its display text and spoken form. A `<key>.spoken` message overrides the spoken
   * form. In French both get core `frenchTypography` (no-break spaces before ? ! : ; and inside « »),
   * so messages may be written with plain spaces.
   */
  say(key: string, args?: MessageArgs): Said
  /** A message's display text only (labels, choice options); French spacing as in `say`. */
  msg(key: string, args?: MessageArgs): Rich
  /** True if the pack's catalog has the message. */
  has(key: string): boolean
  /** The text for this locale. */
  pick(text: LocalizedText): string
  /**
   * Words in a target language (BCP 47 `lang`, e.g. `nl-NL`), marked in the
   * text and the spoken form, so the app shows them with their language and
   * the device voice of that language reads them. Pass it as a message argument.
   */
  foreign(lang: string, text: string): Said
  /**
   * An amount of money in rappen: "Fr. 3.50", "Fr. 8.–" (de-CH), "CHF 3.50"
   * (en), spoken "3 Franken 50", "8 Franken", "80 Rappen" (core `formatMoney`).
   * `bare`: only the number; `spokenFrancs`: "0 Franken 80" below one franc.
   */
  money(rappen: number, options?: MoneyOptions): Said
  /**
   * A unit with its symbol and spoken word ("cm", "Zentimeter"), or a
   * quantity: `t.unit('cm2', 5)` is "5 cm²", spoken "5 Quadratzentimeter";
   * the word agrees with the number ("1 Stunde", "2 Stunden").
   */
  unit(unit: UnitId, value?: number | Rational): Said
}

const isSaid = (x: object): x is Said => 'spoken' in x && 'text' in x
const isMath = (x: object): x is Expr | Equation => 't' in x

function numberValue(value: MessageArg): number | undefined {
  if (typeof value === 'number') return value
  if (typeof value === 'object' && R.isRational(value)) return R.toNumber(value)
  return undefined
}

function selector(value: MessageArg): string | undefined {
  return typeof value === 'string' ? value : undefined
}

export function createToolkit(locale: Locale, messages: Messages): Toolkit {
  const notation = NOTATION[locale]
  const catalog = messages[locale]

  const num = (value: number | Rational, options?: FormatOptions) =>
    formatNumber(typeof value === 'number' ? R.fromNumber(value) : value, notation, options)
  const latex = (e: Expr | Equation) => toLatex(e, notation)
  const math = (e: Expr | Equation) => mathRich(latex(e))
  const speak = (x: Expr | Equation | Rational | number) =>
    typeof x === 'number' || R.isRational(x) ? speakNumber(x, locale) : speakMath(x, locale)

  const display: MessageFormatter<MessageArg> = {
    locale,
    number: numberValue,
    selector,
    text(value) {
      if (typeof value === 'string') return escapeRich(value)
      if (typeof value === 'number') return num(value)
      if (R.isRational(value)) {
        return R.decimalPlaces(value) === undefined ? math(fractionExpr(value)) : num(value)
      }
      if (isSaid(value)) return value.text
      if (isMath(value)) return math(value)
      throw new Error('unsupported message argument')
    },
  }

  const spoken: MessageFormatter<MessageArg> = {
    locale,
    number: numberValue,
    selector,
    text(value) {
      if (typeof value === 'string') return value
      if (typeof value === 'number' || R.isRational(value)) return speakNumber(value, locale)
      if (isSaid(value)) return value.spoken
      if (isMath(value)) return speakMath(value, locale)
      throw new Error('unsupported message argument')
    },
  }

  /** The locale's typography on message output (French spacing before ? ! : ; and inside « »). */
  const typeset = locale === 'fr-CH' ? frenchTypography : (text: string) => text

  const message = (key: string): string => {
    const m = catalog[key]
    if (m === undefined) throw new Error(`message "${key}" is missing in ${locale}`)
    return m
  }

  return {
    locale,
    notation,
    num,
    math,
    latex,
    plain: (e) => toText(e, notation),
    speak,
    mathSaid: (e) => ({ text: math(e), spoken: speakMath(e, locale) }),
    say(key, args = {}) {
      const text = typeset(formatMessage(message(key), args, display))
      const spokenMessage = catalog[`${key}.spoken`] ?? message(key)
      return { text, spoken: typeset(formatMessage(spokenMessage, args, spoken)) }
    },
    msg: (key, args = {}) => typeset(formatMessage(message(key), args, display)),
    has: (key) => catalog[key] !== undefined,
    pick: (text) => text[locale],
    foreign(lang, text) {
      const marked = inLanguage(lang, text)
      return { text: marked, spoken: marked }
    },
    money: (rappen, options = {}) => ({
      text: formatMoney(rappen, locale, options),
      spoken: speakMoney(rappen, locale, options),
    }),
    unit(unit, value) {
      const words = unitWords(unit, locale)
      if (value === undefined) return { text: words.symbol, spoken: words.other }
      const n = typeof value === 'number' ? value : R.toNumber(value)
      const word = pluralCategory(locale, n) === 'one' ? words.one : words.other
      return {
        text: `${display.text(value)}${UNIT_SPACE}${words.symbol}`,
        spoken: `${spoken.text(value)} ${word}`,
      }
    },
  }
}
