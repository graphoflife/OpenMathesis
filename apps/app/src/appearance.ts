import {
  themeFileUrl,
  themeModes,
  type ThemePack,
  type ThemeShape,
  themeVars,
} from '@openmathesis/pack-sdk/theme'
import { useEffect, useSyncExternalStore } from 'react'
import { cycleOf, LOCALE_INFO, type Locale, type SchoolYear } from '@openmathesis/core'
import type { Settings } from './data/model.ts'

export interface Environment {
  prefersDark: boolean
  prefersReducedMotion: boolean
}

export interface Appearance {
  theme: 'light' | 'dark'
  motion: 'full' | 'reduced'
  font: 'default' | 'school' | 'rounded'
  /** Corner shape: the theme pack's, otherwise by cycle. */
  shape: ThemeShape
  textScale: number
  /** Lehrplan 21 cycle of the active student, if any. Cycle 1 gets larger text. */
  cycle?: 1 | 2 | 3
  tint: Settings['tint']
  pattern: Settings['pattern']
  /** The theme pack in effect (phase 7); undefined for Standard. */
  pack?: ThemePack
}

const TEXT_SCALE: Record<Settings['textSize'], number> = { normal: 1, large: 1.15, larger: 1.3 }

/** Resolves settings plus system preferences into concrete appearance values. */
export function resolveAppearance(
  settings: Settings,
  env: Environment,
  schoolYear?: SchoolYear,
  pack?: ThemePack,
): Appearance {
  const cycle = schoolYear === undefined ? undefined : cycleOf(schoolYear)
  // "Automatic" font: the school font for the young, else the theme's choice.
  const font =
    settings.font === 'auto' ? (cycle === 1 ? 'school' : (pack?.font ?? 'default')) : settings.font
  const wanted = settings.theme === 'system' ? (env.prefersDark ? 'dark' : 'light') : settings.theme
  // A theme with one mode (a dark space theme) always shows in it.
  const modes = pack ? themeModes(pack) : []
  const theme = modes.length === 1 ? modes[0]! : wanted
  const shape = pack?.shape ?? (cycle === 1 ? 'round' : cycle === 3 ? 'crisp' : 'soft')
  return {
    theme,
    motion:
      settings.motion === 'system'
        ? env.prefersReducedMotion
          ? 'reduced'
          : 'full'
        : settings.motion,
    font,
    shape,
    textScale: TEXT_SCALE[settings.textSize],
    // A theme brings its own page colour; tints belong to Standard.
    tint: pack ? 'neutral' : settings.tint,
    pattern: settings.pattern,
    ...(cycle === undefined ? {} : { cycle }),
    ...(pack ? { pack } : {}),
  }
}

/** Token properties the last theme pack set on the root, to take them off again. */
let packVars: string[] = []

/** Writes a theme pack's tokens and picture onto the root, or removes the last one's. */
function applyPack(root: HTMLElement, pack: ThemePack | undefined, mode: 'light' | 'dark'): void {
  for (const name of packVars) root.style.removeProperty(name)
  const vars = pack ? themeVars(pack, mode) : {}
  for (const [name, value] of Object.entries(vars)) root.style.setProperty(name, value)
  packVars = Object.keys(vars)
  if (pack) root.dataset.pack = pack.id
  else delete root.dataset.pack
  const background = pack?.background
  const file = background ? pack.files[background.file] : undefined
  if (background && file) {
    root.dataset.packImage = ''
    root.style.setProperty('--pack-image', `url("${themeFileUrl(file)}")`)
    root.style.setProperty('--pack-opacity', String(background.opacity))
    root.style.setProperty('--pack-tile', background.tile ? `${background.tile}rem` : 'cover')
    root.style.setProperty('--pack-repeat', background.tile ? 'repeat' : 'no-repeat')
  } else {
    delete root.dataset.packImage
    for (const name of ['--pack-image', '--pack-opacity', '--pack-tile', '--pack-repeat']) {
      root.style.removeProperty(name)
    }
  }
}

function mediaQueryStore(query: string) {
  return {
    subscribe: (onChange: () => void) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    get: () => window.matchMedia(query).matches,
  }
}

const darkQuery = mediaQueryStore('(prefers-color-scheme: dark)')
const motionQuery = mediaQueryStore('(prefers-reduced-motion: reduce)')

export function useEnvironment(): Environment {
  const prefersDark = useSyncExternalStore(darkQuery.subscribe, darkQuery.get)
  const prefersReducedMotion = useSyncExternalStore(motionQuery.subscribe, motionQuery.get)
  return { prefersDark, prefersReducedMotion }
}

/** True when motion is reduced, by the app's setting or the system (`data-motion`, written below). */
export function motionReduced(): boolean {
  return typeof document !== 'undefined' && document.documentElement.dataset.motion === 'reduced'
}

/** Writes the appearance and language onto <html>, where the design tokens pick them up. */
export function applyAppearance(appearance: Appearance, locale: Locale): void {
  const root = document.documentElement
  root.dataset.theme = appearance.theme
  root.dataset.motion = appearance.motion
  root.dataset.font = appearance.font
  root.dataset.shape = appearance.shape
  applyPack(root, appearance.pack, appearance.theme)
  if (appearance.cycle === undefined) delete root.dataset.cycle
  else root.dataset.cycle = String(appearance.cycle)
  root.style.setProperty('--text-scale', String(appearance.textScale))
  if (appearance.tint === 'neutral') delete root.dataset.tint
  else root.dataset.tint = appearance.tint
  if (appearance.pattern === 'none') delete root.dataset.pattern
  else root.dataset.pattern = appearance.pattern
  root.lang = LOCALE_INFO[locale].intlTag
  const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (themeColor) {
    const bg = appearance.pack?.colors[appearance.theme]?.['color-bg']
    themeColor.content = bg ?? (appearance.theme === 'dark' ? '#121318' : '#f7f5f2')
  }
}

export function useApplyAppearance(appearance: Appearance, locale: Locale): void {
  const { theme, motion, font, shape, textScale, cycle, tint, pattern, pack } = appearance
  useEffect(() => {
    applyAppearance(
      {
        theme,
        motion,
        font,
        shape,
        textScale,
        tint,
        pattern,
        ...(cycle ? { cycle } : {}),
        ...(pack ? { pack } : {}),
      },
      locale,
    )
  }, [theme, motion, font, shape, textScale, cycle, tint, pattern, pack, locale])
}
