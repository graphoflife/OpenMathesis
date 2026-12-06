/**
 * Theory to look at for calc.integral (PLAN.md section 12): antiderivatives
 * and their rules, the fundamental theorem, signed areas and the area between
 * two curves, stock, mean value and volume of revolution, and the words of
 * section 9.
 */
import { defineSummary } from '@openmathesis/pack-sdk'
import { LINE_PARABOLA } from './area.ts'
import { X2_1_3 } from './definite.ts'
import { SIGNED_SCENE } from './lessons.ts'

const K = 'calc.integral.summary'

export const summary = defineSummary({
  topic: 'calc.integral',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-anti`) },
    {
      kind: 'rule',
      said: t.say(`${K}.anti`),
      math: '\\int x^{n} \\, \\mathrm{d}x = \\frac{x^{n+1}}{n+1} + C \\quad (n \\neq -1)',
    },
    {
      kind: 'rule',
      said: t.say(`${K}.functions`),
      math: '\\int \\sin x \\, \\mathrm{d}x = -\\cos x + C, \\quad \\int \\cos x \\, \\mathrm{d}x = \\sin x + C, \\quad \\int \\mathrm{e}^{x} \\, \\mathrm{d}x = \\mathrm{e}^{x} + C, \\quad \\int \\frac{1}{x} \\, \\mathrm{d}x = \\ln\\left|x\\right| + C',
    },
    {
      kind: 'rule',
      said: t.say(`${K}.inner`),
      math: '\\int f(ax + b) \\, \\mathrm{d}x = \\frac{1}{a} F(ax + b) + C',
    },
    { kind: 'heading', said: t.say(`${K}.h-definite`) },
    {
      kind: 'rule',
      said: t.say(`${K}.theorem`),
      math: '\\int_{a}^{b} f(x) \\, \\mathrm{d}x = \\left[ F(x) \\right]_{a}^{b} = F(b) - F(a)',
    },
    {
      kind: 'example',
      generator: 'calc.int.definite.basic',
      level: 1,
      seed: 'fixed',
      data: X2_1_3,
    },
    { kind: 'heading', said: t.say(`${K}.h-area`) },
    { kind: 'picture', scene: SIGNED_SCENE, said: t.say(`${K}.signed`) },
    {
      kind: 'rule',
      said: t.say(`${K}.between`),
      math: 'A = \\int_{a}^{b} \\left( f(x) - g(x) \\right) \\mathrm{d}x \\quad (f \\geq g)',
    },
    {
      kind: 'example',
      generator: 'calc.int.area.basic',
      level: 3,
      seed: 'fixed',
      data: LINE_PARABOLA,
    },
    { kind: 'heading', said: t.say(`${K}.h-apply`) },
    {
      kind: 'rule',
      said: t.say(`${K}.apply`),
      math: '\\bar{m} = \\frac{1}{b - a} \\int_{a}^{b} f(x) \\, \\mathrm{d}x, \\qquad V = \\pi \\int_{a}^{b} f(x)^{2} \\, \\mathrm{d}x',
    },
    {
      kind: 'words',
      items: [
        'antiderivative',
        'indefinite',
        'definite',
        'limits',
        'theorem',
        'rate',
        'mean',
        'solid',
      ].map((w) => ({
        word: t.say(`${K}.word.${w}`),
        meaning: t.say(`${K}.word.${w}.meaning`),
      })),
    },
  ],
})
