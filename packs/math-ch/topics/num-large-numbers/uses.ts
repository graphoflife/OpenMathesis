/** "Wozu?" cards of num.large-numbers (theory.md section 11). */
import { E } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { n } from './shared.ts'

const U = 'num.large-numbers.use'
const TOPIC = 'num.large-numbers'
const minus = (a: number, b: number) => E.eq(E.sub(n(a), n(b)), n(a - b))

export const uses = [
  defineUse({
    id: 'num.large-numbers.used-car',
    topic: TOPIC,
    years: [4, 5],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say(`${U}.car.who`),
      said: t.say(`${U}.car.said`, {
        price: t.money(1_450_000),
        km: 135_000,
        price2: t.money(1_290_000),
        km2: 98_000,
      }),
    }),
  }),
  defineUse({
    id: 'num.large-numbers.service',
    topic: TOPIC,
    years: [4, 6],
    perspective: 'trade',
    field: 'technical',
    card: (t) => ({
      who: t.say(`${U}.service.who`),
      said: t.say(`${U}.service.said`, { due: 150_000, now: 135_000, eq: minus(150_000, 135_000) }),
      model: {
        variable: 'k',
        label: t.say(`${U}.service.odometer`),
        min: 100_000,
        max: 150_000,
        step: 5_000,
        start: 135_000,
        lines: [{ label: t.say(`${U}.service.left`), expr: '150000 - k', unit: 'km', digits: 0 }],
      },
    }),
  }),
  defineUse({
    id: 'num.large-numbers.meter',
    topic: TOPIC,
    years: [4, 6],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say(`${U}.meter.who`),
      said: t.say(`${U}.meter.said`, { now: 34_560, before: 30_060, eq: minus(34_560, 30_060) }),
    }),
  }),
  defineUse({
    id: 'num.large-numbers.budget',
    topic: TOPIC,
    years: [5, 7],
    perspective: 'trade',
    field: 'office',
    card: (t) => ({
      who: t.say(`${U}.budget.who`),
      said: t.say(`${U}.budget.said`, {
        amount: t.say('num.large.amount', { k: 2.4, unit: 'mio' }),
        v: 2_400_000,
      }),
      model: {
        variable: 'm',
        label: t.say(`${U}.budget.millions`),
        min: 0.5,
        max: 5,
        step: 0.1,
        start: 2.4,
        lines: [
          {
            label: t.say(`${U}.budget.francs`),
            expr: '1000000 * m',
            unit: t.unit('fr').text,
            digits: 0,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'num.large-numbers.billion',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'study',
    field: 'office',
    card: (t) => ({
      who: t.say(`${U}.billion.who`),
      said: t.say(`${U}.billion.said`, { v: 3_000_000_000 }),
    }),
  }),
]
