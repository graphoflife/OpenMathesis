import { describe, expect, it } from 'vitest'
import { ON_COLOR_DARK, ON_COLOR_LIGHT, contrastRatio, parseHex, textColorOn } from './color.ts'

describe('colour helpers', () => {
  it('parses hex colours', () => {
    expect(parseHex('#3e63dd')).toEqual({ r: 0x3e, g: 0x63, b: 0xdd })
    expect(() => parseHex('#fff')).toThrow()
  })

  it('computes WCAG contrast', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 5)
    expect(contrastRatio('#777777', '#777777')).toBeCloseTo(1, 5)
    // Known value: #767676 on white is the classic 4.54:1 grey.
    expect(contrastRatio('#767676', '#ffffff')).toBeCloseTo(4.54, 2)
  })

  it('picks light text on dark surfaces and dark text on light ones', () => {
    expect(textColorOn('#3e63dd')).toBe(ON_COLOR_LIGHT)
    expect(textColorOn('#f5b700')).toBe(ON_COLOR_DARK)
  })
})
