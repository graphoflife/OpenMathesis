/**
 * Theory to look at for fn.trig (PLAN.md section 12): radians and the arc length, sine and cosine
 * as functions with the general form a·sin(b(x − c)) + d, the mirror rule for equations and the
 * number of solutions, and the words of section 9.
 */
import { defineSummary } from '@openmathesis/pack-sdk'
import { ARC_SCENE, MIRROR_EXAMPLE, WHEEL_EXAMPLE } from './lessons.ts'

const K = 'fn.trig.summary'

export const summary = defineSummary({
  topic: 'fn.trig',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-radian`) },
    {
      kind: 'rule',
      said: t.say(`${K}.radian`),
      math: '180^\\circ = \\pi, \\qquad \\alpha_{\\text{rad}} = \\alpha^\\circ \\cdot \\frac{\\pi}{180^\\circ}, \\qquad b = r \\cdot \\alpha_{\\text{rad}}',
    },
    { kind: 'picture', scene: ARC_SCENE, said: t.say(`${K}.circle`) },
    { kind: 'heading', said: t.say(`${K}.h-graph`) },
    { kind: 'text', said: t.say(`${K}.graph`) },
    {
      kind: 'rule',
      said: t.say(`${K}.general`),
      math: 'f(x) = a \\sin\\left(b(x - c)\\right) + d, \\qquad p = \\frac{2\\pi}{b}',
    },
    {
      kind: 'example',
      generator: 'fn.trig.graph.basic',
      level: 4,
      seed: 'summary',
      data: WHEEL_EXAMPLE,
    },
    { kind: 'text', said: t.say(`${K}.read`) },
    { kind: 'heading', said: t.say(`${K}.h-equation`) },
    {
      kind: 'rule',
      said: t.say(`${K}.equation`),
      math: '\\sin x = c:\\ x_2 = \\pi - x_0, \\qquad \\cos x = c:\\ x_2 = 2\\pi - x_0, \\qquad \\tan x = c:\\ x_2 = x_0 + \\pi',
    },
    {
      kind: 'example',
      generator: 'fn.trig.equation.basic',
      level: 1,
      seed: 'summary',
      data: MIRROR_EXAMPLE,
    },
    { kind: 'text', said: t.say(`${K}.count`) },
    {
      kind: 'words',
      items: ['radian', 'amplitude', 'period', 'phase', 'midline', 'solution-set'].map((w) => ({
        word: t.say(`${K}.word.${w}`),
        meaning: t.say(`${K}.word.${w}.meaning`),
      })),
    },
  ],
})
