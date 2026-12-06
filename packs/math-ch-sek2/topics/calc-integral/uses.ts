/**
 * "Wozu?" cards of calc.integral (theory.md section 11). Numbers marked
 * (check) in the note (electricity prices, machine tables, embankment
 * profiles) are left out: those cards stay generic. The tank card uses the
 * note's example rate r(t) = 0.3t² + 2 litres per minute.
 */
import { defineUse } from '@openmathesis/pack-sdk'

export const uses = [
  defineUse({
    id: 'calc.integral.tank',
    topic: 'calc.integral',
    years: [12, 13],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('calc.integral.use.tank.who'),
      said: t.say('calc.integral.use.tank.said'),
      model: {
        variable: 't',
        label: t.say('calc.integral.use.tank.time'),
        min: 0,
        max: 20,
        step: 1,
        start: 10,
        lines: [
          {
            label: t.say('calc.integral.use.tank.added'),
            expr: '0.1 * t^3 + 2 * t',
            unit: 'L',
            digits: 1,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'calc.integral.energy',
    topic: 'calc.integral',
    years: [12, 13],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('calc.integral.use.energy.who'),
      said: t.say('calc.integral.use.energy.said'),
    }),
  }),
  defineUse({
    id: 'calc.integral.turned-part',
    topic: 'calc.integral',
    years: [12, 13],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say('calc.integral.use.turned.who'),
      said: t.say('calc.integral.use.turned.said'),
    }),
  }),
  defineUse({
    id: 'calc.integral.embankment',
    topic: 'calc.integral',
    years: [12, 13],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('calc.integral.use.embankment.who'),
      said: t.say('calc.integral.use.embankment.said'),
    }),
  }),
  defineUse({
    id: 'calc.integral.physics',
    topic: 'calc.integral',
    years: [12, 13],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('calc.integral.use.physics.who'),
      said: t.say('calc.integral.use.physics.said'),
    }),
  }),
]
