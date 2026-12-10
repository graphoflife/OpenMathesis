/** Theory to look at for root.square (PLAN.md section 12): roots, squares, estimating. */
import { E, rat, type Rational } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { mExpr, mJoin, mNum, mRoot, rootOf, said } from './common.ts'
import { squareField, type RootSquareData } from './square.ts'
import { chain, rootLine, type RootEstimateData } from './estimate.ts'
import { squareEq } from './lessons.ts'

const SQUARES = [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]

export const summary = defineSummary({
  topic: 'root.square',
  blocks: (t) => {
    const root = (a: number | Rational, r: number | Rational) =>
      mJoin(t, 'eq', rootOf(t, typeof a === 'number' ? rat(a) : a), mNum(t, r))
    const sum = mJoin(
      t,
      'eq',
      mRoot(t, mExpr(t, E.add(E.num(9), E.num(16))), 'sum'),
      rootOf(t, rat(25)),
      mNum(t, 5),
    )
    const split = mJoin(
      t,
      'eq',
      mJoin(t, 'plus', rootOf(t, rat(9)), rootOf(t, rat(16))),
      mExpr(t, E.add(E.num(3), E.num(4))),
      mNum(t, 7),
    )
    const exact = mJoin(t, 'approx', rootOf(t, rat(2)), mNum(t, rat(141, 100)))
    return [
      { kind: 'heading', said: t.say('root.square.summary.h-root') },
      {
        kind: 'rule',
        said: t.say('root.square.summary.rule'),
        math: `${t.latex(squareEq(7, 49))} \\qquad ${root(49, 7).latex}`,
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
        math: `${root(3600, 60).latex} \\qquad ${root(rat(9, 100), rat(3, 10)).latex}`,
      },
      {
        kind: 'rule',
        said: t.say('root.square.summary.sum'),
        math: `${sum.latex} \\qquad ${split.latex}`,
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
        math: `${t.latex(E.num(36))} < ${t.latex(E.num(40))} < ${t.latex(E.num(49))} \\quad\\Rightarrow\\quad ${chain(t, 6, rat(40), 7).latex}`,
      },
      { kind: 'picture', scene: rootLine(t, rat(40), 6, 7) },
      {
        kind: 'text',
        said: t.say('root.square.summary.exact', {
          root: said(rootOf(t, rat(2))),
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
            meaning: t.say('root.square.word.exact.meaning', { root: said(rootOf(t, rat(2))) }),
          },
          {
            word: t.say('root.square.word.rounded'),
            meaning: t.say('root.square.word.rounded.meaning', { approx: said(exact) }),
          },
        ],
      },
    ]
  },
})
