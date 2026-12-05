/** "Wozu?" cards of num.round-estimate (theory.md section 11). */
import { E, rat } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { approxSaid, fixedLatex, fixedSaid, mathPart, n } from './shared.ts'

const U = 'num.round-estimate.use'
const TOPIC = 'num.round-estimate'

export const uses = [
  defineUse({
    id: 'num.round-estimate.shopping',
    topic: TOPIC,
    years: [3, 5],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say(`${U}.shopping.who`),
      said: t.say(`${U}.shopping.said`, {
        p1: fixedSaid(t, 490, 2),
        p2: fixedSaid(t, 235, 2),
        p3: fixedSaid(t, 780, 2),
        approx: approxSaid(
          t,
          {
            latex: [490, 235, 780].map((m) => fixedLatex(t, m, 2)).join(' + '),
            spoken: E.add(E.num(rat(49, 10)), E.num(rat(47, 20)), E.num(rat(39, 5))),
          },
          mathPart(t, E.eq(E.add(n(5), n(2), n(8)), n(15))),
        ),
      }),
    }),
  }),
  defineUse({
    id: 'num.round-estimate.mountain',
    topic: TOPIC,
    years: [4, 6],
    perspective: 'everyday',
    field: 'nature',
    card: (t) => ({
      who: t.say(`${U}.mountain.who`),
      said: t.say(`${U}.mountain.said`, {
        approx: approxSaid(t, mathPart(t, n(2502)), mathPart(t, n(2500))),
      }),
    }),
  }),
  defineUse({
    id: 'num.round-estimate.cash',
    topic: TOPIC,
    years: [5, 6],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say(`${U}.cash.who`),
      said: t.say(`${U}.cash.said`, {
        a: fixedSaid(t, 1243, 2),
        b: fixedSaid(t, 1245, 2),
        c: fixedSaid(t, 1242, 2),
        d: fixedSaid(t, 1240, 2),
      }),
    }),
  }),
  defineUse({
    id: 'num.round-estimate.camp-kitchen',
    topic: TOPIC,
    years: [5, 6],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say(`${U}.kitchen.who`),
      said: t.say(`${U}.kitchen.said`, {
        approx: approxSaid(
          t,
          mathPart(t, E.mul(n(48), n(120))),
          mathPart(t, E.eq(E.mul(n(50), n(120)), n(6000))),
        ),
      }),
      model: {
        variable: 'p',
        label: t.say(`${U}.kitchen.people`),
        min: 10,
        max: 80,
        step: 1,
        start: 48,
        lines: [
          { label: t.say(`${U}.kitchen.exact`), expr: '120 * p', unit: 'g', digits: 0 },
          { label: t.say(`${U}.kitchen.about`), expr: '120 * p / 1000', unit: 'kg', digits: 1 },
        ],
      },
    }),
  }),
]
