import { E } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { EXCHANGE_EXAMPLE, QUARTER_PLUS_SIXTH } from './lessons.ts'

const word = (t: Toolkit, key: string) => ({
  word: t.say(`frac.add-sub.word.${key}`),
  meaning: t.say(`frac.add-sub.word.${key}.meaning`),
})

export const summary = defineSummary({
  topic: 'frac.add-sub',
  blocks: (t) => [
    { kind: 'heading', said: t.say('frac.add-sub.summary.like') },
    {
      kind: 'rule',
      said: t.say('frac.add-sub.summary.like-rule'),
      math: `${t.latex(E.eq(E.add(E.frac(2, 7), E.frac(3, 7)), E.frac(5, 7)))} \\qquad ${t.latex(E.eq(E.sub(E.frac(5, 8), E.frac(2, 8)), E.frac(3, 8)))}`,
    },
    {
      kind: 'picture',
      scene: {
        type: 'fraction-bars',
        bars: [
          { parts: 7, shaded: 2, tone: 'a' },
          { parts: 7, shaded: 3, tone: 'b' },
          { parts: 7, shaded: 5, tone: 'c' },
        ],
      },
      said: t.say('frac.add-sub.summary.like-picture', {
        eq: E.eq(E.add(E.frac(2, 7), E.frac(3, 7)), E.frac(5, 7)),
      }),
    },
    { kind: 'heading', said: t.say('frac.add-sub.summary.unlike') },
    {
      kind: 'rule',
      said: t.say('frac.add-sub.summary.unlike-rule'),
      math: `${t.latex(E.eq(E.add(E.frac(1, 4), E.frac(1, 6)), E.add(E.frac(3, 12), E.frac(2, 12))))} = ${t.latex(E.frac(5, 12))}`,
    },
    {
      kind: 'example',
      generator: 'frac.add.unlike.basic',
      level: 1,
      seed: 'summary',
      data: QUARTER_PLUS_SIXTH,
    },
    {
      kind: 'text',
      said: t.say('frac.add-sub.summary.size-check', {
        claim: E.eq(E.add(E.frac(1, 2), E.frac(1, 3)), E.frac(2, 5)),
        half: E.frac(1, 2),
      }),
    },
    { kind: 'heading', said: t.say('frac.add-sub.summary.mixed') },
    {
      kind: 'rule',
      said: t.say('frac.add-sub.summary.mixed-rule'),
      math: `${t.latex(E.eq(E.sub(E.mixed(3, 1, 4), E.mixed(1, 3, 4)), E.sub(E.mixed(2, 5, 4), E.mixed(1, 3, 4))))} = ${t.latex(E.mixed(1, 2, 4))} = ${t.latex(E.mixed(1, 1, 2))}`,
    },
    {
      kind: 'example',
      generator: 'frac.addsub.mixed.basic',
      level: 1,
      seed: 'summary',
      data: EXCHANGE_EXAMPLE,
    },
    {
      kind: 'words',
      items: [
        word(t, 'like'),
        word(t, 'unlike'),
        word(t, 'common-den'),
        word(t, 'lcm'),
        word(t, 'mixed'),
      ],
    },
  ],
})
