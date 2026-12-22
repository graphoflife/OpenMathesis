/**
 * Theme packs (PLAN.md 11, phase 7): a declarative pack of colour tokens, a
 * corner shape, a background picture, stickers and a sound set. No code: a
 * teacher can have an AI write one ("a tennis theme"), check it here or with
 * `omp theme validate`, and load it on the students' devices.
 *
 * `validateTheme` (theme-check.ts) is the one gate: it checks the format, every colour pair
 * for WCAG contrast in each mode the theme has, file types (by their bytes)
 * and sizes, sound bounds and the licence, and returns the pack with every
 * SVG sanitized. The app stores and applies only what it returns.
 * Spec: docs/specs/theme-pack.md.
 */
import { contrastRatio, decodeBase64, type Locale } from '@openmathesis/core'

export const THEME_FORMAT = 'openmathesis-theme'
export const THEME_FORMAT_VERSION = 1

/** Colour tokens a theme may set, without the leading `--`. */
export const THEME_TOKENS = [
  'color-bg',
  'color-surface',
  'color-surface-2',
  'color-surface-3',
  'color-border',
  'color-border-strong',
  'color-text',
  'color-text-muted',
  'color-text-subtle',
  'color-accent',
  'color-accent-hover',
  'color-accent-soft',
  'color-on-accent',
  'color-focus',
  'color-success',
  'color-success-soft',
  'color-warning',
  'color-warning-soft',
  'color-danger',
  'color-danger-soft',
  'tone-a',
  'tone-b',
  'tone-c',
  'tone-on-a',
  'scene-line',
  'scene-empty',
] as const
export type ThemeToken = (typeof THEME_TOKENS)[number]
export type ThemeMode = 'light' | 'dark'
export type TokenMap = Readonly<Partial<Record<ThemeToken, string>>>

/**
 * The built-in colours (packages/ui/src/styles/themes.css, checked against
 * this table by packages/ui/src/themes.test.ts). A theme sets only what it
 * changes; the rest comes from here.
 */
export const BASE_TOKENS: Readonly<Record<ThemeMode, Readonly<Record<ThemeToken, string>>>> = {
  light: {
    'color-bg': '#f7f5f2',
    'color-surface': '#ffffff',
    'color-surface-2': '#efece7',
    'color-surface-3': '#e5e1da',
    'color-border': '#e1ddd5',
    'color-border-strong': '#c9c3b8',
    'color-text': '#1c1d22',
    'color-text-muted': '#545864',
    'color-text-subtle': '#636774',
    'color-accent': '#3358d4',
    'color-accent-hover': '#2a4bbd',
    'color-accent-soft': '#e6ecfd',
    'color-on-accent': '#ffffff',
    'color-focus': '#3358d4',
    'color-success': '#1f7a52',
    'color-success-soft': '#ddf3e7',
    'color-warning': '#8a5a00',
    'color-warning-soft': '#fdf0d2',
    'color-danger': '#c62a2f',
    'color-danger-soft': '#fde6e6',
    'tone-a': '#3358d4',
    'tone-b': '#c4441c',
    'tone-c': '#0f7c7a',
    'tone-on-a': '#ffffff',
    'scene-line': '#545864',
    'scene-empty': '#ffffff',
  },
  dark: {
    'color-bg': '#121318',
    'color-surface': '#1b1d24',
    'color-surface-2': '#23262f',
    'color-surface-3': '#2d313c',
    'color-border': '#2c303b',
    'color-border-strong': '#424756',
    'color-text': '#eceef4',
    'color-text-muted': '#a9aebb',
    'color-text-subtle': '#8c91a0',
    'color-accent': '#7f9cff',
    'color-accent-hover': '#9ab1ff',
    'color-accent-soft': '#232c4d',
    'color-on-accent': '#10131c',
    'color-focus': '#9ab1ff',
    'color-success': '#5fd39a',
    'color-success-soft': '#173528',
    'color-warning': '#f0c060',
    'color-warning-soft': '#3a2e14',
    'color-danger': '#ff8b8f',
    'color-danger-soft': '#3f1d1f',
    'tone-a': '#7f9cff',
    'tone-b': '#ff8a5c',
    'tone-c': '#4fd1c5',
    'tone-on-a': '#10131c',
    'scene-line': '#a9aebb',
    'scene-empty': '#23262f',
  },
}

