/**
 * Theory to look at for geo.angles (PLAN.md section 12): kinds of angles,
 * degrees on the clock, angles at lines and parallels, the triangle and the
 * polygon angle sums.
 */
import { defineSummary } from '@openmathesis/pack-sdk'
import { THREE_KINDS, parallelProof } from './lessons.ts'
import { parallelScene } from './lines.ts'
import { TRIANGLE_GENERATOR } from './triangle.ts'

const K = 'geo.angles.summary'

export const summary = defineSummary({
  topic: 'geo.angles',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-kinds`) },
    { kind: 'picture', scene: THREE_KINDS, said: t.say(`${K}.kinds`) },
    { kind: 'heading', said: t.say(`${K}.h-measure`) },
    { kind: 'rule', said: t.say(`${K}.measure`) },
    { kind: 'heading', said: t.say(`${K}.h-lines`) },
    { kind: 'rule', said: t.say(`${K}.lines`) },
    {
      kind: 'picture',
      scene: parallelScene(60, [
        { at: 'g', pos: 'ur', label: 'α' },
        { at: 'h', pos: 'ur', label: 'α' },
        { at: 'h', pos: 'll', label: 'α' },
        { at: 'h', pos: 'lr', label: 'β' },
      ]),
      said: t.say(`${K}.parallel`),
    },
    { kind: 'heading', said: t.say(`${K}.h-triangle`) },
    {
      kind: 'rule',
      said: t.say(`${K}.triangle`),
      math: '\\alpha + \\beta + \\gamma = 180^\\circ',
    },
    { kind: 'picture', scene: parallelProof(), said: t.say(`${K}.proof`) },
    { kind: 'example', generator: TRIANGLE_GENERATOR, level: 2, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-polygon`) },
    {
      kind: 'rule',
      said: t.say(`${K}.polygon`),
      math: '(n - 2) \\cdot 180^\\circ',
    },
    {
      kind: 'words',
      items: [
        { word: t.say(`${K}.word.vertex`), meaning: t.say(`${K}.meaning.vertex`) },
        { word: t.say(`${K}.word.adjacent`), meaning: t.say(`${K}.meaning.adjacent`) },
        { word: t.say(`${K}.word.vertical`), meaning: t.say(`${K}.meaning.vertical`) },
        { word: t.say(`${K}.word.corresponding`), meaning: t.say(`${K}.meaning.corresponding`) },
        { word: t.say(`${K}.word.alternate`), meaning: t.say(`${K}.meaning.alternate`) },
        { word: t.say(`${K}.word.regular`), meaning: t.say(`${K}.meaning.regular`) },
      ],
    },
  ],
})
