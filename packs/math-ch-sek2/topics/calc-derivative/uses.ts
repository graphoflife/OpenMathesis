/**
 * "Wozu?" cards of calc.derivative (theory.md section 11). The drug and bridge
 * rows are marked (check) in the note and left out; the slide on a rail and the
 * marginal cost use the note's example terms, which are mathematics, not data.
 */
import { defineUse } from '@openmathesis/pack-sdk'

export const uses = [
  defineUse({
    id: 'calc.derivative.car',
    topic: 'calc.derivative',
    years: [12, 13],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('calc.derivative.use.car.who'),
      said: t.say('calc.derivative.use.car.said'),
    }),
  }),
  defineUse({
    id: 'calc.derivative.gradient',
    topic: 'calc.derivative',
    years: [12, 13],
    perspective: 'everyday',
    field: 'sport',
    card: (t) => ({
      who: t.say('calc.derivative.use.gradient.who'),
      said: t.say('calc.derivative.use.gradient.said'),
    }),
  }),
  defineUse({
    id: 'calc.derivative.slide',
    topic: 'calc.derivative',
    years: [12, 13],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say('calc.derivative.use.slide.who'),
      said: t.say('calc.derivative.use.slide.said'),
      model: {
        variable: 't',
        label: t.say('calc.derivative.use.slide.time'),
        min: 0,
        max: 10,
        step: 1,
        start: 4,
        lines: [
          {
            label: t.say('calc.derivative.use.slide.position'),
            expr: '0.5 * t^2',
            unit: 'm',
            digits: 1,
          },
          { label: t.say('calc.derivative.use.slide.speed'), expr: 't', unit: 'm/s', digits: 0 },
        ],
      },
    }),
  }),
  defineUse({
    id: 'calc.derivative.marginal',
    topic: 'calc.derivative',
    years: [12, 13],
    perspective: 'trade',
    field: 'office',
    card: (t) => ({
      who: t.say('calc.derivative.use.marginal.who'),
      said: t.say('calc.derivative.use.marginal.said'),
      model: {
        variable: 'x',
        label: t.say('calc.derivative.use.marginal.units'),
        min: 0,
        max: 300,
        step: 10,
        start: 100,
        lines: [
          {
            label: t.say('calc.derivative.use.marginal.cost'),
            expr: '0.02 * x^2 + 5 * x + 800',
            unit: t.unit('fr').text,
            digits: 2,
          },
          {
            label: t.say('calc.derivative.use.marginal.rate'),
            expr: '0.04 * x + 5',
            unit: t.unit('fr').text,
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'calc.derivative.later',
    topic: 'calc.derivative',
    years: [12, 13],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('calc.derivative.use.later.who'),
      said: t.say('calc.derivative.use.later.said'),
    }),
  }),
]
