/**
 * "Wozu?" cards of vec.basics (theory.md section 11). The map card stays generic (the LV95 numbers
 * are marked check in the note); the plot, the CNC move and the force are invented examples.
 */
import { defineUse } from '@openmathesis/pack-sdk'

const K = 'vec.basics.use'

export const uses = [
  defineUse({
    id: 'vec.basics.map',
    topic: 'vec.basics',
    years: [11, 13],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({ who: t.say(`${K}.map.who`), said: t.say(`${K}.map.said`) }),
  }),
  defineUse({
    id: 'vec.basics.game',
    topic: 'vec.basics',
    years: [12, 13],
    perspective: 'everyday',
    field: 'games',
    card: (t) => ({ who: t.say(`${K}.game.who`), said: t.say(`${K}.game.said`) }),
  }),
  defineUse({
    id: 'vec.basics.plot',
    topic: 'vec.basics',
    years: [12, 13],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say(`${K}.plot.who`),
      said: t.say(`${K}.plot.said`),
      model: {
        variable: 'x',
        label: t.say(`${K}.plot.x`),
        min: 0,
        max: 60,
        step: 5,
        start: 20,
        lines: [
          {
            label: t.say(`${K}.plot.area`),
            expr: '(1200 - 10 * x) / 2',
            unit: 'm2',
            digits: 0,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'vec.basics.cnc',
    topic: 'vec.basics',
    years: [12, 13],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({ who: t.say(`${K}.cnc.who`), said: t.say(`${K}.cnc.said`) }),
  }),
  defineUse({
    id: 'vec.basics.physics',
    topic: 'vec.basics',
    years: [12, 13],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say(`${K}.physics.who`),
      said: t.say(`${K}.physics.said`),
      model: {
        variable: 'z',
        label: t.say(`${K}.physics.z`),
        min: 0,
        max: 10,
        step: 0.5,
        start: 4,
        lines: [
          {
            label: t.say(`${K}.physics.work`),
            expr: '-100 * z',
            suffix: 'J',
            digits: 0,
          },
        ],
      },
    }),
  }),
]
