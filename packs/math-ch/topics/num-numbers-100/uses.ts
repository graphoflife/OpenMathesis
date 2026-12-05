/** "Wozu?" cards of num.numbers-100 (theory.md section 11; the train-seat card is left out, unchecked). */
import { defineUse } from '@openmathesis/pack-sdk'
import { blocks, line } from './common.ts'

const TOPIC = 'num.numbers-100'

export const uses = [
  defineUse({
    id: 'num.numbers-100.prices',
    topic: TOPIC,
    years: [2, 2],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('num.numbers-100.use.prices.who'),
      said: t.say('num.numbers-100.use.prices.said'),
      scene: blocks([
        [3, 4, 'a'],
        [4, 3, 'b'],
      ]),
    }),
  }),
  defineUse({
    id: 'num.numbers-100.pulse',
    topic: TOPIC,
    years: [2, 3],
    perspective: 'trade',
    field: 'health',
    card: (t) => ({
      who: t.say('num.numbers-100.use.pulse.who'),
      said: t.say('num.numbers-100.use.pulse.said'),
      scene: line(50, 100, 1, 10, [
        { at: 60, tone: 'b' },
        { at: 72, tone: 'a' },
        { at: 100, tone: 'b' },
      ]),
    }),
  }),
  defineUse({
    id: 'num.numbers-100.eggs',
    topic: TOPIC,
    years: [2, 3],
    perspective: 'trade',
    field: 'farming',
    card: (t) => ({
      who: t.say('num.numbers-100.use.eggs.who'),
      said: t.say('num.numbers-100.use.eggs.said'),
      scene: blocks([[6, 4]]),
    }),
  }),
  defineUse({
    id: 'num.numbers-100.shelf',
    topic: TOPIC,
    years: [2, 3],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say('num.numbers-100.use.shelf.who'),
      said: t.say('num.numbers-100.use.shelf.said'),
      scene: {
        type: 'place-value-table',
        places: [1, 0],
        rows: [{ digits: [4, 3] }, { digits: [3, 4] }],
      },
    }),
  }),
]
