/**
 * Theory to look at for seq.series (PLAN.md section 12): sequences, arithmetic and geometric
 * sequences, partial sums and the infinite geometric series, in teaching order.
 */
import { defineSummary } from '@openmathesis/pack-sdk'
import { ARITH_TABLE } from './lessons.ts'
import { say } from './shared.ts'

const K = 'seq.series.summary'

export const summary = defineSummary({
  topic: 'seq.series',
  blocks: (t) => [
    { kind: 'heading', said: say(t, `${K}.h-sequence`) },
    { kind: 'text', said: say(t, `${K}.sequence`) },
    { kind: 'heading', said: say(t, `${K}.h-arith`) },
    { kind: 'rule', said: say(t, `${K}.arith`), math: 'a_{n} = a_{1} + (n - 1) \\cdot d' },
    { kind: 'picture', scene: ARITH_TABLE, said: say(t, `${K}.fence`) },
    { kind: 'heading', said: say(t, `${K}.h-geom`) },
    { kind: 'rule', said: say(t, `${K}.geom`), math: 'a_{n} = a_{1} \\cdot q^{n - 1}' },
    { kind: 'example', generator: 'seq.geom.basic', level: 1, seed: 'summary' },
    { kind: 'heading', said: say(t, `${K}.h-sum`) },
    {
      kind: 'rule',
      said: say(t, `${K}.arith-sum`),
      math: 's_{n} = \\frac{n \\cdot (a_{1} + a_{n})}{2}',
    },
    {
      kind: 'rule',
      said: say(t, `${K}.geom-sum`),
      math: 's_{n} = a_{1} \\cdot \\frac{q^{n} - 1}{q - 1}',
    },
    { kind: 'heading', said: say(t, `${K}.h-infinite`) },
    { kind: 'rule', said: say(t, `${K}.infinite`), math: 's = \\frac{a_{1}}{1 - q}' },
    {
      kind: 'words',
      items: ['term', 'arith', 'geom', 'series', 'converge'].map((w) => ({
        word: say(t, `${K}.word.${w}`),
        meaning: say(t, `${K}.word.${w}.meaning`),
      })),
    },
  ],
})
