/** "Wozu?" cards of geo.circle (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'
import { circleFigure } from './figures.ts'

export const uses = [
  defineUse({
    id: 'geo.circle.pizza',
    topic: 'geo.circle',
    years: [8, 9],
    perspective: 'everyday',
    field: 'food',
    card: (t) => ({
      who: t.say('geo.circle.use.everyday'),
      said: t.say('geo.circle.use.pizza'),
      model: {
        variable: 'd',
        label: t.say('geo.circle.use.pizza.slider'),
        min: 20,
        max: 40,
        step: 2,
        start: 30,
        lines: [
          { label: t.say('geo.circle.use.pizza.area'), expr: '3.14 * d * d / 4', unit: 'cm2' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'geo.circle.bike',
    topic: 'geo.circle',
    years: [8, 9],
    perspective: 'everyday',
    field: 'sport',
    card: (t) => ({
      who: t.say('geo.circle.use.everyday'),
      said: t.say('geo.circle.use.bike'),
      model: {
        variable: 'n',
        label: t.say('geo.circle.use.bike.slider'),
        min: 10,
        max: 500,
        step: 10,
        start: 100,
        lines: [
          { label: t.say('geo.circle.use.bike.distance'), expr: '3.14 * 0.7 * n', unit: 'm' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'geo.circle.flower-bed',
    topic: 'geo.circle',
    years: [8, 9],
    perspective: 'trade',
    field: 'nature',
    card: (t) => ({
      who: t.say('geo.circle.use.garden.who'),
      said: t.say('geo.circle.use.garden'),
      scene: circleFigure('radius', `r = ${t.num(1.5)} m`),
      model: {
        variable: 'r',
        label: t.say('geo.circle.use.garden.slider'),
        min: 0.5,
        max: 5,
        step: 0.5,
        start: 1.5,
        lines: [
          { label: t.say('geo.circle.use.garden.edge'), expr: '2 * 3.14 * r', unit: 'm' },
          { label: t.say('geo.circle.use.garden.area'), expr: '3.14 * r * r', unit: 'm2' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'geo.circle.table-edge',
    topic: 'geo.circle',
    years: [8, 9],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say('geo.circle.use.table.who'),
      said: t.say('geo.circle.use.table'),
      model: {
        variable: 'd',
        label: t.say('geo.circle.use.table.slider'),
        min: 0.6,
        max: 2,
        step: 0.1,
        start: 1.2,
        lines: [{ label: t.say('geo.circle.use.table.band'), expr: '3.14 * d', unit: 'm' }],
      },
    }),
  }),
  defineUse({
    id: 'geo.circle.lathe',
    topic: 'geo.circle',
    years: [8, 9],
    perspective: 'trade',
    field: 'technical',
    card: (t) => ({
      who: t.say('geo.circle.use.lathe.who'),
      said: t.say('geo.circle.use.lathe'),
      model: {
        variable: 'd',
        label: t.say('geo.circle.use.lathe.slider'),
        min: 10,
        max: 100,
        step: 5,
        start: 40,
        lines: [{ label: t.say('geo.circle.use.lathe.turn'), expr: '3.14 * d', unit: 'mm' }],
      },
    }),
  }),
]
