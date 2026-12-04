import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { LOCALES } from './locale.ts'
import { formatNumber, MINUS, NOTATION, parseNumber } from './notation.ts'
import { rat, type Rational } from './rational.ts'

const de = NOTATION['de-CH']
const fr = NOTATION['fr-CH']
const it_ = NOTATION['it-CH']
const en = NOTATION.en

describe('formatNumber', () => {
  it('uses the Swiss conventions per locale', () => {
    expect(formatNumber(23268, de)).toBe('23’268')
    expect(formatNumber(1000, de)).toBe('1000')
    expect(formatNumber(1234567, fr)).toBe('1 234 567')
    expect(formatNumber(rat(345, 100), de)).toBe('3.45')
    expect(formatNumber(rat(345, 100), fr)).toBe('3,45')
    expect(formatNumber(rat(345, 100), it_)).toBe('3,45')
    expect(formatNumber(rat(-7, 2), en)).toBe(`${MINUS}3.5`)
    expect(formatNumber(12345.5, de)).toBe('12’345.5')
  })

  it('pads and rounds', () => {
    expect(formatNumber(rat(7, 2), de, { minFractionDigits: 2 })).toBe('3.50')
    expect(formatNumber(rat(1, 3), de, { maxFractionDigits: 2 })).toBe('0.33')
    expect(formatNumber(rat(2, 3), fr, { maxFractionDigits: 2 })).toBe('0,67')
    expect(formatNumber(rat(-1, 1000), de, { maxFractionDigits: 2 })).toBe('0')
    expect(() => formatNumber(rat(1, 3), de)).toThrow(RangeError)
  })
})

describe('parseNumber', () => {
  it('accepts point and comma, apostrophes and spaces', () => {
    const cases: [string, Rational][] = [
      ['42', rat(42)],
      ['3.45', rat(345, 100)],
      ['3,45', rat(345, 100)],
      ['1’000', rat(1000)],
      ["1'000", rat(1000)],
      ['12 345,5', rat(24691, 2)],
      ['−7', rat(-7)],
      ['-0.5', rat(-1, 2)],
      ['.5', rat(1, 2)],
      ['5.', rat(5)],
      ['+3', rat(3)],
      ['  8 ', rat(8)],
    ]
    for (const [input, value] of cases) {
      const result = parseNumber(input)
      expect(result, input).toMatchObject({ ok: true, value })
    }
  })

  it('records the typed decimal places', () => {
    expect(parseNumber('2.50')).toMatchObject({ ok: true, places: 2 })
    expect(parseNumber('2')).toMatchObject({ ok: true, places: 0 })
  })

  it('rejects what is not one clear number', () => {
    for (const input of [
      '',
      ' ',
      '1.2.3',
      '1,2.3',
      '12 34',
      '1’00',
      'abc',
      '3/4',
      '.',
      '1e3',
      '--1',
    ])
      expect(parseNumber(input).ok, input).toBe(false)
    expect(parseNumber('')).toEqual({ ok: false, reason: 'empty' })
  })

  it('round-trips every formatted value in every locale', () => {
    const decimal = fc
      .tuple(fc.integer({ min: -(10 ** 9), max: 10 ** 9 }), fc.integer({ min: 0, max: 4 }))
      .map(([n, places]) => rat(n, 10 ** places))
    fc.assert(
      fc.property(decimal, fc.constantFrom(...LOCALES), (value, locale) => {
        const text = formatNumber(value, NOTATION[locale])
        expect(parseNumber(text)).toMatchObject({ ok: true, value })
      }),
    )
  })
})
