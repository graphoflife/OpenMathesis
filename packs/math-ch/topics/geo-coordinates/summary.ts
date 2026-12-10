/** Theory to look at for geo.coordinates (PLAN.md section 12). */
import { E } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { pt } from './common.ts'
import type { ShapesData } from './shapes.ts'
import { FOUR_QUADRANTS, WALK_CLIMB } from './lessons.ts'

const K = 'geo.coordinates.summary'

const word = (t: Toolkit, key: string) => ({
  word: t.say(`${K}.word.${key}`),
  meaning: t.say(`${K}.word.${key}.meaning`),
})

export const summary = defineSummary({
  topic: 'geo.coordinates',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-plane`) },
    { kind: 'text', said: t.say(`${K}.plane`) },
    {
      kind: 'rule',
      said: t.say(`${K}.order`),
      math: pt(t, [3, 5], 'P').text.replace(/\u202f/g, ' '),
    },
    { kind: 'picture', scene: WALK_CLIMB, said: t.say(`${K}.walk-picture`) },
    { kind: 'text', said: t.say(`${K}.axes`) },
    { kind: 'heading', said: t.say(`${K}.h-quadrants`) },
    { kind: 'text', said: t.say(`${K}.quadrants`) },
    { kind: 'picture', scene: FOUR_QUADRANTS, said: t.say(`${K}.quadrants-picture`) },
    { kind: 'heading', said: t.say(`${K}.h-shapes`) },
    {
      kind: 'rule',
      said: t.say(`${K}.length`),
      math: t.latex(E.eq(E.sub(E.num(4), E.num(-3)), E.num(7))),
    },
    { kind: 'rule', said: t.say(`${K}.fourth`) },
    {
      kind: 'example',
      generator: 'geo.coord.shapes.basic',
      level: 2,
      seed: 'summary',
      data: {
        form: 'corner',
        shape: 'parallelogram',
        corners: [
          [-4, -2],
          [1, -2],
          [3, 2],
        ],
        min: -6,
        max: 6,
      } satisfies ShapesData,
    },
    {
      kind: 'words',
      items: [
        word(t, 'system'),
        word(t, 'origin'),
        word(t, 'coordinates'),
        word(t, 'quadrant'),
        word(t, 'vertex'),
      ],
    },
  ],
})
