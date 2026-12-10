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
  normalizeAvatar,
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
      expect(normalizeAvatar(spec)).toEqual(spec)
      expect(avatarFromSeed(seed)).toEqual(spec)
      expect(avatarLayers(spec).length).toBeGreaterThan(5)
    }
  })

  it('refuses figures out of range', () => {
    const spec = avatarFromSeed('a')
    expect(normalizeAvatar({ ...spec, hair: AVATAR_CHOICES.hair })).toBeUndefined()
    expect(normalizeAvatar({ ...spec, eyes: 1.5 })).toBeUndefined()
    expect(normalizeAvatar(null)).toBeUndefined()
    expect(AVATAR_FIELDS).toHaveLength(10)
  })
})
