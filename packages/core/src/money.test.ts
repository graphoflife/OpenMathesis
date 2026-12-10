import { describe, expect, it } from 'vitest'
import { LOCALES } from './locale.ts'
import { formatMoney, francsAndRappen, speakMoney, toRappen } from './money.ts'
import { rat } from './rational.ts'

describe('formatMoney', () => {
  it('writes amounts in each locale', () => {
    expect(formatMoney(350, 'de-CH')).toBe('Fr.\u00a03.50')
    expect(formatMoney(350, 'fr-CH')).toBe('Fr.\u00a03,50')
    expect(formatMoney(350, 'it-CH')).toBe('Fr.\u00a03,50')
    expect(formatMoney(350, 'en')).toBe('CHF\u00a03.50')
    expect(formatMoney(350, 'rm')).toBe('Fr.\u00a03.50')
  })

  it('ends whole francs in ".–", except in English', () => {
    expect(formatMoney(800, 'de-CH')).toBe('Fr.\u00a08.–')
    expect(formatMoney(800, 'fr-CH')).toBe('Fr.\u00a08.–')
    expect(formatMoney(800, 'it-CH')).toBe('Fr.\u00a08.–')
    expect(formatMoney(800, 'rm')).toBe('Fr.\u00a08.–')
    expect(formatMoney(800, 'en')).toBe('CHF\u00a08')
  })

  it('keeps the franc form below one franc and groups large amounts', () => {
    expect(formatMoney(80, 'de-CH')).toBe('Fr.\u00a00.80')
    expect(formatMoney(5, 'fr-CH')).toBe('Fr.\u00a00,05')
    expect(formatMoney(1250000, 'de-CH')).toBe('Fr.\u00a012’500.–')
    expect(formatMoney(1250050, 'fr-CH')).toBe('Fr.\u00a012\u202f500,50')
  })

  it('gives the number alone with `bare`', () => {
    expect(formatMoney(720, 'de-CH', { bare: true })).toBe('7.20')
    expect(formatMoney(800, 'it-CH', { bare: true })).toBe('8')
    expect(formatMoney(720, 'fr-CH', { bare: true })).toBe('7,20')
  })

  it('refuses fractional or negative rappen', () => {
    expect(() => formatMoney(3.5, 'de-CH')).toThrow(RangeError)
    expect(() => formatMoney(-100, 'de-CH')).toThrow(RangeError)
  })
})

describe('speakMoney', () => {
  it('reads francs and rappen in each locale', () => {
    const said = Object.fromEntries(LOCALES.map((l) => [l, speakMoney(350, l)]))
    expect(said).toEqual({
      'de-CH': '3 Franken 50',
      'fr-CH': '3 francs 50',
      'it-CH': '3 franchi 50',
      en: '3 francs 50',
      rm: '3 francs 50',
    })
  })

  it('reads whole francs with the singular for one', () => {
    expect(speakMoney(800, 'de-CH')).toBe('8 Franken')
    expect(speakMoney(100, 'de-CH')).toBe('1 Franken')
    expect(speakMoney(100, 'fr-CH')).toBe('1 franc')
    expect(speakMoney(100, 'it-CH')).toBe('1 franco')
    expect(speakMoney(100, 'en')).toBe('1 franc')
    expect(speakMoney(100, 'rm')).toBe('1 franc')
    expect(speakMoney(120, 'it-CH')).toBe('1 franco 20')
  })

  it('reads rappen alone below one franc, or with 0 francs on request', () => {
    const said = Object.fromEntries(LOCALES.map((l) => [l, speakMoney(80, l)]))
    expect(said).toEqual({
      'de-CH': '80 Rappen',
      'fr-CH': '80 centimes',
      'it-CH': '80 centesimi',
      en: '80 rappen',
      rm: '80 raps',
    })
    expect(speakMoney(80, 'de-CH', { spokenFrancs: true })).toBe('0 Franken 80')
    expect(speakMoney(80, 'fr-CH', { spokenFrancs: true })).toBe('0 franc 80')
    expect(speakMoney(80, 'it-CH', { spokenFrancs: true })).toBe('0 franchi 80')
  })
})

describe('francsAndRappen and toRappen', () => {
  it('split and convert exactly', () => {
    expect(francsAndRappen(1205)).toEqual([12, 5])
    expect(toRappen(rat(7, 2))).toBe(350)
    expect(toRappen(4492.93)).toBe(449293)
    expect(toRappen(8)).toBe(800)
    expect(() => toRappen(rat(1, 3))).toThrow(RangeError)
    expect(() => toRappen(0.125)).toThrow(RangeError)
  })
})
