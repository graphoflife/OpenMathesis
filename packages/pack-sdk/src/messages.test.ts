import { describe, expect, it } from 'vitest'
import { LOCALES, type Locale } from '@openmathesis/core'
import {
  checkMessages,
  formatMessage,
  messageArguments,
  pluralCategory,
  type MessageFormatter,
} from './messages.ts'
import { parseRich, escapeRich } from './rich.ts'

const plain = (locale: Locale): MessageFormatter<string | number> => ({
  locale,
  text: (v) => String(v),
  number: (v) => (typeof v === 'number' ? v : undefined),
  selector: (v) => (typeof v === 'string' ? v : undefined),
})

describe('formatMessage', () => {
  it('fills arguments', () => {
    expect(formatMessage('Hallo {name}!', { name: 'Lena' }, plain('de-CH'))).toBe('Hallo Lena!')
  })

  it('chooses plural branches by CLDR category', () => {
    const m = '{n, plural, =0 {keine Murmeln} one {# Murmel} other {# Murmeln}}'
    expect(formatMessage(m, { n: 0 }, plain('de-CH'))).toBe('keine Murmeln')
    expect(formatMessage(m, { n: 1 }, plain('de-CH'))).toBe('1 Murmel')
    expect(formatMessage(m, { n: 5 }, plain('de-CH'))).toBe('5 Murmeln')
    const fr = '{n, plural, one {# bille} other {# billes}}'
    expect(formatMessage(fr, { n: 0 }, plain('fr-CH'))).toBe('0 bille')
    expect(formatMessage(fr, { n: 1 }, plain('fr-CH'))).toBe('1 bille')
    expect(formatMessage(fr, { n: 2 }, plain('fr-CH'))).toBe('2 billes')
  })

  it('selects by value and nests', () => {
    const m = '{g, select, f {Sie hat {n, plural, one {# Ball} other {# Bälle}}} other {Er hat #}}'
    expect(formatMessage(m, { g: 'f', n: 3 }, plain('de-CH'))).toBe('Sie hat 3 Bälle')
    expect(formatMessage(m, { g: 'm', n: 3 }, plain('de-CH'))).toBe('Er hat #')
  })

  it('keeps apostrophes as text', () => {
    expect(formatMessage("l'addition de {a}", { a: 3 }, plain('fr-CH'))).toBe("l'addition de 3")
  })

  it('reports missing arguments and bad syntax', () => {
    expect(() => formatMessage('{a}', {}, plain('en'))).toThrow(/missing argument/)
    expect(() => formatMessage('{n, plural, one {x}}', { n: 1 }, plain('en'))).toThrow(/other/)
    expect(() => formatMessage('{n, number}', { n: 1 }, plain('en'))).toThrow(/unknown type/)
  })

  it('lists arguments', () => {
    expect(messageArguments('{a} {n, plural, other {{b}}}').sort()).toEqual(['a', 'b', 'n'])
  })
})

describe('pluralCategory', () => {
  it('follows CLDR for our languages', () => {
    for (const locale of LOCALES) expect(pluralCategory(locale, 1)).toBe('one')
    for (const locale of LOCALES) expect(pluralCategory(locale, 7)).toBe('other')
    expect(pluralCategory('fr-CH', 0)).toBe('one')
    expect(pluralCategory('de-CH', 0)).toBe('other')
    expect(pluralCategory('en', -1)).toBe('one')
  })
})

describe('checkMessages', () => {
  it('finds missing keys, syntax errors, dollars and ß', () => {
    const problems = checkMessages({
      'de-CH': { a: 'Strasse', b: '{n, plural, one {x}}', c: 'Grösse ß', d: 'x' },
      'fr-CH': { a: 'rue', b: 'x', c: 'taille', d: '$x$' },
      'it-CH': { a: 'via', b: 'x', c: 'taglia', d: 'x' },
      en: { a: 'street', b: 'x', c: 'size', d: 'x' },
      rm: { b: 'x', c: 'grondezza', d: 'x' },
    })
    expect(problems).toEqual([
      'rm: message "a" is missing',
      'de-CH: message "b": missing "other" branch at 0',
      'de-CH: message "c" contains ß',
      'fr-CH: message "d" contains $ (pass math as an argument)',
    ])
  })
})

describe('rich text', () => {
  it('splits text and math', () => {
    expect(parseRich('Berechne $\\frac{1}{4}$ in \\$.')).toEqual([
      { kind: 'text', text: 'Berechne ' },
      { kind: 'math', latex: '\\frac{1}{4}' },
      { kind: 'text', text: ' in $.' },
    ])
    expect(() => parseRich('a $b')).toThrow(/unclosed/)
    expect(parseRich(escapeRich('Fr. 5$'))).toEqual([{ kind: 'text', text: 'Fr. 5$' }])
  })
})
