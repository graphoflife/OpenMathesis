/**
 * "Wozu?" cards of fn.concept (theory.md section 11). The exchange rate is marked (check) in the note
 * and changes daily: it is given as an example, not as today's rate.
 */
import { E, rat } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { call, callInverse, linTerm, x } from './shared.ts'

export const uses = [
  defineUse({
    id: 'fn.concept.currency',
    topic: 'fn.concept',
    years: [10, 13],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('fn.use.currency.who'),
      said: t.say('fn.use.currency.said', {
        f: E.eq(call('f', x), linTerm(rat(19, 20), rat(0))),
        inv: E.eq(callInverse('f', x), E.frac(x, E.num(rat(19, 20)))),
      }),
      model: {
        variable: 'f',
        label: t.say('fn.use.currency.francs'),
        min: 0,
        max: 500,
        step: 10,
        start: 100,
        lines: [
          { label: t.say('fn.use.currency.euros'), expr: '0.95 * f', unit: 'EUR', digits: 2 },
        ],
      },
    }),
  }),
  defineUse({
    id: 'fn.concept.fahrenheit',
    topic: 'fn.concept',
    years: [10, 13],
    perspective: 'everyday',
    field: 'food',
    card: (t) => ({
      who: t.say('fn.use.fahrenheit.who'),
      said: t.say('fn.use.fahrenheit.said', {
        f: E.eq(E.v('F'), E.add(E.mul(E.num(rat(9, 5)), E.v('C')), E.num(32))),
        inv: E.eq(E.v('C'), E.frac(E.add(E.v('F'), E.num(-32)), E.num(rat(9, 5)))),
      }),
      model: {
        variable: 'f',
        label: t.say('fn.use.fahrenheit.oven'),
        min: 200,
        max: 500,
        step: 25,
        start: 350,
        lines: [
          {
            label: t.say('fn.use.fahrenheit.celsius'),
            expr: '(f - 32) / 1.8',
            unit: '°C',
            digits: 0,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'fn.concept.vat-discount',
    topic: 'fn.concept',
    years: [10, 13],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say('fn.use.vat-discount.who'),
      said: t.say('fn.use.vat-discount.said', {
        f: E.eq(call('f', x), E.mul(E.num(rat(1081, 1000)), x)),
        g: E.eq(call('g', x), E.mul(E.num(rat(9, 10)), x)),
      }),
      model: {
        variable: 'p',
        label: t.say('fn.use.vat-discount.net'),
        min: 0,
        max: 500,
        step: 10,
        start: 100,
        lines: [
          {
            label: t.say('fn.use.vat-discount.with-vat'),
            expr: '1.081 * p',
            unit: t.msg('fn.unit.francs'),
            digits: 2,
          },
          {
            label: t.say('fn.use.vat-discount.final'),
            expr: '0.9 * 1.081 * p',
            unit: t.msg('fn.unit.francs'),
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'fn.concept.calibration',
    topic: 'fn.concept',
    years: [10, 13],
    perspective: 'trade',
    field: 'science',
    card: (t) => ({
      who: t.say('fn.use.calibration.who'),
      said: t.say('fn.use.calibration.said', {
        f: E.eq(E.v('s'), E.add(E.mul(E.num(rat(1, 5)), E.v('c')), E.num(rat(1, 20)))),
        inv: E.eq(E.v('c'), E.frac(E.add(E.v('s'), E.num(rat(-1, 20))), E.num(rat(1, 5)))),
      }),
      model: {
        variable: 's',
        label: t.say('fn.use.calibration.signal'),
        min: 0.05,
        max: 2.05,
        step: 0.1,
        start: 0.45,
        lines: [
          {
            label: t.say('fn.use.calibration.concentration'),
            expr: '(s - 0.05) / 0.2',
            unit: 'mg/l',
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'fn.concept.programs',
    topic: 'fn.concept',
    years: [10, 13],
    perspective: 'study',
    field: 'computing',
    card: (t) => ({
      who: t.say('fn.use.programs.who'),
      said: t.say('fn.use.programs.said', { fg: call('f', call('g', x)) }),
    }),
  }),
]
