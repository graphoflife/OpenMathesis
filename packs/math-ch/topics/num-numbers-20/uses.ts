/** "Wozu?" cards of num.numbers-20 (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'

const TOPIC = 'num.numbers-20'

export const uses = [
  defineUse({
    id: 'num.numbers-20.kiosk',
    topic: TOPIC,
    years: [1, 2],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('num.numbers-20.use.kiosk.who'),
      said: t.say('num.numbers-20.use.kiosk.said'),
      scene: {
        type: 'number-line',
        min: 0,
        max: 20,
        tick: 1,
        labelEvery: 5,
        marks: [
          { at: 10, tone: 'a' },
          { at: 12, tone: 'b' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'num.numbers-20.houses',
    topic: TOPIC,
    years: [1, 2],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('num.numbers-20.use.houses.who'),
      said: t.say('num.numbers-20.use.houses.said'),
      scene: {
        type: 'number-line',
        min: 0,
        max: 20,
        tick: 1,
        labelEvery: 2,
        marks: [2, 4, 6, 8, 10, 12, 14].map((at) => ({
          at,
          tone: at === 14 ? ('b' as const) : ('a' as const),
        })),
        jumps: [2, 4, 6, 8, 10, 12].map((from) => ({ from, to: from + 2 })),
      },
    }),
  }),
  defineUse({
    id: 'num.numbers-20.kita',
    topic: TOPIC,
    years: [1, 2],
    perspective: 'trade',
    field: 'health',
    card: (t) => ({
      who: t.say('num.numbers-20.use.kita.who'),
      said: t.say('num.numbers-20.use.kita.said'),
      scene: {
        type: 'twenty-frame',
        counters: [
          { count: 10, tone: 'a' },
          { count: 4, tone: 'b' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'num.numbers-20.parcels',
    topic: TOPIC,
    years: [1, 2],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say('num.numbers-20.use.parcels.who'),
      said: t.say('num.numbers-20.use.parcels.said'),
      scene: { type: 'twenty-frame', counters: [{ count: 18, tone: 'a' }] },
    }),
  }),
]
