import { describe, expect, it } from 'vitest'
import { LOCALES, LOCALE_INFO, isLocale, negotiateLocale } from './locale.ts'

describe('negotiateLocale', () => {
  it.each([
    [['de-CH'], 'de-CH'],
    [['de-DE', 'en'], 'de-CH'],
    [['gsw'], 'de-CH'],
    [['fr-FR'], 'fr-CH'],
    [['it'], 'it-CH'],
    [['rm-CH'], 'rm'],
    [['en-US'], 'en'],
    [['es-ES', 'fr'], 'fr-CH'],
    [['EN_gb'], 'en'],
  ] as const)('%j → %s', (preferred, expected) => {
    expect(negotiateLocale(preferred)).toBe(expected)
  })

  it('falls back when nothing matches', () => {
    expect(negotiateLocale(['ja', 'zh'])).toBe('de-CH')
    expect(negotiateLocale([], 'it-CH')).toBe('it-CH')
  })
})

describe('locale table', () => {
  it('has info for every locale', () => {
    for (const locale of LOCALES) expect(LOCALE_INFO[locale].nativeName).not.toBe('')
  })

  it('recognises locales', () => {
    expect(isLocale('rm')).toBe(true)
    expect(isLocale('de')).toBe(false)
    expect(isLocale(42)).toBe(false)
  })

  it('every intl tag is usable for plural rules', () => {
    for (const locale of LOCALES) {
      expect(() => new Intl.PluralRules(LOCALE_INFO[locale].intlTag)).not.toThrow()
    }
  })
})
