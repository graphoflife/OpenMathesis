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
  picture: {
    type: 'picture',
    pictures: [{ picture: 'cow', count: 3 }, { picture: 'pig' }],
    label: 'Drei Kühe und ein Schwein',
  },
  clock: { type: 'clock', hours: 14, minutes: 30 },
  money: {
    type: 'money',
    items: [
      { value: 20, count: 3 },
      { value: 500, count: 1 },
      { value: 1000, count: 2 },
    ],
  },
  ruler: { type: 'ruler', length: 12, object: { from: 20, to: 95, label: 'Stift' } },
  figure: {
    type: 'figure',
    grid: { width: 8, height: 6 },
    items: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [5, 1],
          [5, 4],
        ],
        vertexLabels: ['A', 'B', 'C'],
        sideLabels: ['c', 'a', '?'],
        rightAngles: [1],
      },
      { kind: 'point', at: [7, 5], label: 'P' },
    ],
  },
  solid: { type: 'solid', kind: 'cuboid', labels: { a: '5 cm', b: '3 cm', c: '?' } },
  cubes: {
    type: 'cubes',
    heights: [
      [3, 2, 1],
      [2, 1, 0],
    ],
  },
  plane: {
    type: 'plane',
    x: [-5, 5],
    y: [-3, 4],
    points: [{ x: 2, y: 3, label: 'A' }],
    lines: [{ kind: 'line', m: 2, q: -1, label: 'g' }],
  },
  chart: {
    type: 'chart',
    kind: 'column',
    categories: ['Mo', 'Di', 'Mi'],
    values: [12, 8, 10],
    unit: 'kg',
    ask: 2,
  },
  table: {
    type: 'table',
    rows: [
      ['x', 1, 2, 3],
      ['y', 2, 4, '?'],
    ],
    firstColumnHeader: true,
  },
  chance: {
    type: 'chance',
    kind: 'urn',
    parts: [
      { tone: 'a', count: 3 },
      { tone: 'b', count: 1 },
      { tone: 'd', count: 2 },
    ],
  },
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
  [{ type: 'picture', pictures: [], label: 'Nichts' }, 'no pictures'],
  [{ type: 'picture', pictures: [{ picture: 'Cow.svg' }], label: 'Kuh' }, 'not a picture name'],
  [{ type: 'picture', pictures: [{ picture: 'cow', count: 11 }], label: 'Kühe' }, 'count must be'],
  [
    {
      type: 'picture',
      pictures: [1, 2, 3].map(() => ({ picture: 'cow', count: 8 })),
      label: 'Kühe',
    },
    'more than 20 pictures',
  ],
  [{ type: 'picture', pictures: [{ picture: 'cow' }], label: ' ' }, 'label is missing'],
  [{ type: 'picture', pictures: [{ picture: 'cow' }], label: 'Kuh $x$' }, 'plain text'],
  [{ type: 'clock', hours: 24, minutes: 0 }, 'hours must be'],
  [{ type: 'clock', hours: 3, minutes: 7.5 }, 'minutes must be'],
  [{ type: 'money', items: [{ value: 25, count: 1 }] }, 'not a Swiss coin'],
  [{ type: 'money', items: [{ value: 100, count: 31 }] }, 'more than 30 coins and notes'],
  [{ type: 'ruler', length: 10, object: { from: 20, to: 120 } }, 'object must lie on the ruler'],
  [{ type: 'ruler', length: 31 }, 'length must be'],
  [
    {
      type: 'figure',
      grid: { width: 4, height: 4 },
      items: [{ kind: 'point', at: [5, 1] }],
    },
    'item outside the grid',
  ],
  [
    {
      type: 'figure',
      items: [
        {
          kind: 'polygon',
          points: [
            [0, 0],
            [1, 0],
          ],
        },
      ],
    },
    '3–12 corners',
  ],
  [{ type: 'figure', items: [{ kind: 'circle', center: [0, 0], r: 20 }] }, 'r must be'],
  [{ type: 'solid', kind: 'cone', net: true }, 'a net only for cube and cuboid'],
  [{ type: 'cubes', heights: [[1, 2], [3]] }, 'same length'],
  [{ type: 'cubes', heights: [[10]] }, 'height must be'],
  [{ type: 'plane', x: [-30, 30], y: [0, 5] }, 'span more than 40'],
  [{ type: 'plane', x: [0, 5], y: [0, 5], points: [{ x: 6, y: 1 }] }, 'point outside'],
  [{ type: 'chart', kind: 'bar', categories: ['a', 'b'], values: [1] }, 'one value per category'],
  [{ type: 'chart', kind: 'column', categories: ['a'], values: [12], max: 10 }, 'above max'],
  [{ type: 'chart', kind: 'tally', categories: ['a'], values: [60] }, 'tally value'],
  [{ type: 'table', header: ['x', 'y'], rows: [[1, 2, 3]] }, 'one cell per column'],
  [{ type: 'table', rows: [] }, '1–10 rows'],
  [{ type: 'chance', kind: 'spinner', parts: [{ count: 25 }] }, 'more than 24 sectors'],
  [{ type: 'chance', kind: 'dice', parts: [], faces: [1, 7] }, 'face must be'],
  [{ type: 'chance', kind: 'urn', parts: [] }, 'an urn needs balls'],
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
    expect(de('picture')).toBe('Drei Kühe und ein Schwein')
    expect(describeScene({ ...GOOD.picture, conceal: true }, 'fr-CH')).toBe('une image')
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

  it('reads the v3 scenes', () => {
    const de = (type: SceneType) => describeScene(GOOD[type], 'de-CH')
    const fr = (type: SceneType) => describeScene(GOOD[type], 'fr-CH')
    expect(de('clock')).toBe('Zeigeruhr, 2.30 Uhr')
    expect(describeScene({ type: 'clock', hours: 14, minutes: 5, digital: true }, 'de-CH')).toBe(
      'Zeigeruhr mit Digitalanzeige, 14.05 Uhr',
    )
    expect(fr('clock')).toBe('Horloge à aiguilles, 2\u00a0h\u00a030')
    expect(de('money')).toBe(
      'Geld: 1 Münze zu 5\u00a0Fr., 3 Münzen zu 20\u00a0Rp. und 2 Noten zu 10\u00a0Fr.',
    )
    expect(de('ruler')).toBe(
      'Lineal von 0 bis 12\u00a0cm, darüber ein Streifen von 2\u00a0cm bis 9.5\u00a0cm (Stift)',
    )
    expect(fr('ruler')).toContain('9,5\u00a0cm')
    expect(de('figure')).toBe(
      'Figur auf Karopapier: Dreieck ABC mit den Ecken (1|1), (5|1), (5|4), ' +
        'Seiten AB c, BC a, CA gesucht, rechter Winkel bei B; Punkt P(7|5)',
    )
    expect(de('solid')).toBe('Quader, a = 5 cm, b = 3 cm, c gesucht')
    expect(de('cubes')).toBe(
      'Würfelgebäude aus 9 Würfeln, Höhen von hinten nach vorne: 3, 2, 1; 2, 1, 0',
    )
    expect(de('plane')).toBe(
      'Koordinatensystem, x von −5 bis 5, y von −3 bis 4; Punkte A(2|3); Gerade g: y = 2x − 1',
    )
    expect(fr('plane')).toContain('A(2\u202f; 3)')
    expect(de('chart')).toBe('Säulendiagramm: Mo: 12\u00a0kg; Di: 8\u00a0kg; Mi: gesucht')
    expect(de('table')).toBe('Tabelle: x: 1, 2, 3; y: 2, 4, gesucht')
    expect(de('chance')).toBe('Urne mit 6 Kugeln: 3 ausgemalt, 1 gestreift und 2 kariert')
    expect(fr('chance')).toBe('Urne avec 6 boules\u00a0: 3 pleines, 1 rayée et 2 quadrillées')
    const spinner: Scene = {
      type: 'chance',
      kind: 'spinner',
      parts: [
        { tone: 'a', count: 1, label: 'A' },
        { tone: 'b', count: 3, label: '?' },
      ],
    }
    expect(describeScene(spinner, 'en')).toBe(
      'Spinner with 4 equal sectors: 1 filled (A) and 3 striped (to find)',
    )
    expect(describeScene({ type: 'chance', kind: 'dice', parts: [], faces: [3, 5] }, 'en')).toBe(
      'Two dice showing 3 and 5',
    )
    expect(describeScene({ type: 'chance', kind: 'coin', parts: [], faces: [0, 1] }, 'de-CH')).toBe(
      '2 Münzen: Kopf, Zahl',
    )
    expect(
      describeScene(
        {
          type: 'chart',
          kind: 'pictogram',
          categories: ['A', 'B'],
          values: [10, 15],
          perIcon: 5,
        },
        'en',
      ),
    ).toBe('Pictogram, one symbol stands for 5: A: 10; B: 15')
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
