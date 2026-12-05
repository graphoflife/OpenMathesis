/**
 * "Wozu?" cards for quadratic equations (theory.md section 11). The
 * braking-distance card is left out: its rule of thumb is marked (check).
 */
import { E } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'

const s = E.v('s')
const tt = E.v('t')

export const uses = [
  defineUse({
    id: 'eq.quadratic.tiles',
    topic: 'eq.quadratic',
    years: [9, 9],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('eq.quadratic.use.tiles.who'),
      said: t.say('eq.quadratic.use.tiles.said', {
        area: 20.25,
        side: 4.5,
        neg: -4.5,
        eq: E.eq(E.pow(s, 2), E.num(81, 4)),
      }),
      model: {
        variable: 's',
        label: t.say('eq.quadratic.use.tiles.side'),
        min: 1,
        max: 8,
        step: 0.5,
        start: 4.5,
        lines: [
          { label: t.say('eq.quadratic.use.tiles.area'), expr: 's * s', unit: 'm²', digits: 2 },
        ],
      },
    }),
  }),
  defineUse({
    id: 'eq.quadratic.pond',
    topic: 'eq.quadratic',
    years: [9, 9],
    perspective: 'trade',
    field: 'nature',
    card: (t) => ({
      who: t.say('eq.quadratic.use.pond.who'),
      said: t.say('eq.quadratic.use.pond.said', {
        area: 12.57,
      }),
      model: {
        variable: 'r',
        label: t.say('eq.quadratic.use.pond.radius'),
        min: 0.5,
        max: 4,
        step: 0.1,
        start: 2,
        lines: [
          {
            label: t.say('eq.quadratic.use.pond.area'),
            expr: '3.1416 * r * r',
            unit: 'm²',
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'eq.quadratic.dive',
    topic: 'eq.quadratic',
    years: [9, 9],
    perspective: 'everyday',
    field: 'sport',
    card: (t) => ({
      who: t.say('eq.quadratic.use.dive.who'),
      said: t.say('eq.quadratic.use.dive.said', {
        t: 1.4,
        eq: E.eq(E.mul(E.num(5), E.pow(tt, 2)), E.num(10)),
      }),
      model: {
        variable: 't',
        label: t.say('eq.quadratic.use.dive.time'),
        min: 0,
        max: 2,
        step: 0.1,
        start: 1.4,
        lines: [
          { label: t.say('eq.quadratic.use.dive.fallen'), expr: '5 * t * t', unit: 'm', digits: 1 },
        ],
      },
    }),
  }),
  defineUse({
    id: 'eq.quadratic.later',
    topic: 'eq.quadratic',
    years: [9, 9],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('eq.quadratic.use.later.who'),
      said: t.say('eq.quadratic.use.later.said'),
    }),
  }),
]
