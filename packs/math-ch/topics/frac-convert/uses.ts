/** "Wozu?" cards of frac.convert (theory.md section 11). */
import { E, rat } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { fracExpr } from '../../src/lib.ts'
import { hundredSquare } from './common.ts'
import { pctSaid } from './pct-idea.ts'

export const uses = [
  defineUse({
    id: 'frac.convert.sale',
    topic: 'frac.convert',
    years: [6, 7],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('frac.convert.use.everyday'),
      said: t.say('frac.convert.use.sale', {
        pct: pctSaid(t, rat(25)),
        f: fracExpr(1, 4),
        half: fracExpr(1, 2),
        fifty: pctSaid(t, rat(50)),
      }),
      scene: {
        type: 'double-line',
        bar: true,
        shaded: 0.25,
        topUnit: t.unit('fr').text,
        bottomUnit: '%',
        marks: [
          { at: 0, top: '0', bottom: '0' },
          { at: 0.25, top: '20', bottom: '25', tone: 'a' },
          { at: 0.5, top: '40', bottom: '50' },
          { at: 1, top: '80', bottom: '100' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'frac.convert.rain',
    topic: 'frac.convert',
    years: [6, 7],
    perspective: 'everyday',
    field: 'nature',
    card: (t) => ({
      who: t.say('frac.convert.use.everyday'),
      said: t.say('frac.convert.use.rain', {
        pct: pctSaid(t, rat(30)),
        f: fracExpr(3, 10),
        x: E.num(rat(3, 10)),
      }),
      scene: hundredSquare(30)!,
    }),
  }),
  defineUse({
    id: 'frac.convert.saline',
    topic: 'frac.convert',
    years: [7, 9],
    perspective: 'trade',
    field: 'health',
    card: (t) => ({
      who: t.say('frac.convert.use.saline.who'),
      said: t.say('frac.convert.use.saline', {
        pct: pctSaid(t, rat(9, 10)),
        f: fracExpr(9, 1000),
      }),
      model: {
        variable: 'v',
        label: t.say('frac.convert.use.saline.slider'),
        min: 100,
        max: 1000,
        step: 100,
        start: 500,
        lines: [
          {
            label: t.say('frac.convert.use.saline.salt'),
            expr: '9 * v / 1000',
            unit: 'g',
            digits: 1,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'frac.convert.milk',
    topic: 'frac.convert',
    years: [7, 9],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say('frac.convert.use.milk.who'),
      said: t.say('frac.convert.use.milk', {
        pct: pctSaid(t, rat(7, 2)),
        f: fracExpr(35, 1000),
        x: E.num(rat(35, 1000)),
      }),
      model: {
        variable: 'm',
        label: t.say('frac.convert.use.milk.slider'),
        min: 100,
        max: 1000,
        step: 100,
        start: 1000,
        lines: [
          {
            label: t.say('frac.convert.use.milk.fat'),
            expr: '35 * m / 1000',
            unit: 'kg',
            digits: 1,
          },
        ],
      },
    }),
  }),
]
