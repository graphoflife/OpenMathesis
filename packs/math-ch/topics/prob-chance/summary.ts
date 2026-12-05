/**
 * Theory to look at for prob.chance (PLAN.md section 12): words for chance,
 * counting outcomes, P = favourable : possible with the complement and two
 * dice, and the tree diagram.
 */
import { E } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { chanceScene, fracExpr, n, sumTable } from './helpers.ts'
import { LAPLACE_GENERATOR, type LaplaceData } from './laplace.ts'
import { TREE_GENERATOR, type TreeData } from './tree.ts'

const K = 'prob.chance.summary'

/** Section 1: 2 filled and 3 striped balls. */
const URN_2_3: LaplaceData = {
  form: 'device',
  device: 'urn',
  parts: [
    { tone: 'a', count: 2 },
    { tone: 'b', count: 3 },
  ],
  ask: 'a',
  not: false,
}

/** Section 1: one of each tone from 3 filled and 2 striped, without replacement. */
const TREE_MIXED: TreeData = { form: 'urn', ca: 3, cb: 2, replace: false, event: { kind: 'mixed' } }

export const summary = defineSummary({
  topic: 'prob.chance',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-words`) },
    { kind: 'text', said: t.say(`${K}.words`) },
    {
      kind: 'picture',
      scene: chanceScene('spinner', [
        { tone: 'a', count: 6 },
        { tone: 'b', count: 2 },
      ]),
      said: t.say(`${K}.spinner`),
    },
    { kind: 'heading', said: t.say(`${K}.h-count`) },
    {
      kind: 'rule',
      said: t.say(`${K}.count`),
      math: t.latex(E.eq(E.mul(n(3), n(4)), n(12))),
    },
    { kind: 'heading', said: t.say(`${K}.h-laplace`) },
    { kind: 'rule', said: t.say(`${K}.laplace`), math: t.latex(E.eq(E.v('P'), fracExpr(2, 5))) },
    { kind: 'example', generator: LAPLACE_GENERATOR, level: 1, seed: 'summary', data: URN_2_3 },
    {
      kind: 'rule',
      said: t.say(`${K}.complement`),
      math: t.latex(E.eq(E.sub(n(1), fracExpr(2, 5)), fracExpr(3, 5))),
    },
    {
      kind: 'picture',
      scene: sumTable((a, b) => a + b === 7),
      said: t.say(`${K}.dice`, { eq: E.eq(fracExpr(6, 36), fracExpr(1, 6)) }),
    },
    { kind: 'heading', said: t.say(`${K}.h-tree`) },
    { kind: 'rule', said: t.say(`${K}.tree`) },
    { kind: 'example', generator: TREE_GENERATOR, level: 3, seed: 'summary', data: TREE_MIXED },
    {
      kind: 'words',
      items: [
        { word: t.say(`${K}.word.experiment`), meaning: t.say(`${K}.meaning.experiment`) },
        { word: t.say(`${K}.word.outcome`), meaning: t.say(`${K}.meaning.outcome`) },
        { word: t.say(`${K}.word.event`), meaning: t.say(`${K}.meaning.event`) },
        { word: t.say(`${K}.word.probability`), meaning: t.say(`${K}.meaning.probability`) },
        { word: t.say(`${K}.word.complement`), meaning: t.say(`${K}.meaning.complement`) },
        { word: t.say(`${K}.word.replacement`), meaning: t.say(`${K}.meaning.replacement`) },
      ],
    },
  ],
})
