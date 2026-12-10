/**
 * Theory to look at for pct.calc (PLAN.md section 12): the three quantities,
 * benchmarks, the three calculations, increase and decrease, interest.
 */
import { E, rat, toRappen, type Rational } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { fracExpr } from '../../src/lib.ts'
import { barScene, divEq, mulEq, pct, say } from './common.ts'
import type { PctOfData } from './of.ts'
import { VAT, type PctChangeData } from './change.ts'

/** "35 %" in displayed math. */
const pctLatex = (t: Toolkit, p: number | Rational) => `${t.latex(E.num(p))}\\,\\%`

export const summary = defineSummary({
  topic: 'pct.calc',
  blocks: (t) => {
    const join = (...parts: string[]) => parts.join(' \\qquad ')
    return [
      { kind: 'heading', said: t.say('pct.summary.h-three') },
      {
        kind: 'rule',
        said: say(t, 'pct.summary.hundredths'),
        math: `${pctLatex(t, 35)} = ${t.latex(fracExpr(35, 100))} = ${t.latex(E.num(rat(35, 100)))}`,
      },
      {
        kind: 'picture',
        scene: barScene(
          t,
          [
            { p: 35, top: 84 },
            { p: 100, top: 240 },
          ],
          false,
          35,
        ),
        said: say(t, 'pct.summary.bar', { p: pct(t, 35) }),
      },
      {
        kind: 'rule',
        said: say(t, 'pct.summary.bench', { quarter: pct(t, 25) }),
        math: join(
          `${pctLatex(t, 50)} = ${t.latex(fracExpr(1, 2))}`,
          `${pctLatex(t, 25)} = ${t.latex(fracExpr(1, 4))}`,
          `${pctLatex(t, 10)} = ${t.latex(fracExpr(1, 10))}`,
          `${pctLatex(t, 1)} = ${t.latex(fracExpr(1, 100))}`,
        ),
      },
      {
        kind: 'rule',
        said: say(t, 'pct.summary.three-ways'),
        math: join(
          t.latex(mulEq(240, rat(35, 100))),
          t.latex(divEq(84, 240)),
          t.latex(divEq(84, rat(35, 100))),
        ),
      },
      {
        kind: 'example',
        generator: 'pct.of.basic',
        level: 1,
        seed: 'summary-of',
        data: { form: 'bare', G: rat(360), p: 45 } satisfies PctOfData,
      },
      { kind: 'heading', said: t.say('pct.summary.h-change') },
      {
        kind: 'rule',
        said: say(t, 'pct.summary.factor', {
          p: pct(t, 25),
          down: pct(t, 75),
          up: pct(t, 125),
          fd: rat(75, 100),
          fu: rat(125, 100),
        }),
        math: join(t.latex(mulEq(80, rat(75, 100))), t.latex(mulEq(80, rat(125, 100)))),
      },
      {
        kind: 'picture',
        scene: barScene(
          t,
          [
            { p: 100, top: 80 },
            { p: 125, top: 100 },
          ],
          true,
          100,
        ),
        said: say(t, 'pct.summary.old', {
          a: t.money(toRappen(80)),
          b: t.money(toRappen(100)),
          up: pct(t, 25),
          down: pct(t, 20),
        }),
      },
      {
        kind: 'example',
        generator: 'pct.change.basic',
        level: 3,
        seed: 'summary-back',
        data: { form: 'back', G: rat(80), p: rat(20), ctx: 'sale' } satisfies PctChangeData,
      },
      {
        kind: 'rule',
        said: say(t, 'pct.summary.interest'),
        math: join(
          t.latex(mulEq(3600, rat(2, 100))),
          t.latex(E.eq(E.divide(E.mul(E.num(72), E.num(5)), E.num(12)), E.num(30))),
        ),
      },
      {
        kind: 'words',
        items: [
          { word: t.say('pct.word.base'), meaning: say(t, 'pct.word.base.meaning') },
          {
            word: t.say('pct.word.rate'),
            meaning: say(t, 'pct.word.rate.meaning', { p: pct(t, 35) }),
          },
          { word: t.say('pct.word.part'), meaning: say(t, 'pct.word.part.meaning') },
          { word: t.say('pct.word.discount'), meaning: say(t, 'pct.word.discount.meaning') },
          {
            word: t.say('pct.word.vat'),
            meaning: say(t, 'pct.word.vat.meaning', { vat: pct(t, VAT) }),
          },
          { word: t.say('pct.word.interest'), meaning: say(t, 'pct.word.interest.meaning') },
        ],
      },
    ]
  },
})
