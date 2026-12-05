/**
 * Theory to look at for geo.symmetry (PLAN.md section 12): mirror axes and how many a shape has,
 * then reflecting points and figures on squared paper.
 */
import { defineSummary } from '@openmathesis/pack-sdk'
import { axesScene } from './shapes.ts'

const K = 'geo.symmetry.summary'

export const summary = defineSummary({
  topic: 'geo.symmetry',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-axis`) },
    { kind: 'text', said: t.say(`${K}.axis`) },
    { kind: 'picture', scene: axesScene('rectangle'), said: t.say(`${K}.rect`) },
    { kind: 'text', said: t.say(`${K}.halves`) },
    { kind: 'rule', said: t.say(`${K}.count`) },
    { kind: 'heading', said: t.say(`${K}.h-mirror`) },
    { kind: 'rule', said: t.say(`${K}.mirror`) },
    {
      kind: 'picture',
      scene: {
        type: 'figure',
        grid: { width: 12, height: 6 },
        items: [
          { kind: 'axis', from: [6, 0], to: [6, 6] },
          { kind: 'point', at: [3, 3], label: 'P', tone: 'a' },
          { kind: 'point', at: [9, 3], label: "P'", tone: 'b' },
          { kind: 'segment', from: [3, 3], to: [9, 3], dashed: true, tone: 'b' },
        ],
      },
      said: t.say(`${K}.point`),
    },
    { kind: 'text', said: t.say(`${K}.corners`) },
    {
      kind: 'example',
      generator: 'geo.symmetry.mirror.basic',
      level: 2,
      seed: 'summary',
    },
    { kind: 'text', said: t.say(`${K}.diagonal`) },
    {
      kind: 'words',
      items: [
        { word: t.say(`${K}.word.axis`), meaning: t.say(`${K}.meaning.axis`) },
        { word: t.say(`${K}.word.symmetric`), meaning: t.say(`${K}.meaning.symmetric`) },
        { word: t.say(`${K}.word.image`), meaning: t.say(`${K}.meaning.image`) },
        { word: t.say(`${K}.word.square`), meaning: t.say(`${K}.meaning.square`) },
      ],
    },
  ],
})
