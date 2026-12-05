/** "Wozu?" cards of num.written-add-sub (theory.md section 11). */
import { E } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { n } from '../num-round-estimate/shared.ts'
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
        sum: E.eq(E.add(n(1240), n(865), n(486), n(312)), n(2903)),
        rest: E.eq(E.sub(n(3200), n(2903)), n(297)),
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
        eq: E.eq(E.sub(n(2502), n(1798)), n(704)),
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
        sum: E.eq(E.add(n(1350), n(187)), n(1537)),
        diff: E.eq(E.sub(n(1552), n(1537)), n(15)),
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
        sum: E.eq(E.add(n(385), n(412), n(298)), n(1095)),
        rest: E.eq(E.sub(n(1250), n(1095)), n(155)),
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
