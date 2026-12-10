/**
 * "Wozu?" cards of fn.linear (theory.md section 11). Prices and rates marked (check) in the note are
 * given as examples, not as today's tariffs.
 */
import { E, rat } from '@openmathesis/core'
import { defineUse, moneyArgs } from '@openmathesis/pack-sdk'
import { lineEq } from './shared.ts'

export const uses = [
  defineUse({
    id: 'fn.linear.phone-plans',
    topic: 'fn.linear',
    years: [7, 9],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('fn.use.phone-plans.who'),
      said: t.say('fn.use.phone-plans.said', {
        ...moneyArgs(t, [200, 500, 1000, 2500]),
        a: lineEq(rat(5), rat(10)),
        b: lineEq(rat(2), rat(25)),
      }),
      model: {
        variable: 'x',
        label: t.say('fn.use.phone-plans.gb'),
        min: 0,
        max: 10,
        step: 1,
        start: 3,
        lines: [
          {
            label: t.say('fn.use.phone-plans.a'),
            expr: '5 * x + 10',
            unit: t.unit('fr').text,
          },
          {
            label: t.say('fn.use.phone-plans.b'),
            expr: '2 * x + 25',
            unit: t.unit('fr').text,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'fn.linear.taxi',
    topic: 'fn.linear',
    years: [7, 9],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('fn.use.taxi.who'),
      said: t.say('fn.use.taxi.said', {
        ...moneyArgs(t, [350, 600, 3400]),
        eq: lineEq(rat(7, 2), rat(6), true),
      }),
      model: {
        variable: 'x',
        label: t.say('fn.use.taxi.km'),
        min: 0,
        max: 20,
        step: 1,
        start: 8,
        lines: [
          {
            label: t.say('fn.use.taxi.price'),
            expr: '3.5 * x + 6',
            unit: t.unit('fr').text,
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'fn.linear.electrician',
    topic: 'fn.linear',
    years: [8, 9],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('fn.use.electrician.who'),
      said: t.say('fn.use.electrician.said', {
        ...moneyArgs(t, [6000, 9500]),
        eq: lineEq(rat(95), rat(60)),
      }),
      model: {
        variable: 'x',
        label: t.say('fn.use.electrician.hours'),
        min: 0,
        max: 8,
        step: 0.5,
        start: 2,
        lines: [
          {
            label: t.say('fn.use.electrician.offer'),
            expr: '95 * x + 60',
            unit: t.unit('fr').text,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'fn.linear.basin',
    topic: 'fn.linear',
    years: [8, 9],
    perspective: 'trade',
    field: 'technical',
    card: (t) => ({
      who: t.say('fn.use.basin.who'),
      said: t.say('fn.use.basin.said', { eq: lineEq(rat(-1, 4), rat(2), true) }),
      model: {
        variable: 'x',
        label: t.say('fn.use.basin.hours'),
        min: 0,
        max: 8,
        step: 1,
        start: 4,
        lines: [{ label: t.say('fn.use.basin.level'), expr: '2 - 0.25 * x', unit: 'm', digits: 2 }],
      },
    }),
  }),
  defineUse({
    id: 'fn.linear.road-gradient',
    topic: 'fn.linear',
    years: [8, 9],
    perspective: 'study',
    field: 'construction',
    card: (t) => ({
      who: t.say('fn.use.road-gradient.who'),
      said: t.say('fn.use.road-gradient.said', {
        m: E.eq(E.v('m'), E.frac(E.num(8), E.num(100))),
        value: E.num(rat(8, 100)),
      }),
    }),
  }),
]
