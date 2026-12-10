import { E } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { fracExpr } from '../../src/lib.ts'
import type { OfQuantityData } from './of-quantity.ts'

/** 3/4 of Fr. 20.– (theory.md section 8 B), the same example as the lesson. */
const THREE_QUARTERS_OF_20: OfQuantityData = {
  kind: 'bare',
  unit: 'chf',
  a: 3,
  b: 4,
  whole: 20,
  person: null,
}

const word = (t: Toolkit, key: string) => ({
  word: t.say(`frac.basics.word.${key}`),
  meaning: t.say(`frac.basics.word.${key}.meaning`),
})

export const summary = defineSummary({
  topic: 'frac.basics',
  blocks: (t) => [
    { kind: 'heading', said: t.say('frac.basics.summary.parts') },
    {
      kind: 'rule',
      said: t.say('frac.basics.summary.parts-rule'),
      math: t.latex(fracExpr(3, 4)),
    },
    {
      kind: 'picture',
      scene: { type: 'fraction-shape', shape: 'circle', parts: 4, shaded: [0, 1, 2] },
      said: t.say('frac.basics.summary.parts-picture', { f: fracExpr(3, 4) }),
    },
    {
      kind: 'text',
      said: t.say('frac.basics.summary.equal', { eq: E.eq(fracExpr(1, 2), fracExpr(2, 4)) }),
    },
    { kind: 'heading', said: t.say('frac.basics.summary.amount') },
    {
      kind: 'rule',
      said: t.say('frac.basics.summary.amount-rule'),
      math: `${t.latex(fracExpr(3, 4))} \\text{ ${t.msg('frac.basics.summary.of')} } 20 = ${t.latex(
        E.eq(E.mul(E.num(3), E.group(E.divide(E.num(20), E.num(4)))), E.num(15)),
      )}`,
    },
    {
      kind: 'example',
      generator: 'frac.of-quantity.basic',
      level: 1,
      seed: 'summary',
      data: THREE_QUARTERS_OF_20,
    },
    { kind: 'heading', said: t.say('frac.basics.summary.line') },
    {
      kind: 'picture',
      scene: {
        type: 'number-line',
        min: 0,
        max: 2,
        tick: 1,
        labelEvery: 1,
        fractions: { den: 4 },
        marks: [{ at: 0.75, tone: 'a' }],
        jumps: [
          { from: 0, to: 0.25 },
          { from: 0.25, to: 0.5 },
          { from: 0.5, to: 0.75 },
        ],
      },
      said: t.say('frac.basics.summary.line-picture', { u: fracExpr(1, 4), f: fracExpr(3, 4) }),
    },
    { kind: 'heading', said: t.say('frac.basics.summary.mixed') },
    {
      kind: 'rule',
      said: t.say('frac.basics.summary.mixed-rule'),
      math: t.latex(E.eq(fracExpr(13, 5), E.mixed(2, 3, 5))),
    },
    {
      kind: 'words',
      items: [
        word(t, 'fraction'),
        word(t, 'numerator'),
        word(t, 'denominator'),
        word(t, 'unit-fraction'),
        word(t, 'whole'),
        word(t, 'number-line'),
        word(t, 'improper'),
        word(t, 'mixed'),
      ],
    },
  ],
})
