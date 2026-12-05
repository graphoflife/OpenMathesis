/** "Wozu?" cards of prob.chance (theory.md section 11). */
import { E } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { fracExpr, n } from './helpers.ts'

const U = 'prob.chance.use'
const TOPIC = 'prob.chance'

export const uses = [
  defineUse({
    id: 'prob.chance.lots',
    topic: TOPIC,
    years: [4, 6],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say(`${U}.lots.who`),
      said: t.say(`${U}.lots.said`, { p: fracExpr(1, 22) }),
      scene: { type: 'chance', kind: 'urn', parts: [{ tone: 'a', count: 22 }] },
    }),
  }),
  defineUse({
    id: 'prob.chance.lock',
    topic: TOPIC,
    years: [6, 8],
    perspective: 'everyday',
    field: 'sport',
    card: (t) => ({
      who: t.say(`${U}.lock.who`),
      said: t.say(`${U}.lock.said`, { eq: E.eq(E.mul(n(10), n(10), n(10)), n(1000)) }),
      model: {
        variable: 'k',
        label: t.say(`${U}.lock.wheels`),
        min: 1,
        max: 6,
        step: 1,
        start: 3,
        lines: [{ label: t.say(`${U}.lock.codes`), expr: '10^k' }],
      },
    }),
  }),
  defineUse({
    id: 'prob.chance.weather',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'everyday',
    field: 'nature',
    card: (t) => ({
      who: t.say(`${U}.weather.who`),
      said: t.say(`${U}.weather.said`, { p: fracExpr(3, 10) }),
    }),
  }),
  defineUse({
    id: 'prob.chance.lab',
    topic: TOPIC,
    years: [8, 9],
    perspective: 'trade',
    field: 'science',
    card: (t) => ({
      who: t.say(`${U}.lab.who`),
      said: t.say(`${U}.lab.said`, { p: fracExpr(1, 4) }),
      scene: {
        type: 'table',
        header: ['', 'A', 'a'],
        rows: [
          ['A', 'AA', 'Aa'],
          ['a', 'Aa', 'aa'],
        ],
        firstColumnHeader: true,
      },
    }),
  }),
  defineUse({
    id: 'prob.chance.checks',
    topic: TOPIC,
    years: [8, 9],
    perspective: 'trade',
    field: 'technical',
    card: (t) => ({
      who: t.say(`${U}.checks.who`),
      said: t.say(`${U}.checks.said`, {
        eq: E.eq(E.mul(fracExpr(1, 10), fracExpr(1, 10)), fracExpr(1, 100)),
      }),
    }),
  }),
  defineUse({
    id: 'prob.chance.later',
    topic: TOPIC,
    years: [8, 9],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say(`${U}.later.who`),
      said: t.say(`${U}.later.said`),
    }),
  }),
]
