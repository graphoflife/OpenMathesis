/**
 * Theme packs (PLAN.md 11, phase 7): a declarative pack of colour tokens, a
 * corner shape, a background picture, stickers and a sound set. No code: a
 * teacher can have an AI write one ("a tennis theme"), check it here or with
 * `omp theme validate`, and load it on the students' devices.
 *
 * `validateTheme` is the one gate: it checks the format, every colour pair
 * for WCAG contrast in each mode the theme has, file types (by their bytes)
 * and sizes, sound bounds and the licence, and returns the pack with every
 * SVG sanitized. The app stores and applies only what it returns.
 * Spec: docs/specs/theme-pack.md.
 */
import { contrastRatio, LOCALES, type Locale } from '@openmathesis/core'
import { THEME_VERSION } from './ids.ts'
import { sanitizeSvg } from './svg.ts'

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

export type ThemeIssueCode =
  | 'format'
  | 'id'
  | 'names'
  | 'license'
  | 'colors'
  | 'token-unknown'
  | 'token-value'
  | 'contrast'
  | 'shape'
  | 'font'
  | 'file-name'
  | 'file-missing'
  | 'file-type'
  | 'file-size'
  | 'total-size'
  | 'svg-invalid'
  | 'svg-removed'
  | 'background'
  | 'sticker'
  | 'sticker-count'
  | 'sound'
  | 'file-unused'

export interface ThemeIssue {
  readonly level: 'error' | 'warning'
  readonly code: ThemeIssueCode
  /** Where in the pack: a field, a token pair, a file name. */
  readonly where: string
  /** Plain English detail for authors and the CLI (the app shows its own text per code). */
  readonly message: string
  /** Contrast issues: the ratio found and the one needed. */
  readonly ratio?: number
  readonly min?: number
}

export interface ThemeReport {
  readonly ok: boolean
  readonly issues: readonly ThemeIssue[]
  /** The cleaned pack, when there are no errors. */
  readonly theme?: ThemePack
}

const ID = /^[a-z0-9][a-z0-9-]{1,39}$/
const FILE_NAME = /^[\w.-]{1,64}$/
const HEX = /^#[0-9a-f]{6}$/i

type Json = Record<string, unknown>
const isObject = (v: unknown): v is Json => typeof v === 'object' && v !== null && !Array.isArray(v)

const BASE64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'

/** Decodes base64 without the DOM (pure package); undefined when it is not base64. */
export function decodeBase64(text: string): Uint8Array | undefined {
  const clean = text.replace(/\s+/g, '')
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(clean) || clean.length % 4 !== 0) return undefined
  const body = clean.replace(/=+$/, '')
  const out = new Uint8Array(Math.floor((body.length * 3) / 4))
  let bits = 0
  let value = 0
  let n = 0
  for (const c of body) {
    value = (value << 6) | BASE64.indexOf(c)
    bits += 6
    if (bits >= 8) {
      bits -= 8
      out[n++] = (value >> bits) & 0xff
    }
  }
  return out
}

/** The picture type a file's first bytes show. */
function sniff(bytes: Uint8Array): Exclude<ImageType, 'image/svg+xml'> | undefined {
  const b = (i: number) => bytes[i] ?? -1
  if (b(0) === 0x89 && b(1) === 0x50 && b(2) === 0x4e && b(3) === 0x47) return 'image/png'
  if (b(0) === 0xff && b(1) === 0xd8 && b(2) === 0xff) return 'image/jpeg'
  const ascii = (from: number, to: number) => String.fromCharCode(...bytes.subarray(from, to))
  if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return 'image/webp'
  return undefined
}

/** UTF-8 size of a text (no TextEncoder: pure package). */
function utf8Length(text: string): number {
  let n = 0
  for (const c of text) {
    const code = c.codePointAt(0)!
    n += code < 0x80 ? 1 : code < 0x800 ? 2 : code < 0x10000 ? 3 : 4
  }
  return n
}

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

