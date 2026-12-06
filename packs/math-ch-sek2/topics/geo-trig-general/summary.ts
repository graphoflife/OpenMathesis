/** Theory to look at for geo.trig-general (PLAN.md section 12). */
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { AMBIGUOUS, AREA_HEIGHT, MIRROR, UNIT_CIRCLE } from './lessons.ts'

const K = 'geo.trig-general.summary'

const word = (t: Toolkit, key: string) => ({
  word: t.say(`geo.trig-general.word.${key}`),
  meaning: t.say(`geo.trig-general.word.${key}.meaning`),
})

export const summary = defineSummary({
  topic: 'geo.trig-general',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-circle`) },
    { kind: 'picture', scene: UNIT_CIRCLE, said: t.say(`${K}.circle`) },
    {
      kind: 'rule',
      said: t.say(`${K}.mirror`),
      math: '\\sin(180^\\circ - \\varphi) = \\sin\\varphi \\qquad \\cos(180^\\circ - \\varphi) = -\\cos\\varphi',
    },
    { kind: 'picture', scene: MIRROR, said: t.say(`${K}.signs`) },
    { kind: 'heading', said: t.say(`${K}.h-sine`) },
    {
      kind: 'rule',
      said: t.say(`${K}.sine`),
      math: '\\frac{a}{\\sin\\alpha} = \\frac{b}{\\sin\\beta} = \\frac{c}{\\sin\\gamma}',
    },
    { kind: 'picture', scene: AMBIGUOUS, said: t.say(`${K}.ambiguous`) },
    { kind: 'heading', said: t.say(`${K}.h-cosine`) },
    {
      kind: 'rule',
      said: t.say(`${K}.cosine`),
      math: 'c^2 = a^2 + b^2 - 2ab \\cdot \\cos\\gamma \\qquad \\cos\\gamma = \\frac{a^2 + b^2 - c^2}{2ab}',
    },
    { kind: 'text', said: t.say(`${K}.which`) },
    { kind: 'example', generator: 'trig.cosine-rule.basic', level: 0, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-area`) },
    {
      kind: 'picture',
      scene: AREA_HEIGHT,
      said: t.say(`${K}.area`),
    },
    {
      kind: 'rule',
      said: t.say(`${K}.area-rule`),
      math: 'A = \\tfrac{1}{2} \\cdot a \\cdot b \\cdot \\sin\\gamma',
    },
    {
      kind: 'words',
      items: [
        word(t, 'unit-circle'),
        word(t, 'quadrant'),
        word(t, 'sine-rule'),
        word(t, 'cosine-rule'),
        word(t, 'included'),
        word(t, 'ambiguous'),
      ],
    },
  ],
})
