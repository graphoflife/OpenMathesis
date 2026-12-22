/**
 * `validateTheme`: the one gate for theme packs (theme.ts; docs/specs/theme-pack.md). One function
 * per part of the pack; each reports what is wrong and returns what is usable.
 */
import { decodeBase64, LOCALES, utf8Length, type Locale } from '@openmathesis/core'
import { THEME_VERSION } from './ids.ts'
import { sanitizeSvg } from './svg.ts'
import {
  contrastFailures,
  HEX,
  IMAGE_TYPES,
  SOUND_EVENTS,
  THEME_FONTS,
  THEME_FORMAT,
  THEME_FORMAT_VERSION,
  THEME_LICENSES,
  THEME_LIMITS,
  THEME_SHAPES,
  THEME_TOKENS,
  type ImageType,
  type SoundEvent,
  type ThemeBackground,
  type ThemeFile,
  type ThemeFont,
  type ThemeMode,
  type ThemeNames,
  type ThemeNote,
  type ThemePack,
  type ThemeShape,
  type ThemeSounds,
  type ThemeSticker,
  type ThemeToken,
  type TokenMap,
} from './theme.ts'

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

type Json = Record<string, unknown>
const isObject = (v: unknown): v is Json => typeof v === 'object' && v !== null && !Array.isArray(v)

/** What the parts report to. */
interface Findings {
  readonly issues: readonly ThemeIssue[]
  readonly error: (
    code: ThemeIssueCode,
    where: string,
    message: string,
    extra?: Partial<ThemeIssue>,
  ) => void
  readonly warn: (code: ThemeIssueCode, where: string, message: string) => void
}

function findings(): Findings {
  const issues: ThemeIssue[] = []
  return {
    issues,
    error: (code, where, message, extra) =>
      void issues.push({ level: 'error', code, where, message, ...extra }),
    warn: (code, where, message) => void issues.push({ level: 'warning', code, where, message }),
  }
}

