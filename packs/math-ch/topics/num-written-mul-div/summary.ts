/**
 * Theory to look at for num.written-mul-div (PLAN.md section 12): the rows of
 * a long multiplication, the steps of a written division with zeros and
 * remainder, two-digit divisors, and checking by estimate, digit count and
 * multiplying back.
 */
import { E } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { withRest } from './div.ts'
import { divScene, mulScene } from './long.ts'
import { mulEstimate } from './mul.ts'

const K = 'num.written-mul-div.summary'

const mul = (a: number, b: number) => E.mul(E.num(a), E.num(b))
const div = (a: number, b: number) => E.divide(E.num(a), E.num(b))

export const summary = defineSummary({
  topic: 'num.written-mul-div',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-mul`) },
    { kind: 'rule', said: t.say(`${K}.mul`), math: t.latex(E.eq(mul(347, 26), E.num(9022))) },
    {
      kind: 'picture',
      scene: mulScene(
        347,
        26,
        [
          { text: '694', shift: 1 },
          { text: '2082', shift: 0 },
        ],
        '9022',
      ),
      said: t.say(`${K}.mul-picture`),
    },
    { kind: 'heading', said: t.say(`${K}.h-div`) },
    { kind: 'rule', said: t.say(`${K}.div`), math: t.latex(E.eq(div(7452, 6), E.num(1242))) },
    { kind: 'picture', scene: divScene(7452, 6, 4), said: t.say(`${K}.div-picture`) },
    {
      kind: 'text',
      said: t.say(`${K}.zero-rest`, {
        zero: E.eq(div(6318, 6), E.num(1053)),
        rest: withRest(t, 7453, 6),
      }),
    },
    { kind: 'heading', said: t.say(`${K}.h-div2`) },
    {
      kind: 'text',
      said: t.say(`${K}.div2`, { guess: div(203, 30), wrong: E.eq(mul(6, 29), E.num(174)) }),
    },
    { kind: 'heading', said: t.say(`${K}.h-check`) },
    {
      kind: 'text',
      said: t.say(`${K}.check`, {
        est: mulEstimate(t, 347, 26),
        back: E.eq(E.add(mul(1242, 6), E.num(1)), E.num(7453)),
      }),
    },
    {
      kind: 'words',
      items: [
        { word: t.say(`${K}.word.row`), meaning: t.say(`${K}.meaning.row`) },
        { word: t.say(`${K}.word.down`), meaning: t.say(`${K}.meaning.down`) },
        { word: t.say(`${K}.word.rest`), meaning: t.say(`${K}.meaning.rest`) },
        { word: t.say(`${K}.word.digits`), meaning: t.say(`${K}.meaning.digits`) },
        { word: t.say(`${K}.word.check`), meaning: t.say(`${K}.meaning.check`) },
      ],
    },
  ],
})
