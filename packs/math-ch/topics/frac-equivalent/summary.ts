import { E } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { fracExpr } from '../../src/lib.ts'
import { equivalentBars, type ReduceData } from './generators.ts'
import { TWO_THIRDS_THREE_QUARTERS } from './lessons.ts'

const word = (t: Toolkit, key: string) => ({
  word: t.say(`frac.equivalent.word.${key}`),
  meaning: t.say(`frac.equivalent.word.${key}.meaning`),
})

const n = (v: number) => E.num(v)

export const summary = defineSummary({
  topic: 'frac.equivalent',
  blocks: (t) => [
    { kind: 'heading', said: t.say('frac.equivalent.summary.expand') },
    {
      kind: 'rule',
      said: t.say('frac.equivalent.summary.expand-rule'),
      math: `${t.latex(E.eq(fracExpr(3, 4), E.frac(E.mul(n(3), n(5)), E.mul(n(4), n(5)))))} = ${t.latex(fracExpr(15, 20))}`,
    },
    {
      kind: 'picture',
      scene: equivalentBars(3, 4, 15, 20)!,
      said: t.say('frac.equivalent.summary.expand-picture', {
        eq: E.eq(fracExpr(3, 4), fracExpr(15, 20)),
      }),
    },
    { kind: 'heading', said: t.say('frac.equivalent.summary.reduce') },
    {
      kind: 'rule',
      said: t.say('frac.equivalent.summary.reduce-rule'),
      math: `${t.latex(E.eq(fracExpr(18, 24), E.frac(E.divide(n(18), n(6)), E.divide(n(24), n(6)))))} = ${t.latex(fracExpr(3, 4))}`,
    },
    {
      kind: 'example',
      generator: 'frac.reduce.basic',
      level: 2,
      seed: 'summary',
      data: { n: 18, d: 24 } satisfies ReduceData,
    },
    { kind: 'heading', said: t.say('frac.equivalent.summary.compare') },
    {
      kind: 'rule',
      said: t.say('frac.equivalent.summary.compare-rule'),
      math: `${t.latex(E.eq(fracExpr(2, 3), fracExpr(8, 12)))} < ${t.latex(E.eq(fracExpr(9, 12), fracExpr(3, 4)))}`,
    },
    {
      kind: 'picture',
      scene: TWO_THIRDS_THREE_QUARTERS,
      said: t.say('frac.equivalent.summary.compare-picture', {
        eq1: E.eq(fracExpr(2, 3), fracExpr(8, 12)),
        eq2: E.eq(fracExpr(3, 4), fracExpr(9, 12)),
      }),
    },
    { kind: 'text', said: t.say('frac.equivalent.summary.words-note') },
    {
      kind: 'words',
      items: [
        word(t, 'equivalent'),
        word(t, 'expand'),
        word(t, 'reduce'),
        word(t, 'reduced'),
        word(t, 'common-den'),
        word(t, 'gcd'),
      ],
    },
  ],
})
