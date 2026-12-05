import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { LOCALES } from '@openmathesis/core'
import { checkScene, describeScene, SCENE_TYPES, type Scene } from '@openmathesis/pack-sdk'
import { SceneView } from './SceneView.tsx'
import { SCENE_EXAMPLES } from './examples.ts'

afterEach(cleanup)

const draw = (scene: Scene, locale: (typeof LOCALES)[number] = 'de-CH') =>
  render(<SceneView scene={scene} locale={locale} />).container

const num = (el: Element, name: string) => Number(el.getAttribute(name) ?? NaN)

/** Elements drawn outside the viewBox (text by its estimated extent), as readable strings. */
function outside(svg: SVGSVGElement): string[] {
  const [x0 = 0, y0 = 0, w = 0, h = 0] = (svg.getAttribute('viewBox') ?? '').split(' ').map(Number)
  const out: string[] = []
  const check = (el: Element, xs: number[], ys: number[]) => {
    const bad =
      [...xs, ...ys].some((v) => !Number.isFinite(v)) ||
      xs.some((x) => x < x0 - 1 || x > x0 + w + 1) ||
      ys.some((y) => y < y0 - 1 || y > y0 + h + 1)
    if (bad)
      out.push(
        `${el.tagName} x ${xs.map(Math.round).join('–')} y ${ys.map(Math.round).join('–')} in ${w}×${h}`,
      )
  }
  for (const el of svg.querySelectorAll('rect')) {
    if (el.closest('pattern')) continue
    const x = num(el, 'x') || 0
    const y = num(el, 'y') || 0
    check(el, [x, x + num(el, 'width')], [y, y + num(el, 'height')])
  }
  for (const el of svg.querySelectorAll('circle')) {
    if (el.closest('pattern')) continue
    const r = num(el, 'r')
    check(el, [num(el, 'cx') - r, num(el, 'cx') + r], [num(el, 'cy') - r, num(el, 'cy') + r])
  }
  for (const el of svg.querySelectorAll('line')) {
    check(el, [num(el, 'x1'), num(el, 'x2')], [num(el, 'y1'), num(el, 'y2')])
  }
  for (const el of svg.querySelectorAll('text')) {
    const size = num(el, 'font-size')
    const width = (el.textContent ?? '').length * size * 0.55
    const x = num(el, 'x')
    const anchor = el.getAttribute('text-anchor') ?? 'start'
    const left = anchor === 'middle' ? x - width / 2 : anchor === 'end' ? x - width : x
    check(el, [left, left + width], [num(el, 'y') - size * 0.75, num(el, 'y') + size * 0.25])
  }
  return out
}

