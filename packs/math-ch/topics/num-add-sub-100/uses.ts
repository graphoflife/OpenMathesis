/**
 * "Wozu?" cards of num.add-sub-100 (theory.md section 11; the shopping row is
 * told by the cashier card, the roll-container card waits for its capacity check).
 */
import { E } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { countUpLine, stops } from './common.ts'

const TOPIC = 'num.add-sub-100'

export const uses = [
  defineUse({
    id: 'num.add-sub-100.saving',
    topic: TOPIC,
    years: [2, 3],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('num.add-sub-100.use.saving.who'),
      said: t.say('num.add-sub-100.use.saving.said', {
        eq: E.eq(E.add(E.num(45), E.num(35)), E.num(80)),
      }),
      scene: countUpLine(
        [
          [45, 50],
          [50, 80],
        ],
        false,
      ),
      model: {
        variable: 's',
        label: t.say('num.add-sub-100.use.saving.saved'),
        min: 10,
        max: 79,
        step: 1,
        start: 45,
        lines: [
          {
            label: t.say('num.add-sub-100.use.saving.missing'),
            expr: '80 - s',
            unit: t.unit('fr').text,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'num.add-sub-100.game',
    topic: TOPIC,
    years: [2, 3],
    perspective: 'everyday',
    field: 'games',
    card: (t) => ({
      who: t.say('num.add-sub-100.use.game.who'),
      said: t.say('num.add-sub-100.use.game.said', {
        eq: E.eq(E.add(E.num(8), E.num(20)), E.num(28)),
      }),
      scene: countUpLine(
        [
          [72, 80],
          [80, 100],
        ],
        false,
      ),
    }),
  }),
  defineUse({
    id: 'num.add-sub-100.cashier',
    topic: TOPIC,
    years: [3, 3],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say('num.add-sub-100.use.cashier.who'),
      said: t.say('num.add-sub-100.use.cashier.said', {
        eq: E.eq(E.sub(E.num(100), E.num(63)), E.num(37)),
      }),
      scene: countUpLine(
        [
          [63, 70],
          [70, 100],
        ],
        false,
      ),
      model: {
        variable: 'p',
        label: t.say('num.add-sub-100.use.cashier.price'),
        min: 10,
        max: 99,
        step: 1,
        start: 63,
        lines: [
          {
            label: t.say('num.add-sub-100.use.cashier.back'),
            expr: '100 - p',
            unit: t.unit('fr').text,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'num.add-sub-100.batten',
    topic: TOPIC,
    years: [3, 3],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say('num.add-sub-100.use.batten.who'),
      said: t.say('num.add-sub-100.use.batten.said', {
        eq: E.eq(E.sub(E.num(100), E.num(38)), E.num(62)),
      }),
      scene: stops(100, 70, 62),
      model: {
        variable: 'c',
        label: t.say('num.add-sub-100.use.batten.cut'),
        min: 10,
        max: 90,
        step: 1,
        start: 38,
        lines: [{ label: t.say('num.add-sub-100.use.batten.left'), expr: '100 - c', unit: 'cm' }],
      },
    }),
  }),
]
