/** Theory to look at for root.square (PLAN.md section 12): roots, squares, estimating. */
import { E, rat, type Rational } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { rootOf } from './common.ts'
import { squareField, type RootSquareData } from './square.ts'
import { rootLine, type RootEstimateData } from './estimate.ts'
import { squareEq } from './lessons.ts'

const SQUARES = [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]

export const summary = defineSummary({
  topic: 'root.square',
  blocks: (t) => {
    const root = (a: number | Rational, r: number | Rational) =>
      E.chain('=', rootOf(typeof a === 'number' ? rat(a) : a), E.num(r))
    const sum = E.chain('=', E.fn('sqrt', E.add(E.num(9), E.num(16))), rootOf(rat(25)), E.num(5))
    const split = E.chain(
      '=',
      E.add(rootOf(rat(9)), rootOf(rat(16))),
      E.add(E.num(3), E.num(4)),
      E.num(7),
    )
    const exact = E.chain('≈', rootOf(rat(2)), E.num(rat(141, 100)))
    return [
      { kind: 'heading', said: t.say('root.square.summary.h-root') },
      {
        kind: 'rule',
        said: t.say('root.square.summary.rule'),
        math: `${t.latex(squareEq(7, 49))} \\qquad ${t.latex(root(49, 7))}`,
      },
      { kind: 'picture', scene: squareField(7), said: t.say('root.square.summary.side') },
      {
        kind: 'text',
        said: t.say('root.square.summary.squares', {
          list: {
            text: [...SQUARES.map((n) => t.num(n)), '…', t.num(400)].join(', '),
            spoken: [...SQUARES.map((n) => t.speak(n)), t.speak(400)].join(', '),
          },
        }),
      },
      {
        kind: 'rule',
        said: t.say('root.square.summary.halve'),
        math: `${t.latex(root(3600, 60))} \\qquad ${t.latex(root(rat(9, 100), rat(3, 10)))}`,
      },
      {
        kind: 'rule',
        said: t.say('root.square.summary.sum'),
        math: `${t.latex(sum)} \\qquad ${t.latex(split)}`,
      },
      {
        kind: 'example',
        generator: 'root.square.basic',
        level: 4,
        seed: 'summary-inside',
        data: { form: 'inside', x: 4, y: 3, op: 'add', powers: false } satisfies RootSquareData,
      },
      { kind: 'heading', said: t.say('root.square.summary.h-estimate') },
      {
        kind: 'rule',
        said: t.say('root.square.summary.between'),
        math: `${t.latex(E.chain('<', E.num(36), E.num(40), E.num(49)))} \\quad\\Rightarrow\\quad ${t.latex(E.chain('<', E.num(6), rootOf(rat(40)), E.num(7)))}`,
      },
      { kind: 'picture', scene: rootLine(t, rat(40), 6, 7) },
      {
        kind: 'text',
        said: t.say('root.square.summary.exact', {
          root: rootOf(rat(2)),
          r: rat(141, 100),
          check: squareEq(rat(141, 100), rat(19881, 10000)),
        }),
      },
      {
        kind: 'example',
        generator: 'root.estimate.basic',
        level: 2,
        seed: 'summary-tenth',
        data: { form: 'tenth', a: 40 } satisfies RootEstimateData,
      },
      {
        kind: 'words',
        items: [
          {
            word: t.say('root.square.word.root'),
            meaning: t.say('root.square.word.root.meaning'),
          },
          {
            word: t.say('root.square.word.radicand'),
            meaning: t.say('root.square.word.radicand.meaning'),
          },
          {
            word: t.say('root.square.word.square'),
            meaning: t.say('root.square.word.square.meaning', {
              eq: E.eq(E.num(49), E.mul(E.num(7), E.num(7))),
            }),
          },
          {
            word: t.say('root.square.word.estimate'),
            meaning: t.say('root.square.word.estimate.meaning'),
          },
          {
            word: t.say('root.square.word.exact'),
            meaning: t.say('root.square.word.exact.meaning', { root: rootOf(rat(2)) }),
          },
          {
            word: t.say('root.square.word.rounded'),
            meaning: t.say('root.square.word.rounded.meaning', { approx: exact }),
          },
        ],
      },
    ]
  },
})
