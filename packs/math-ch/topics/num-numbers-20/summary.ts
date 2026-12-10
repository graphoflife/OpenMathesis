import { E } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { relation } from './common.ts'
import type { Compare20Data } from './compare.ts'

const TWELVE_NINE: Compare20Data = { form: 'sign', a: 12, b: 9, picture: 'line' }

/** Theory to look at: counting with the full row, order on the line, comparing by the ten. */
export const summary = defineSummary({
  topic: 'num.numbers-20',
  blocks: (t) => [
    { kind: 'heading', said: t.say('num.numbers-20.summary.count') },
    {
      kind: 'picture',
      scene: {
        type: 'twenty-frame',
        counters: [
          { count: 5, tone: 'a' },
          { count: 3, tone: 'b' },
        ],
      },
      said: t.say('num.numbers-20.summary.five'),
    },
    {
      kind: 'picture',
      scene: {
        type: 'twenty-frame',
        counters: [
          { count: 10, tone: 'a' },
          { count: 3, tone: 'b' },
        ],
      },
      said: t.say('num.numbers-20.summary.ten'),
    },
    {
      kind: 'rule',
      said: t.say('num.numbers-20.summary.write'),
      math: t.latex(E.eq(E.num(13), E.add(E.num(10), E.num(3)))),
    },
    { kind: 'heading', said: t.say('num.numbers-20.summary.order') },
    {
      kind: 'picture',
      scene: {
        type: 'number-line',
        min: 0,
        max: 20,
        tick: 1,
        labelEvery: 5,
        marks: [
          { at: 12, tone: 'b' },
          { at: 13, tone: 'a' },
          { at: 14, tone: 'b' },
        ],
        jumps: [
          { from: 13, to: 12, label: '−1' },
          { from: 13, to: 14, label: '+1' },
        ],
      },
      said: t.say('num.numbers-20.summary.line'),
    },
    { kind: 'text', said: t.say('num.numbers-20.summary.jumps') },
    { kind: 'heading', said: t.say('num.numbers-20.summary.compare') },
    {
      kind: 'rule',
      said: t.say('num.numbers-20.summary.sign'),
      math: `${t.latex(E.num(12))} > ${t.latex(E.num(9))} \\qquad ${t.latex(E.num(9))} < ${t.latex(E.num(12))} \\qquad ${t.latex(E.num(7))} = ${t.latex(E.num(7))}`,
    },
    { kind: 'text', said: t.say('num.numbers-20.summary.by-ten') },
    {
      kind: 'example',
      generator: 'num.compare20.basic',
      level: 2,
      seed: 'summary',
      data: TWELVE_NINE,
    },
    {
      kind: 'words',
      items: [
        {
          word: t.say('num.numbers-20.summary.word.ten'),
          meaning: t.say('num.numbers-20.summary.meaning.ten'),
        },
        {
          word: t.say('num.numbers-20.summary.word.neighbours'),
          meaning: t.say('num.numbers-20.summary.meaning.neighbours'),
        },
        {
          word: t.say('num.numbers-20.summary.word.signs'),
          meaning: t.say('num.numbers-20.summary.meaning.signs', {
            gt: relation(t, 12, 9),
            lt: relation(t, 9, 12),
          }),
        },
        {
          word: t.say('num.numbers-20.summary.word.line'),
          meaning: t.say('num.numbers-20.summary.meaning.line'),
        },
      ],
    },
  ],
})
