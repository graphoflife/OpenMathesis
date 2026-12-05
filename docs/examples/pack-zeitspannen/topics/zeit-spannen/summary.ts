/** Theory to look at for zeit.spannen (PLAN.md section 12). */
import { defineSummary } from '@openmathesis/pack-sdk'

const K = 'zeit.spannen.summary'

export const summary = defineSummary({
  topic: 'zeit.spannen',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-main`) },
    { kind: 'rule', said: t.say(`${K}.rule`) },
    { kind: 'text', said: t.say(`${K}.convert`) },
    { kind: 'example', generator: 'zeit.hmin.basic', level: 1, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-span`) },
    { kind: 'text', said: t.say(`${K}.span`) },
    {
      kind: 'example',
      generator: 'zeit.spanne.basic',
      level: 2,
      seed: 'summary',
      data: { start: 13 * 60 + 40, end: 15 * 60 + 15 },
    },
    { kind: 'text', said: t.say(`${K}.check`) },
  ],
})