/** Checks a parsed JSON value as a theme pack and returns it cleaned. */
export function validateTheme(input: unknown): ThemeReport {
  const found = findings()
  const { issues, error, warn } = found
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

  const names = namesOf(input.names, found)
  const license = input.license
  if (typeof license !== 'string' || !THEME_LICENSES.includes(license)) {
    error('license', 'license', `license must be one of ${THEME_LICENSES.join(', ')}`)
  }
  const author = typeof input.author === 'string' ? input.author.slice(0, 80) : undefined
  const inStyleOf = typeof input.inStyleOf === 'string' ? input.inStyleOf.slice(0, 80) : undefined

  const colors = colorsOf(input.colors, found)
  const shape = input.shape
  if (shape !== undefined && !THEME_SHAPES.includes(shape as ThemeShape)) {
    error('shape', 'shape', `shape is one of ${THEME_SHAPES.join(', ')}`)
  }
  const font = input.font
  if (font !== undefined && !THEME_FONTS.includes(font as ThemeFont)) {
    error('font', 'font', `font is one of ${THEME_FONTS.join(', ')}`)
  }

  const files = filesOf(input.files, found)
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

  const background = backgroundOf(input.background, needFile, found)
  const stickers = stickersOf(input.stickers, needFile, found)
  const sounds = soundsOf(input.sounds, found)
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

/** The pack's name in each language it has. */
function namesOf(input: unknown, { error }: Findings): ThemeNames {
  const names: Partial<Record<Locale, string>> = {}
  if (isObject(input)) {
    for (const [locale, name] of Object.entries(input)) {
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
  return names
}

/** Known tokens, hex values, and the contrast of every pair in each mode. */
function colorsOf(input: unknown, { error }: Findings): ThemePack['colors'] {
  const colors: Partial<Record<ThemeMode, TokenMap>> = {}
  if (!isObject(input)) {
    error('colors', 'colors', 'colors with "light", "dark" or both')
  } else {
    for (const [mode, map] of Object.entries(input)) {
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
  return colors
}

/** Names, types by content, sizes; SVG sanitized. */
function filesOf(input: unknown, found: Findings): Record<string, ThemeFile> {
  const { error } = found
  const files: Record<string, ThemeFile> = {}
  let total = 0
  if (input !== undefined && !isObject(input)) {
    error('file-type', 'files', 'files is an object of name: file')
  }
  for (const [name, file] of Object.entries(isObject(input) ? input : {})) {
    if (!FILE_NAME.test(name)) {
      error('file-name', name, 'file names: letters, digits, dot, dash, underscore')
      continue
    }
    if (!isObject(file) || !IMAGE_TYPES.includes(file.type as ImageType)) {
      error('file-type', name, `files are pictures: ${IMAGE_TYPES.join(', ')}`)
      continue
    }
    const read =
      file.type === 'image/svg+xml' ? svgFile(name, file, found) : pictureFile(name, file, found)
    total += read.size
    if (read.file) files[name] = read.file
  }
  if (total > THEME_LIMITS.totalBytes) {
    error('total-size', 'files', `${total} bytes in all, at most ${THEME_LIMITS.totalBytes}`)
  }
  return files
}

/** A file's size, and the file when it may be used. */
interface ReadFile {
  readonly size: number
  readonly file?: ThemeFile
}

function fits(name: string, size: number, { error }: Findings): boolean {
  if (size <= THEME_LIMITS.fileBytes) return true
  error('file-size', name, `${size} bytes, at most ${THEME_LIMITS.fileBytes}`)
  return false
}

function svgFile(name: string, file: Json, found: Findings): ReadFile {
  if (typeof file.text !== 'string') {
    found.error('file-type', name, 'an SVG file has its markup in "text"')
    return { size: 0 }
  }
  const size = utf8Length(file.text)
  if (!fits(name, size, found)) return { size }
  const clean = sanitizeSvg(file.text)
  if (!clean.svg) {
    found.error('svg-invalid', name, `not a usable SVG (${clean.error})`)
    return { size }
  }
  if (clean.removed.length) found.warn('svg-removed', name, `removed: ${clean.removed.join(', ')}`)
  return { size, file: { type: 'image/svg+xml', text: clean.svg } }
}

function pictureFile(name: string, file: Json, found: Findings): ReadFile {
  const base64 = typeof file.base64 === 'string' ? file.base64 : undefined
  const bytes = base64 === undefined ? undefined : decodeBase64(base64)
  if (base64 === undefined || !bytes) {
    found.error('file-type', name, 'a picture has its bytes as base64 in "base64"')
    return { size: 0 }
  }
  const size = bytes.length
  if (!fits(name, size, found)) return { size }
  const kind = sniff(bytes)
  if (!kind || kind !== file.type) {
    const real = kind ?? 'not a known picture'
    found.error('file-type', name, `the bytes are ${real}, not ${String(file.type)}`)
    return { size }
  }
  return { size, file: { type: kind, base64: base64.replace(/\s+/g, '') } }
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

/** The name of a usable file, noted as used; otherwise reports it missing. */
type NeedFile = (where: string, name: unknown, code: ThemeIssueCode) => string | undefined

function backgroundOf(
  bg: unknown,
  needFile: NeedFile,
  { error }: Findings,
): ThemeBackground | undefined {
  if (bg === undefined) return undefined
  if (!isObject(bg)) {
    error('background', 'background', 'background: { file, opacity, tile? }')
    return undefined
  }
  const file = needFile('background.file', bg.file, 'background')
  const opacity = typeof bg.opacity === 'number' ? bg.opacity : NaN
  const tile = bg.tile
  if (!(opacity >= 0.05 && opacity <= 1)) {
    error('background', 'background.opacity', 'opacity between 0.05 and 1')
  } else if (tile !== undefined && !(typeof tile === 'number' && tile >= 4 && tile <= 40)) {
    error('background', 'background.tile', 'tile width between 4 and 40 (rem)')
  } else if (file) return { file, opacity, ...(typeof tile === 'number' ? { tile } : {}) }
  return undefined
}

function stickersOf(input: unknown, needFile: NeedFile, { error }: Findings): ThemeSticker[] {
  if (input === undefined) return []
  if (!Array.isArray(input)) {
    error('sticker', 'stickers', 'stickers is a list')
    return []
  }
  const stickers: ThemeSticker[] = []
  if (input.length > THEME_LIMITS.stickers) {
    error('sticker-count', 'stickers', `at most ${THEME_LIMITS.stickers} stickers`)
  }
  const seen = new Set<string>()
  input.slice(0, THEME_LIMITS.stickers).forEach((s: unknown, i) => {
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
  return stickers
}

function soundsOf(input: unknown, { error }: Findings): ThemeSounds | undefined {
  if (input === undefined) return undefined
  if (!isObject(input)) {
    error('sound', 'sounds', `sounds: { ${SOUND_EVENTS.join(', ')} }`)
    return undefined
  }
  const parsed: Partial<Record<SoundEvent, ThemeNote[]>> = {}
  for (const event of SOUND_EVENTS) {
    const notes = input[event]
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
  return SOUND_EVENTS.every((e) => parsed[e]?.length) ? (parsed as ThemeSounds) : undefined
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
