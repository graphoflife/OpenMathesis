/**
 * "Wozu?" cards of fn.trig (theory.md section 11). The day-length figures are marked (check) in the
 * note and are left out; the mains voltage uses 230 V · √2 ≈ 325 V at 50 Hz.
 */
import { defineUse } from '@openmathesis/pack-sdk'

export const uses = [
  defineUse({
    id: 'fn.trig.wheel',
    topic: 'fn.trig',
    years: [11, 11],
    perspective: 'everyday',
    field: 'games',
    card: (t) => ({
      who: t.say('fn.trig.use.wheel.who'),
      said: t.say('fn.trig.use.wheel.said'),
      model: {
        variable: 't',
        label: t.say('fn.trig.use.wheel.time'),
        min: 0,
        max: 12,
        step: 0.5,
        start: 1.5,
        lines: [
          {
            label: t.say('fn.trig.use.wheel.height'),
            expr: '4 - 3 * cos(pi / 3 * t)',
            unit: 'm',
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'fn.trig.mains',
    topic: 'fn.trig',
    years: [11, 11],
    perspective: 'trade',
    field: 'technical',
    card: (t) => ({
      who: t.say('fn.trig.use.mains.who'),
      said: t.say('fn.trig.use.mains.said'),
      model: {
        variable: 't',
        label: t.say('fn.trig.use.mains.time'),
        min: 0,
        max: 20,
        step: 0.5,
        start: 2.5,
        lines: [
          {
            label: t.say('fn.trig.use.mains.voltage'),
            expr: '325 * sin(pi / 10 * t)',
            suffix: 'V',
            digits: 0,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'fn.trig.roller',
    topic: 'fn.trig',
    years: [11, 11],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say('fn.trig.use.cam.who'),
      said: t.say('fn.trig.use.cam.said'),
      model: {
        variable: 'a',
        label: t.say('fn.trig.use.cam.angle'),
        min: 0,
        max: 6.2,
        step: 0.1,
        start: 1.2,
        lines: [{ label: t.say('fn.trig.use.cam.length'), expr: '40 * a', unit: 'mm', digits: 0 }],
      },
    }),
  }),
  defineUse({
    id: 'fn.trig.later',
    topic: 'fn.trig',
    years: [11, 13],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('fn.trig.use.later.who'),
      said: t.say('fn.trig.use.later.said'),
    }),
  }),
]
