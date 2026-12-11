/** "Wozu?" cards of num.round-estimate (theory.md section 11). */
import { E, rat } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { approxSaid, fixedLatex, mathPart } from './shared.ts'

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
        p1: t.money(490),
        p2: t.money(235),
        p3: t.money(780),
        approx: approxSaid(
          t,
          {
            latex: [490, 235, 780].map((m) => fixedLatex(t, m, 2)).join(' + '),
            spoken: E.add(E.num(rat(49, 10)), E.num(rat(47, 20)), E.num(rat(39, 5))),
          },
          mathPart(t, E.eq(E.add(E.num(5), E.num(2), E.num(8)), E.num(15))),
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
        approx: approxSaid(t, mathPart(t, E.num(2502)), mathPart(t, E.num(2500))),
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
        a: t.money(1243),
        b: t.money(1245),
        c: t.money(1242),
        d: t.money(1240),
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
          mathPart(t, E.mul(E.num(48), E.num(120))),
          mathPart(t, E.eq(E.mul(E.num(50), E.num(120)), E.num(6000))),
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
