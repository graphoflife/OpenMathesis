/**
 * "Wozu?" cards of eq.exp-log (theory.md section 11): savings (everyday), doubling time at a
 * bank and pH in a lab (trades), radiocarbon dating (study). The medication card is left out:
 * its situation is marked *(check)* in the note.
 */
import { E, rat } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { approx, chain, ex, nm, said, mth } from './notation.ts'

const TOPIC = 'eq.exp-log'
const n = E.v('n')
const ln = (v: number) => E.fn('ln', E.num(v))
const dec = (num: number, den: number) => E.num(rat(num, den))

export const uses = [
  defineUse({
    id: 'eq.exp-log.savings',
    topic: TOPIC,
    years: [11, 13],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('eq.exp-log.use.savings.who'),
      said: t.say('eq.exp-log.use.savings.said', {
        start: mth(t, E.eq(E.mul(E.num(8000), E.pow(dec(101, 100), n)), E.num(10_000))),
        eq: said(
          approx(
            t,
            chain(t, ex(t, n), ex(t, E.frac(E.fn('ln', dec(125, 100)), E.fn('ln', dec(101, 100))))),
            nm(t, rat(2243, 100)),
          ),
        ),
      }),
      model: {
        variable: 'n',
        label: t.say('eq.exp-log.use.savings.slider'),
        min: 0,
        max: 40,
        step: 1,
        start: 10,
        lines: [
          {
            label: t.say('eq.exp-log.use.savings.line'),
            expr: '8000*1.01^n',
            unit: t.unit('fr').text,
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'eq.exp-log.bank',
    topic: TOPIC,
    years: [11, 13],
    perspective: 'trade',
    field: 'office',
    card: (t) => ({
      who: t.say('eq.exp-log.use.bank.who'),
      said: t.say('eq.exp-log.use.bank.said', {
        eq: mth(t, E.eq(E.pow(dec(108, 100), n), E.num(2))),
        n: said(
          approx(
            t,
            chain(t, ex(t, n), ex(t, E.frac(ln(2), E.fn('ln', dec(108, 100))))),
            nm(t, rat(901, 100)),
          ),
        ),
      }),
    }),
  }),
  defineUse({
    id: 'eq.exp-log.lab',
    topic: TOPIC,
    years: [11, 13],
    perspective: 'trade',
    field: 'science',
    card: (t) => ({
      who: t.say('eq.exp-log.use.lab.who'),
      said: t.say('eq.exp-log.use.lab.said', {
        eq: mth(t, E.eq(E.fn('log', E.v('c')), E.neg(dec(45, 10)))),
        c: said(
          approx(
            t,
            chain(t, ex(t, E.v('c')), ex(t, E.pow(E.num(10), E.neg(dec(45, 10))))),
            ex(t, E.mul(dec(316, 100), E.pow(E.num(10), E.neg(E.num(5))))),
          ),
        ),
      }),
    }),
  }),
  defineUse({
    id: 'eq.exp-log.carbon',
    topic: TOPIC,
    years: [12, 13],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('eq.exp-log.use.carbon.who'),
      said: t.say('eq.exp-log.use.carbon.said', {
        eq: mth(t, E.eq(E.pow(dec(5, 10), E.frac(E.v('t'), E.num(5730))), dec(6, 10))),
        t: said(
          approx(
            t,
            chain(
              t,
              ex(t, E.v('t')),
              ex(t, E.mul(E.num(5730), E.frac(E.fn('ln', dec(6, 10)), E.fn('ln', dec(5, 10))))),
            ),
            nm(t, 4223),
          ),
        ),
      }),
    }),
  }),
]