describe('SceneView', () => {
  it('has valid examples of every scene type', () => {
    const types = new Set(SCENE_EXAMPLES.map((s) => s.type))
    expect([...types].sort()).toEqual([...SCENE_TYPES].sort())
    for (const scene of SCENE_EXAMPLES) expect(checkScene(scene), scene.type).toEqual([])
  })

  it.each(LOCALES)('labels every example with its description in %s', (locale) => {
    for (const scene of SCENE_EXAMPLES) {
      const svg = draw(scene, locale).querySelector('svg')
      expect(svg?.getAttribute('role')).toBe('img')
      expect(svg?.getAttribute('aria-label')).toBe(describeScene(scene, locale))
      expect(svg?.getAttribute('data-scene')).toBe(scene.type)
      cleanup()
    }
  })

  it.each(['de-CH', 'en'] as const)('draws every example inside its viewBox (%s)', (locale) => {
    for (const scene of SCENE_EXAMPLES) {
      const svg = draw(scene, locale).querySelector('svg')!
      expect(outside(svg), scene.type).toEqual([])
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

  it('shades the first parts of each fraction bar and writes the whole at its end', () => {
    const el = draw({ type: 'fraction-bars', bars: [{ parts: 12, shaded: 5, label: '24 Fr.' }] })
    expect(el.querySelectorAll('[data-part="shaded"]')).toHaveLength(5)
    expect(el.querySelectorAll('[data-part="empty"]')).toHaveLength(7)
    const text = el.querySelector('[data-label]')!
    expect(text.textContent).toBe('24 Fr.')
    expect(num(text, 'x')).toBeGreaterThan(480)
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

  it('labels a fraction scale with stacked fractions and whole numbers', () => {
    const base = { type: 'number-line', min: 0, max: 2, tick: 1, labelEvery: 1 } as const
    const plain = draw({ ...base, fractions: { den: 4 } })
    expect(plain.querySelectorAll('[data-tick]')).toHaveLength(9)
    expect(
      [...plain.querySelectorAll('[data-fraction]')].map((e) => e.getAttribute('data-fraction')),
    ).toEqual(['0', '1/4', '2/4', '3/4', '1', '5/4', '6/4', '7/4', '2'])
    cleanup()
    const mixed = draw({ ...base, labelEvery: 2, fractions: { den: 4, mixed: true } })
    expect(
      [...mixed.querySelectorAll('[data-fraction]')].map((e) => e.getAttribute('data-fraction')),
    ).toEqual(['0', '2/4', '1', '1 2/4', '2'])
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
    cleanup()
    const millions: Scene = { type: 'place-value-table', places: [6, 5, 4, 3], rows: [] }
    expect(draw(millions, 'de-CH').textContent).toBe('MHTZTT')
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

  it('builds a number wall from the bottom, the asked brick with "?"', () => {
    const el = draw({
      type: 'number-wall',
      rows: [[4, 7, null], [11, 15], [26]],
      ask: { row: 2, index: 0 },
    })
    expect(el.querySelectorAll('[data-field]')).toHaveLength(6)
    expect(el.querySelectorAll('[data-field="empty"]')).toHaveLength(1)
    const asked = el.querySelector('[data-field="asked"]')!
    expect(asked.textContent).toBe('?')
    expect(el.textContent).not.toContain('26')
    const rect = asked.querySelector('rect')!
    expect(num(rect, 'y')).toBeLessThan(10)
  })

  it('draws an arithmetic triangle with dots inside and sums outside', () => {
    const el = draw({
      type: 'arithmetic-triangle',
      inner: [5, 3, 12],
      outer: [8, 15, null],
      dots: true,
      ask: { place: 'outer', index: 1 },
    })
    expect(el.querySelectorAll('[data-dot]')).toHaveLength(20)
    expect(el.querySelectorAll('[data-outer] [data-field="asked"]')).toHaveLength(1)
    expect(el.querySelectorAll('[data-outer] [data-field="empty"]')).toHaveLength(1)
    expect(el.textContent).toBe('8?')
  })

  it('draws a hundred chart or a window of it', () => {
    const full = draw({
      type: 'hundred-chart',
      start: 1,
      marks: [{ at: 12 }, { at: 12, tone: 'b' }],
    })
    expect(full.querySelectorAll('[data-cell]')).toHaveLength(100)
    expect(full.querySelector('[data-cell="12"]')?.getAttribute('data-mark')).toBe('ab')
    expect(full.querySelector('[data-cell="100"]')?.textContent).toBe('100')
    cleanup()
    const window = draw({ type: 'hundred-chart', start: 31, rows: 3, blank: [42], ask: 53 })
    expect(window.querySelectorAll('[data-cell]')).toHaveLength(30)
    expect(window.querySelector('[data-cell="42"]')?.textContent).toBe('')
    expect(window.querySelector('[data-cell="53"]')?.textContent).toBe('?')
    expect(window.querySelector('[data-cell="60"]')?.textContent).toBe('60')
  })

  it('fills a dot field row by row and draws the split', () => {
    const el = draw({
      type: 'dot-field',
      rows: 7,
      cols: 6,
      fill: [
        { count: 30, tone: 'a' },
        { count: 6, tone: 'b' },
      ],
      splitRow: 5,
    })
    expect(el.querySelectorAll('circle[data-cell]')).toHaveLength(42)
    expect(el.querySelectorAll('[data-cell="a"]')).toHaveLength(30)
    expect(el.querySelectorAll('[data-cell="b"]')).toHaveLength(6)
    expect(el.querySelectorAll('[data-cell="empty"]')).toHaveLength(6)
    expect(el.querySelectorAll('[data-split="row"]')).toHaveLength(1)
    cleanup()
    const square = draw({ type: 'dot-field', rows: 10, cols: 10, squares: true })
    expect(square.querySelectorAll('rect[data-cell="a"]')).toHaveLength(100)
  })

  it('draws an area model to scale, and the Malkreuz as a grid of boxes', () => {
    const el = draw({
      type: 'area-model',
      rows: ['20', '3'],
      cols: ['40', '5'],
      rowSizes: [20, 3],
      colSizes: [40, 5],
      cells: [
        ['800', '100'],
        ['120', '?'],
      ],
    })
    const [wide, narrow] = [...el.querySelectorAll('[data-part="col"] text')].map((t) =>
      num(t, 'x'),
    )
    expect(narrow! - wide!).toBeGreaterThan(150)
    expect(el.querySelectorAll('[data-field="asked"]')).toHaveLength(1)
    cleanup()
    const cross: Scene = { type: 'area-model', rows: ['5', '2'], cols: ['8'], cross: true }
    expect(draw(cross, 'de-CH').textContent).toBe('·852')
    expect(document.querySelectorAll('[data-field="empty"]')).toHaveLength(2)
    cleanup()
    expect(draw(cross, 'en').textContent).toBe('×852')
  })

  it('puts equal counters on each plate and the rest beside them', () => {
    const el = draw({ type: 'equal-groups', groups: 4, each: 3, loose: 2 })
    expect(el.querySelectorAll('[data-group]')).toHaveLength(4)
    expect(el.querySelectorAll('[data-counter="plate"]')).toHaveLength(12)
    expect(el.querySelectorAll('[data-counter="loose"]')).toHaveLength(2)
  })

  it('draws a factor tree downwards and a Rechenbaum upwards', () => {
    const factor = draw({
      type: 'tree',
      kind: 'factor',
      root: {
        label: '12',
        children: [
          { label: '3', tone: 'a' },
          { label: '4', children: [{ label: '2' }, { label: '2' }] },
        ],
      },
    })
    expect(factor.querySelectorAll('[data-node]')).toHaveLength(5)
    expect(factor.querySelectorAll('[data-tone="a"]')).toHaveLength(1)
    const y = (el: Element) => num(el.querySelector('rect')!, 'y')
    const [root, ...rest] = [...factor.querySelectorAll('[data-node]')]
    expect(rest.every((n) => y(n) > y(root!))).toBe(true)
    cleanup()
    const calc = draw(
      {
        type: 'tree',
        kind: 'calc',
        root: {
          label: '?',
          op: '+',
          children: [
            { label: '3' },
            { label: null, op: '·', children: [{ label: '4' }, { label: '5' }] },
          ],
        },
      },
      'en',
    )
    const leaves = [...calc.querySelectorAll('[data-node="leaf"]')]
    const inner = [...calc.querySelectorAll('[data-node="inner"]')]
    expect(leaves.map(y)).toEqual([4, 4, 4])
    expect(Math.min(...inner.map(y))).toBeGreaterThan(4)
    expect([...calc.querySelectorAll('[data-op]')].map((o) => o.textContent)).toEqual(['+', '×'])
  })

  it('writes a column calculation square by square, right-aligned', () => {
    const scene: Scene = {
      type: 'column-calc',
      width: 5,
      lines: [{ text: '3.5' }, { text: '+1.25' }, { text: '?', rule: true }],
    }
    const el = draw(scene, 'fr-CH')
    expect(el.textContent).toBe('3,5+1,25?')
    expect(el.querySelectorAll('[data-rule]')).toHaveLength(1)
    const first = [...el.querySelectorAll('[data-line] text')][0]!
    expect(num(first, 'x')).toBe(2 + 2 * 28 + 14)
  })

  it('draws a percent bar with units at the end and the asked label', () => {
    const el = draw({
      type: 'double-line',
      bar: true,
      marks: [
        { at: 0, top: '0', bottom: '0' },
        { at: 0.25, top: '?', bottom: '25' },
        { at: 1, top: '80', bottom: '100' },
      ],
      shaded: 0.25,
      topUnit: 'Fr.',
      bottomUnit: '%',
    })
    expect(el.textContent).toContain('Fr.')
    expect(el.textContent).toContain('%')
    expect(el.querySelectorAll('[data-field="asked"]')).toHaveLength(1)
    expect(num(el.querySelector('[data-shaded]')!, 'width')).toBe(100)
  })

  it('cuts fraction shapes into sectors, a grid or strips', () => {
    const circle = draw({ type: 'fraction-shape', shape: 'circle', parts: 8, shaded: [0, 1, 2] })
    expect(circle.querySelectorAll('path[data-part]')).toHaveLength(8)
    expect(circle.querySelectorAll('[data-part="shaded"]')).toHaveLength(3)
    cleanup()
    const grid = draw({ type: 'fraction-shape', shape: 'rect', parts: 12, shaded: [0] })
    const xs = new Set([...grid.querySelectorAll('rect[data-part]')].map((r) => num(r, 'x')))
    expect(xs.size).toBe(4)
    cleanup()
    const strips = draw({
      type: 'fraction-shape',
      shape: 'square',
      parts: 3,
      shaded: [1],
      sizes: [1, 2, 1],
    })
    const widths = [...strips.querySelectorAll('rect[data-part]')].map((r) => num(r, 'width'))
    expect(widths).toEqual([45, 90, 45])
  })
})
