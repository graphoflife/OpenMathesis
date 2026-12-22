import { describe, expect, it } from 'vitest'
import { sanitizeSvg } from './svg.ts'
import {
  contrastFailures,
  decodeBase64,
  themeVars,
  validateTheme,
  type ThemePack,
} from './theme-index.ts'

const BALL = '<svg viewBox="0 0 10 10"><circle cx="5" cy="5" r="4" fill="#c8e64a"/></svg>'

/** One pixel PNG. */
const PNG =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='

function pack(patch: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    format: 'openmathesis-theme',
    formatVersion: 1,
    id: 'tennis',
    version: '1.0.0',
    names: { 'de-CH': 'Tennis', en: 'Tennis' },
    license: 'CC0-1.0',
    inStyleOf: 'a tennis court',
    colors: {
      light: { 'color-accent': '#1d6b3a', 'color-accent-hover': '#175a30' },
      dark: { 'color-accent': '#9be36b', 'color-accent-hover': '#b4ef8e' },
    },
    shape: 'round',
    background: { file: 'court.png', opacity: 0.2, tile: 12 },
    stickers: [{ id: 'ball', file: 'ball.svg', names: { 'de-CH': 'Ball' } }],
    files: {
      'ball.svg': { type: 'image/svg+xml', text: BALL },
      'court.png': { type: 'image/png', base64: PNG },
    },
    ...patch,
  }
}

describe('sanitizeSvg', () => {
  it('keeps plain drawings and adds the namespace', () => {
    const out = sanitizeSvg(BALL)
    expect(out.removed).toEqual([])
    expect(out.svg).toBe(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4" fill="#c8e64a"/></svg>',
    )
  })

  it('drops scripts, handlers, styles and outside references', () => {
    const out = sanitizeSvg(
      `<?xml version="1.0"?><!-- c --><svg viewBox="0 0 10 10" onload="alert(1)">
        <script>alert(1)</script>
        <foreignObject><div>x</div></foreignObject>
        <style>*{fill:red}</style>
        <rect width="1" height="1" style="fill:red" fill="url(https://x.test/a)"/>
        <use href="https://x.test/s.svg#a"/>
        <use xlink:href="#ok"/>
        <a href="javascript:alert(1)"><circle r="1" fill="url(#g)"/></a>
        <image href="data:image/png;base64,AAAA"/>
      </svg>`,
    )
    expect(out.svg).toBeDefined()
    expect(out.svg).not.toMatch(/script|onload|style|https|javascript|foreignObject|image/)
    expect(out.svg).toContain('xlink:href="#ok"')
    // The link goes with its content; the safe gradient reference elsewhere stays.
    expect(out.removed).toEqual(
      expect.arrayContaining(['<script>', '<foreignObject>', '<style>', '<a>', 'onload', 'style']),
    )
  })

  it('refuses what is not one SVG element', () => {
    expect(sanitizeSvg('<html></html>').error).toBe('not-svg')
    expect(sanitizeSvg('<svg><g></svg>').error).toBe('malformed')
    expect(sanitizeSvg('<!DOCTYPE svg [<!ENTITY a "b">]><svg/>').error).toBe('malformed')
    expect(sanitizeSvg('<svg/><svg/>').error).toBe('not-svg')
  })

  it('escapes text and drops unknown entities', () => {
    const out = sanitizeSvg('<svg><text>1 &lt; 2 &amp; &bogus;</text></svg>')
    expect(out.svg).toContain('<text>1 &lt; 2 &amp; </text>')
  })
})

describe('validateTheme', () => {
  it('accepts a complete pack and returns it cleaned', () => {
    const report = validateTheme(pack())
    expect(report.issues).toEqual([])
    expect(report.ok).toBe(true)
    const theme = report.theme!
    expect(theme.files['ball.svg']).toEqual({
      type: 'image/svg+xml',
      text: sanitizeSvg(BALL).svg,
    })
    expect(theme.background).toEqual({ file: 'court.png', opacity: 0.2, tile: 12 })
  })

  it('fails low contrast with the pair and the ratio', () => {
    const report = validateTheme(
      pack({ colors: { light: { 'color-accent': '#9be36b', 'color-accent-hover': '#9be36b' } } }),
    )
    expect(report.ok).toBe(false)
    const pairs = report.issues.filter((i) => i.code === 'contrast').map((i) => i.where)
    expect(pairs).toContain('light: color-accent on color-surface')
    expect(report.issues.find((i) => i.code === 'contrast')?.ratio).toBeLessThan(3)
  })

  it('checks tokens, licence, files and sounds', () => {
    const report = validateTheme(
      pack({
        license: 'CC-BY-NC-4.0',
        colors: { light: { 'font-ui': '#000000', 'color-text': 'red' } },
        files: {
          'ball.svg': { type: 'image/svg+xml', text: '<div/>' },
          'court.png': { type: 'image/png', base64: 'R0lGODlhLi4uLg==' },
          'x.js': { type: 'text/javascript', text: 'alert(1)' },
        },
        sounds: { correct: [{ f: 20000, at: 0, d: 0.1 }], mastered: [], collect: [] },
      }),
    )
    const codes = new Set(report.issues.map((i) => i.code))
    for (const code of ['license', 'token-unknown', 'token-value', 'svg-invalid', 'file-type'])
      expect(codes, code).toContain(code)
    expect(codes).toContain('sound')
    expect(report.ok).toBe(false)
  })

  it('refuses files that are too big', () => {
    const big = `<svg>${'<g/>'.repeat(140_000)}</svg>`
    const report = validateTheme(
      pack({ files: { 'ball.svg': { type: 'image/svg+xml', text: big } }, background: undefined }),
    )
    expect(report.issues.map((i) => i.code)).toContain('file-size')
  })

  it('gives the custom properties of a mode, only for checked values', () => {
    const theme = validateTheme(pack()).theme as ThemePack
    expect(themeVars(theme, 'light')).toEqual({
      '--color-accent': '#1d6b3a',
      '--color-accent-hover': '#175a30',
    })
    expect(themeVars(theme, 'dark')['--color-accent']).toBe('#9be36b')
    const hacked = { ...theme, colors: { light: { 'color-accent': 'red; x: y' } } } as ThemePack
    expect(themeVars(hacked, 'light')).toEqual({})
  })

  it('a one-mode theme only checks that mode', () => {
    expect(contrastFailures({}, 'dark')).toEqual([])
    const report = validateTheme(pack({ colors: { dark: { 'color-bg': '#000000' } } }))
    expect(report.ok).toBe(true)
  })

  it('decodes base64', () => {
    expect([...decodeBase64('AQID')!]).toEqual([1, 2, 3])
    expect(decodeBase64('***')).toBeUndefined()
  })
})
