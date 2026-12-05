/**
 * "Wozu?" cards of num.numbers-1000 (theory.md section 11). The lake heights
 * are left out until their values are checked.
 */
import { defineUse } from '@openmathesis/pack-sdk'
import { table, zoomLine } from './shared.ts'

const TOPIC = 'num.numbers-1000'

export const uses = [
  defineUse({
    id: 'num.numbers-1000.book',
    topic: TOPIC,
    years: [3, 4],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('num.numbers-1000.use.book.who'),
      said: t.say('num.numbers-1000.use.book.said'),
      scene: table([305, 350]),
    }),
  }),
  defineUse({
    id: 'num.numbers-1000.joiner',
    topic: TOPIC,
    years: [3, 5],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say('num.numbers-1000.use.joiner.who'),
      said: t.say('num.numbers-1000.use.joiner.said'),
      scene: {
        type: 'number-line',
        min: 300,
        max: 360,
        tick: 10,
        labelEvery: 1,
        marks: [
          { at: 305, tone: 'a' },
          { at: 350, tone: 'b' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'num.numbers-1000.hotel',
    topic: TOPIC,
    years: [3, 5],
    perspective: 'trade',
    field: 'travel',
    card: (t) => ({
      who: t.say('num.numbers-1000.use.hotel.who'),
      said: t.say('num.numbers-1000.use.hotel.said'),
      scene: table([305]),
    }),
  }),
  defineUse({
    id: 'num.numbers-1000.warehouse',
    topic: TOPIC,
    years: [3, 5],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say('num.numbers-1000.use.warehouse.who'),
      said: t.say('num.numbers-1000.use.warehouse.said'),
      scene: zoomLine(300, 10, { marks: [{ at: 347, tone: 'a' }] }),
    }),
  }),
]
