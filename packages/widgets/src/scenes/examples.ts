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
]
