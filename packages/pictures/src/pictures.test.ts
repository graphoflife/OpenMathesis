import { describe, expect, it } from 'vitest'
import { isPicture, PICTURE_NAME, PICTURE_NAMES, PICTURE_SOURCES, PICTURES } from './pictures.ts'

describe('picture set', () => {
  it('has unique, well-formed names', () => {
    expect(new Set(PICTURE_NAMES).size).toBe(PICTURES.length)
    for (const name of PICTURE_NAMES) expect(name).toMatch(PICTURE_NAME)
  })

  it('names a known source and its licence for every picture', () => {
    for (const p of PICTURES) {
      expect(PICTURE_SOURCES[p.source]).toBeDefined()
      expect(p.license).toBe(PICTURE_SOURCES[p.source].license)
      if (p.codepoint !== undefined)
        expect(p.codepoint).toMatch(/^U\+[0-9A-F]{4,5}( [0-9A-F]{4,5})*$/)
    }
  })

  it('covers the NMG year 1 basics', () => {
    for (const name of ['cow', 'carrot', 'apple', 'sun', 'eye', 'toothbrush', 'bus', 'happy'])
      expect(isPicture(name)).toBe(true)
    expect(isPicture('unicorn')).toBe(false)
    expect(isPicture(3)).toBe(false)
  })
})
