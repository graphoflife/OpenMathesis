/**
 * "Wozu?" cards of calc.limits (theory.md section 11). The topic is mainly a step to the
 * derivative; the cards say so. The tank uses an invented rational model instead of the note's
 * exponential one (the model's exact arithmetic has no eˣ), the tariff card gives no real prices,
 * and the trade figures marked (check) in the note are left out.
 */
import { defineUse } from '@openmathesis/pack-sdk'

export const uses = [
  defineUse({
    id: 'calc.limits.speed',
    topic: 'calc.limits',
    years: [11, 12],
    perspective: 'everyday',
    field: 'nature',
    card: (t) => ({
      who: t.say('calc.limits.use.speed.who'),
      said: t.say('calc.limits.use.speed.said'),
      model: {
        variable: 'h',
        label: t.say('calc.limits.use.speed.interval'),
        min: 0.01,
        max: 2,
        step: 0.01,
        start: 1,
        lines: [
          {
            label: t.say('calc.limits.use.speed.average'),
            expr: '(5 * (2 + h) * (2 + h) - 20) / h',
            unit: 'm/s',
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'calc.limits.tank',
    topic: 'calc.limits',
    years: [11, 12],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('calc.limits.use.tank.who'),
      said: t.say('calc.limits.use.tank.said'),
      model: {
        variable: 't',
        label: t.say('calc.limits.use.tank.time'),
        min: 0,
        max: 200,
        step: 5,
        start: 10,
        lines: [
          {
            label: t.say('calc.limits.use.tank.volume'),
            expr: '1000 * t / (t + 10)',
            unit: 'l',
            digits: 0,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'calc.limits.tariff',
    topic: 'calc.limits',
    years: [11, 12],
    perspective: 'trade',
    field: 'office',
    card: (t) => ({
      who: t.say('calc.limits.use.tariff.who'),
      said: t.say('calc.limits.use.tariff.said'),
    }),
  }),
  defineUse({
    id: 'calc.limits.later',
    topic: 'calc.limits',
    years: [11, 12],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('calc.limits.use.later.who'),
      said: t.say('calc.limits.use.later.said'),
    }),
  }),
]
