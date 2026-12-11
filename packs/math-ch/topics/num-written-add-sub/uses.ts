/** "Wozu?" cards of num.written-add-sub (theory.md section 11). */
import { E } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { layoutScene } from './columns.ts'

const U = 'num.written-add-sub.use'
const TOPIC = 'num.written-add-sub'

export const uses = [
  defineUse({
    id: 'num.written-add-sub.camp',
    topic: TOPIC,
    years: [3, 4],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say(`${U}.camp.who`),
      said: t.say(`${U}.camp.said`, {
        sum: E.eq(E.add(E.num(1240), E.num(865), E.num(486), E.num(312)), E.num(2903)),
        rest: E.eq(E.sub(E.num(3200), E.num(2903)), E.num(297)),
      }),
      scene: layoutScene(
        '+',
        [{ text: '1240' }, { text: '865' }, { text: '486' }, { text: '312' }],
        [undefined, 1, 2, 1],
        '2903',
      ),
    }),
  }),
  defineUse({
    id: 'num.written-add-sub.mountain',
    topic: TOPIC,
    years: [3, 5],
    perspective: 'everyday',
    field: 'nature',
    card: (t) => ({
      who: t.say(`${U}.mountain.who`),
      said: t.say(`${U}.mountain.said`, {
        eq: E.eq(E.sub(E.num(2502), E.num(1798)), E.num(704)),
      }),
    }),
  }),
  defineUse({
    id: 'num.written-add-sub.till',
    topic: TOPIC,
    years: [5, 7],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say(`${U}.till.who`),
      said: t.say(`${U}.till.said`, {
        sum: E.eq(E.add(E.num(1350), E.num(187)), E.num(1537)),
        diff: E.eq(E.sub(E.num(1552), E.num(1537)), E.num(15)),
      }),
    }),
  }),
  defineUse({
    id: 'num.written-add-sub.pallets',
    topic: TOPIC,
    years: [5, 8],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say(`${U}.pallets.who`),
      said: t.say(`${U}.pallets.said`, {
        sum: E.eq(E.add(E.num(385), E.num(412), E.num(298)), E.num(1095)),
        rest: E.eq(E.sub(E.num(1250), E.num(1095)), E.num(155)),
      }),
      model: {
        variable: 'p',
        label: t.say(`${U}.pallets.third`),
        min: 200,
        max: 450,
        step: 2,
        start: 298,
        lines: [
          { label: t.say(`${U}.pallets.total`), expr: '385 + 412 + p', unit: 'kg', digits: 0 },
          {
            label: t.say(`${U}.pallets.left`),
            expr: '1250 - 385 - 412 - p',
            unit: 'kg',
            digits: 0,
          },
        ],
      },
    }),
  }),
]
