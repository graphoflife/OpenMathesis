/** Theory to look at for pow.basics (PLAN.md section 12): powers, powers of ten, scientific notation. */
import { E, rat, type Expr } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import type { PowEvalData } from './generators.ts'
import { sciExpr, shiftScene } from './ten.ts'

const pow = (a: Expr | number, n: number): Expr => E.pow(typeof a === 'number' ? E.num(a) : a, n)
const negBase = (a: number): Expr => E.group(E.num(-a))

/** 3² + 2³ = 9 + 8 = 17: powers before the sum. */
const SUM_EXAMPLE: PowEvalData = { form: 'sum', a: 3, exp: 2, b: 2, exp2: 3 }

export const summary = defineSummary({
  topic: 'pow.basics',
  blocks: (t) => {
    const eqs = (...pairs: (readonly [Expr, Expr])[]) =>
      pairs.map(([l, r]) => t.latex(E.eq(l, r))).join(' \\qquad ')
    return [
      { kind: 'heading', said: t.say('pow.basics.summary.h-powers') },
      {
        kind: 'rule',
        said: t.say('pow.basics.summary.power'),
        math: `${t.latex(E.eq(pow(3, 4), E.mul(E.num(3), E.num(3), E.num(3), E.num(3))))} = ${t.latex(E.num(81))}`,
      },
      {
        kind: 'picture',
        scene: { type: 'dot-field', rows: 4, cols: 4 },
        said: t.say('pow.basics.summary.square', { eq: E.eq(pow(4, 2), E.num(16)), wrong: 8 }),
      },
      {
        kind: 'rule',
        said: t.say('pow.basics.summary.signs'),
        math: eqs(
          [pow(negBase(3), 2), E.num(9)],
          [E.neg(pow(3, 2)), E.num(-9)],
          [pow(negBase(2), 3), E.num(-8)],
        ),
      },
      {
        kind: 'rule',
        said: t.say('pow.basics.summary.order'),
        math: eqs([E.mul(E.num(2), pow(3, 2)), E.num(18)], [E.sub(E.num(10), pow(2, 3)), E.num(2)]),
      },
      {
        kind: 'rule',
        said: t.say('pow.basics.summary.zero-one', {
          div: E.eq(E.divide(E.num(7), E.num(7)), E.num(1)),
        }),
        math: eqs([pow(7, 0), E.num(1)], [pow(7, 1), E.num(7)]),
      },
      {
        kind: 'example',
        generator: 'pow.eval.basic',
        level: 3,
        seed: 'summary',
        data: SUM_EXAMPLE,
      },
      { kind: 'heading', said: t.say('pow.basics.summary.h-ten') },
      {
        kind: 'picture',
        scene: shiftScene(rat(5, 2), rat(2500)),
        said: t.say('pow.basics.summary.table', {
          big: E.eq(pow(10, 6), E.num(1000000)),
          pn: E.pow(E.num(10), E.v('n')),
          v: E.v('n'),
          eq: E.eq(sciExpr(rat(5, 2), 3), E.num(2500)),
        }),
      },
      {
        kind: 'rule',
        said: t.say('pow.basics.summary.sci'),
        math: eqs(
          [E.num(48000000), sciExpr(rat(48, 10), 7)],
          [E.num(320000), sciExpr(rat(32, 10), 5)],
        ),
      },
      {
        kind: 'rule',
        said: t.say('pow.basics.summary.compare'),
        math: [
          `${t.latex(sciExpr(rat(9), 7))} < ${t.latex(sciExpr(rat(3), 8))}`,
          `${t.latex(sciExpr(rat(21, 10), 5))} < ${t.latex(sciExpr(rat(45, 10), 5))}`,
        ].join(' \\qquad '),
      },
      {
        kind: 'words',
        items: [
          {
            word: t.say('pow.basics.word.power'),
            meaning: t.say('pow.basics.word.power.meaning', {
              prod: E.eq(pow(5, 3), E.mul(E.num(5), E.num(5), E.num(5))),
            }),
          },
          {
            word: t.say('pow.basics.word.exponent'),
            meaning: t.say('pow.basics.word.exponent.meaning', { p: pow(5, 3) }),
          },
          {
            word: t.say('pow.basics.word.square'),
            meaning: t.say('pow.basics.word.square.meaning', {
              list: { text: '1, 4, 9, 16, 25, 36, …', spoken: '1, 4, 9, 16, 25, 36' },
            }),
          },
          {
            word: t.say('pow.basics.word.ten'),
            meaning: t.say('pow.basics.word.ten.meaning', { eq: E.eq(pow(10, 3), E.num(1000)) }),
          },
          {
            word: t.say('pow.basics.word.sci'),
            meaning: t.say('pow.basics.word.sci.meaning', { e: sciExpr(rat(48, 10), 7) }),
          },
        ],
      },
    ]
  },
})
