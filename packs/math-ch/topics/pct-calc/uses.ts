/**
 * "Wozu?" cards of pct.calc (theory.md section 11). The VAT rate of 8.1 % is
 * an example of the rate in force in 2026, not a fact the cards teach. The
 * Halbtax row is left out (a product name); the savings row is in the
 * interest lesson.
 */
import { rat, toRappen } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { pct, say } from './common.ts'
import { VAT } from './change.ts'

const TOPIC = 'pct.calc'

export const uses = [
  defineUse({
    id: 'pct.of.sale',
    topic: TOPIC,
    years: [7, 8],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('pct.use.sale.who'),
      said: say(t, 'pct.use.sale.said', {
        G: t.money(toRappen(rat(8990, 100))),
        p: pct(t, 30),
        exact: t.money(toRappen(rat(6293, 100))),
        N: t.money(toRappen(rat(6295, 100))),
      }),
      model: {
        variable: 'r',
        label: t.say('pct.use.sale.slider'),
        min: 0,
        max: 70,
        step: 5,
        start: 30,
        lines: [
          {
            label: t.say('pct.use.discount'),
            expr: '89.9*r/100',
            unit: t.unit('fr').text,
            digits: 2,
          },
          {
            label: t.say('pct.use.new-price'),
            expr: '89.9*(1-r/100)',
            unit: t.unit('fr').text,
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'pct.change.receipt',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('pct.use.receipt.who'),
      said: say(t, 'pct.use.receipt.said', {
        vat: pct(t, VAT),
        N: t.money(toRappen(rat(10810, 100))),
        G: t.money(toRappen(100)),
        V: t.money(toRappen(rat(810, 100))),
      }),
      model: {
        variable: 'n',
        label: t.say('pct.use.receipt.slider'),
        min: 0,
        max: 200,
        step: 5,
        start: 100,
        lines: [
          {
            label: t.say('pct.use.receipt.vat'),
            expr: 'n*0.081',
            unit: t.unit('fr').text,
            digits: 2,
          },
          {
            label: t.say('pct.use.receipt.gross'),
            expr: 'n*1.081',
            unit: t.unit('fr').text,
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'pct.of.baker',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say('pct.use.baker.who'),
      said: say(t, 'pct.use.baker.said', { water: pct(t, 65), salt: pct(t, 2) }),
      model: {
        variable: 'm',
        label: t.say('pct.use.baker.slider'),
        min: 500,
        max: 5000,
        step: 100,
        start: 1000,
        lines: [
          { label: t.say('pct.use.baker.water'), expr: '0.65*m', unit: 'g' },
          { label: t.say('pct.use.baker.salt'), expr: '0.02*m', unit: 'g' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'pct.change.invoice',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'trade',
    field: 'office',
    card: (t) => ({
      who: t.say('pct.use.invoice.who'),
      said: say(t, 'pct.use.invoice.said', {
        G: t.money(toRappen(1200)),
        vat: pct(t, VAT),
        N: t.money(toRappen(rat(129720, 100))),
        skonto: pct(t, 2),
        S: t.money(toRappen(rat(2594, 100))),
      }),
      model: {
        variable: 'b',
        label: t.say('pct.use.invoice.slider'),
        min: 100,
        max: 3000,
        step: 100,
        start: 1200,
        lines: [
          {
            label: t.say('pct.use.invoice.gross'),
            expr: 'b*1.081',
            unit: t.unit('fr').text,
            digits: 2,
          },
          {
            label: t.say('pct.use.invoice.pay'),
            expr: 'b*1.081*0.98',
            unit: t.unit('fr').text,
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'pct.change.parquet',
    topic: TOPIC,
    years: [8, 9],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('pct.use.parquet.who'),
      said: say(t, 'pct.use.parquet.said', {
        p: pct(t, 10),
        a: rat(153, 10),
        b: rat(1683, 100),
        c: 17,
      }),
      model: {
        variable: 'a',
        label: t.say('pct.use.parquet.slider'),
        min: 5,
        max: 50,
        step: 0.5,
        start: 15,
        lines: [{ label: t.say('pct.use.parquet.order'), expr: '1.1*a', unit: 'm²', digits: 2 }],
      },
    }),
  }),
  defineUse({
    id: 'pct.interest.default',
    topic: TOPIC,
    years: [8, 9],
    perspective: 'study',
    field: 'office',
    card: (t) => ({
      who: t.say('pct.use.default.who'),
      said: say(t, 'pct.use.default.said', {
        p: pct(t, 5),
        K: t.money(toRappen(3600)),
        months: say(t, 'pct.interest.months', { m: 2 }),
        Z: t.money(toRappen(30)),
      }),
      model: {
        variable: 'm',
        label: t.say('pct.use.default.slider'),
        min: 1,
        max: 12,
        step: 1,
        start: 2,
        lines: [
          {
            label: t.say('pct.use.default.line'),
            expr: '3600*0.05*m/12',
            unit: t.unit('fr').text,
            digits: 2,
          },
        ],
      },
    }),
  }),
]
