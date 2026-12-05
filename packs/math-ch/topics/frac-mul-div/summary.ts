import { E, type Expr } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { fracExpr } from '../../src/lib.ts'
import { relation } from '../frac-equivalent/generators.ts'
import { CANCEL_EXAMPLE, RECIPROCAL_EXAMPLE, THREE_TWO_FIFTHS_BARS } from './lessons.ts'
import { cellGrid } from './shared.ts'

const word = (t: Toolkit, key: string) => ({
  word: t.say(`frac.mul-div.word.${key}`),
  meaning: t.say(`frac.mul-div.word.${key}.meaning`),
})

/** A chain a = b = c as LaTeX. */
const chainLatex = (t: Toolkit, ...parts: readonly Expr[]) =>
  parts.map((p) => t.latex(p)).join(' = ')

const product = (a: number, b: number) => E.mul(E.num(a), E.num(b))

export const summary = defineSummary({
  topic: 'frac.mul-div',
  blocks: (t) => [
    { kind: 'heading', said: t.say('frac.mul-div.summary.mul-whole') },
    {
      kind: 'rule',
      said: t.say('frac.mul-div.summary.mul-whole-rule'),
      math: chainLatex(
        t,
        E.mul(E.num(3), fracExpr(2, 5)),
        E.frac(product(3, 2), E.num(5)),
        fracExpr(6, 5),
        E.mixed(1, 1, 5),
      ),
    },
    {
      kind: 'picture',
      scene: THREE_TWO_FIFTHS_BARS,
      said: t.say('frac.mul-div.summary.mul-whole-picture', {
        eq: E.eq(E.mul(E.num(3), fracExpr(2, 5)), fracExpr(6, 5)),
      }),
    },
    { kind: 'heading', said: t.say('frac.mul-div.summary.mul') },
    {
      kind: 'rule',
      said: t.say('frac.mul-div.summary.mul-rule'),
      math: chainLatex(
        t,
        E.mul(fracExpr(2, 3), fracExpr(3, 4)),
        E.frac(product(2, 3), product(3, 4)),
        fracExpr(6, 12),
        fracExpr(1, 2),
      ),
    },
    {
      kind: 'picture',
      scene: cellGrid({ n: 2, d: 3 }, { n: 3, d: 4 })!,
      said: t.say('frac.mul-div.summary.mul-picture', {
        eq: E.eq(E.mul(fracExpr(2, 3), fracExpr(3, 4)), fracExpr(6, 12)),
      }),
    },
    {
      kind: 'example',
      generator: 'frac.mul.basic',
      level: 2,
      seed: 'summary',
      data: CANCEL_EXAMPLE,
    },
    { kind: 'heading', said: t.say('frac.mul-div.summary.div') },
    {
      kind: 'rule',
      said: t.say('frac.mul-div.summary.div-rule'),
      math: `${chainLatex(
        t,
        E.divide(fracExpr(3, 4), fracExpr(1, 8)),
        E.divide(fracExpr(6, 8), fracExpr(1, 8)),
        E.num(6),
      )} \\qquad ${chainLatex(
        t,
        E.divide(fracExpr(2, 3), fracExpr(4, 5)),
        E.mul(fracExpr(2, 3), fracExpr(5, 4)),
        fracExpr(5, 6),
      )}`,
    },
    {
      kind: 'text',
      said: t.say('frac.mul-div.summary.div-whole', {
        eq: E.eq(E.divide(fracExpr(6, 7), E.num(3)), fracExpr(2, 7)),
        eq2: E.eq(E.divide(fracExpr(3, 4), E.num(2)), fracExpr(3, 8)),
      }),
    },
    {
      kind: 'example',
      generator: 'frac.div.basic',
      level: 2,
      seed: 'summary',
      data: RECIPROCAL_EXAMPLE,
    },
    {
      kind: 'text',
      said: t.say('frac.mul-div.summary.size', {
        rel1: relation(t, E.mul(fracExpr(2, 3), fracExpr(3, 4)), 'lt', fracExpr(3, 4)),
        rel2: relation(t, E.divide(E.num(3), fracExpr(3, 4)), 'gt', E.num(3)),
      }),
    },
    {
      kind: 'words',
      items: [
        word(t, 'unit'),
        word(t, 'improper'),
        word(t, 'of'),
        word(t, 'rectangle'),
        word(t, 'cancel'),
        word(t, 'reciprocal'),
      ],
    },
  ],
})
