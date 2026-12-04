/**
 * Number notation per locale: formatting for display and lenient parsing of
 * typed answers. Implemented by hand (no `Intl`), because packs may run in a
 * sandbox without `Intl`, and Swiss school notation differs from `Intl` defaults.
 *
 * Defaults (docs/curriculum-notes.md section 5; all become settings later):
 * - de-CH, rm: decimal point, apostrophe for thousands (23’268).
 * - fr-CH: decimal comma, narrow no-break space for thousands (23 268).
 * - it-CH: decimal comma, apostrophe for thousands.
 * - en: decimal point, narrow no-break space for thousands (a comma would be
 *   ambiguous with the decimal comma accepted in input).
 * Numbers with fewer than five digits are not grouped (1000, but 10’000).
 */
import type { Locale } from './locale.ts'
import { abs, decimalPlaces, rat, sign, type Rational } from './rational.ts'

export interface Notation {
  readonly decimal: '.' | ','
  readonly group: string
  /** Integer parts with at least this many digits are grouped in threes. */
  readonly groupMinDigits: number
  readonly times: string
  readonly divide: string
}

export const MINUS = '−'
const NNBSP = ' '
const APOSTROPHE = '’'

export const NOTATION: Readonly<Record<Locale, Notation>> = {
  'de-CH': { decimal: '.', group: APOSTROPHE, groupMinDigits: 5, times: '·', divide: ':' },
  'fr-CH': { decimal: ',', group: NNBSP, groupMinDigits: 5, times: '·', divide: ':' },
  'it-CH': { decimal: ',', group: APOSTROPHE, groupMinDigits: 5, times: '·', divide: ':' },
  rm: { decimal: '.', group: APOSTROPHE, groupMinDigits: 5, times: '·', divide: ':' },
  en: { decimal: '.', group: NNBSP, groupMinDigits: 5, times: '×', divide: '÷' },
}

function groupDigits(digits: string, notation: Notation): string {
  if (digits.length < notation.groupMinDigits) return digits
  const parts: string[] = []
  for (let end = digits.length; end > 0; end -= 3) {
    parts.unshift(digits.slice(Math.max(0, end - 3), end))
  }
  return parts.join(notation.group)
}

export interface FormatOptions {
  /** Pad with zeros to at least this many decimal places (money: 2). */
  readonly minFractionDigits?: number
  /** Round to at most this many places; required for non-terminating values. */
  readonly maxFractionDigits?: number
}

/**
 * Exact decimal digits of |value| as [integer part, fraction part], rounded
 * half away from zero to `maxPlaces` if given.
 */
function decimalDigits(value: Rational, maxPlaces: number | undefined): [string, string] {
  const exact = decimalPlaces(value)
  const places =
    exact === undefined ? maxPlaces : maxPlaces === undefined ? exact : Math.min(exact, maxPlaces)
  if (places === undefined) {
    throw new RangeError('value has no finite decimal form; pass maxFractionDigits')
  }
  const a = abs(value)
  // Scaled integer: round(|n| · 10^places / d), computed with bigint to stay exact.
  const scale = 10n ** BigInt(places)
  const numerator = BigInt(a.n) * scale
  const denominator = BigInt(a.d)
  let scaled = numerator / denominator
  if ((numerator % denominator) * 2n >= denominator) scaled += 1n
  const text = scaled.toString().padStart(places + 1, '0')
  return [text.slice(0, text.length - places), text.slice(text.length - places)]
}

/** Formats a number for display, e.g. −1’234.5 (de-CH) or −1 234,5 (fr-CH). */
export function formatNumber(
  value: Rational | number,
  notation: Notation,
  options: FormatOptions = {},
): string {
  const r = typeof value === 'number' ? toRational(value) : value
  const [intPart, rawFraction] = decimalDigits(r, options.maxFractionDigits)
  let fracPart = rawFraction.replace(/0+$/, '')
  const min = options.minFractionDigits ?? 0
  if (fracPart.length < min) fracPart = fracPart.padEnd(min, '0')
  const isZero = /^0*$/.test(intPart + fracPart)
  const minus = sign(r) < 0 && !isZero ? MINUS : ''
  const grouped = groupDigits(intPart, notation)
  return fracPart ? `${minus}${grouped}${notation.decimal}${fracPart}` : `${minus}${grouped}`
}

