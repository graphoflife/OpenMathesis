import { describe, expect, it } from 'vitest'
import { LOCALES } from '@openmathesis/core'
import {
  checkScene,
  describeScene,
  fractionLabel,
  SCENE_TYPES,
  type Scene,
  type SceneType,
  type TreeNode,
} from './scenes.ts'

/** One good scene of every type. */
const GOOD: Record<SceneType, Scene> = {
  'twenty-frame': {
    type: 'twenty-frame',
    counters: [
      { count: 8, tone: 'a' },
      { count: 5, tone: 'b' },
    ],
  },
  'number-line': {
    type: 'number-line',
    min: 0,
    max: 2,
    tick: 1,
    labelEvery: 1,
    fractions: { den: 4 },
    marks: [{ at: 0.75 }, { at: 1.5, label: '?' }],
  },
  'place-value-table': {
    type: 'place-value-table',
    places: [6, 5, 4, 3, 2, 1, 0],
    rows: [{ digits: [1, 2, 0, 4, 0, 0, null] }],
  },
  'base-ten-blocks': { type: 'base-ten-blocks', groups: [{ hundreds: 3, tens: 4, ones: 7 }] },
  'fraction-bars': {
    type: 'fraction-bars',
    bars: [{ parts: 4, shaded: 3, label: '24 Fr.' }],
  },
  'balance-scale': {
    type: 'balance-scale',
    variable: 'x',
    left: { x: 3, units: 5 },
    right: { x: 0, units: 11 },
  },
  'number-wall': {
    type: 'number-wall',
    rows: [[4, 7, null], [11, 15], [null]],
    ask: { row: 2, index: 0 },
  },
  'arithmetic-triangle': {
    type: 'arithmetic-triangle',
    inner: [5, 3, null],
    outer: [8, null, 12],
    dots: true,
    ask: { place: 'outer', index: 1 },
  },
  'hundred-chart': {
    type: 'hundred-chart',
    start: 1,
    marks: [
      { at: 4, tone: 'a' },
      { at: 8, tone: 'a' },
      { at: 6, tone: 'b' },
    ],
    blank: [46, 47],
    ask: 32,
  },
  'dot-field': {
    type: 'dot-field',
    rows: 7,
    cols: 6,
    fill: [
      { count: 30, tone: 'a' },
      { count: 6, tone: 'b' },
    ],
    splitRow: 5,
  },
  'area-model': {
    type: 'area-model',
    rows: ['20', '3'],
    cols: ['40', '5'],
    rowSizes: [20, 3],
    colSizes: [40, 5],
    cells: [
      ['800', '100'],
      ['120', '?'],
    ],
  },
  'equal-groups': { type: 'equal-groups', groups: 3, each: 4, loose: 2 },
  tree: {
    type: 'tree',
    kind: 'factor',
    root: {
      label: '60',
      children: [
        {
          label: '6',
          children: [
            { label: '2', tone: 'a' },
            { label: '3', tone: 'a' },
          ],
        },
        { label: '10', children: [{ label: '2', tone: 'a' }, { label: '?' }] },
      ],
    },
  },
  'column-calc': {
    type: 'column-calc',
    width: 6,
    lines: [
      { text: '347', end: 5 },
      { text: '+285', end: 5 },
      { text: '11', end: 4, small: true },
      { text: '63?', end: 5, rule: true },
    ],
  },
  'double-line': {
    type: 'double-line',
    bar: true,
    marks: [
      { at: 0, top: '0', bottom: '0' },
      { at: 0.3, top: '?', bottom: '30' },
      { at: 1, top: '60', bottom: '100' },
    ],
    shaded: 0.3,
    topUnit: 'Fr.',
    bottomUnit: '%',
  },
  'fraction-shape': { type: 'fraction-shape', shape: 'circle', parts: 4, shaded: [0, 1, 2] },
}

