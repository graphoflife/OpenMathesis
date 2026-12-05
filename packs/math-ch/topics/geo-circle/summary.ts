/** Theory to look at for geo.circle (PLAN.md section 12): radius and diameter, circumference, area. */
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { circleFigure, squaresFigure } from './figures.ts'
import { PI, type AreaData, type CircumferenceData } from './generators.ts'

const K = 'geo.circle.summary'

const word = (t: Toolkit, key: string) => ({
  word: t.say(`geo.circle.word.${key}`),
  meaning: t.say(`geo.circle.word.${key}.meaning`),
})

export const summary = defineSummary({
  topic: 'geo.circle',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-parts`) },
    {
      kind: 'picture',
      scene: circleFigure('diameter', 'd'),
      said: t.say(`${K}.parts`),
    },
    { kind: 'heading', said: t.say(`${K}.h-circumference`) },
    { kind: 'rule', said: t.say(`${K}.c-rule`, { pi: PI }), math: t.msg(`${K}.c-math`) },
    { kind: 'text', said: t.say(`${K}.c-back`) },
    {
      kind: 'example',
      generator: 'geo.circle.circumference.basic',
      level: 1,
      seed: 'summary',
      data: { form: 'from-r', context: 'circle', d: 10, unit: 'cm' } satisfies CircumferenceData,
    },
    { kind: 'heading', said: t.say(`${K}.h-area`) },
    { kind: 'rule', said: t.say(`${K}.a-rule`), math: t.msg(`${K}.a-math`) },
    { kind: 'picture', scene: squaresFigure('r'), said: t.say(`${K}.a-picture`) },
    {
      kind: 'example',
      generator: 'geo.circle.area.basic',
      level: 1,
      seed: 'summary',
      data: { form: 'from-d', context: 'circle', r: 6, given: 'd', unit: 'cm' } satisfies AreaData,
    },
    { kind: 'text', said: t.say(`${K}.parts-of-circle`) },
    { kind: 'text', said: t.say(`${K}.check`) },
    {
      kind: 'words',
      items: [
        word(t, 'centre'),
        word(t, 'radius'),
        word(t, 'diameter'),
        word(t, 'circumference'),
        word(t, 'pi'),
        word(t, 'semicircle'),
        word(t, 'ring'),
      ],
    },
  ],
})
