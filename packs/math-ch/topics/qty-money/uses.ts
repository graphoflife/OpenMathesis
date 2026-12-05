/** "Wozu?" cards of qty.money (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'
import { countUpLine } from './change.ts'
import { purse } from './common.ts'

const TOPIC = 'qty.money'

export const uses = [
  defineUse({
    id: 'qty.money.kiosk',
    topic: TOPIC,
    years: [1, 2],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('qty.money.use.kiosk.who'),
      said: t.say('qty.money.use.kiosk.said'),
      scene: purse([200]),
    }),
  }),
  defineUse({
    id: 'qty.money.flea-market',
    topic: TOPIC,
    years: [2, 3],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('qty.money.use.flea.who'),
      said: t.say('qty.money.use.flea.said'),
      scene: countUpLine(t, 350, 1000),
    }),
  }),
  defineUse({
    id: 'qty.money.pocket-money',
    topic: TOPIC,
    years: [2, 3],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('qty.money.use.pocket.who'),
      said: t.say('qty.money.use.pocket.said'),
      model: {
        variable: 'w',
        label: t.say('qty.money.use.pocket.weeks'),
        min: 1,
        max: 12,
        step: 1,
        start: 10,
        lines: [
          {
            label: t.say('qty.money.use.pocket.saved'),
            expr: '5 * w',
            unit: t.msg('qty.money.unit.fr'),
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'qty.money.till',
    topic: TOPIC,
    years: [2, 3],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say('qty.money.use.till.who'),
      said: t.say('qty.money.use.till.said'),
      scene: countUpLine(t, 1735, 5000),
      model: {
        variable: 'p',
        label: t.say('qty.money.use.till.price'),
        min: 10.05,
        max: 20,
        step: 0.05,
        start: 17.35,
        lines: [
          {
            label: t.say('qty.money.use.till.back'),
            expr: '50 - p',
            unit: t.msg('qty.money.unit.fr'),
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'qty.money.bakery',
    topic: TOPIC,
    years: [3, 3],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say('qty.money.use.bakery.who'),
      said: t.say('qty.money.use.bakery.said'),
      scene: purse([500, 200, 20]),
    }),
  }),
]