/** Bad data for every type, with the problem it must report. */
const BAD: [Scene, string][] = [
  [{ type: 'twenty-frame', counters: [{ count: 21, tone: 'a' }] }, 'more than 20 counters'],
  [
    { type: 'number-line', min: 0, max: 1.5, tick: 1, labelEvery: 1, fractions: { den: 4 } },
    'whole numbers on a fraction scale',
  ],
  [
    { type: 'number-line', min: 0, max: 10, tick: 1, labelEvery: 1, fractions: { den: 25 } },
    'fractions.den',
  ],
  [
    { type: 'number-line', min: 0, max: 20, tick: 1, labelEvery: 1, fractions: { den: 12 } },
    'more than 200 ticks',
  ],
  [{ type: 'place-value-table', places: [10, 0], rows: [] }, 'place must be'],
  [{ type: 'base-ten-blocks', groups: [{ hundreds: 0, tens: 80, ones: 0 }] }, 'more than 50 tens'],
  [{ type: 'fraction-bars', bars: [{ parts: 4, shaded: 5 }] }, 'more shaded than parts'],
  [
    { type: 'balance-scale', variable: 'x', left: { x: -1, units: 0 }, right: { x: 0, units: 1 } },
    'natural number',
  ],
  [{ type: 'number-wall', rows: [[1, 2, 3, 4, 5, 6]] }, '2–5 bricks'],
  [
    {
      type: 'number-wall',
      rows: [
        [1, 2, 3],
        [3, 5],
      ],
    },
    'one brick shorter',
  ],
  [{ type: 'number-wall', rows: [[1, 2], [4]] }, 'not the sum'],
  [
    { type: 'arithmetic-triangle', inner: [5, 3, 2], outer: [8, 5, 9] },
    'outer field 2 is not the sum',
  ],
  [
    { type: 'arithmetic-triangle', inner: [25, 3, 2], outer: [null, null, null], dots: true },
    'dots must be',
  ],
  [{ type: 'hundred-chart', start: 5 }, 'start must end in 0 or 1'],
  [{ type: 'hundred-chart', start: 1, rows: 3, ask: 45 }, 'asked cell outside'],
  [{ type: 'dot-field', rows: 21, cols: 3 }, 'rows must be'],
  [{ type: 'dot-field', rows: 2, cols: 3, fill: [{ count: 7, tone: 'a' }] }, 'more filled'],
  [{ type: 'dot-field', rows: 2, cols: 3, splitRow: 2 }, 'splitRow'],
  [{ type: 'area-model', rows: ['1', '2', '3', '4', '5'], cols: ['1'] }, '1–4 rows'],
  [
    { type: 'area-model', rows: ['20', '3'], cols: ['4'], cells: [['80']] },
    'cells must be rows × cols',
  ],
  [{ type: 'area-model', rows: ['2'], cols: ['3'], colSizes: [0] }, 'colSizes must be positive'],
  [{ type: 'equal-groups', groups: 13, each: 2 }, 'groups must be'],
  [{ type: 'equal-groups', groups: 0, each: 2 }, 'nothing to show'],
  [
    { type: 'tree', kind: 'factor', root: { label: '8', children: [{ label: '8' }] } },
    '0 or 2 children',
  ],
  [
    {
      type: 'tree',
      kind: 'calc',
      root: { label: null, children: [{ label: '3' }, { label: '4' }] },
    },
    'needs op',
  ],
  [
    {
      type: 'tree',
      kind: 'factor',
      root: deep(6),
    },
    'more than 5 levels',
  ],
  [{ type: 'column-calc', width: 4, lines: [{ text: '12-5' }] }, 'unknown character'],
  [{ type: 'column-calc', width: 3, lines: [{ text: '1234' }] }, 'does not fit'],
  [{ type: 'column-calc', width: 21, lines: [{ text: '1' }] }, 'width must be'],
  [{ type: 'double-line', marks: [{ at: 1.2, top: '5' }] }, 'mark outside 0–1'],
  [{ type: 'fraction-shape', shape: 'rect', parts: 3, shaded: [3] }, 'shaded part outside'],
  [{ type: 'fraction-shape', shape: 'circle', parts: 25, shaded: [] }, 'parts must be'],
  [
    { type: 'fraction-shape', shape: 'circle', parts: 3, shaded: [], sizes: [1, 2] },
    'one size per part',
  ],
]

/** A chain of factor-tree nodes `levels` deep. */
function deep(levels: number): TreeNode {
  return levels <= 1 ? { label: '2' } : { label: '2', children: [{ label: '1' }, deep(levels - 1)] }
}

