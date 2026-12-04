import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { LOCALES } from '@openmathesis/core'
import { checkScene, describeScene, type Scene } from '@openmathesis/pack-sdk'
import { SceneView } from './SceneView.tsx'
import { SCENE_EXAMPLES } from './examples.ts'

afterEach(cleanup)

const draw = (scene: Scene, locale: (typeof LOCALES)[number] = 'de-CH') =>
  render(<SceneView scene={scene} locale={locale} />).container

describe('SceneView', () => {
  it('has valid examples of every scene type', () => {
    const types = new Set(SCENE_EXAMPLES.map((s) => s.type))
    expect(types.size).toBe(6)
    for (const scene of SCENE_EXAMPLES) expect(checkScene(scene)).toEqual([])
  })

  it.each(LOCALES)('labels every example with its description in %s', (locale) => {
    for (const scene of SCENE_EXAMPLES) {
      const svg = draw(scene, locale).querySelector('svg')
      expect(svg?.getAttribute('role')).toBe('img')
      expect(svg?.getAttribute('aria-label')).toBe(describeScene(scene, locale))
      cleanup()
    }
  })

  it('fills the twenty-frame row by row and crosses out the last counters', () => {
    const el = draw({ type: 'twenty-frame', counters: [{ count: 14, tone: 'a' }], crossedOut: 6 })
    expect(el.querySelectorAll('[data-counter]')).toHaveLength(14)
    expect(el.querySelectorAll('[data-crossed]')).toHaveLength(6)
  })

  it('gives tones b and c a pattern, so colour is not the only cue', () => {
    const el = draw({
      type: 'fraction-bars',
      bars: [
        { parts: 3, shaded: 1, tone: 'a' },
        { parts: 3, shaded: 1, tone: 'b' },
        { parts: 3, shaded: 1, tone: 'c' },
      ],
    })
    const fills = [...el.querySelectorAll('[data-part="shaded"]')].map(
      (r) => (r as SVGElement).style.fill,
    )
    expect(fills[0]).toBe('var(--tone-a)')
    expect(fills[1]).toMatch(/^url\(#.*tone-b\)$/)
    expect(fills[2]).toMatch(/^url\(#.*tone-c\)$/)
  })

  it('shades the first parts of each fraction bar', () => {
    const el = draw({ type: 'fraction-bars', bars: [{ parts: 12, shaded: 5 }] })
    expect(el.querySelectorAll('[data-part="shaded"]')).toHaveLength(5)
    expect(el.querySelectorAll('[data-part="empty"]')).toHaveLength(7)
  })

  it('labels number-line ticks in the locale notation', () => {
    const scene: Scene = { type: 'number-line', min: 0, max: 1, tick: 0.1, labelEvery: 5 }
    expect(draw(scene, 'de-CH').textContent).toContain('0.5')
    cleanup()
    expect(draw(scene, 'fr-CH').textContent).toContain('0,5')
  })

  it('writes negative numbers with a minus sign', () => {
    const scene: Scene = { type: 'number-line', min: -3, max: 3, tick: 1, labelEvery: 1 }
    expect(draw(scene).textContent).toContain('−3')
  })

  it('heads the place-value table with the local place names', () => {
    const scene: Scene = {
      type: 'place-value-table',
      places: [2, 1, 0],
      rows: [{ digits: [3, 4, 7] }],
    }
    expect(draw(scene, 'de-CH').textContent).toBe('HZE347')
    cleanup()
    expect(draw(scene, 'fr-CH').textContent).toBe('CDU347')
  })

  it('draws base-ten blocks one by one', () => {
    const el = draw({ type: 'base-ten-blocks', groups: [{ hundreds: 2, tens: 3, ones: 7 }] })
    expect(el.querySelectorAll('[data-block="hundred"]')).toHaveLength(2)
    expect(el.querySelectorAll('[data-block="ten"]')).toHaveLength(3)
    expect(el.querySelectorAll('[data-block="one"]')).toHaveLength(7)
  })

  it('groups large counts on the balance scale', () => {
    const el = draw({
      type: 'balance-scale',
      variable: 'x',
      left: { x: 3, units: 5 },
      right: { x: 0, units: 40 },
    })
    expect(el.querySelectorAll('[data-item="x"]')).toHaveLength(3)
    expect(el.querySelectorAll('[data-item="unit"]')).toHaveLength(6)
    expect(el.textContent).toContain('40')
  })
})
