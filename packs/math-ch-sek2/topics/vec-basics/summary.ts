/**
 * Theory to look at for vec.basics (PLAN.md section 12): vectors in coordinates, midpoint and
 * parallelogram, collinear; length and distance; the dot product and the angle; the cross product
 * and the area; the words of section 9.
 */
import { defineSummary } from '@openmathesis/pack-sdk'
import { PARALLELOGRAM_SCENE } from './lessons.ts'

const K = 'vec.basics.summary'

export const summary = defineSummary({
  topic: 'vec.basics',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-coords`) },
    {
      kind: 'rule',
      said: t.say(`${K}.coords`),
      math: '\\overrightarrow{AB} = B - A, \\qquad k\\vec{a} + \\vec{b} = \\begin{pmatrix} k a_1 + b_1 \\\\ k a_2 + b_2 \\\\ k a_3 + b_3 \\end{pmatrix}',
    },
    {
      kind: 'rule',
      said: t.say(`${K}.midpoint`),
      math: 'M = \\tfrac{1}{2}(A + B), \\qquad D = A + \\overrightarrow{BC}',
    },
    { kind: 'text', said: t.say(`${K}.collinear`) },
    { kind: 'heading', said: t.say(`${K}.h-length`) },
    {
      kind: 'rule',
      said: t.say(`${K}.length`),
      math: '|\\vec{a}| = \\sqrt{a_1^2 + a_2^2 + a_3^2}, \\qquad d(A, B) = |\\overrightarrow{AB}|',
    },
    { kind: 'example', generator: 'vec.length.basic', level: 2, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-dot`) },
    {
      kind: 'rule',
      said: t.say(`${K}.dot`),
      math: '\\vec{a} \\cdot \\vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3, \\qquad \\cos\\varphi = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| \\cdot |\\vec{b}|}',
    },
    { kind: 'example', generator: 'vec.dot.basic', level: 1, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-cross`) },
    {
      kind: 'rule',
      said: t.say(`${K}.cross`),
      math: '\\vec{a} \\times \\vec{b} = \\begin{pmatrix} a_2 b_3 - a_3 b_2 \\\\ a_3 b_1 - a_1 b_3 \\\\ a_1 b_2 - a_2 b_1 \\end{pmatrix}',
    },
    { kind: 'picture', scene: PARALLELOGRAM_SCENE, said: t.say(`${K}.parallelogram`) },
    {
      kind: 'words',
      items: [
        'vector',
        'position',
        'length',
        'unit',
        'collinear',
        'dot',
        'orthogonal',
        'cross',
        'normal',
      ].map((w) => ({
        word: t.say(`${K}.word.${w}`),
        meaning: t.say(`${K}.word.${w}.meaning`),
      })),
    },
  ],
})