describe('scene catalog', () => {
  it('has a good example of every type', () => {
    expect(Object.keys(GOOD).sort()).toEqual([...SCENE_TYPES].sort())
    for (const scene of Object.values(GOOD)) expect(checkScene(scene), scene.type).toEqual([])
  })

  it('reports bad data of every new type', () => {
    for (const [scene, problem] of BAD) {
      const problems = checkScene(scene)
      expect(problems.join(' | '), scene.type).toContain(problem)
    }
    const typesWithBadData = new Set(BAD.map(([s]) => s.type))
    expect([...typesWithBadData].sort()).toEqual([...SCENE_TYPES].sort())
  })

  it('describes every type in every language', () => {
    for (const scene of Object.values(GOOD)) {
      for (const locale of LOCALES) {
        for (const conceal of [false, true]) {
          const text = describeScene({ ...scene, conceal }, locale)
          expect(text.length, `${scene.type} ${locale}`).toBeGreaterThan(5)
          expect(text, `${scene.type} ${locale}`).not.toMatch(/undefined|null|NaN|\[object/)
          if (locale === 'de-CH') expect(text).not.toContain('ß')
        }
      }
    }
  })

  it('reads the new scenes in the order a student sees them', () => {
    const de = (type: SceneType) => describeScene(GOOD[type], 'de-CH')
    expect(de('number-wall')).toBe(
      'Zahlenmauer mit 3 Reihen, von unten nach oben: 4, 7, leer; 11, 15; gesucht',
    )
    expect(de('arithmetic-triangle')).toBe(
      'Rechendreieck, innen oben 5 Punkte, links unten 3 Punkte, rechts unten leer; ' +
        'aussen links 8, unten gesucht, rechts 12',
    )
    expect(de('hundred-chart')).toBe(
      'Hundertertafel von 1 bis 100, ausgemalt: 4, 8; gestreift: 6; ' +
        'leer: Reihe 5 Spalte 6, Reihe 5 Spalte 7; gesucht: Reihe 4 Spalte 2',
    )
    expect(de('dot-field')).toBe(
      'Punktefeld mit 7 Reihen zu 6 Punkten, davon 30 ausgemalt, 6 gestreift und 6 leer, ' +
        'Trennlinie nach 5 Reihen',
    )
    expect(de('area-model')).toBe('Rechteck (20 + 3) mal (40 + 5), Felder: 800, 100; 120, gesucht')
    expect(de('equal-groups')).toBe('3 Teller mit je 4 Plättchen, dazu 2 einzelne Plättchen')
    expect(de('tree')).toBe(
      'Faktorbaum: 60 = 6 · 10; 6 = 2 · 3; 10 = 2 · gesucht; markiert: 2, 3, 2',
    )
    expect(de('column-calc')).toBe(
      'Schriftliche Rechnung: 347; +285; Übertrag 1 1; Strich, 6 3 gesucht',
    )
    expect(de('double-line')).toBe(
      'Prozentstreifen: 0\u00a0Fr. entspricht 0\u00a0%, gesucht entspricht 30\u00a0%, ' +
        '60\u00a0Fr. entspricht 100\u00a0%; gefärbt bis 30\u00a0%',
    )
    expect(de('fraction-shape')).toBe('Kreis, in 4 gleiche Teile geteilt, davon 3 gefärbt')
    expect(describeScene(GOOD['equal-groups'], 'en')).toBe(
      '3 plates with 4 counters each, and 2 loose counters',
    )
    expect(
      describeScene(
        {
          type: 'tree',
          kind: 'calc',
          root: {
            label: null,
            op: '+',
            children: [
              { label: '3' },
              { label: '20', op: '·', children: [{ label: '4' }, { label: '5' }] },
            ],
          },
        },
        'en',
      ),
    ).toBe('Calculation tree: 4 × 5 = 20; 3 + 20 = empty')
  })

  it('reads fractions on a fraction number line', () => {
    expect(describeScene(GOOD['number-line'], 'de-CH')).toBe(
      'Zahlenstrahl von 0 bis 2, markiert: 3/4, gesucht',
    )
    const mixed: Scene = {
      type: 'number-line',
      min: -2,
      max: 2,
      tick: 1,
      labelEvery: 1,
      fractions: { den: 4, mixed: true },
      marks: [{ at: 1.25 }, { at: -0.75 }, { at: 2 }],
      jumps: [{ from: 0, to: 1.25 }],
    }
    expect(describeScene(mixed, 'en')).toBe(
      'Number line from −2 to 2, marked: 1 1/4, −3/4, 2, jumps: from 0 to 1 1/4',
    )
    // A negative part of an area model reads as a minus.
    expect(
      describeScene({ type: 'area-model', cross: true, rows: ['x', '−4'], cols: ['x', '3'] }, 'en'),
    ).toMatch(/\(x − 4\) .* \(x \+ 3\)/)
    // Below zero it is a Zahlengerade in German.
    expect(describeScene(mixed, 'de-CH')).toMatch(/^Zahlengerade von −2 bis 2,/)
    expect(fractionLabel(1.25, 4)).toEqual({ negative: false, whole: 0, num: 5, den: 4 })
    expect(fractionLabel(1.25, 4, true)).toEqual({ negative: false, whole: 1, num: 1, den: 4 })
    expect(fractionLabel(-2, 3)).toEqual({ negative: true, whole: 2, num: 0, den: 3 })
    expect(fractionLabel(0.3, 4)).toBeUndefined()
  })

  it('reads an empty place-value cell as a word and names large places', () => {
    expect(describeScene(GOOD['place-value-table'], 'de-CH')).toBe(
      'Stellenwerttafel mit Millionen, Hunderttausender, Zehntausender, Tausender, Hunderter, ' +
        'Zehner, Einer: 1 2 0 4 0 0 leer',
    )
    for (const locale of LOCALES) {
      const text = describeScene(
        { type: 'place-value-table', places: [9, 8, 7, -4, -5, -6], rows: [] },
        locale,
      )
      expect(text, locale).not.toContain('10^')
    }
    expect(describeScene(GOOD['place-value-table'], 'fr-CH')).toContain('0 vide')
    expect(describeScene(GOOD['place-value-table'], 'it-CH')).toContain('vuoto')
    expect(describeScene(GOOD['place-value-table'], 'en')).toContain('0 empty')
    expect(describeScene(GOOD['place-value-table'], 'rm')).toContain('0 vid')
  })

  it('labels a fraction bar with its whole', () => {
    expect(describeScene(GOOD['fraction-bars'], 'de-CH')).toBe(
      'Bruchstreifen: 3 von 4 Teilen gefärbt (Ganzes: 24 Fr.)',
    )
  })

  it('names only the picture when the scene is concealed', () => {
    const tf: Scene = { type: 'twenty-frame', counters: [{ count: 13, tone: 'a' }], conceal: true }
    expect(describeScene(tf, 'de-CH')).toBe('Zwanzigerfeld mit Plättchen')
    for (const locale of LOCALES) expect(describeScene(tf, locale)).not.toContain('13')
    const line: Scene = {
      type: 'number-line',
      min: 0,
      max: 20,
      tick: 1,
      labelEvery: 5,
      marks: [{ at: 13 }],
      conceal: true,
    }
    expect(describeScene(line, 'de-CH')).toBe(
      'Zahlenstrahl von 0 bis 20 mit einem markierten Punkt',
    )
    expect(describeScene(line, 'en')).toBe('Number line from 0 to 20 with a marked point')
    // No scene gives its counts or values away. Digits only for the structure a student sees at
    // once: the number line's range, the chart's range, the wall's rows, the rectangle's grid.
    const structure: Partial<Record<SceneType, RegExp>> = {
      'number-line': /^[^0-9]*0[^0-9]*2[^0-9]*$/,
      'hundred-chart': /^[^0-9]*1[^0-9]*100[^0-9]*$/,
      'number-wall': /^[^0-9]*3[^0-9]*$/,
      'area-model': /^[^0-9]*2[^0-9]*2[^0-9]*$/,
    }
    for (const scene of Object.values(GOOD)) {
      for (const locale of LOCALES) {
        const text = describeScene({ ...scene, conceal: true }, locale)
        expect(text, `${scene.type} ${locale}`).toMatch(structure[scene.type] ?? /^[^0-9]*$/)
      }
    }
  })

  it('spaces French punctuation', () => {
    for (const scene of Object.values(GOOD)) {
      for (const conceal of [false, true]) {
        const text = describeScene({ ...scene, conceal }, 'fr-CH')
        expect(text, text).not.toMatch(/[^\u00a0]:/)
        expect(text, text).not.toMatch(/[^\u202f][;?!]/)
      }
    }
  })

  it('writes division with a colon spaced the French way', () => {
    const tree: Scene = {
      type: 'tree',
      kind: 'calc',
      root: { label: '3', op: ':', children: [{ label: '12' }, { label: '4' }] },
    }
    expect(describeScene(tree, 'fr-CH')).toBe('Arbre de calcul\u00a0: 12\u00a0: 4 = 3')
    expect(describeScene(tree, 'en')).toBe('Calculation tree: 12 ÷ 4 = 3')
  })
})
