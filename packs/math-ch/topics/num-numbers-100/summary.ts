import { E } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { relation } from '../num-numbers-20/generators.ts'
import { blocks, chart, line } from './common.ts'
import type { Compare100Data } from './compare100.ts'

const REVERSED_PAIR: Compare100Data = { form: 'sign', a: 34, b: 43, picture: 'blocks' }

/** Theory to look at: tens and ones, the hundred chart and the line, comparing by the tens. */
export const summary = defineSummary({
  topic: 'num.numbers-100',
  blocks: (t) => [
    { kind: 'heading', said: t.say('num.numbers-100.summary.tens') },
    { kind: 'picture', scene: blocks([[3, 4]]), said: t.say('num.numbers-100.summary.blocks') },
    {
      kind: 'rule',
      said: t.say('num.numbers-100.summary.write'),
      math: t.latex(E.eq(E.num(34), E.add(E.num(30), E.num(4)))),
    },
    { kind: 'text', said: t.say('num.numbers-100.summary.bundle') },
    { kind: 'heading', said: t.say('num.numbers-100.summary.order') },
    {
      kind: 'picture',
      scene: chart(
        { start: 21, rows: 4 },
        {
          marks: [
            { at: 34, tone: 'a' },
            { at: 35, tone: 'b' },
            { at: 44, tone: 'c' },
          ],
        },
      ),
      said: t.say('num.numbers-100.summary.chart'),
    },
    {
      kind: 'picture',
      scene: line(0, 100, 10, 5, [{ at: 70, tone: 'a' }]),
      said: t.say('num.numbers-100.summary.line'),
    },
    { kind: 'heading', said: t.say('num.numbers-100.summary.compare') },
    {
      kind: 'rule',
      said: t.say('num.numbers-100.summary.by-tens'),
      math: `${t.latex(E.num(9))} < ${t.latex(E.num(21))} \\qquad ${t.latex(E.num(39))} < ${t.latex(E.num(41))} \\qquad ${t.latex(E.num(34))} < ${t.latex(E.num(37))}`,
    },
    {
      kind: 'example',
      generator: 'num.compare100.basic',
      level: 1,
      seed: 'summary',
      data: REVERSED_PAIR,
    },
    {
      kind: 'words',
      items: [
        {
          word: t.say('num.numbers-100.summary.word.place'),
          meaning: t.say('num.numbers-100.summary.meaning.place'),
        },
        {
          word: t.say('num.numbers-100.summary.word.neighbour'),
          meaning: t.say('num.numbers-100.summary.meaning.neighbour'),
        },
        {
          word: t.say('num.numbers-100.summary.word.reversal'),
          meaning: t.say('num.numbers-100.summary.meaning.reversal', {
            rel: relation(t, 34, 43),
          }),
        },
        {
          word: t.say('num.numbers-100.summary.word.chart'),
          meaning: t.say('num.numbers-100.summary.meaning.chart'),
        },
      ],
    },
  ],
})
