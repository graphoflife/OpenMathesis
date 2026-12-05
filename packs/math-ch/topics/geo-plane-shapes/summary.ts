/** Theory to look at for geo.plane-shapes (PLAN.md section 12): naming, counting, quadrilaterals. */
import { defineSummary, type FigureScene } from '@openmathesis/pack-sdk'
import { NON_CONVEX, outlineScene, PENTAGONS } from './count.ts'
import { PROTOTYPE, VARIANTS } from './name.ts'
import { marked, SHAPES } from './properties.ts'
import { fourShapes, item, moved, shift } from './shapes.ts'

const K = 'geo.plane-shapes.summary'

const prototypes: FigureScene = {
  ...fourShapes(
    [PROTOTYPE.triangle, PROTOTYPE.square, PROTOTYPE.rectangle, PROTOTYPE.circle],
    4,
    2,
  ),
  conceal: false,
}

const turned: FigureScene = {
  type: 'figure',
  items: [
    item(PROTOTYPE.square),
    item(moved(VARIANTS.square[0]![0], 6, 0)),
    item(moved(PROTOTYPE.triangle, 12, 0)),
    item(moved(VARIANTS.triangle[0]![0], 18, 0)),
  ],
}

export const summary = defineSummary({
  topic: 'geo.plane-shapes',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-name`) },
    { kind: 'picture', scene: prototypes, said: t.say(`${K}.shapes`) },
    { kind: 'picture', scene: turned, said: t.say(`${K}.turn`) },
    { kind: 'heading', said: t.say(`${K}.h-count`) },
    {
      kind: 'picture',
      scene: outlineScene(shift(PENTAGONS[0]!, 2, 0), true),
      said: t.say(`${K}.count`),
    },
    {
      kind: 'picture',
      scene: outlineScene(shift(NON_CONVEX[0]!, 1, 0), true),
      said: t.say(`${K}.inner`),
    },
    { kind: 'heading', said: t.say(`${K}.h-quads`) },
    {
      kind: 'picture',
      scene: marked(shift(SHAPES.rectangle[0]!, 2, 2)),
      said: t.say(`${K}.rectangle`),
    },
    {
      kind: 'picture',
      scene: marked(shift(SHAPES.parallelogram[1]!, 2, 2), true),
      said: t.say(`${K}.parallel`),
    },
    { kind: 'rule', said: t.say(`${K}.order`) },
    { kind: 'example', generator: 'geo.shapes.properties.basic', level: 3, seed: 'summary' },
    { kind: 'text', said: t.say(`${K}.nesting`) },
    {
      kind: 'words',
      items: (['corner', 'side', 'right', 'parallel', 'rhombus', 'trapezoid'] as const).map(
        (w) => ({ word: t.say(`${K}.word.${w}`), meaning: t.say(`${K}.meaning.${w}`) }),
      ),
    },
  ],
})
