/**
 * "Wozu?" cards of calc.curves (theory.md section 11). The rows marked (check)
 * in the note (Kauffrau, civil engineer) are kept generic, without numbers.
 */
import { defineUse } from '@openmathesis/pack-sdk'

export const uses = [
  defineUse({
    id: 'calc.curves.box',
    topic: 'calc.curves',
    years: [12, 13],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('calc.curves.use.box.who'),
      said: t.say('calc.curves.use.box.said'),
      model: {
        variable: 'x',
        label: t.say('calc.curves.use.box.cut'),
        min: 1,
        max: 11,
        step: 1,
        start: 2,
        lines: [
          {
            label: t.say('calc.curves.use.box.volume'),
            expr: 'x * (24 - 2*x)^2',
            unit: 'cm³',
            digits: 0,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'calc.curves.garden',
    topic: 'calc.curves',
    years: [12, 13],
    perspective: 'everyday',
    field: 'farming',
    card: (t) => ({
      who: t.say('calc.curves.use.garden.who'),
      said: t.say('calc.curves.use.garden.said'),
      model: {
        variable: 'x',
        label: t.say('calc.curves.use.garden.side'),
        min: 2,
        max: 18,
        step: 1,
        start: 5,
        lines: [
          {
            label: t.say('calc.curves.use.garden.area'),
            expr: 'x * (40 - 2*x)',
            unit: 'm²',
            digits: 0,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'calc.curves.can',
    topic: 'calc.curves',
    years: [12, 13],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say('calc.curves.use.can.who'),
      said: t.say('calc.curves.use.can.said'),
    }),
  }),
  defineUse({
    id: 'calc.curves.price',
    topic: 'calc.curves',
    years: [12, 13],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say('calc.curves.use.price.who'),
      said: t.say('calc.curves.use.price.said'),
    }),
  }),
  defineUse({
    id: 'calc.curves.later',
    topic: 'calc.curves',
    years: [12, 13],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('calc.curves.use.later.who'),
      said: t.say('calc.curves.use.later.said'),
    }),
  }),
]
