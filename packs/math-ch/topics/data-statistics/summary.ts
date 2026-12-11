/** Theory to look at for data.statistics (PLAN.md section 12). */
import { E } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import type { DataMeanData, DataMedianData } from './generators.ts'
import { TOWERS, TOWERS_EVEN } from './lessons.ts'

const K = 'data.statistics.summary'

const word = (t: Toolkit, key: string) => ({
  word: t.say(`data.statistics.word.${key}`),
  meaning: t.say(`data.statistics.word.${key}.meaning`),
})

export const summary = defineSummary({
  topic: 'data.statistics',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-mean`) },
    {
      kind: 'rule',
      said: t.say(`${K}.mean`),
      math: `${t.latex(E.eq(E.divide(E.group(E.add(E.num(4), E.num(7), E.num(7), E.num(10))), E.num(4)), E.divide(E.num(28), E.num(4))))} = 7`,
    },
    { kind: 'picture', scene: TOWERS, said: t.say(`${K}.towers`) },
    { kind: 'picture', scene: TOWERS_EVEN, said: t.say(`${K}.evened`) },
    {
      kind: 'example',
      generator: 'data.mean.basic',
      level: 2,
      seed: 'summary',
      data: { form: 'table', ctx: 'goals', dp: 0, values: [2, 0, 3, 0, 5] } satisfies DataMeanData,
    },
    {
      kind: 'rule',
      said: t.say(`${K}.missing`),
      math: t.latex(
        E.eq(E.sub(E.mul(E.num(3), E.num(6)), E.group(E.add(E.num(4), E.num(5)))), E.num(9)),
      ),
    },
    { kind: 'heading', said: t.say(`${K}.h-median`) },
    { kind: 'text', said: t.say(`${K}.median`) },
    {
      kind: 'example',
      generator: 'data.median.basic',
      level: 2,
      seed: 'summary',
      data: { form: 'median', ctx: 'points', values: [3, 20, 5, 8] } satisfies DataMedianData,
    },
    {
      kind: 'rule',
      said: t.say(`${K}.range`),
      math: t.latex(E.eq(E.sub(E.num(20), E.num(3)), E.num(17))),
    },
    { kind: 'text', said: t.say(`${K}.outlier`) },
    {
      kind: 'words',
      items: [
        word(t, 'mean'),
        word(t, 'median'),
        word(t, 'range'),
        word(t, 'outlier'),
        word(t, 'even-out'),
      ],
    },
  ],
})
