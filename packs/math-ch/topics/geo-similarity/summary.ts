/** Theory to look at for geo.similarity (PLAN.md section 12). */
import { E } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { fracExpr } from '../../src/lib.ts'
import { copiesScene, type EnlargeData } from './enlarge.ts'
import { MIRRORED_TRIANGLES, enlargeTable, photoScene } from './lessons.ts'

const K = 'geo.similarity.summary'

const word = (t: Toolkit, key: string) => ({
  word: t.say(`geo.similarity.word.${key}`),
  meaning: t.say(`geo.similarity.word.${key}.meaning`),
})

export const summary = defineSummary({
  topic: 'geo.similarity',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-enlarge`) },
    { kind: 'rule', said: t.say(`${K}.enlarge-rule`), math: "a' = k \\cdot a" },
    { kind: 'picture', scene: enlargeTable(t), said: t.say(`${K}.enlarge-table`, { k: 2.5 }) },
    {
      kind: 'example',
      generator: 'geo.enlarge.basic',
      level: 2,
      seed: 'summary',
      data: { form: 'factor', from: 4, k: { n: 5, d: 2 } } satisfies EnlargeData,
    },
    { kind: 'picture', scene: photoScene(t), said: t.say(`${K}.photo`) },
    { kind: 'heading', said: t.say(`${K}.h-angles-areas`) },
    { kind: 'text', said: t.say(`${K}.angles`) },
    { kind: 'rule', said: t.say(`${K}.area-rule`), math: "A' = k^2 \\cdot A" },
    { kind: 'picture', scene: copiesScene(3), said: t.say(`${K}.area-picture`) },
    { kind: 'heading', said: t.say(`${K}.h-similar`) },
    {
      kind: 'rule',
      said: t.say(`${K}.similar-rule`, {
        eq: E.eq(fracExpr(4, 6), fracExpr(6, 9)),
      }),
      math: "a : b = a' : b'",
    },
    {
      kind: 'example',
      generator: 'geo.similar.basic',
      level: 3,
      seed: 'summary',
      data: MIRRORED_TRIANGLES,
    },
    {
      kind: 'words',
      items: [
        word(t, 'similar'),
        word(t, 'factor'),
        word(t, 'enlargement'),
        word(t, 'reduction'),
        word(t, 'corresponding'),
        word(t, 'ratio'),
      ],
    },
  ],
})