function toRational(value: number): Rational {
  if (Number.isSafeInteger(value)) return rat(value)
  // Plain JS numbers are formatted through their shortest round-trip string.
  const parsed = parseNumber(String(value).replace('e', 'E'))
  if (!parsed.ok) throw new RangeError(`cannot format ${value}`)
  return parsed.value
}

export type ParseNumberResult =
  | {
      readonly ok: true
      readonly value: Rational
      /** Decimal places as typed ("2.50" → 2). */
      readonly places: number
    }
  | { readonly ok: false; readonly reason: 'empty' | 'invalid' }

/** Characters accepted as thousands separators in input. */
const GROUP_CHARS = /['\u2019 \u00a0\u2009\u202f]/
const MINUS_CHARS = /^[-\u2212\u2013]/

/**
 * Parses a typed integer or decimal. Accepts point and comma as decimal
 * separator, apostrophes and spaces as thousands separators (only in proper
 * groups of three), and -, − or – as minus. Never accepts a comma as thousands
 * separator: "1,234" is 1.234 in every locale.
 */
export function parseNumber(input: string): ParseNumberResult {
  let text = input.trim()
  if (text === '') return { ok: false, reason: 'empty' }

  let negative = false
  if (MINUS_CHARS.test(text)) {
    negative = true
    text = text.slice(1).trimStart()
  } else if (text.startsWith('+')) {
    text = text.slice(1).trimStart()
  }

  // Scientific notation only for internal use (formatting of JS numbers).
  const sci = /^(\d+)(?:\.(\d+))?E([+-]?\d+)$/.exec(text)
  if (sci) {
    const digits = sci[1]! + (sci[2] ?? '')
    const exponent = Number(sci[3]) - (sci[2]?.length ?? 0)
    const n = Number(digits)
    const value = exponent >= 0 ? rat(n * 10 ** exponent) : rat(n, 10 ** -exponent)
    return {
      ok: true,
      value: negative ? rat(-value.n, value.d) : value,
      places: Math.max(0, -exponent),
    }
  }

  const separators = text.match(/[.,]/g) ?? []
  if (separators.length > 1) return { ok: false, reason: 'invalid' }
  const [intText = '', fracText] = text.split(/[.,]/)

  // Integer part: digits, optionally grouped in threes.
  let intDigits: string
  if (GROUP_CHARS.test(intText)) {
    const groups = intText.split(GROUP_CHARS)
    const valid =
      groups.length > 1 &&
      /^\d{1,3}$/.test(groups[0]!) &&
      groups.slice(1).every((g) => /^\d{3}$/.test(g))
    if (!valid) return { ok: false, reason: 'invalid' }
    intDigits = groups.join('')
  } else {
    intDigits = intText
  }
  if (fracText === undefined) {
    if (!/^\d+$/.test(intDigits)) return { ok: false, reason: 'invalid' }
  } else {
    // ".5" and "5." are accepted; "." alone is not.
    if (!/^\d*$/.test(intDigits) || !/^\d*$/.test(fracText)) return { ok: false, reason: 'invalid' }
    if (intDigits === '' && fracText === '') return { ok: false, reason: 'invalid' }
  }

  const places = fracText?.length ?? 0
  const digits = (intDigits || '0') + (fracText ?? '')
  if (digits.length > 15) return { ok: false, reason: 'invalid' }
  const value = rat(Number(digits) * (negative ? -1 : 1), 10 ** places)
  return { ok: true, value, places }
}
