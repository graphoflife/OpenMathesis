/** Theory to look at for int.mul-div (PLAN.md section 12): sign rule, order of operations, rational numbers. */
import { E, rat } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { productExpr, quotientExpr } from './common.ts'
import { jumpScene } from './muldiv.ts'
import {
  FRACTION_SUM_EQ,
  fractionSumScene,
  minusBracket,
  mixedMinus,
  patternDown,
  patternOn,
  punktVorStrich,
} from './lessons.ts'

const productEq = (factors: readonly number[]) =>
  E.eq(productExpr(factors), E.num(factors.reduce((p, f) => p * f, 1)))
const quotientEq = (a: number, b: number) => E.eq(quotientExpr(a, b), E.num(a / b))

export const summary = defineSummary({
  topic: 'int.mul-div',
  blocks: (t) => {
    const scene = fractionSumScene()
    return [
      { kind: 'heading', said: t.say('int.mul-div.summary.h-sign') },
      {
        kind: 'rule',
        said: t.say('int.mul-div.summary.rule'),
        math: [productEq([3, -4]), productEq([-3, -4]), quotientEq(-12, 3), quotientEq(-12, -3)]
          .map((e) => t.latex(e))
          .join(' \\qquad '),
      },
      {
        kind: 'text',
        said: t.say('int.mul-div.summary.pattern', {
          list: {
            text: `${patternDown(t).text}, ${patternOn(t).text}`,
            spoken: `${patternDown(t).spoken}, ${patternOn(t).spoken}`,
          },
        }),
      },
      {
        kind: 'picture',
        scene: jumpScene(t, 3, -4),
        said: t.say('int.mul-div.summary.jumps', { eq: productEq([3, -4]), p: 3, n: -4 }),
      },
      {
        kind: 'rule',
        said: t.say('int.mul-div.summary.count'),
        math: [productEq([-2, 3, -5]), productEq([-1, -2, -3])]
          .map((e) => t.latex(e))
          .join(' \\qquad '),
      },
      { kind: 'example', generator: 'int.muldiv.basic', level: 2, seed: 'summary' },
      { kind: 'heading', said: t.say('int.mul-div.summary.h-order') },
      {
        kind: 'rule',
        said: t.say('int.mul-div.summary.order'),
        math: punktVorStrich(t).text.slice(1, -1),
      },
      {
        kind: 'rule',
        said: t.say('int.mul-div.summary.opposite'),
        math: `${minusBracket(t).text.slice(1, -1)} \\qquad ${t.latex(
          E.eq(E.add(E.neg(E.pow(E.num(2), 2)), E.num(5)), E.num(1)),
        )}`,
      },
      { kind: 'example', generator: 'int.mixed.basic', level: 2, seed: 'summary' },
      { kind: 'heading', said: t.say('int.mul-div.summary.h-rational') },
      {
        kind: 'rule',
        said: t.say('int.mul-div.summary.rational'),
        math: `${t.latex(FRACTION_SUM_EQ)} \\qquad ${mixedMinus(t).text.slice(1, -1)}`,
      },
      ...(scene
        ? [
            {
              kind: 'picture' as const,
              scene,
              said: t.say('int.mul-div.summary.number-line', {
                x: E.fractionExpr(rat(-3, 4)),
                s: E.fractionExpr(rat(1, 2)),
                eq: FRACTION_SUM_EQ,
              }),
            },
          ]
        : []),
      {
        kind: 'words',
        items: [
          {
            word: t.say('int.mul-div.word.product'),
            meaning: t.say('int.mul-div.word.product.meaning', { eq: productEq([-3, 4]) }),
          },
          {
            word: t.say('int.mul-div.word.quotient'),
            meaning: t.say('int.mul-div.word.quotient.meaning', { eq: quotientEq(-12, -3) }),
          },
          {
            word: t.say('int.mul-div.word.rule'),
            meaning: t.say('int.mul-div.word.rule.meaning'),
          },
          {
            word: t.say('int.mul-div.word.rational'),
            meaning: t.say('int.mul-div.word.rational.meaning', {
              a: E.fractionExpr(rat(-3, 4)),
              b: -1.5,
              c: 7,
            }),
          },
          {
            word: t.say('int.mul-div.word.intermediate'),
            meaning: t.say('int.mul-div.word.intermediate.meaning'),
          },
          {
            word: t.say('int.mul-div.word.opposite'),
            meaning: t.say('int.mul-div.word.opposite.meaning', { m: 5, n: -5 }),
          },
        ],
      },
    ]
  },
})
