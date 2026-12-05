/** "Wozu?" cards of data.statistics (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'

export const uses = [
  defineUse({
    id: 'data.statistics.long-jump',
    topic: 'data.statistics',
    years: [6, 8],
    perspective: 'everyday',
    field: 'sport',
    card: (t) => ({
      who: t.say('data.statistics.use.jump.who'),
      said: t.say('data.statistics.use.jump'),
      scene: {
        type: 'chart',
        kind: 'column',
        categories: ['1', '2', '3'],
        values: [3.1, 3.35, 3.25],
        unit: 'm',
      },
    }),
  }),
  defineUse({
    id: 'data.statistics.marks',
    topic: 'data.statistics',
    years: [6, 9],
    perspective: 'everyday',
    field: 'office',
    card: (t) => ({
      who: t.say('data.statistics.use.marks.who'),
      said: t.say('data.statistics.use.marks'),
      model: {
        variable: 'x',
        label: t.say('data.statistics.use.marks.slider'),
        min: 1,
        max: 6,
        step: 0.5,
        start: 5,
        lines: [
          {
            label: t.say('data.statistics.use.marks.mean'),
            expr: '(4.5 + 5 + 5.5 + 4 + x) / 5',
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'data.statistics.machine',
    topic: 'data.statistics',
    years: [7, 9],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say('data.statistics.use.machine.who'),
      said: t.say('data.statistics.use.machine'),
    }),
  }),
  defineUse({
    id: 'data.statistics.rent',
    topic: 'data.statistics',
    years: [8, 9],
    perspective: 'study',
    field: 'home',
    card: (t) => ({
      who: t.say('data.statistics.use.rent.who'),
      said: t.say('data.statistics.use.rent'),
    }),
  }),
]