/** Foreground, background, minimum ratio (WCAG AA: 4.5 for text, 3 for large text and graphics). */
export const CONTRAST_PAIRS: readonly (readonly [ThemeToken, ThemeToken, number])[] = [
  ['color-text', 'color-bg', 4.5],
  ['color-text', 'color-surface', 4.5],
  ['color-text', 'color-surface-2', 4.5],
  ['color-text-muted', 'color-bg', 4.5],
  ['color-text-muted', 'color-surface', 4.5],
  ['color-text-subtle', 'color-bg', 4.5],
  ['color-text-subtle', 'color-surface', 4.5],
  ['color-on-accent', 'color-accent', 4.5],
  ['color-on-accent', 'color-accent-hover', 4.5],
  ['color-accent', 'color-surface', 4.5],
  ['color-accent', 'color-bg', 3],
  ['color-accent', 'color-accent-soft', 4.5],
  ['color-success', 'color-success-soft', 4.5],
  ['color-success', 'color-surface', 3],
  ['color-warning', 'color-warning-soft', 4.5],
  ['color-danger', 'color-danger-soft', 4.5],
  ['color-focus', 'color-bg', 3],
  ['color-focus', 'color-surface', 3],
  // Scene tones and lines are graphics: 3:1 against the page and the empty cells.
  ['tone-a', 'color-surface', 3],
  ['tone-b', 'color-surface', 3],
  ['tone-c', 'color-surface', 3],
  ['tone-a', 'scene-empty', 3],
  ['tone-b', 'scene-empty', 3],
  ['tone-c', 'scene-empty', 3],
  ['tone-on-a', 'tone-a', 4.5],
  ['scene-line', 'color-surface', 3],
  ['scene-line', 'scene-empty', 3],
]

/** Corner shapes; `auto` follows the student's cycle (round, soft, crisp). */
export const THEME_SHAPES = ['round', 'soft', 'crisp'] as const
export type ThemeShape = (typeof THEME_SHAPES)[number]

/** Bundled fonts a theme may choose; packs bring no font files. */
export const THEME_FONTS = ['default', 'school', 'rounded'] as const
export type ThemeFont = (typeof THEME_FONTS)[number]

/** One note of a synthesized sound. */
export interface ThemeNote {
  /** Hz, 110–2000. */
  readonly f: number
  /** Start, seconds after the event, 0–1.2. */
  readonly at: number
  /** Length, seconds, 0.02–0.6. */
  readonly d: number
  readonly wave?: 'sine' | 'triangle' | 'square'
  /** Loudness, 0–1 (the player scales it down). */
  readonly gain?: number
}

export const SOUND_EVENTS = ['correct', 'mastered', 'collect'] as const
export type SoundEvent = (typeof SOUND_EVENTS)[number]
export type ThemeSounds = Readonly<Record<SoundEvent, readonly ThemeNote[]>>

export const IMAGE_TYPES = ['image/svg+xml', 'image/png', 'image/jpeg', 'image/webp'] as const
export type ImageType = (typeof IMAGE_TYPES)[number]

/** A file inside the pack: SVG as text, pictures as base64. */
export type ThemeFile =
  | { readonly type: 'image/svg+xml'; readonly text: string }
  | { readonly type: Exclude<ImageType, 'image/svg+xml'>; readonly base64: string }

export type ThemeNames = Readonly<Partial<Record<Locale, string>>>

export interface ThemeSticker {
  /** Lower case letters, digits and dashes. */
  readonly id: string
  readonly file: string
  readonly names: ThemeNames
}

export interface ThemeBackground {
  readonly file: string
  /** 0.05–1; the picture lies under the pages, so keep it faint. */
  readonly opacity: number
  /** Tiled at this width in rem (4–40), or stretched over the page when absent. */
  readonly tile?: number
}