/** Checks a parsed JSON value as a theme pack; see the module comment. */
export function validateTheme(input: unknown): ThemeReport {
  const issues: ThemeIssue[] = []
  const error = (
    code: ThemeIssueCode,
    where: string,
    message: string,
    extra?: Partial<ThemeIssue>,
  ) => issues.push({ level: 'error', code, where, message, ...extra })
  const warn = (code: ThemeIssueCode, where: string, message: string) =>
    issues.push({ level: 'warning', code, where, message })

  if (!isObject(input) || input.format !== THEME_FORMAT) {
    error('format', 'format', `not a theme pack: "format" must be "${THEME_FORMAT}"`)
    return { ok: false, issues }
  }
  if (input.formatVersion !== THEME_FORMAT_VERSION) {
    error('format', 'formatVersion', `formatVersion must be ${THEME_FORMAT_VERSION}`)
    return { ok: false, issues }
  }

  const id = input.id
  if (typeof id !== 'string' || !ID.test(id) || id === 'default') {
    error('id', 'id', 'id: 2–40 lower case letters, digits and dashes (not "default")')
  }
  const version = typeof input.version === 'string' ? input.version : ''
  if (!THEME_VERSION.test(version)) error('format', 'version', 'version like "1.0.0"')

  const names: Partial<Record<Locale, string>> = {}
  if (isObject(input.names)) {
    for (const [locale, name] of Object.entries(input.names)) {
      if (!LOCALES.includes(locale as Locale)) {
        error('names', `names.${locale}`, `unknown language ${locale}`)
      } else if (
        typeof name !== 'string' ||
        !name.trim() ||
        name.length > THEME_LIMITS.nameLength
      ) {
        error('names', `names.${locale}`, `a name of 1–${THEME_LIMITS.nameLength} characters`)
      } else names[locale as Locale] = name.trim()
    }
  }
  if (Object.keys(names).length === 0) error('names', 'names', 'at least one name')

  const license = input.license
  if (typeof license !== 'string' || !THEME_LICENSES.includes(license)) {
    error('license', 'license', `license must be one of ${THEME_LICENSES.join(', ')}`)
  }
  const author = typeof input.author === 'string' ? input.author.slice(0, 80) : undefined
  const inStyleOf = typeof input.inStyleOf === 'string' ? input.inStyleOf.slice(0, 80) : undefined

  // Colours: known tokens, hex values, contrast per mode.
  const colors: Partial<Record<ThemeMode, TokenMap>> = {}
  if (!isObject(input.colors)) {
    error('colors', 'colors', 'colors with "light", "dark" or both')
  } else {
    for (const [mode, map] of Object.entries(input.colors)) {
      if (mode !== 'light' && mode !== 'dark') {
        error('colors', `colors.${mode}`, 'modes are "light" and "dark"')
        continue
      }
      if (!isObject(map)) {
        error('colors', `colors.${mode}`, 'an object of token: "#rrggbb"')
        continue
      }
      const tokens: Partial<Record<ThemeToken, string>> = {}
      for (const [token, value] of Object.entries(map)) {
        const name = token.replace(/^--/, '')
        if (!(THEME_TOKENS as readonly string[]).includes(name)) {
          error('token-unknown', `colors.${mode}.${token}`, `unknown token ${token}`)
        } else if (typeof value !== 'string' || !HEX.test(value)) {
          error('token-value', `colors.${mode}.${token}`, 'colours are written "#rrggbb"')
        } else tokens[name as ThemeToken] = value.toLowerCase()
      }
      colors[mode] = tokens
      for (const f of contrastFailures(tokens, mode)) {
        error(
          'contrast',
          `${mode}: ${f.fg} on ${f.bg}`,
          `contrast ${f.ratio}:1, needs ${f.min}:1`,
          { ratio: f.ratio, min: f.min },
        )
      }
    }
    if (!colors.light && !colors.dark) error('colors', 'colors', 'at least one mode')
  }

  const shape = input.shape
  if (shape !== undefined && !THEME_SHAPES.includes(shape as ThemeShape)) {
    error('shape', 'shape', `shape is one of ${THEME_SHAPES.join(', ')}`)
  }
  const font = input.font
  if (font !== undefined && !THEME_FONTS.includes(font as ThemeFont)) {
    error('font', 'font', `font is one of ${THEME_FONTS.join(', ')}`)
  }

  // Files: names, types by content, sizes; SVG sanitized.
  const files: Record<string, ThemeFile> = {}
  let total = 0
  if (input.files !== undefined && !isObject(input.files)) {
    error('file-type', 'files', 'files is an object of name: file')
  }
  for (const [name, file] of Object.entries(isObject(input.files) ? input.files : {})) {
    if (!FILE_NAME.test(name)) {
      error('file-name', name, 'file names: letters, digits, dot, dash, underscore')
      continue
    }
    if (!isObject(file) || !IMAGE_TYPES.includes(file.type as ImageType)) {
      error('file-type', name, `files are pictures: ${IMAGE_TYPES.join(', ')}`)
      continue
    }
    if (file.type === 'image/svg+xml') {
      if (typeof file.text !== 'string') {
        error('file-type', name, 'an SVG file has its markup in "text"')
        continue
      }
      const size = utf8Length(file.text)
      total += size
      if (size > THEME_LIMITS.fileBytes) {
        error('file-size', name, `${size} bytes, at most ${THEME_LIMITS.fileBytes}`)
        continue
      }
      const clean = sanitizeSvg(file.text)
      if (!clean.svg) {
        error('svg-invalid', name, `not a usable SVG (${clean.error})`)
        continue
      }
      if (clean.removed.length) {
        warn('svg-removed', name, `removed: ${clean.removed.join(', ')}`)
      }
      files[name] = { type: 'image/svg+xml', text: clean.svg }
    } else {
      const bytes = typeof file.base64 === 'string' ? decodeBase64(file.base64) : undefined
      if (!bytes) {
        error('file-type', name, 'a picture has its bytes as base64 in "base64"')
        continue
      }
      total += bytes.length
      if (bytes.length > THEME_LIMITS.fileBytes) {
        error('file-size', name, `${bytes.length} bytes, at most ${THEME_LIMITS.fileBytes}`)
        continue
      }
      const kind = sniff(bytes)
      if (!kind || kind !== file.type) {
        error(
          'file-type',
          name,
          `the bytes are ${kind ?? 'not a known picture'}, not ${String(file.type)}`,
        )
        continue
      }
      files[name] = { type: kind, base64: (file.base64 as string).replace(/\s+/g, '') }
    }
  }
  if (total > THEME_LIMITS.totalBytes) {
    error('total-size', 'files', `${total} bytes in all, at most ${THEME_LIMITS.totalBytes}`)
  }
  const used = new Set<string>()
  const needFile = (where: string, name: unknown, code: ThemeIssueCode): string | undefined => {
    if (typeof name !== 'string' || !(name in files)) {
      if (!(typeof name === 'string' && issues.some((i) => i.where === name))) {
        error(code === 'background' ? 'file-missing' : code, where, `missing file ${String(name)}`)
      }
      return undefined
    }
    used.add(name)
    return name
  }

  let background: ThemeBackground | undefined
  if (input.background !== undefined) {
    const bg = input.background
    if (!isObject(bg)) error('background', 'background', 'background: { file, opacity, tile? }')
    else {
      const file = needFile('background.file', bg.file, 'background')
      const opacity = typeof bg.opacity === 'number' ? bg.opacity : NaN
      const tile = bg.tile
      if (!(opacity >= 0.05 && opacity <= 1)) {
        error('background', 'background.opacity', 'opacity between 0.05 and 1')
      } else if (tile !== undefined && !(typeof tile === 'number' && tile >= 4 && tile <= 40)) {
        error('background', 'background.tile', 'tile width between 4 and 40 (rem)')
      } else if (file) {
        background = { file, opacity, ...(typeof tile === 'number' ? { tile } : {}) }
      }
    }
  }

  const stickers: ThemeSticker[] = []
  if (input.stickers !== undefined) {
    if (!Array.isArray(input.stickers)) error('sticker', 'stickers', 'stickers is a list')
    else {
      if (input.stickers.length > THEME_LIMITS.stickers) {
        error('sticker-count', 'stickers', `at most ${THEME_LIMITS.stickers} stickers`)
      }
      const seen = new Set<string>()
      input.stickers.slice(0, THEME_LIMITS.stickers).forEach((s: unknown, i) => {
        const where = `stickers[${i}]`
        if (!isObject(s) || typeof s.id !== 'string' || !ID.test(s.id) || seen.has(s.id)) {
          error('sticker', where, 'each sticker has its own id (letters, digits, dashes)')
          return
        }
        seen.add(s.id)
        const file = needFile(`${where}.file`, s.file, 'file-missing')
        const stickerNames: Partial<Record<Locale, string>> = {}
        if (isObject(s.names)) {
          for (const [l, n] of Object.entries(s.names)) {
            if (LOCALES.includes(l as Locale) && typeof n === 'string' && n.trim()) {
              stickerNames[l as Locale] = n.trim().slice(0, THEME_LIMITS.nameLength)
            }
          }
        }
        if (!Object.keys(stickerNames).length) {
          error('sticker', `${where}.names`, 'a sticker needs a name (read aloud, alt text)')
          return
        }
        if (file) stickers.push({ id: s.id, file, names: stickerNames })
      })
    }
  }

  let sounds: ThemeSounds | undefined
  if (input.sounds !== undefined) {
    const s = input.sounds
    const parsed: Partial<Record<SoundEvent, ThemeNote[]>> = {}
    if (!isObject(s)) error('sound', 'sounds', `sounds: { ${SOUND_EVENTS.join(', ')} }`)
    else {
      for (const event of SOUND_EVENTS) {
        const notes = s[event]
        if (!Array.isArray(notes) || !notes.length || notes.length > THEME_LIMITS.notes) {
          error('sound', `sounds.${event}`, `1–${THEME_LIMITS.notes} notes`)
          continue
        }
        const list: ThemeNote[] = []
        notes.forEach((n: unknown, i) => {
          const where = `sounds.${event}[${i}]`
          const note = noteOf(n)
          if (note) list.push(note)
          else error('sound', where, 'a note: f 110–2000 Hz, at 0–1.2 s, d 0.02–0.6 s, gain 0–1')
        })
        parsed[event] = list
      }
      if (SOUND_EVENTS.every((e) => parsed[e]?.length)) sounds = parsed as ThemeSounds
    }
  }

  for (const name of Object.keys(files)) {
    if (!used.has(name)) warn('file-unused', name, 'not used by the background or a sticker')
  }

  if (issues.some((i) => i.level === 'error')) return { ok: false, issues }
  const usedFiles = Object.fromEntries(Object.entries(files).filter(([n]) => used.has(n)))
  const theme: ThemePack = {
    format: THEME_FORMAT,
    formatVersion: THEME_FORMAT_VERSION,
    id: id as string,
    version,
    names,
    ...(author ? { author } : {}),
    license: license as string,
    ...(inStyleOf ? { inStyleOf } : {}),
    colors,
    ...(shape ? { shape: shape as ThemeShape } : {}),
    ...(font ? { font: font as ThemeFont } : {}),
    ...(background ? { background } : {}),
    ...(stickers.length ? { stickers } : {}),
    ...(sounds ? { sounds } : {}),
    files: usedFiles,
  }
  return { ok: true, issues, theme }
}

function noteOf(n: unknown): ThemeNote | undefined {
  if (!isObject(n)) return undefined
  const { f, at, d, wave, gain } = n
  if (typeof f !== 'number' || !(f >= 110 && f <= 2000)) return undefined
  if (typeof at !== 'number' || !(at >= 0 && at <= 1.2)) return undefined
  if (typeof d !== 'number' || !(d >= 0.02 && d <= 0.6)) return undefined
  if (wave !== undefined && wave !== 'sine' && wave !== 'triangle' && wave !== 'square') {
    return undefined
  }
  if (gain !== undefined && !(typeof gain === 'number' && gain >= 0 && gain <= 1)) return undefined
  return {
    f,
    at,
    d,
    ...(wave ? { wave } : {}),
    ...(gain !== undefined ? { gain } : {}),
  }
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
