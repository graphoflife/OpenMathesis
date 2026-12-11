/** "Wozu?" cards of num.add-sub-20 (theory.md section 11). */
import { E } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { frame, jumpLabel, plates, rechenstrich } from './common.ts'

const TOPIC = 'num.add-sub-20'

export const uses = [
  defineUse({
    id: 'num.add-sub-20.chilbi',
    topic: TOPIC,
    years: [1, 2],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('num.add-sub-20.use.chilbi.who'),
      said: t.say('num.add-sub-20.use.chilbi.said', {
        eq: E.eq(E.sub(E.num(10), E.num(6)), E.num(4)),
      }),
      scene: frame([[10, 'a']], 6),
    }),
  }),
  defineUse({
    id: 'num.add-sub-20.dice',
    topic: TOPIC,
    years: [1, 2],
    perspective: 'everyday',
    field: 'games',
    card: (t) => ({
      who: t.say('num.add-sub-20.use.dice.who'),
      said: t.say('num.add-sub-20.use.dice.said', {
        eq: E.eq(E.add(E.num(6), E.num(5)), E.num(11)),
      }),
      scene: frame([
        [6, 'a'],
        [5, 'b'],
      ]),
    }),
  }),
  defineUse({
    id: 'num.add-sub-20.sharing',
    topic: TOPIC,
    years: [1, 2],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('num.add-sub-20.use.sharing.who'),
      said: t.say('num.add-sub-20.use.sharing.said', {
        eq: E.eq(E.add(E.num(7), E.num(7)), E.num(14)),
      }),
      scene: plates(7),
    }),
  }),
  defineUse({
    id: 'num.add-sub-20.change',
    topic: TOPIC,
    years: [2, 2],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say('num.add-sub-20.use.change.who'),
      said: t.say('num.add-sub-20.use.change.said', {
        eq: E.eq(E.sub(E.num(20), E.num(13)), E.num(7)),
      }),
      scene: rechenstrich(
        [
          { at: 13, tone: 'a' },
          { at: 15, tone: 'b' },
          { at: 20, tone: 'a' },
        ],
        [
          { from: 13, to: 15, label: jumpLabel(2) },
          { from: 15, to: 20, label: jumpLabel(5) },
        ],
      ),
      model: {
        variable: 'p',
        label: t.say('num.add-sub-20.use.change.price'),
        min: 11,
        max: 19,
        step: 1,
        start: 13,
        lines: [
          {
            label: t.say('num.add-sub-20.use.change.back'),
            expr: '20 - p',
            unit: t.unit('fr').text,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'num.add-sub-20.bakery',
    topic: TOPIC,
    years: [2, 2],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say('num.add-sub-20.use.bakery.who'),
      said: t.say('num.add-sub-20.use.bakery.said', {
        eq: E.eq(E.add(E.num(13), E.num(7)), E.num(20)),
      }),
      scene: frame([[13, 'a']]),
    }),
  }),
]