/** A theme pack as it is stored and applied: one JSON object. */
export interface ThemePack {
  readonly format: typeof THEME_FORMAT
  readonly formatVersion: typeof THEME_FORMAT_VERSION
  readonly id: string
  readonly version: string
  readonly names: ThemeNames
  readonly author?: string
  /** SPDX id of the pictures' and sounds' licence; see THEME_LICENSES. */
  readonly license: string
  /** "In the style of" a sport, a game, a season: never a copy of a brand's assets. */
  readonly inStyleOf?: string
  /** At least one mode. A theme with one mode always shows in it. */
  readonly colors: Readonly<Partial<Record<ThemeMode, TokenMap>>>
  readonly shape?: ThemeShape
  readonly font?: ThemeFont
  readonly background?: ThemeBackground
  readonly stickers?: readonly ThemeSticker[]
  readonly sounds?: ThemeSounds
  /** File name → file. Names: letters, digits, dot, dash, underscore. */
  readonly files: Readonly<Record<string, ThemeFile>>
}

/** Licences accepted for a pack's pictures and sounds (permissive only, CLAUDE.md). */
export const THEME_LICENSES = ['CC0-1.0', 'CC-BY-4.0', 'MIT', 'Apache-2.0', '0BSD', 'Unlicense']

export const THEME_LIMITS = {
  fileBytes: 512 * 1024,
  totalBytes: 3 * 1024 * 1024,
  stickers: 48,
  notes: 8,
  nameLength: 40,
} as const

export const HEX = /^#[0-9a-f]{6}$/i

/** Base64 without the DOM (core `bytes.ts`); undefined when it is not base64. */
export { decodeBase64 }

/** Fills the missing tokens of a mode from the built-in theme. */
export function resolveTokens(tokens: TokenMap, mode: ThemeMode): Record<ThemeToken, string> {
  return { ...BASE_TOKENS[mode], ...tokens }
}

/** Every contrast pair below its minimum in one mode. */
export function contrastFailures(
  tokens: TokenMap,
  mode: ThemeMode,
): { fg: ThemeToken; bg: ThemeToken; ratio: number; min: number }[] {
  const all = resolveTokens(tokens, mode)
  return CONTRAST_PAIRS.flatMap(([fg, bg, min]) => {
    const ratio = contrastRatio(all[fg], all[bg])
    return ratio + 1e-9 < min ? [{ fg, bg, ratio: Math.round(ratio * 100) / 100, min }] : []
  })
}

/** The modes a theme has, light first. */
export function themeModes(theme: Pick<ThemePack, 'colors'>): ThemeMode[] {
  return (['light', 'dark'] as const).filter((m) => theme.colors[m] !== undefined)
}

/** The theme's name in a language, with de-CH, en and then any name as fallbacks. */
export function themeName(names: ThemeNames, locale: Locale): string {
  return names[locale] ?? names['de-CH'] ?? names.en ?? Object.values(names)[0] ?? ''
}

/** A file as a URL for <img> and CSS (only for files of a validated pack). */
export function themeFileUrl(file: ThemeFile): string {
  return file.type === 'image/svg+xml'
    ? `data:image/svg+xml,${encodeURIComponent(file.text)}`
    : `data:${file.type};base64,${file.base64}`
}

/**
 * The custom properties that apply a validated theme in one mode, without
 * the leading `--` stripped: `{ '--color-accent': '#1d6b3a', … }`. The app
 * sets them on the root element (its content security policy allows no
 * style elements). Only known tokens with checked hex values pass.
 */
export function themeVars(theme: ThemePack, mode: ThemeMode): Record<string, string> {
  const modes = themeModes(theme)
  const tokens = theme.colors[modes.length === 1 ? modes[0]! : mode] ?? {}
  return Object.fromEntries(
    Object.entries(tokens)
      .filter(([t, v]) => (THEME_TOKENS as readonly string[]).includes(t) && HEX.test(v))
      .map(([t, v]) => [`--${t}`, v]),
  )
}
