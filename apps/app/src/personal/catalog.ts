/**
 * What the personal space can choose from (phase 7): the themes (Standard,
 * the built-in ones, the imported packs), the stickers of the built-in set
 * and of every installed pack, and the sound sets. Architecture:
 * docs/architecture/personal-space.md.
 */
import {
  themeFileUrl,
  themeName,
  type ThemeNames,
  type ThemePack,
  type ThemeSounds,
} from '@openmathesis/pack-sdk/theme'
import type { Locale } from '@openmathesis/core'
import { BASIC_STICKERS, BUILTIN_THEMES, SOUND_SETS } from '@openmathesis/pack-themes-default'
import type { Settings, ThemeRecord } from '../data/model.ts'

export const DEFAULT_THEME = 'default'

export interface ThemeEntry {
  readonly id: string
  /** Undefined for Standard, the app's own colours. */
  readonly pack?: ThemePack
  readonly imported: boolean
}

/** Standard first, then the built-in themes, then the imported packs in the order they came. */
export function themeEntries(installed: readonly ThemeRecord[]): ThemeEntry[] {
  return [
    { id: DEFAULT_THEME, imported: false },
    ...BUILTIN_THEMES.map((pack) => ({ id: pack.id, pack, imported: false })),
    ...installed
      .filter((r) => !BUILTIN_THEMES.some((b) => b.id === r.id))
      .map((r) => ({ id: r.id, pack: r.pack, imported: true })),
  ]
}

/** The pack in effect, or undefined for Standard (also when a chosen pack was removed). */
export function activePack(
  settings: Pick<Settings, 'themePack'>,
  installed: readonly ThemeRecord[],
): ThemePack | undefined {
  if (settings.themePack === DEFAULT_THEME) return undefined
  return (
    BUILTIN_THEMES.find((t) => t.id === settings.themePack) ??
    installed.find((r) => r.id === settings.themePack)?.pack
  )
}

export interface StickerEntry {
  /** `<set or pack id>/<sticker id>`. */
  readonly key: string
  readonly url: string
  readonly names: ThemeNames
}

/** Every sticker on the device: the built-in set, then each pack's (built-in themes first). */
export function stickerCatalog(installed: readonly ThemeRecord[]): Map<string, StickerEntry> {
  const out = new Map<string, StickerEntry>()
  for (const s of BASIC_STICKERS.stickers) {
    const key = `${BASIC_STICKERS.id}/${s.id}`
    out.set(key, { key, url: themeFileUrl({ type: 'image/svg+xml', text: s.svg }), names: s.names })
  }
  const packs = [...BUILTIN_THEMES, ...installed.map((r) => r.pack)]
  for (const pack of packs) {
    for (const s of pack.stickers ?? []) {
      const file = pack.files[s.file]
      if (!file) continue
      const key = `${pack.id}/${s.id}`
      out.set(key, { key, url: themeFileUrl(file), names: s.names })
    }
  }
  return out
}

export const stickerName = (entry: StickerEntry, locale: Locale) => themeName(entry.names, locale)

export const SOUND_SET_THEME = 'theme'

/** The sounds in effect: the chosen set, or the theme's when "theme" is chosen and it has some. */
export function soundsFor(
  settings: Pick<Settings, 'soundSet'>,
  pack: ThemePack | undefined,
): ThemeSounds {
  if (settings.soundSet === SOUND_SET_THEME && pack?.sounds) return pack.sounds
  return (SOUND_SETS.find((s) => s.id === settings.soundSet) ?? SOUND_SETS[0]!).sounds
}
