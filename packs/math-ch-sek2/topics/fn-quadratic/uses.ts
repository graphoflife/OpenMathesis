/**
 * "Wozu?" cards of fn.quadratic (theory.md section 11). The Jet d'eau figures
 * are marked (check) in the note, so the fountain card stays generic; the price
 * model is an invented example and says so.
 */
import { defineUse } from '@openmathesis/pack-sdk'

export const uses = [
  defineUse({
    id: 'fn.quadratic.pasture',
    topic: 'fn.quadratic',
    years: [10, 10],
    perspective: 'trade',
    field: 'farming',
    card: (t) => ({
      who: t.say('fn.quadratic.use.pasture.who'),
      said: t.say('fn.quadratic.use.pasture.said'),
      model: {
        variable: 'x',
        label: t.say('fn.quadratic.use.pasture.width'),
        min: 5,
        max: 45,
        step: 1,
        start: 20,
        lines: [
          {
            label: t.say('fn.quadratic.use.pasture.area'),
            expr: 'x * (100 - 2 * x)',
            unit: 'm²',
            digits: 0,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'fn.quadratic.price',
    topic: 'fn.quadratic',
    years: [10, 10],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say('fn.quadratic.use.price.who'),
      said: t.say('fn.quadratic.use.price.said'),
      model: {
        variable: 'p',
        label: t.say('fn.quadratic.use.price.price'),
        min: 2,
        max: 18,
        step: 0.5,
        start: 8,
        lines: [
          {
            label: t.say('fn.quadratic.use.price.revenue'),
            expr: 'p * (400 - 20 * p)',
            unit: t.unit('fr').text,
            digits: 0,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'fn.quadratic.fountain',
    topic: 'fn.quadratic',
    years: [10, 10],
    perspective: 'everyday',
    field: 'nature',
    card: (t) => ({
      who: t.say('fn.quadratic.use.fountain.who'),
      said: t.say('fn.quadratic.use.fountain.said'),
      model: {
        variable: 't',
        label: t.say('fn.quadratic.use.fountain.time'),
        min: 0,
        max: 4,
        step: 0.1,
        start: 1,
        lines: [
          {
            label: t.say('fn.quadratic.use.fountain.height'),
            expr: '20 * t - 5 * t * t',
            unit: 'm',
            digits: 1,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'fn.quadratic.later',
    topic: 'fn.quadratic',
    years: [10, 12],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('fn.quadratic.use.later.who'),
      said: t.say('fn.quadratic.use.later.said'),
    }),
  }),
]
