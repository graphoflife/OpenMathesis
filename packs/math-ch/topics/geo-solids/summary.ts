/**
 * Theory to look at for geo.solids (PLAN.md section 12): the solids and their names, cube buildings
 * and the Bauplan, faces, edges and vertices, cube nets and opposite faces.
 */
import { E } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { CUBES_GENERATOR, type CubesData } from './cubes.ts'
import { NETS_GENERATOR, type NetsData } from './nets.ts'

const K = 'geo.solids.summary'

const PLAN: CubesData = {
  form: 'plan',
  heights: [
    [2, 3],
    [1, 1],
  ],
}

/** A staircase net (2-2-2) with letters. */
const STAIRS: NetsData = {
  form: 'opposite',
  cells: [
    [0, 2],
    [1, 2],
    [1, 1],
    [2, 1],
    [2, 0],
    [3, 0],
  ],
  letters: ['A', 'B', 'C', 'D', 'E', 'F'],
  options: ['B', 'C', 'D', 'E'],
}

export const summary = defineSummary({
  topic: 'geo.solids',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-names`) },
    { kind: 'text', said: t.say(`${K}.names`) },
    { kind: 'picture', scene: { type: 'solid', kind: 'cuboid' }, said: t.say(`${K}.cuboid`) },
    { kind: 'heading', said: t.say(`${K}.h-cubes`) },
    {
      kind: 'rule',
      said: t.say(`${K}.cubes`),
      math: t.latex(E.eq(E.add(E.num(2), E.num(3), E.num(1), E.num(1)), E.num(7))),
    },
    { kind: 'example', generator: CUBES_GENERATOR, level: 2, seed: 'summary', data: PLAN },
    { kind: 'heading', said: t.say(`${K}.h-count`) },
    { kind: 'rule', said: t.say(`${K}.count`) },
    { kind: 'text', said: t.say(`${K}.edges`) },
    { kind: 'heading', said: t.say(`${K}.h-nets`) },
    { kind: 'rule', said: t.say(`${K}.nets`) },
    { kind: 'example', generator: NETS_GENERATOR, level: 2, seed: 'summary', data: STAIRS },
    {
      kind: 'words',
      items: (['face', 'edge', 'vertex', 'net', 'plan'] as const).map((w) => ({
        word: t.say(`${K}.word.${w}`),
        meaning: t.say(`${K}.meaning.${w}`),
      })),
    },
  ],
})
