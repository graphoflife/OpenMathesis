/**
 * Theory to look at for fn.quadratic (PLAN.md section 12): the three forms and
 * what a does, the vertex (way A and u = −b/(2a)), the zeros and their number,
 * which form answers which question, and the words of section 9.
 */
import { defineSummary } from '@openmathesis/pack-sdk'
import { FORMS_EXAMPLE, SHIFT_SCENE } from './lessons.ts'

const K = 'fn.quadratic.summary'

export const summary = defineSummary({
  topic: 'fn.quadratic',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-forms`) },
    {
      kind: 'rule',
      said: t.say(`${K}.forms`),
      math: 'f(x) = ax^2 + bx + c \\qquad f(x) = a(x - u)^2 + v \\qquad f(x) = a(x - x_1)(x - x_2)',
    },
    { kind: 'text', said: t.say(`${K}.a`) },
    { kind: 'picture', scene: SHIFT_SCENE, said: t.say(`${K}.shift`) },
    { kind: 'heading', said: t.say(`${K}.h-vertex`) },
    {
      kind: 'rule',
      said: t.say(`${K}.vertex`),
      math: 'u = -\\frac{b}{2a}, \\qquad v = f(u)',
    },
    { kind: 'example', generator: 'fn.quad.vertex.basic', level: 2, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-zeros`) },
    {
      kind: 'rule',
      said: t.say(`${K}.zeros`),
      math: 'a(x - u)^2 + v = 0 \\quad\\Rightarrow\\quad x = u \\pm \\sqrt{-\\frac{v}{a}}',
    },
    { kind: 'example', generator: 'fn.quad.zeros.basic', level: 1, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-which`) },
    { kind: 'text', said: t.say(`${K}.which`) },
    {
      kind: 'example',
      generator: 'fn.quad.forms.basic',
      level: 2,
      seed: 'summary',
      data: FORMS_EXAMPLE,
    },
    {
      kind: 'words',
      items: ['parabola', 'vertex', 'axis', 'zero', 'normal', 'vertex-form', 'factored'].map(
        (w) => ({
          word: t.say(`${K}.word.${w}`),
          meaning: t.say(`${K}.word.${w}.meaning`),
        }),
      ),
    },
  ],
})
