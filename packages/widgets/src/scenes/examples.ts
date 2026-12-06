/**
 * One or two examples of every catalog scene, for the scene gallery
 * (#/dev/scenes), the screenshots and the tests. They follow
 * docs/authoring/scene-catalog.md.
 */
import type { Scene } from '@openmathesis/pack-sdk'

export const SCENE_EXAMPLES: readonly Scene[] = [
  {
    type: 'twenty-frame',
    counters: [
      { count: 8, tone: 'a' },
      { count: 5, tone: 'b' },
    ],
  },
  { type: 'twenty-frame', counters: [{ count: 14, tone: 'a' }], crossedOut: 6 },
  {
    type: 'number-line',
    min: 0,
    max: 20,
    tick: 1,
    labelEvery: 5,
    marks: [
      { at: 8, tone: 'a' },
      { at: 13, tone: 'b' },
    ],
    jumps: [
      { from: 8, to: 10, label: '+2' },
      { from: 10, to: 13, label: '+3' },
    ],
  },
  {
    type: 'number-line',
    min: 40,
    max: 80,
    tick: 1,
    labelEvery: 1,
    empty: true,
    marks: [{ at: 47 }, { at: 70 }, { at: 75 }],
    jumps: [
      { from: 47, to: 70, label: '+23' },
      { from: 70, to: 75, label: '+5' },
    ],
  },
  {
    type: 'number-line',
    min: -6,
    max: 6,
    tick: 1,
    labelEvery: 2,
    marks: [
      { at: -4, tone: 'a' },
      { at: 3, tone: 'c' },
    ],
    jumps: [{ from: -4, to: 3, label: '+7' }],
  },
  {
    type: 'place-value-table',
    places: [2, 1, 0],
    rows: [{ digits: [3, 4, 7] }, { digits: [2, 8, 5], op: '+' }, { digits: [6, 3, 2], op: '=' }],
  },
  {
    type: 'place-value-table',
    places: [1, 0, -1, -2],
    rows: [
      { digits: [1, 2, 5, null] },
      { digits: [null, 3, 4, 8], op: '+' },
      { digits: [1, 5, 9, 8], op: '=' },
    ],
  },
  {
    type: 'base-ten-blocks',
    groups: [
      { hundreds: 3, tens: 4, ones: 7, tone: 'a' },
      { hundreds: 2, tens: 8, ones: 5, tone: 'b' },
    ],
  },
  {
    type: 'fraction-bars',
    bars: [
      { parts: 4, shaded: 1, tone: 'a' },
      { parts: 6, shaded: 1, tone: 'b' },
      { parts: 12, shaded: 3, tone: 'a' },
      { parts: 12, shaded: 2, tone: 'b' },
      { parts: 12, shaded: 5, tone: 'c' },
    ],
  },
  { type: 'balance-scale', variable: 'x', left: { x: 3, units: 5 }, right: { x: 0, units: 11 } },
  { type: 'balance-scale', variable: 'x', left: { x: 8, units: 4 }, right: { x: 2, units: 40 } },
  // Catalog v2 (phase 4).
  {
    type: 'number-line',
    min: 0,
    max: 2,
    tick: 1,
    labelEvery: 1,
    fractions: { den: 4, mixed: true },
    marks: [
      { at: 0.75, tone: 'a' },
      { at: 1.5, tone: 'b', label: '?' },
    ],
  },
  {
    type: 'fraction-bars',
    bars: [
      { parts: 4, shaded: 3, label: '24 Fr.' },
      { parts: 4, shaded: 1, tone: 'b', label: '?' },
    ],
  },
  {
    type: 'place-value-table',
    places: [6, 5, 4, 3, 2, 1, 0],
    rows: [{ digits: [2, 0, 4, 5, 0, 0, 7] }],
  },
  { type: 'number-wall', rows: [[4, 7, null], [11, 15], [null]], ask: { row: 2, index: 0 } },
  {
    type: 'number-wall',
    rows: [[12, 30, 5, 18], [42, null, 23], [null, null], [null]],
    ask: { row: 1, index: 1 },
  },
  {
    type: 'arithmetic-triangle',
    inner: [5, 3, 7],
    outer: [8, null, 12],
    dots: true,
    ask: { place: 'outer', index: 1 },
  },
  { type: 'arithmetic-triangle', inner: [45, null, 120], outer: [80, null, 165] },
  {
    type: 'hundred-chart',
    start: 1,
    marks: [
      ...[4, 8, 12, 16, 20, 24, 28, 32, 36].map((at) => ({ at, tone: 'a' as const })),
      ...[6, 12, 18, 24, 30, 36].map((at) => ({ at, tone: 'b' as const })),
    ],
    blank: [56, 57, 66],
    ask: 67,
  },
  { type: 'hundred-chart', start: 31, rows: 3, blank: [42, 43, 44, 52], ask: 53 },
  {
    type: 'dot-field',
    rows: 7,
    cols: 6,
    fill: [
      { count: 30, tone: 'a' },
      { count: 12, tone: 'b' },
    ],
    splitRow: 5,
  },
  { type: 'dot-field', rows: 10, cols: 10, squares: true, fill: [{ count: 37, tone: 'a' }] },
  {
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
  {
    type: 'area-model',
    rows: ['5', '2'],
    cols: ['8'],
    cells: [['40'], [null]],
    cross: true,
  },
  {
    type: 'area-model',
    rows: ['x', '3'],
    cols: ['2a', '?'],
    cells: [
      ['2ax', '5x'],
      [null, null],
    ],
  },
  { type: 'equal-groups', groups: 4, each: 3, loose: 2, tone: 'a' },
  { type: 'equal-groups', groups: 3, each: 0, loose: 12, tone: 'b' },
  {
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
  {
    type: 'column-calc',
    width: 6,
    lines: [
      { text: '347', end: 5 },
      { text: '+285', end: 5 },
      { text: '11', end: 4, small: true },
      { text: '6?2', end: 5, rule: true },
    ],
  },
  {
    type: 'column-calc',
    width: 9,
    lines: [
      { text: '347·26', end: 7 },
      { text: '694', end: 6, tone: 'a' },
      { text: '2082', end: 7, tone: 'b' },
      { text: '9022', end: 7, rule: true },
    ],
  },
  {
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
  {
    type: 'double-line',
    marks: [
      { at: 0, top: '0', bottom: '0' },
      { at: 0.1, top: '8', bottom: '10' },
      { at: 0.3, top: null, bottom: '30' },
      { at: 1, top: '80', bottom: '100' },
    ],
    topUnit: 'kg',
    bottomUnit: '%',
  },
  { type: 'fraction-shape', shape: 'circle', parts: 8, shaded: [0, 1, 2], tone: 'a' },
  { type: 'fraction-shape', shape: 'rect', parts: 12, shaded: [0, 5, 6, 11], tone: 'b' },
  { type: 'fraction-shape', shape: 'square', parts: 3, shaded: [1], sizes: [1, 2, 1], tone: 'c' },
  { type: 'twenty-frame', counters: [{ count: 13, tone: 'a' }], conceal: true },
  // Catalog v3 (phase 9).
  { type: 'clock', hours: 14, minutes: 35, digital: true },
  { type: 'clock', hours: 9, minutes: 0, seconds: 20, ticks: 'hours', numbers: false },
  {
    type: 'money',
    items: [
      { value: 500, count: 1 },
      { value: 200, count: 2 },
      { value: 100, count: 1 },
      { value: 50, count: 1 },
      { value: 20, count: 2 },
      { value: 10, count: 1 },
      { value: 5, count: 1 },
    ],
  },
  {
    type: 'money',
    items: [
      { value: 1000, count: 2 },
      { value: 2000, count: 1 },
      { value: 5000, count: 1 },
      { value: 10000, count: 1 },
    ],
  },
  { type: 'ruler', length: 12, object: { from: 0, to: 74, label: '?' } },
  { type: 'ruler', length: 8, unit: 'cm', object: { from: 10, to: 60 } },
  {
    type: 'figure',
    grid: { width: 10, height: 7 },
    items: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [6, 1],
          [6, 4],
          [1, 4],
        ],
        fill: true,
        tone: 'a',
        sideLabels: ['5 cm', '3 cm', null, '?'],
        vertexLabels: ['A', 'B', 'C', 'D'],
        rightAngles: [0, 1, 2, 3],
      },
      { kind: 'point', at: [8, 6], label: 'P', tone: 'b' },
      { kind: 'segment', from: [7, 1], to: [9, 4], label: 's', dashed: true },
    ],
  },
  {
    type: 'figure',
    grid: { width: 12, height: 8, kind: 'dots' },
    items: [
      {
        kind: 'polygon',
        points: [
          [1, 2],
          [4, 2],
          [2, 6],
        ],
        fill: true,
        tone: 'b',
      },
      {
        kind: 'polygon',
        points: [
          [11, 2],
          [8, 2],
          [10, 6],
        ],
        tone: 'c',
        fill: true,
      },
      { kind: 'axis', from: [6, 0], to: [6, 8] },
    ],
  },
  {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [
          [0, 0],
          [7, 0],
          [2, 4],
        ],
        vertexLabels: ['A', 'B', 'C'],
        angleLabels: ['α', '?', 'γ'],
        sideLabels: ['c', 'a', 'b'],
      },
      { kind: 'circle', center: [11, 2], r: 2, radius: true, label: 'r = 2 cm' },
    ],
  },
  {
    type: 'figure',
    items: [{ kind: 'angle', vertex: [0, 0], from: [5, 0], to: [3, 4], label: '?' }],
  },
  { type: 'solid', kind: 'cuboid', labels: { a: '5 cm', b: '3 cm', c: '?' } },
  { type: 'solid', kind: 'cube', labels: { a: '4 cm' }, net: true },
  { type: 'solid', kind: 'cylinder', labels: { r: 'r', h: 'h' } },
  { type: 'solid', kind: 'pyramid-square', labels: { a: 'a', h: 'h' } },
  { type: 'solid', kind: 'cone', labels: { r: '3 cm', h: '?' } },
  { type: 'solid', kind: 'prism-triangle' },
  { type: 'solid', kind: 'sphere', labels: { r: 'r' } },
  { type: 'solid', kind: 'cuboid', net: true },
  {
    type: 'cubes',
    heights: [
      [3, 2, 1],
      [2, 1, 0],
      [1, 1, 1],
    ],
  },
  {
    type: 'cubes',
    heights: [
      [3, 2, 1],
      [2, 1, 0],
      [1, 1, 1],
    ],
    view: 'top',
  },
  {
    type: 'plane',
    x: [-5, 5],
    y: [-4, 4],
    points: [
      { x: 2, y: 3, label: 'A' },
      { x: -3, y: -1, label: 'B', tone: 'b' },
    ],
    lines: [{ kind: 'line', m: 0.5, q: -1, label: 'g' }],
  },
  {
    type: 'plane',
    x: [0, 10],
    y: [0, 8],
    polygons: [
      {
        points: [
          [1, 1],
          [5, 1],
          [3, 4],
        ],
        fill: true,
        tone: 'a',
      },
    ],
    lines: [
      {
        kind: 'curve',
        points: [
          [0, 0],
          [2, 0.4],
          [4, 1.6],
          [6, 3.6],
          [8, 6.4],
        ],
        tone: 'b',
      },
    ],
  },
  {
    type: 'chart',
    kind: 'column',
    categories: ['Mo', 'Di', 'Mi', 'Do', 'Fr'],
    values: [12, 8, 15, 6, 10],
    unit: 'kg',
    ask: 2,
  },
  {
    type: 'chart',
    kind: 'bar',
    categories: ['Bus', 'Velo', 'zu Fuss'],
    values: [7, 11, 5],
    tone: 'b',
  },
  {
    type: 'chart',
    kind: 'pictogram',
    categories: ['Äpfel', 'Birnen', 'Pflaumen'],
    values: [10, 15, 5],
    perIcon: 5,
  },
  {
    type: 'chart',
    kind: 'tally',
    categories: ['1', '2', '3', '4', '5', '6'],
    values: [3, 5, 2, 7, 4, 6],
  },
  {
    type: 'chart',
    kind: 'line',
    categories: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun'],
    values: [-0, 2, 6, 10, 14, 18],
    unit: '°C',
    tone: 'c',
  },
  {
    type: 'table',
    rows: [
      ['x', 1, 2, 3, 4],
      ['y', 2.5, 5, '?', null],
    ],
    firstColumnHeader: true,
  },
  {
    type: 'table',
    header: ['Name', 'Grösse', 'Alter'],
    rows: [
      ['Lea', '1.42 m', 11],
      ['Nico', '1.38 m', 10],
    ],
  },
  {
    type: 'chance',
    kind: 'spinner',
    parts: [
      { tone: 'a', count: 3, label: '1' },
      { tone: 'b', count: 2, label: '2' },
      { tone: 'c', count: 2, label: '3' },
      { tone: 'd', count: 1, label: '4' },
    ],
  },
  {
    type: 'chance',
    kind: 'urn',
    parts: [
      { tone: 'a', count: 5 },
      { tone: 'b', count: 3 },
      { tone: 'd', count: 2 },
    ],
  },
  { type: 'chance', kind: 'dice', parts: [], faces: [3, 6] },
  { type: 'chance', kind: 'dice', parts: [] },
  { type: 'chance', kind: 'coin', parts: [] },
  // Pictures by name; the label is the generator's text alternative (here German only).
  {
    type: 'picture',
    pictures: [{ picture: 'cow', count: 3 }, { picture: 'pig' }, { picture: 'hen', count: 2 }],
    label: 'Drei Kühe, ein Schwein und zwei Hühner',
  },
]
