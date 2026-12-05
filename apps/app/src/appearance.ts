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
  font: 'default' | 'school'
  textScale: number
  /** Lehrplan 21 cycle of the active student, if any. Cycle 1 gets larger text. */
  cycle?: 1 | 2 | 3
  tint: Settings['tint']
  pattern: Settings['pattern']
}

const TEXT_SCALE: Record<Settings['textSize'], number> = { normal: 1, large: 1.15, larger: 1.3 }

/** Resolves settings plus system preferences into concrete appearance values. */
export function resolveAppearance(
  settings: Settings,
  env: Environment,
  schoolYear?: SchoolYear,
): Appearance {
  const cycle = schoolYear === undefined ? undefined : cycleOf(schoolYear)
  const font = settings.font === 'auto' ? (cycle === 1 ? 'school' : 'default') : settings.font
  return {
    theme: settings.theme === 'system' ? (env.prefersDark ? 'dark' : 'light') : settings.theme,
    motion:
      settings.motion === 'system'
        ? env.prefersReducedMotion
          ? 'reduced'
          : 'full'
        : settings.motion,
    font,
    textScale: TEXT_SCALE[settings.textSize],
    tint: settings.tint,
    pattern: settings.pattern,
    ...(cycle === undefined ? {} : { cycle }),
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

/** Writes the appearance and language onto <html>, where the design tokens pick them up. */
export function applyAppearance(appearance: Appearance, locale: Locale): void {
  const root = document.documentElement
  root.dataset.theme = appearance.theme
  root.dataset.motion = appearance.motion
  root.dataset.font = appearance.font
  if (appearance.cycle === undefined) delete root.dataset.cycle
  else root.dataset.cycle = String(appearance.cycle)
  root.style.setProperty('--text-scale', String(appearance.textScale))
  if (appearance.tint === 'neutral') delete root.dataset.tint
  else root.dataset.tint = appearance.tint
  if (appearance.pattern === 'none') delete root.dataset.pattern
  else root.dataset.pattern = appearance.pattern
  root.lang = LOCALE_INFO[locale].intlTag
  const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (themeColor) themeColor.content = appearance.theme === 'dark' ? '#121318' : '#f7f5f2'
}

export function useApplyAppearance(appearance: Appearance, locale: Locale): void {
  const { theme, motion, font, textScale, cycle, tint, pattern } = appearance
  useEffect(() => {
    applyAppearance(
      { theme, motion, font, textScale, tint, pattern, ...(cycle ? { cycle } : {}) },
      locale,
    )
  }, [theme, motion, font, textScale, cycle, tint, pattern, locale])
}
