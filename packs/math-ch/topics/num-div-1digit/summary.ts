/**
 * Theory to look at for num.div-1digit (PLAN.md section 12): dividing whole
 * tens and hundreds, semi-written division, division with remainder.
 */
import { E } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import type { SemiData } from './generators.ts'
import { REMAINDER_GENERATOR, type RemainderData } from './remainder.ts'

const divided = (a: number, d: number) => E.divide(E.num(a), E.num(d))
const K = 'num.div-1digit.summary'

const SHARE_456: SemiData = { a: 456, d: 3 }
const REST_38: RemainderData = { form: 'fact', a: 38, d: 7, story: 'none', name: '' }

const withRemainder = (t: Toolkit, a: number, d: number) =>
  t.say('num.div1.remainder.notation', {
    eq: E.eq(divided(a, d), E.num(Math.floor(a / d))),
    r: a % d,
  })

export const summary = defineSummary({
  topic: 'num.div-1digit',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-place`) },
    {
      kind: 'rule',
      said: t.say(`${K}.place`, { a: 3500, s: 35, d: 7, q0: 5 }),
      math: t.latex(E.eq(divided(3500, 7), E.num(500))),
    },
    {
      kind: 'text',
      said: t.say(`${K}.hidden`, {
        a: 4000,
        s: 40,
        fact: E.eq(divided(40, 8), E.num(5)),
        eq: E.eq(divided(4000, 8), E.num(500)),
      }),
    },
    { kind: 'heading', said: t.say(`${K}.h-semi`) },
    { kind: 'text', said: t.say(`${K}.semi`) },
    {
      kind: 'picture',
      scene: {
        type: 'number-line',
        min: 0,
        max: 456,
        tick: 1,
        labelEvery: 1,
        empty: true,
        marks: [
          { at: 300, tone: 'a' },
          { at: 450, tone: 'a' },
          { at: 456, tone: 'c' },
        ],
        jumps: [
          { from: 0, to: 300, label: t.plain(E.mul(E.num(100), E.num(3))) },
          { from: 300, to: 450, label: t.plain(E.mul(E.num(50), E.num(3))) },
          { from: 450, to: 456, label: t.plain(E.mul(E.num(2), E.num(3))) },
        ],
      },
      said: t.say(`${K}.jumps`, { sum: E.eq(E.add(E.num(100), E.num(50), E.num(2)), E.num(152)) }),
    },
    {
      kind: 'example',
      generator: 'num.div1.semi.basic',
      level: 3,
      seed: 'summary',
      data: SHARE_456,
    },
    {
      kind: 'rule',
      said: t.say(`${K}.only-dividend`),
      math: t.latex(E.eq(divided(456, 3), E.add(divided(300, 3), divided(150, 3), divided(6, 3)))),
    },
    { kind: 'heading', said: t.say(`${K}.h-rest`) },
    {
      kind: 'rule',
      said: t.say(`${K}.rest`, { result: withRemainder(t, 38, 7) }),
      math: t.latex(E.eq(E.add(E.mul(E.num(5), E.num(7)), E.num(3)), E.num(38))),
    },
    { kind: 'example', generator: REMAINDER_GENERATOR, level: 0, seed: 'summary', data: REST_38 },
    {
      kind: 'text',
      said: t.say(`${K}.story`, { a: 27, d: 4, k: 7, result: withRemainder(t, 27, 4) }),
    },
    {
      kind: 'words',
      items: [
        {
          word: t.say(`${K}.word.terms`),
          meaning: t.say(`${K}.meaning.terms`, {
            eq: E.eq(divided(456, 3), E.num(152)),
            a: 456,
            d: 3,
            q: 152,
          }),
        },
        { word: t.say(`${K}.word.rest`), meaning: t.say(`${K}.meaning.rest`) },
        { word: t.say(`${K}.word.check`), meaning: t.say(`${K}.meaning.check`) },
        { word: t.say(`${K}.word.hidden`), meaning: t.say(`${K}.meaning.hidden`) },
      ],
    },
  ],
})
