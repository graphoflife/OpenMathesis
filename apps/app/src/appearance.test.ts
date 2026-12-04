import { describe, expect, it } from 'vitest'
import { resolveAppearance } from './appearance.ts'
import { DEFAULT_SETTINGS } from './data/model.ts'

const light = { prefersDark: false, prefersReducedMotion: false }
const darkReduced = { prefersDark: true, prefersReducedMotion: true }

describe('resolveAppearance', () => {
  it('follows the system by default', () => {
    expect(resolveAppearance(DEFAULT_SETTINGS, light)).toMatchObject({
      theme: 'light',
      motion: 'full',
    })
    expect(resolveAppearance(DEFAULT_SETTINGS, darkReduced)).toMatchObject({
      theme: 'dark',
      motion: 'reduced',
    })
  })

  it('lets explicit settings win over the system', () => {
    const settings = { ...DEFAULT_SETTINGS, theme: 'light', motion: 'full' } as const
    expect(resolveAppearance(settings, darkReduced)).toMatchObject({
      theme: 'light',
      motion: 'full',
    })
  })

  it('uses the school font automatically in years 1–2 only', () => {
    expect(resolveAppearance(DEFAULT_SETTINGS, light, 1)).toMatchObject({
      font: 'school',
      cycle: 1,
    })
    expect(resolveAppearance(DEFAULT_SETTINGS, light, 3)).toMatchObject({
      font: 'default',
      cycle: 2,
    })
    expect(resolveAppearance({ ...DEFAULT_SETTINGS, font: 'school' }, light, 8).font).toBe('school')
    expect(resolveAppearance(DEFAULT_SETTINGS, light).cycle).toBeUndefined()
  })

  it('maps text size to a scale', () => {
    expect(resolveAppearance({ ...DEFAULT_SETTINGS, textSize: 'larger' }, light).textScale).toBe(
      1.3,
    )
  })
})
