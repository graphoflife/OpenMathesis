/** "Wozu?" cards of num.multiples-divisors (theory.md section 11). */
import { E } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'

const U = 'num.multiples-divisors.use'
const TOPIC = 'num.multiples-divisors'

export const uses = [
  defineUse({
    id: 'num.multiples-divisors.timetable',
    topic: TOPIC,
    years: [5, 6],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say(`${U}.timetable.who`),
      said: t.say(`${U}.timetable.said`),
      scene: {
        type: 'number-line',
        min: 0,
        max: 60,
        tick: 5,
        labelEvery: 2,
        marks: [
          { at: 20, tone: 'b' },
          { at: 30, tone: 'a' },
          { at: 40, tone: 'b' },
          { at: 60, tone: 'c' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'num.multiples-divisors.baking',
    topic: TOPIC,
    years: [5, 6],
    perspective: 'everyday',
    field: 'food',
    card: (t) => ({
      who: t.say(`${U}.baking.who`),
      said: t.say(`${U}.baking.said`, {
        a: E.eq(E.divide(E.num(24), E.num(12)), E.num(2)),
        b: E.eq(E.divide(E.num(36), E.num(12)), E.num(3)),
      }),
    }),
  }),
  defineUse({
    id: 'num.multiples-divisors.tiles',
    topic: TOPIC,
    years: [6, 7],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say(`${U}.tiles.who`),
      said: t.say(`${U}.tiles.said`, {
        count: E.eq(E.mul(E.num(4), E.num(3)), E.num(12)),
      }),
    }),
  }),
  defineUse({
    id: 'num.multiples-divisors.gears',
    topic: TOPIC,
    years: [7, 7],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say(`${U}.gears.who`),
      said: t.say(`${U}.gears.said`, {
        small: E.eq(E.divide(E.num(36), E.num(12)), E.num(3)),
        big: E.eq(E.divide(E.num(36), E.num(18)), E.num(2)),
      }),
    }),
  }),
  defineUse({
    id: 'num.multiples-divisors.secure',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'study',
    field: 'computing',
    card: (t) => ({
      who: t.say(`${U}.secure.who`),
      said: t.say(`${U}.secure.said`, { eq: E.eq(E.mul(E.num(61), E.num(53)), E.num(3233)) }),
    }),
  }),
]
