/**
 * Theory to look at for fn.exp-log (PLAN.md section 12): the exponential
 * function and its factor, growth and decay, doubling time and half-life, the
 * logarithm function as the mirror image, shifted logs, and the words of
 * section 9.
 */
import { defineSummary } from '@openmathesis/pack-sdk'
import { SAVINGS } from './growth.ts'
import { CS_137, HALVING_80 } from './halflife.ts'
import { MIRROR_SCENE } from './lessons.ts'
import { SHIFTED_2 } from './loggraph.ts'

const K = 'fn.exp-log.summary'

export const summary = defineSummary({
  topic: 'fn.exp-log',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-exp`) },
    {
      kind: 'rule',
      said: t.say(`${K}.exp`),
      math: 'f(x) = a \\cdot b^{x}, \\qquad f(x+1) = b \\cdot f(x)',
    },
    {
      kind: 'rule',
      said: t.say(`${K}.factor`),
      math: 'b = 1 + \\frac{p}{100}, \\qquad b = 1 - \\frac{p}{100}',
    },
    { kind: 'example', generator: 'fn.exp.growth.basic', level: 1, seed: 'fixed', data: SAVINGS },
    { kind: 'heading', said: t.say(`${K}.h-half`) },
    {
      kind: 'rule',
      said: t.say(`${K}.half`),
      math: 'T_d = \\frac{\\ln 2}{\\ln b}, \\qquad T_{1/2} = \\frac{\\ln \\tfrac{1}{2}}{\\ln b}',
    },
    {
      kind: 'rule',
      said: t.say(`${K}.half-formula`),
      math: 'f(t) = a \\cdot \\left(\\tfrac{1}{2}\\right)^{t/T_{1/2}}, \\qquad f(t) = a \\cdot 2^{t/T_d}',
    },
    {
      kind: 'example',
      generator: 'fn.exp.halflife.basic',
      level: 0,
      seed: 'fixed',
      data: HALVING_80,
    },
    { kind: 'example', generator: 'fn.exp.halflife.basic', level: 4, seed: 'fixed', data: CS_137 },
    { kind: 'heading', said: t.say(`${K}.h-log`) },
    { kind: 'picture', scene: MIRROR_SCENE, said: t.say(`${K}.mirror`) },
    {
      kind: 'rule',
      said: t.say(`${K}.shifted`),
      math: 'y = \\log_b(x - h) + k: \\qquad x > h, \\qquad x = h',
    },
    { kind: 'example', generator: 'fn.log.graph.basic', level: 2, seed: 'fixed', data: SHIFTED_2 },
    {
      kind: 'words',
      items: ['exp', 'factor', 'decay', 'doubling', 'half-life', 'log', 'asymptote', 'inverse'].map(
        (w) => ({
          word: t.say(`${K}.word.${w}`),
          meaning: t.say(`${K}.word.${w}.meaning`),
        }),
      ),
    },
  ],
})
