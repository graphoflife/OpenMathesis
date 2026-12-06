/**
 * Theory to look at for calc.curves (PLAN.md section 12): rising and falling
 * with f′, Hochpunkt and Tiefpunkt with f″ (and the sign change when f″ says
 * nothing), local and global, inflection points and Links-/Rechtskurve, the
 * recipe for optimisation, and the words of section 9.
 */
import { defineSummary } from '@openmathesis/pack-sdk'
import { HIGH_POINT } from './extrema.ts'
import { W_EXAMPLE } from './inflection.ts'
import { CURVE_SCENE } from './lessons.ts'
import { BOX_24 } from './optimize.ts'

const K = 'calc.curves.summary'

export const summary = defineSummary({
  topic: 'calc.curves',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-monotony`) },
    {
      kind: 'rule',
      said: t.say(`${K}.monotony`),
      math: `f'(x) > 0: \\nearrow, \\qquad f'(x) < 0: \\searrow, \\qquad f'(x_0) = 0: \\text{${t.msg(`${K}.tex.flat`)}}`,
    },
    { kind: 'picture', scene: CURVE_SCENE, said: t.say(`${K}.picture`) },
    { kind: 'heading', said: t.say(`${K}.h-extrema`) },
    {
      kind: 'rule',
      said: t.say(`${K}.extrema`),
      math: "f'(x_0) = 0, \\; f''(x_0) < 0: H, \\qquad f'(x_0) = 0, \\; f''(x_0) > 0: T",
    },
    { kind: 'text', said: t.say(`${K}.sign-change`) },
    {
      kind: 'example',
      generator: 'calc.curve.extrema.basic',
      level: 2,
      seed: 'fixed',
      data: HIGH_POINT,
    },
    { kind: 'text', said: t.say(`${K}.global`) },
    { kind: 'heading', said: t.say(`${K}.h-inflection`) },
    {
      kind: 'rule',
      said: t.say(`${K}.inflection`),
      math: `f''(x_0) = 0 \\text{ ${t.msg(`${K}.tex.and-change`)}}`,
    },
    {
      kind: 'example',
      generator: 'calc.curve.inflection.basic',
      level: 2,
      seed: 'fixed',
      data: W_EXAMPLE,
    },
    { kind: 'heading', said: t.say(`${K}.h-optimize`) },
    { kind: 'rule', said: t.say(`${K}.recipe`) },
    { kind: 'example', generator: 'calc.optimize.basic', level: 2, seed: 'fixed', data: BOX_24 },
    {
      kind: 'words',
      items: ['stationary', 'extremum', 'inflection', 'saddle', 'curve', 'constraint'].map((w) => ({
        word: t.say(`${K}.word.${w}`),
        meaning: t.say(`${K}.word.${w}.meaning`),
      })),
    },
  ],
})
