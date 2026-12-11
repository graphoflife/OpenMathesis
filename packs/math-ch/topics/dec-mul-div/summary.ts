/** The printable summary of dec.mul-div: one A4 page, all five skills in teaching order. */
import { E, rat, toRappen } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { decLatex, decSaid, type Dec } from '../dec-add-sub/numbers.ts'
import { DIVW_EXAMPLE, MUL_EXAMPLE } from './lessons.ts'
import { unitSquare } from './mul.ts'
import { divided, shiftTable, times } from './shared.ts'

const d = (m: number, p: number): Dec => ({ m, p })
const v = (m: number, p: number) => rat(m, 10 ** p)

const word = (t: Toolkit, key: string, x?: Dec) => ({
  word: t.say(`dec.mul-div.word.${key}`),
  meaning: t.say(`dec.mul-div.word.${key}.meaning`, x ? { x: decSaid(t, x) } : {}),
})

export const summary = defineSummary({
  topic: 'dec.mul-div',
  blocks: (t) => [
    { kind: 'heading', said: t.say('dec.mul-div.summary.pow10') },
    {
      kind: 'picture',
      scene: shiftTable(d(345, 2), d(345, 0)),
      said: t.say('dec.mul-div.summary.pow10-move', {
        eq: E.eq(times(E.num(v(345, 2)), E.num(100)), E.num(345)),
      }),
    },
    {
      kind: 'rule',
      said: t.say('dec.mul-div.summary.pow10-rule'),
      math: `${t.latex(E.eq(times(E.num(v(7, 1)), E.num(100)), E.num(70)))} \\qquad ${t.latex(
        E.eq(divided(E.num(3), E.num(100)), E.num(v(3, 2))),
      )}`,
    },
    { kind: 'heading', said: t.say('dec.mul-div.summary.whole') },
    {
      kind: 'text',
      said: t.say('dec.mul-div.summary.units', {
        price: t.money(toRappen(v(235, 2))),
        eq: E.eq(times(E.num(235), E.num(4)), E.num(940)),
        total: t.money(toRappen(v(940, 2))),
      }),
    },
    {
      kind: 'example',
      generator: 'dec.div.whole.basic',
      level: 2,
      seed: 'summary',
      data: DIVW_EXAMPLE,
    },
    { kind: 'heading', said: t.say('dec.mul-div.summary.mul') },
    {
      kind: 'picture',
      scene: unitSquare(t, 3, 2),
      said: t.say('dec.mul-div.summary.square', {
        eq: E.eq(times(E.num(v(3, 1)), E.num(v(2, 1))), E.num(v(6, 2))),
      }),
    },
    {
      kind: 'rule',
      said: t.say('dec.mul-div.summary.mul-rule'),
      math: `${t.latex(times(E.num(v(245, 2)), E.num(v(32, 1))))} = ${decLatex(t, d(7840, 3))} = ${decLatex(
        t,
        d(784, 2),
      )}`,
    },
    { kind: 'example', generator: 'dec.mul.basic', level: 2, seed: 'summary', data: MUL_EXAMPLE },
    { kind: 'heading', said: t.say('dec.mul-div.summary.div') },
    {
      kind: 'rule',
      said: t.say('dec.mul-div.summary.div-rule'),
      math: `${t.latex(E.eq(divided(E.num(v(48, 1)), E.num(v(6, 1))), divided(E.num(48), E.num(6))))} = 8`,
    },
    {
      kind: 'text',
      said: t.say('dec.mul-div.summary.size', {
        mul: E.eq(times(E.num(24), E.num(v(5, 1))), E.num(12)),
        div: E.eq(divided(E.num(3), E.num(v(5, 1))), E.num(6)),
      }),
    },
    {
      kind: 'words',
      items: [
        word(t, 'place', d(245, 2)),
        word(t, 'power'),
        word(t, 'factor'),
        word(t, 'divisor'),
        word(t, 'estimate'),
      ],
    },
  ],
})
