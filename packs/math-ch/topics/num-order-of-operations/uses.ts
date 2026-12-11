/**
 * "Wozu?" cards of num.order-of-operations (theory.md section 11). The
 * calculator card waits for the check of the devices pupils use (section 10).
 */
import { E } from '@openmathesis/core'
import { defineUse, moneyArgs } from '@openmathesis/pack-sdk'
import { br, calcTree, seq } from './term.ts'

const U = 'num.order-of-operations.use'
const TOPIC = 'num.order-of-operations'

export const uses = [
  defineUse({
    id: 'num.order-of-operations.pool',
    topic: TOPIC,
    years: [5, 6],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say(`${U}.pool.who`),
      said: t.say(`${U}.pool.said`, {
        ...moneyArgs(t, [400, 600]),
        eq: E.eq(E.add(E.mul(E.num(3), E.num(4)), E.mul(E.num(2), E.num(6))), E.num(24)),
      }),
      scene: calcTree(t, seq(3, '·', 4, '+', 2, '·', 6), true)!,
    }),
  }),
  defineUse({
    id: 'num.order-of-operations.cook',
    topic: TOPIC,
    years: [6, 8],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say(`${U}.cook.who`),
      said: t.say(`${U}.cook.said`, {
        ...moneyArgs(t, [300, 800]),
        eq: E.eq(
          E.add(E.mul(E.num(12), E.num(8)), E.mul(E.num(12), E.num(3))),
          E.mul(E.num(12), E.num(11)),
        ),
        total: t.money(13200),
      }),
    }),
  }),
  defineUse({
    id: 'num.order-of-operations.office',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'trade',
    field: 'office',
    card: (t) => ({
      who: t.say(`${U}.office.who`),
      said: t.say(`${U}.office.said`, {
        ...moneyArgs(t, [1200, 4500, 8500]),
        eq: E.eq(
          E.add(E.mul(E.num(3), E.num(45)), E.mul(E.num(2), E.num(85)), E.num(12)),
          E.num(317),
        ),
      }),
    }),
  }),
  defineUse({
    id: 'num.order-of-operations.code',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'trade',
    field: 'computing',
    card: (t) => ({
      who: t.say(`${U}.code.who`),
      said: t.say(`${U}.code.said`, {
        right: E.eq(E.divide(E.group(E.add(E.num(80), E.num(60))), E.num(2)), E.num(70)),
        wrong: E.eq(E.add(E.num(80), E.divide(E.num(60), E.num(2))), E.num(110)),
      }),
      scene: calcTree(t, seq(br(80, '+', 60), ':', 2), true)!,
    }),
  }),
  defineUse({
    id: 'num.order-of-operations.power',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'trade',
    field: 'technical',
    card: (t) => ({
      who: t.say(`${U}.power.who`),
      said: t.say(`${U}.power.said`, {
        eq: E.eq(E.add(E.mul(E.num(8), E.num(12)), E.num(2000)), E.num(2096)),
        oven: 2000,
        total: 2096,
      }),
    }),
  }),
]
