/**
 * "Wozu?" cards of fn.poly (theory.md section 11). The beam card uses the textbook rule for a single
 * load in the middle of the span (deflection grows with the cube of the span); the bridge and
 * spline figures are marked (check) in the note and stay out.
 */
import { defineUse } from '@openmathesis/pack-sdk'

export const uses = [
  defineUse({
    id: 'fn.poly.box',
    topic: 'fn.poly',
    years: [10, 11],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('fn.poly.use.box.who'),
      said: t.say('fn.poly.use.box.said'),
      model: {
        variable: 'x',
        label: t.say('fn.poly.use.box.side'),
        min: 0.5,
        max: 9.5,
        step: 0.5,
        start: 4,
        lines: [
          {
            label: t.say('fn.poly.use.box.volume'),
            expr: 'x * (30 - 2 * x) * (20 - 2 * x)',
            unit: 'cm3',
            digits: 0,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'fn.poly.beam',
    topic: 'fn.poly',
    years: [10, 11],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say('fn.poly.use.beam.who'),
      said: t.say('fn.poly.use.beam.said'),
      model: {
        variable: 'k',
        label: t.say('fn.poly.use.beam.factor'),
        min: 1,
        max: 3,
        step: 0.25,
        start: 2,
        lines: [
          {
            label: t.say('fn.poly.use.beam.deflection'),
            expr: 'k * k * k',
            suffix: '×',
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'fn.poly.light',
    topic: 'fn.poly',
    years: [11, 11],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('fn.poly.use.light.who'),
      said: t.say('fn.poly.use.light.said'),
      model: {
        variable: 'r',
        label: t.say('fn.poly.use.light.distance'),
        min: 1,
        max: 5,
        step: 0.5,
        start: 2,
        lines: [
          {
            label: t.say('fn.poly.use.light.intensity'),
            expr: '100 / (r * r)',
            suffix: '%',
            digits: 1,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'fn.poly.later',
    topic: 'fn.poly',
    years: [10, 11],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('fn.poly.use.later.who'),
      said: t.say('fn.poly.use.later.said'),
    }),
  }),
]
