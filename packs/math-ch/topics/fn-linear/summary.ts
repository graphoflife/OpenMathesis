/**
 * Theory to look at for fn.linear (PLAN.md section 12): function and its four forms, the table,
 * reading the graph, slope and intercept, the equation of a line, in teaching order.
 */
import { E, rat } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { LINE_PICTURE } from './lessons.ts'
import { lineEq, x, y } from './shared.ts'

const K = 'fn.linear.summary'
const sub = (name: string, i: number) => `${name}_${i}`

export const summary = defineSummary({
  topic: 'fn.linear',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-function`) },
    { kind: 'text', said: t.say(`${K}.function`) },
    {
      kind: 'rule',
      said: t.say(`${K}.linear`),
      math: t.latex(E.eq(y, E.add(E.mul(E.v('m'), x), E.v('q')))),
    },
    { kind: 'heading', said: t.say(`${K}.h-table`) },
    { kind: 'text', said: t.say(`${K}.table`) },
    { kind: 'example', generator: 'fn.table.basic', level: 2, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-graph`) },
    { kind: 'text', said: t.say(`${K}.graph`) },
    {
      kind: 'picture',
      scene: LINE_PICTURE,
      said: t.say(`${K}.picture`, { eq: lineEq(rat(2), rat(1)) }),
    },
    {
      kind: 'rule',
      said: t.say(`${K}.slope`),
      math: `m = \\frac{${sub('y', 2)} - ${sub('y', 1)}}{${sub('x', 2)} - ${sub('x', 1)}}`,
    },
    { kind: 'heading', said: t.say(`${K}.h-equation`) },
    {
      kind: 'rule',
      said: t.say(`${K}.equation`),
      math: `q = ${sub('y', 1)} - m \\cdot ${sub('x', 1)}`,
    },
    { kind: 'example', generator: 'fn.equation.basic', level: 3, seed: 'summary' },
    {
      kind: 'words',
      items: ['function', 'table', 'graph', 'slope', 'intercept', 'triangle', 'equation'].map(
        (w) => ({
          word: t.say(`${K}.word.${w}`),
          meaning: t.say(`${K}.word.${w}.meaning`),
        }),
      ),
    },
  ],
})
