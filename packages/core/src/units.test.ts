import { describe, expect, it } from 'vitest'
import { LOCALES } from './locale.ts'
import { isUnitId, UNIT_IDS, unitSymbol, unitWord, unitWords } from './units.ts'

describe('units', () => {
  it('has a symbol and both words for every unit in every locale', () => {
    for (const locale of LOCALES) {
      for (const unit of UNIT_IDS) {
        const words = unitWords(unit, locale)
        expect(words.symbol.trim()).not.toBe('')
        expect(words.one.trim()).not.toBe('')
        expect(words.other.trim()).not.toBe('')
        expect(words.one + words.other).not.toContain('ß')
      }
    }
  })

  it('writes SI symbols the same everywhere, the day and money per locale', () => {
    for (const locale of LOCALES) {
      expect(unitSymbol('cm2', locale)).toBe('cm²')
      expect(unitSymbol('dm3', locale)).toBe('dm³')
      expect(unitSymbol('km/h', locale)).toBe('km/h')
    }
    expect(LOCALES.map((l) => unitSymbol('d', l))).toEqual(['d', 'j', 'g', 'd', 'd'])
    expect(LOCALES.map((l) => unitSymbol('fr', l))).toEqual(['Fr.', 'Fr.', 'Fr.', 'CHF', 'Fr.'])
    expect(LOCALES.map((l) => unitSymbol('rp', l))).toEqual(['Rp.', 'ct.', 'ct.', 'Rp.', 'rp.'])
  })

  it('speaks the word in singular or plural for the number', () => {
    const one = Object.fromEntries(LOCALES.map((l) => [l, unitWord('m2', l, 1)]))
    expect(one).toEqual({
      'de-CH': 'Quadratmeter',
      'fr-CH': 'mètre carré',
      'it-CH': 'metro quadrato',
      en: 'square metre',
      rm: 'meter quadrat',
    })
    const many = Object.fromEntries(LOCALES.map((l) => [l, unitWord('m2', l, 3)]))
    expect(many).toEqual({
      'de-CH': 'Quadratmeter',
      'fr-CH': 'mètres carrés',
      'it-CH': 'metri quadrati',
      en: 'square metres',
      rm: 'meters quadrats',
    })
    expect(unitWord('h', 'de-CH', 1)).toBe('Stunde')
    expect(unitWord('h', 'de-CH', 2)).toBe('Stunden')
    expect(unitWord('ha', 'de-CH', 2.5)).toBe('Hektaren')
    // French takes the singular below 2.
    expect(unitWord('m', 'fr-CH', 1.5)).toBe('mètre')
    expect(unitWord('m', 'it-CH', 1.5)).toBe('metri')
    expect(unitWord('km/h', 'it-CH', 80)).toBe('chilometri all’ora')
  })

  it('names a unit alone in the plural', () => {
    expect(LOCALES.map((l) => unitWord('cm3', l))).toEqual([
      'Kubikzentimeter',
      'centimètres cubes',
      'centimetri cubi',
      'cubic centimetres',
      'centimeters cubics',
    ])
    expect(LOCALES.map((l) => unitWord('t', l))).toEqual([
      'Tonnen',
      'tonnes',
      'tonnellate',
      'tonnes',
      'tonnas',
    ])
  })

  it('recognises unit ids', () => {
    expect(isUnitId('cm2')).toBe(true)
    expect(isUnitId('km/h')).toBe(true)
    expect(isUnitId('inch')).toBe(false)
  })
})
