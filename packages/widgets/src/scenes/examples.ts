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
]
