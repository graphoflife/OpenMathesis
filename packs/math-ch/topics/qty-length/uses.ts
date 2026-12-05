/** "Wozu?" cards of qty.length (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'

export const uses = [
  defineUse({
    id: 'qty.length.door-frame',
    topic: 'qty.length',
    years: [2, 4],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('qty.length.use.everyday'),
      said: t.say('qty.length.use.door'),
    }),
  }),
  defineUse({
    id: 'qty.length.long-jump',
    topic: 'qty.length',
    years: [5, 7],
    perspective: 'everyday',
    field: 'sport',
    card: (t) => ({
      who: t.say('qty.length.use.everyday'),
      said: t.say('qty.length.use.jump'),
      scene: {
        type: 'table',
        rows: [
          ['m', 3.45, 3.08],
          ['cm', 345, 308],
        ],
        firstColumnHeader: true,
      },
    }),
  }),
  defineUse({
    id: 'qty.length.bike-tour',
    topic: 'qty.length',
    years: [5, 7],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('qty.length.use.everyday'),
      said: t.say('qty.length.use.bike'),
      model: {
        variable: 'k',
        label: t.say('qty.length.use.bike.slider'),
        min: 0.5,
        max: 10,
        step: 0.5,
        start: 4.5,
        lines: [
          { label: t.say('qty.length.use.bike.total'), expr: '20.5 + k', unit: 'km', digits: 1 },
        ],
      },
    }),
  }),
  defineUse({
    id: 'qty.length.drawing-mm',
    topic: 'qty.length',
    years: [5, 9],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say('qty.length.use.mech.who'),
      said: t.say('qty.length.use.mech'),
      scene: { type: 'ruler', length: 6, unit: 'mm', object: { from: 0, to: 45, label: '45 mm' } },
    }),
  }),
  defineUse({
    id: 'qty.length.cycle-lane',
    topic: 'qty.length',
    years: [5, 9],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('qty.length.use.road.who'),
      said: t.say('qty.length.use.road'),
      model: {
        variable: 'l',
        label: t.say('qty.length.use.road.slider'),
        min: 0.1,
        max: 3,
        step: 0.1,
        start: 1.2,
        lines: [{ label: t.say('qty.length.use.road.sections'), expr: '1000 * l / 50', digits: 0 }],
      },
    }),
  }),
]
