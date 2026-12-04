// @vitest-environment node
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { contrastRatio } from '@openmathesis/core'

/** Reads `--name: #hex` declarations of one theme block from themes.css. */
function themeTokens(theme: 'light' | 'dark'): Map<string, string> {
  const css = readFileSync(fileURLToPath(new URL('./styles/themes.css', import.meta.url)), 'utf8')
  const start = css.indexOf(`:root[data-theme='${theme}']`)
  const open = css.indexOf('{', start)
  const close = css.indexOf('}', open)
  const block = css.slice(open + 1, close)
  const tokens = new Map<string, string>()
  for (const match of block.matchAll(/(--[\w-]+):\s*(#[0-9a-f]{6})\s*;/gi)) {
    if (match[1] && match[2]) tokens.set(match[1], match[2])
  }
  return tokens
}

/** Text token, background token, minimum ratio (WCAG AA: 4.5 for text, 3 for large text and UI). */
const PAIRS: [string, string, number][] = [
  ['--color-text', '--color-bg', 4.5],
  ['--color-text', '--color-surface', 4.5],
  ['--color-text', '--color-surface-2', 4.5],
  ['--color-text-muted', '--color-bg', 4.5],
  ['--color-text-muted', '--color-surface', 4.5],
  ['--color-text-subtle', '--color-surface', 3],
  ['--color-on-accent', '--color-accent', 4.5],
  ['--color-accent', '--color-surface', 4.5],
  ['--color-accent', '--color-accent-soft', 4.5],
  ['--color-success', '--color-success-soft', 4.5],
  ['--color-warning', '--color-warning-soft', 4.5],
  ['--color-danger', '--color-danger-soft', 4.5],
  ['--color-focus', '--color-bg', 3],
  // Scene tones and lines are graphics: 3:1 against the page and the empty cells.
  ['--tone-a', '--color-surface', 3],
  ['--tone-b', '--color-surface', 3],
  ['--tone-c', '--color-surface', 3],
  ['--tone-a', '--scene-empty', 3],
  ['--tone-b', '--scene-empty', 3],
  ['--tone-c', '--scene-empty', 3],
  ['--tone-on-a', '--tone-a', 4.5],
  ['--scene-line', '--color-surface', 3],
  ['--scene-line', '--scene-empty', 3],
]

describe.each(['light', 'dark'] as const)('%s theme', (theme) => {
  const tokens = themeTokens(theme)

  it.each(PAIRS)('%s on %s reaches %d:1', (fg, bg, min) => {
    const a = tokens.get(fg)
    const b = tokens.get(bg)
    expect(a, `${fg} missing`).toBeDefined()
    expect(b, `${bg} missing`).toBeDefined()
    expect(contrastRatio(a!, b!)).toBeGreaterThanOrEqual(min)
  })
})
