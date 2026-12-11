/** "Wozu?" cards of dec.mul-div (theory.md section 11). Prices are examples, not facts. */
import { E, rat, toRappen } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { partsRectangle } from './mul.ts'
import { divided, qty, times } from './shared.ts'

const v = (m: number, p: number) => rat(m, 10 ** p)

export const uses = [
  defineUse({
    id: 'dec.mul-div.gipfeli',
    topic: 'dec.mul-div',
    years: [5, 6],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('dec.mul-div.use.everyday'),
      said: t.say('dec.mul-div.use.gipfeli', {
        price: t.money(toRappen(v(135, 2))),
        eq: E.eq(times(E.num(4), E.num(135)), E.num(540)),
        total: t.money(toRappen(v(540, 2))),
        bound: t.money(toRappen(rat(6))),
      }),
      model: {
        variable: 'n',
        label: t.say('dec.mul-div.use.gipfeli.slider'),
        min: 1,
        max: 12,
        step: 1,
        start: 4,
        lines: [
          {
            label: t.say('dec.mul-div.use.gipfeli.total'),
            expr: '1.35 * n',
            unit: t.unit('fr').text,
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'dec.mul-div.bill',
    topic: 'dec.mul-div',
    years: [6, 7],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('dec.mul-div.use.bill.who'),
      said: t.say('dec.mul-div.use.bill', {
        total: t.money(toRappen(v(8760, 2))),
        eq: E.eq(divided(E.num(8760), E.num(4)), E.num(2190)),
        each: t.money(toRappen(v(2190, 2))),
      }),
      model: {
        variable: 'p',
        label: t.say('dec.mul-div.use.bill.slider'),
        min: 2,
        max: 8,
        step: 1,
        start: 4,
        lines: [
          {
            label: t.say('dec.mul-div.use.bill.each'),
            expr: '87.6 / p',
            unit: t.unit('fr').text,
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'dec.mul-div.cable',
    topic: 'dec.mul-div',
    years: [6, 8],
    perspective: 'trade',
    field: 'technical',
    card: (t) => ({
      who: t.say('dec.mul-div.use.cable.who'),
      said: t.say('dec.mul-div.use.cable', {
        each: qty(t, v(35, 1), 'm'),
        eq: E.eq(times(E.num(12), E.num(v(35, 1))), E.num(42)),
        total: qty(t, rat(42), 'm'),
      }),
      model: {
        variable: 'n',
        label: t.say('dec.mul-div.use.cable.slider'),
        min: 1,
        max: 30,
        step: 1,
        start: 12,
        lines: [
          { label: t.say('dec.mul-div.use.cable.total'), expr: '3.5 * n', unit: 'm', digits: 1 },
        ],
      },
    }),
  }),
  defineUse({
    id: 'dec.mul-div.floor',
    topic: 'dec.mul-div',
    years: [7, 9],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('dec.mul-div.use.floor.who'),
      said: t.say('dec.mul-div.use.floor', {
        l: qty(t, v(425, 2), 'm'),
        w: qty(t, v(36, 1), 'm'),
        eq: E.eq(times(E.num(v(425, 2)), E.num(v(36, 1))), E.num(v(153, 1))),
      }),
      scene: partsRectangle(t, { m: 425, p: 2 }, { m: 36, p: 1 }),
      model: {
        variable: 'w',
        label: t.say('dec.mul-div.use.floor.slider'),
        min: 2,
        max: 6,
        step: 0.1,
        start: 3.6,
        lines: [
          { label: t.say('dec.mul-div.use.floor.area'), expr: '4.25 * w', unit: 'm²', digits: 2 },
        ],
      },
    }),
  }),
]
