/**
 * Theory to look at for eq.quadratic-formula (PLAN.md section 12): normal form, the formula, the
 * discriminant and its three cases, midpoint and distance, and word problems.
 */
import { E } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { formulaSaid } from './formula.ts'
import { CLASSIC_EXAMPLE, MIDPOINT_SCENE } from './lessons.ts'
import { x, xSquared } from './quad.ts'

const K = 'eq.quadratic-formula.summary'

export const summary = defineSummary({
  topic: 'eq.quadratic-formula',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-formula`) },
    {
      kind: 'rule',
      said: t.say(`${K}.normal`),
      math: t.latex(E.eq(E.add(E.mul(E.v('a'), xSquared), E.mul(E.v('b'), x), E.v('c')), E.num(0))),
    },
    {
      kind: 'rule',
      said: t.say(`${K}.formula`),
      math: formulaSaid(t).text.slice(1, -1),
    },
    { kind: 'text', said: t.say(`${K}.steps`) },
    {
      kind: 'example',
      generator: 'eq.quad.formula.basic',
      level: 0,
      seed: 'summary',
      data: CLASSIC_EXAMPLE,
    },
    { kind: 'picture', scene: MIDPOINT_SCENE, said: t.say(`${K}.midpoint`) },
    { kind: 'heading', said: t.say(`${K}.h-discriminant`) },
    {
      kind: 'rule',
      said: t.say(`${K}.cases`),
      math: 'D > 0:\\ 2 \\qquad D = 0:\\ 1 \\qquad D < 0:\\ 0',
    },
    { kind: 'text', said: t.say(`${K}.param`) },
    { kind: 'heading', said: t.say(`${K}.h-word`) },
    { kind: 'text', said: t.say(`${K}.word`) },
    { kind: 'example', generator: 'eq.quad.word.basic', level: 1, seed: 'summary' },
    {
      kind: 'words',
      items: ['formula', 'discriminant', 'normal', 'square', 'double', 'check'].map((w) => ({
        word: t.say(`${K}.word.${w}`),
        meaning: t.say(`${K}.word.${w}.meaning`),
      })),
    },
  ],
})
