/**
 * "Wozu?" cards for expanding and factoring (theory.md section 11). The VAT
 * rate is stated as an example, not as a fact.
 */
import { E } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'

const x = E.v('x')
const num = (k: number) => E.num(k)
const sq = (e: Parameters<typeof E.pow>[0]) => E.pow(e, 2)

export const uses = [
  defineUse({
    id: 'term.expand.shopping',
    topic: 'term.expand',
    years: [8, 9],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('term.expand.use.shopping.who'),
      said: t.say('term.expand.use.shopping.said', {
        eq: E.eq(
          E.mul(num(6), E.group(E.add(num(5), E.neg(E.num(5, 100))))),
          E.add(num(30), E.neg(E.num(30, 100))),
        ),
        price: t.num(4.95, { minFractionDigits: 2 }),
        total: t.num(29.7, { minFractionDigits: 2 }),
      }),
      model: {
        variable: 'n',
        label: t.say('term.expand.use.shopping.count'),
        min: 1,
        max: 10,
        step: 1,
        start: 6,
        lines: [
          {
            label: t.say('term.expand.use.shopping.total'),
            expr: '5 * n - 0.05 * n',
            unit: t.unit('fr').text,
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'term.expand.counter',
    topic: 'term.expand',
    years: [8, 9],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say('term.expand.use.counter.who'),
      said: t.say('term.expand.use.counter.said', {
        eq: E.eq(
          E.mul(num(4), E.group(E.add(num(20), E.neg(E.num(1, 10))))),
          E.add(num(80), E.neg(E.num(4, 10))),
        ),
        price: t.num(19.9, { minFractionDigits: 2 }),
        total: t.num(79.6, { minFractionDigits: 2 }),
      }),
      model: {
        variable: 'n',
        label: t.say('term.expand.use.counter.count'),
        min: 1,
        max: 10,
        step: 1,
        start: 4,
        lines: [
          {
            label: t.say('term.expand.use.counter.total'),
            expr: '20 * n - 0.1 * n',
            unit: t.unit('fr').text,
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'term.expand.path',
    topic: 'term.expand',
    years: [8, 9],
    perspective: 'trade',
    field: 'nature',
    card: (t) => ({
      who: t.say('term.expand.use.path.who'),
      said: t.say('term.expand.use.path.said', {
        x,
        eq: E.eq(
          E.add(sq(E.group(E.add(x, num(2)))), E.neg(sq(x))),
          E.add(E.mul(num(4), x), num(4)),
        ),
      }),
      model: {
        variable: 'x',
        label: t.say('term.expand.use.path.side'),
        min: 2,
        max: 30,
        step: 1,
        start: 12,
        lines: [{ label: t.say('term.expand.use.path.area'), expr: '4 * x + 4', unit: 'm²' }],
      },
    }),
  }),
  defineUse({
    id: 'term.expand.border',
    topic: 'term.expand',
    years: [8, 9],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say('term.expand.use.border.who'),
      said: t.say('term.expand.use.border.said', {
        x,
        eq: E.eq(
          E.add(sq(E.group(E.add(x, num(10)))), E.neg(sq(x))),
          E.add(E.mul(num(20), x), num(100)),
        ),
      }),
      model: {
        variable: 'x',
        label: t.say('term.expand.use.border.side'),
        min: 20,
        max: 120,
        step: 10,
        start: 80,
        lines: [{ label: t.say('term.expand.use.border.area'), expr: '20 * x + 100', unit: 'cm²' }],
      },
    }),
  }),
  defineUse({
    id: 'term.expand.vat',
    topic: 'term.expand',
    years: [9, 9],
    perspective: 'trade',
    field: 'office',
    card: (t) => ({
      who: t.say('term.expand.use.vat.who'),
      said: t.say('term.expand.use.vat.said', {
        x,
        rate: t.num(8.1),
        eq: E.eq(E.add(x, E.mul(E.num(81, 1000), x)), E.mul(E.num(1081, 1000), x)),
      }),
      model: {
        variable: 'x',
        label: t.say('term.expand.use.vat.net'),
        min: 0,
        max: 500,
        step: 10,
        start: 200,
        lines: [
          {
            label: t.say('term.expand.use.vat.tax'),
            expr: '0.081 * x',
            unit: t.unit('fr').text,
            digits: 2,
          },
          {
            label: t.say('term.expand.use.vat.gross'),
            expr: '1.081 * x',
            unit: t.unit('fr').text,
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'term.expand.later',
    topic: 'term.expand',
    years: [9, 9],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('term.expand.use.later.who'),
      said: t.say('term.expand.use.later.said', {
        eq: E.eq(E.add(sq(x), E.neg(E.mul(num(5), x))), num(0)),
        factored: E.eq(E.mul(x, E.group(E.add(x, E.neg(num(5))))), num(0)),
      }),
    }),
  }),
]
