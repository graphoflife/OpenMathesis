import { describe, expect, it } from 'vitest'
import { LOCALES } from '@openmathesis/core'
import { sanitizeSvg, THEME_LIMITS, validateTheme } from '@openmathesis/pack-sdk/theme'
import {
  AVATAR_CHOICES,
  AVATAR_FIELDS,
  avatarFromSeed,
  avatarLayers,
  BASIC_STICKERS,
  BUILTIN_THEMES,
  SOUND_SETS,
} from './index.ts'

describe('built-in themes', () => {
  it.each(BUILTIN_THEMES.map((t) => [t.id, t] as const))('%s passes the validator', (_, theme) => {
    const report = validateTheme(JSON.parse(JSON.stringify(theme)))
    expect(report.issues).toEqual([])
    expect(report.theme).toEqual(theme)
  })

  it('every theme is named in every language, without ß', () => {
    for (const theme of BUILTIN_THEMES) {
      for (const locale of LOCALES) {
        expect(theme.names[locale], `${theme.id} ${locale}`).toBeTruthy()
        expect(theme.names[locale]).not.toContain('ß')
      }
    }
  })
})

describe('stickers', () => {
  it('are clean SVG with unique ids and names in every language', () => {
    const ids = new Set<string>()
    for (const s of BASIC_STICKERS.stickers) {
      expect(ids.has(s.id), s.id).toBe(false)
      ids.add(s.id)
      const clean = sanitizeSvg(s.svg)
      expect(clean.error, s.id).toBeUndefined()
      expect(clean.removed, s.id).toEqual([])
      for (const locale of LOCALES) expect(s.names[locale], `${s.id} ${locale}`).toBeTruthy()
    }
    expect(ids.size).toBeLessThanOrEqual(THEME_LIMITS.stickers)
  })
})

describe('sound sets', () => {
  it('pass the same bounds as a theme pack', () => {
    for (const set of SOUND_SETS) {
      const report = validateTheme({
        ...BUILTIN_THEMES[0],
        sounds: set.sounds,
      })
      expect(
        report.issues.filter((i) => i.code === 'sound'),
        set.id,
      ).toEqual([])
    }
  })
})

describe('avatar', () => {
  it('a seed gives a valid figure, always the same', () => {
    for (const seed of ['a1b2c3', 'ffffff', '000000', 'x']) {
      const spec = avatarFromSeed(seed)
      for (const field of AVATAR_FIELDS) {
        expect(spec[field]).toBeGreaterThanOrEqual(0)
        expect(spec[field]).toBeLessThan(AVATAR_CHOICES[field])
      }
      expect(avatarFromSeed(seed)).toEqual(spec)
      expect(avatarLayers(spec).length).toBeGreaterThan(5)
    }
  })

  it('draws a stored figure with parts this version does not have', () => {
    const spec = { ...avatarFromSeed('a'), hair: 999, eyes: 999, shirt: 999 }
    expect(avatarLayers(spec).length).toBeGreaterThan(3)
    expect(AVATAR_FIELDS).toHaveLength(10)
  })
})
