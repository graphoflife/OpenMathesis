/** "Wozu?" cards of num.div-1digit (theory.md section 11). */
import { E } from '@openmathesis/core'
import { defineUse, moneyArgs } from '@openmathesis/pack-sdk'

const n = (v: number) => E.num(v)
const divided = (a: number, d: number, q: number) => E.eq(E.divide(n(a), n(d)), n(q))
const U = 'num.div-1digit.use'
const TOPIC = 'num.div-1digit'

export const uses = [
  defineUse({
    id: 'num.div-1digit.flat',
    topic: TOPIC,
    years: [3, 4],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say(`${U}.flat.who`),
      said: t.say(`${U}.flat.said`, { ...moneyArgs(t, [240000]), eq: divided(2400, 6, 400) }),
      model: {
        variable: 'p',
        label: t.say(`${U}.flat.people`),
        min: 2,
        max: 8,
        step: 1,
        start: 6,
        lines: [
          { label: t.say(`${U}.flat.each`), expr: '2400 / p', unit: t.unit('fr').text, digits: 2 },
        ],
      },
    }),
  }),
  defineUse({
    id: 'num.div-1digit.class-fund',
    topic: TOPIC,
    years: [3, 4],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say(`${U}.fund.who`),
      said: t.say(`${U}.fund.said`, { ...moneyArgs(t, [45600]), eq: divided(456, 3, 152) }),
    }),
  }),
  defineUse({
    id: 'num.div-1digit.cabins',
    topic: TOPIC,
    years: [4, 4],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say(`${U}.cabins.who`),
      said: t.say(`${U}.cabins.said`, {
        result: t.say('num.div1.remainder.notation', { eq: divided(27, 4, 6), r: 3 }),
      }),
      scene: { type: 'equal-groups', groups: 6, each: 4, loose: 3 },
    }),
  }),
  defineUse({
    id: 'num.div-1digit.baker',
    topic: TOPIC,
    years: [4, 4],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say(`${U}.baker.who`),
      said: t.say(`${U}.baker.said`, { eq: divided(3000, 6, 500) }),
      model: {
        variable: 'z',
        label: t.say(`${U}.baker.loaves`),
        min: 2,
        max: 10,
        step: 1,
        start: 6,
        lines: [{ label: t.say(`${U}.baker.weight`), expr: '3000 / z', unit: 'g', digits: 0 }],
      },
    }),
  }),
  defineUse({
    id: 'num.div-1digit.farm-shop',
    topic: TOPIC,
    years: [4, 4],
    perspective: 'trade',
    field: 'farming',
    card: (t) => ({
      who: t.say(`${U}.farmer.who`),
      said: t.say(`${U}.farmer.said`, { eq: divided(480, 6, 80) }),
    }),
  }),
]
