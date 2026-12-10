// @vitest-environment node
import { BASE_TOKENS, contrastFailures } from '@openmathesis/pack-sdk/theme'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { contrastRatio } from '@openmathesis/core'
import { TINTS } from './backgrounds.ts'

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

describe.each(['light', 'dark'] as const)('%s theme', (theme) => {
  const tokens = themeTokens(theme)

  // The pack SDK keeps the same table for theme packs: one source of truth, checked here.
  it.each(Object.entries(BASE_TOKENS[theme]))('--%s matches the pack SDK table', (name, value) => {
    expect(tokens.get(`--${name}`)).toBe(value)
  })

  it('passes every contrast pair of the theme validator', () => {
    expect(contrastFailures({}, theme)).toEqual([])
  })
})

/** `--tint-*` page colours of one theme from backgrounds.css. */
function tintTokens(theme: 'light' | 'dark'): Map<string, string> {
  const css = readFileSync(
    fileURLToPath(new URL('./styles/backgrounds.css', import.meta.url)),
    'utf8',
  )
  const start = css.indexOf(
    theme === 'light' ? ":root[data-theme='light'] {" : ":root[data-theme='dark'] {",
  )
  const block = css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start))
  const tints = new Map<string, string>()
  for (const match of block.matchAll(/--tint-([\w-]+):\s*(#[0-9a-f]{6})\s*;/gi)) {
    if (match[1] && match[2]) tints.set(match[1], match[2])
  }
  return tints
}

describe.each(['light', 'dark'] as const)('%s page tints', (theme) => {
  const tokens = themeTokens(theme)
  const tints = [...tintTokens(theme)]

  it('has a tint for every choice', () => {
    expect(tints.map(([name]) => name)).toEqual([...TINTS])
  })

  it.each(tints)('text on the %s page reaches AA', (_, bg) => {
    expect(contrastRatio(tokens.get('--color-text')!, bg)).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(tokens.get('--color-text-muted')!, bg)).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(tokens.get('--color-text-subtle')!, bg)).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(tokens.get('--color-focus')!, bg)).toBeGreaterThanOrEqual(3)
  })
})
