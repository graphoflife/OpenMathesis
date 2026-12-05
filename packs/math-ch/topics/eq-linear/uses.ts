/**
 * "Wozu?" cards for linear equations (theory.md section 11). The half-fare
 * price of the note is marked (check): the card uses a round example price
 * instead and says so. The drip-rate card is left out (20 drops per ml is
 * marked (check)).
 */
import { E } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'

const x = E.v('x')
const times = (k: number, v = x) => E.mul(E.num(k), v)

export const uses = [
  defineUse({
    id: 'eq.linear.class-trip',
    topic: 'eq.linear',
    years: [6, 7],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('eq.use.class-trip.who'),
      said: t.say('eq.use.class-trip.said', {
        eq: E.eq(E.add(times(23), E.num(15)), E.num(360)),
      }),
      model: {
        variable: 'x',
        label: t.say('eq.use.class-trip.share'),
        min: 5,
        max: 25,
        step: 1,
        start: 10,
        lines: [
          {
            label: t.say('eq.use.class-trip.total'),
            expr: '23 * x + 15',
            unit: t.msg('eq.word.unit.francs'),
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'eq.linear.half-fare',
    topic: 'eq.linear',
    years: [7, 9],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('eq.use.half-fare.who'),
      said: t.say('eq.use.half-fare.said', {
        x,
        term: E.add(E.num(200), E.frac(x, E.num(2))),
        eq: E.eq(x, E.add(E.num(200), E.frac(x, E.num(2)))),
      }),
      model: {
        variable: 'x',
        label: t.say('eq.use.half-fare.fares'),
        min: 0,
        max: 1000,
        step: 50,
        start: 300,
        lines: [
          {
            label: t.say('eq.use.half-fare.without'),
            expr: 'x',
            unit: t.msg('eq.word.unit.francs'),
          },
          {
            label: t.say('eq.use.half-fare.with'),
            expr: '200 + x / 2',
            unit: t.msg('eq.word.unit.francs'),
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'eq.linear.break-even',
    topic: 'eq.linear',
    years: [8, 9],
    perspective: 'trade',
    field: 'office',
    card: (t) => ({
      who: t.say('eq.use.break-even.who'),
      said: t.say('eq.use.break-even.said', {
        eq: E.eq(times(14), E.add(E.num(1200), times(8))),
      }),
      model: {
        variable: 'n',
        label: t.say('eq.use.break-even.pieces'),
        min: 0,
        max: 400,
        step: 10,
        start: 100,
        lines: [
          {
            label: t.say('eq.use.break-even.income'),
            expr: '14 * n',
            unit: t.msg('eq.word.unit.francs'),
          },
          {
            label: t.say('eq.use.break-even.costs'),
            expr: '1200 + 8 * n',
            unit: t.msg('eq.word.unit.francs'),
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'eq.linear.power',
    topic: 'eq.linear',
    years: [8, 9],
    perspective: 'trade',
    field: 'technical',
    card: (t) => ({
      who: t.say('eq.use.power.who'),
      said: t.say('eq.use.power.said', {
        formula: E.eq(E.v('P'), E.mul(E.v('U'), E.v('I'))),
        eq: E.eq(E.v('I'), E.divide(E.num(2300), E.num(230))),
        n: 10,
      }),
      model: {
        variable: 'p',
        label: t.say('eq.use.power.watts'),
        min: 100,
        max: 3000,
        step: 100,
        start: 2300,
        lines: [{ label: t.say('eq.use.power.current'), expr: 'p / 230', unit: 'A', digits: 1 }],
      },
    }),
  }),
]
