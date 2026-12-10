import { E, rat, type Expr } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { fracExpr } from '../../src/lib.ts'
import { hundredSquare, repeatingLatex } from './common.ts'
import { pctLatex } from './pct-idea.ts'
import { POINT_35, THREE_QUARTERS } from './lessons.ts'

const word = (t: Toolkit, key: string) => ({
  word: t.say(`frac.convert.word.${key}`),
  meaning: t.say(`frac.convert.word.${key}.meaning`),
})

/** "a = b = c" as LaTeX; strings are finished LaTeX. */
const join = (t: Toolkit, ...parts: readonly (string | Expr)[]) =>
  parts.map((p) => (typeof p === 'string' ? p : t.latex(p))).join(' = ')

export const summary = defineSummary({
  topic: 'frac.convert',
  blocks: (t) => [
    { kind: 'heading', said: t.say('frac.convert.summary.to-dec') },
    {
      kind: 'rule',
      said: t.say('frac.convert.summary.to-dec-rule'),
      math: `${join(t, fracExpr(3, 4), fracExpr(75, 100), E.num(rat(3, 4)))} \\qquad ${join(t, fracExpr(3, 8), E.divide(E.num(3), E.num(8)), E.num(rat(3, 8)))}`,
    },
    {
      kind: 'example',
      generator: 'frac.to-dec.basic',
      level: 1,
      seed: 'summary',
      data: THREE_QUARTERS,
    },
    { kind: 'heading', said: t.say('frac.convert.summary.repeating') },
    {
      kind: 'rule',
      said: t.say('frac.convert.summary.repeating-rule'),
      math: `${join(t, fracExpr(1, 3), repeatingLatex(t, 1, 3))} \\qquad ${join(t, fracExpr(2, 3), repeatingLatex(t, 2, 3))} \\qquad ${join(t, fracExpr(1, 6), repeatingLatex(t, 1, 6))}`,
    },
    {
      kind: 'text',
      said: t.say('frac.convert.summary.rounded', {
        approx: {
          text: `$${t.latex(fracExpr(1, 3))} \\approx ${t.latex(E.num(rat(33, 100)))}$`,
          spoken: t.say('frac.to-dec.approx', { x: fracExpr(1, 3), r: rat(33, 100) }).spoken,
        },
      }),
    },
    { kind: 'heading', said: t.say('frac.convert.summary.to-frac') },
    {
      kind: 'rule',
      said: t.say('frac.convert.summary.to-frac-rule'),
      math: `${join(t, E.num(rat(35, 100)), fracExpr(35, 100), fracExpr(7, 20))} \\qquad ${join(t, E.num(rat(5, 2)), E.mixed(2, 5, 10), E.mixed(2, 1, 2))}`,
    },
    {
      kind: 'example',
      generator: 'dec.to-frac.basic',
      level: 1,
      seed: 'summary',
      data: POINT_35,
    },
    { kind: 'heading', said: t.say('frac.convert.summary.percent') },
    {
      kind: 'rule',
      said: t.say('frac.convert.summary.percent-rule'),
      math: join(t, pctLatex(t, rat(25)), fracExpr(25, 100), E.num(rat(1, 4)), fracExpr(1, 4)),
    },
    {
      kind: 'picture',
      scene: hundredSquare(25)!,
      said: t.say('frac.convert.summary.percent-picture'),
    },
    {
      kind: 'rule',
      said: t.say('frac.convert.summary.benchmarks'),
      math: (
        [
          [1, 2],
          [1, 4],
          [3, 4],
          [1, 5],
          [1, 10],
        ] as const
      )
        .map(([n, d]) => join(t, fracExpr(n, d), pctLatex(t, rat(100 * n, d))))
        .join(' \\qquad '),
    },
    {
      kind: 'words',
      items: [
        word(t, 'decimal'),
        word(t, 'percent'),
        word(t, 'hundredth'),
        word(t, 'period'),
        word(t, 'rounded'),
      ],
    },
  ],
})
