import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { buildTheme, readTheme } from './theme.ts'

const EXAMPLE = fileURLToPath(new URL('../../../docs/examples/theme-tennis', import.meta.url))

describe('omp theme', () => {
  it('builds the example folder into one valid pack', () => {
    const { report, json } = buildTheme(EXAMPLE)
    expect(report.issues).toEqual([])
    const theme = JSON.parse(json!) as { files: Record<string, unknown>; stickers: unknown[] }
    expect(Object.keys(theme.files).sort()).toEqual([
      'ball.svg',
      'court.svg',
      'cup.svg',
      'racket.svg',
    ])
    expect(theme.stickers).toHaveLength(3)
    // A built file validates again as it is.
    const dir = mkdtempSync(join(tmpdir(), 'omp-theme-'))
    writeFileSync(join(dir, 'tennis.theme.json'), json!)
    expect(buildTheme(join(dir, 'tennis.theme.json')).report.ok).toBe(true)
  })

  it('reports a missing picture and refuses paths', () => {
    const dir = mkdtempSync(join(tmpdir(), 'omp-theme-'))
    const manifest = readTheme(EXAMPLE) as Record<string, unknown>
    writeFileSync(
      join(dir, 'theme.json'),
      JSON.stringify({
        ...manifest,
        files: undefined,
        background: { file: '../x.svg', opacity: 0.2 },
      }),
    )
    const { report } = buildTheme(dir)
    expect(report.ok).toBe(false)
    expect(report.issues.map((i) => i.code)).toContain('file-missing')
  })
})
