import { E } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import type { Add100CrossData } from './add-cross.ts'
import { countUpLine, stops } from './common.ts'

const THIRTY_EIGHT_PLUS_TWENTY_SEVEN: Add100CrossData = { a: 38, b: 27, form: 'calc' }

/** Theory to look at: tens like ones, the stepwise way both ways, completing to 100. */
export const summary = defineSummary({
  topic: 'num.add-sub-100',
  blocks: (t) => [
    { kind: 'heading', said: t.say('num.add-sub-100.summary.tens') },
    {
      kind: 'rule',
      said: t.say('num.add-sub-100.summary.analogy'),
      math: `${t.latex(E.eq(E.add(E.num(4), E.num(3)), E.num(7)))} \\qquad ${t.latex(E.eq(E.add(E.num(40), E.num(30)), E.num(70)))}`,
    },
    { kind: 'heading', said: t.say('num.add-sub-100.summary.add') },
    {
      kind: 'picture',
      scene: stops(38, 58, 60, 65),
      said: t.say('num.add-sub-100.summary.stepwise', {
        eq: E.eq(E.add(E.num(38), E.num(27)), E.num(65)),
      }),
    },
    { kind: 'text', said: t.say('num.add-sub-100.summary.bundle') },
    { kind: 'heading', said: t.say('num.add-sub-100.summary.sub') },
    {
      kind: 'picture',
      scene: stops(63, 43, 40, 36),
      said: t.say('num.add-sub-100.summary.sub-steps', {
        eq: E.eq(E.sub(E.num(63), E.num(27)), E.num(36)),
      }),
    },
    { kind: 'text', said: t.say('num.add-sub-100.summary.strategies') },
    { kind: 'heading', said: t.say('num.add-sub-100.summary.missing') },
    {
      kind: 'picture',
      scene: countUpLine(
        [
          [38, 40],
          [40, 100],
        ],
        false,
      ),
      said: t.say('num.add-sub-100.summary.fill'),
    },
    {
      kind: 'rule',
      said: t.say('num.add-sub-100.summary.digits'),
      math: t.latex(E.eq(E.add(E.num(38), E.num(62)), E.num(100))),
    },
    {
      kind: 'example',
      generator: 'num.add100.cross.basic',
      level: 1,
      seed: 'summary',
      data: THIRTY_EIGHT_PLUS_TWENTY_SEVEN,
    },
    {
      kind: 'words',
      items: [
        {
          word: t.say('num.add-sub-100.summary.word.crossing'),
          meaning: t.say('num.add-sub-100.summary.meaning.crossing'),
        },
        {
          word: t.say('num.add-sub-100.summary.word.line'),
          meaning: t.say('num.add-sub-100.summary.meaning.line'),
        },
        {
          word: t.say('num.add-sub-100.summary.word.inverse'),
          meaning: t.say('num.add-sub-100.summary.meaning.inverse', {
            sub: E.eq(E.sub(E.num(65), E.num(27)), E.num(38)),
            add: E.eq(E.add(E.num(38), E.num(27)), E.num(65)),
          }),
        },
        {
          word: t.say('num.add-sub-100.summary.word.complete'),
          meaning: t.say('num.add-sub-100.summary.meaning.complete'),
        },
      ],
    },
  ],
})
