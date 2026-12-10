/**
 * `omp theme`: theme packs outside the app (phase 7). A theme is authored as
 * a folder with `theme.json` (the manifest without `files`) and the pictures
 * it names; `build` packs the folder into one JSON file the app imports, and
 * `validate` runs the same validator as the app's import screen.
 * Spec: docs/specs/theme-pack.md.
 */
import { readFileSync, statSync } from 'node:fs'
import { basename, join } from 'node:path'
import { validateTheme, type ThemeFile, type ThemeReport } from '@openmathesis/pack-sdk/theme'

const TYPES: Record<string, ThemeFile['type']> = {
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
}

type Json = Record<string, unknown>

/** The file names a manifest uses: the background and the stickers. */
function namedFiles(manifest: Json): string[] {
  const names = new Set<string>()
  const background = manifest.background as Json | undefined
  if (typeof background?.file === 'string') names.add(background.file)
  if (Array.isArray(manifest.stickers)) {
    for (const s of manifest.stickers as Json[]) if (typeof s.file === 'string') names.add(s.file)
  }
  return [...names]
}

/** Reads a theme folder (or an already built file) into one pack object. */
export function readTheme(path: string): unknown {
  if (statSync(path).isFile()) return JSON.parse(readFileSync(path, 'utf8')) as unknown
  const manifest = JSON.parse(readFileSync(join(path, 'theme.json'), 'utf8')) as Json
  const files: Record<string, ThemeFile> = {}
  for (const name of namedFiles(manifest)) {
    // Only plain names inside the folder: no paths.
    if (basename(name) !== name) continue
    const ext = name.slice(name.lastIndexOf('.')).toLowerCase()
    const type = TYPES[ext]
    let bytes: Buffer
    try {
      bytes = readFileSync(join(path, name))
    } catch {
      continue // the validator reports the missing file
    }
    if (!type) continue
    files[name] =
      type === 'image/svg+xml'
        ? { type, text: bytes.toString('utf8') }
        : { type, base64: bytes.toString('base64') }
  }
  return { ...manifest, files }
}

export function buildTheme(path: string): { report: ThemeReport; json?: string } {
  const report = validateTheme(readTheme(path))
  return report.theme ? { report, json: `${JSON.stringify(report.theme)}\n` } : { report }
}

export function printThemeReport(report: ThemeReport): void {
  for (const issue of report.issues) {
    console.log(`${issue.level === 'error' ? 'ERROR' : 'warn '}  ${issue.where}: ${issue.message}`)
  }
  const errors = report.issues.filter((i) => i.level === 'error').length
  console.log(
    `${errors} errors, ${report.issues.length - errors} warnings` +
      (report.theme ? ` — theme "${report.theme.id}" ${report.theme.version}` : ''),
  )
}
