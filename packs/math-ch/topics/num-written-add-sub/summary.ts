/**
 * Theory to look at for num.written-add-sub (PLAN.md section 12): the layout,
 * the carry, subtraction by adding on, and checking by estimate and inverse.
 */
import { E } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { n } from '../num-round-estimate/shared.ts'
import { ADD_GENERATOR, addEstimate, type AddData } from './add.ts'
import { layoutScene } from './columns.ts'

const K = 'num.written-add-sub.summary'

/** Theory.md section 7, level 5: three addends, carries of 2. */
const ADD_486: AddData = { form: 'column', nums: [486, 379, 258] }

export const summary = defineSummary({
  topic: 'num.written-add-sub',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-add`) },
    {
      kind: 'rule',
      said: t.say(`${K}.add`),
      math: t.latex(E.eq(E.add(n(368), n(275)), n(643))),
    },
    {
      kind: 'picture',
      scene: layoutScene('+', [{ text: '368' }, { text: '275' }], [undefined, 1, 1], '643'),
      said: t.say(`${K}.add-picture`),
    },
    { kind: 'example', generator: ADD_GENERATOR, level: 4, seed: 'summary', data: ADD_486 },
    { kind: 'heading', said: t.say(`${K}.h-sub`) },
    {
      kind: 'rule',
      said: t.say(`${K}.sub`),
      math: t.latex(E.eq(E.sub(n(643), n(275)), n(368))),
    },
    {
      kind: 'picture',
      scene: layoutScene('−', [{ text: '643' }, { text: '275' }], [undefined, 1, 1], '368'),
      said: t.say(`${K}.sub-picture`),
    },
    { kind: 'text', said: t.say(`${K}.exchange`) },
    { kind: 'heading', said: t.say(`${K}.h-check`) },
    { kind: 'text', said: t.say(`${K}.estimate`, { est: addEstimate(t, [368, 275]) }) },
    {
      kind: 'text',
      said: t.say(`${K}.inverse`, { check: E.eq(E.add(n(368), n(275)), n(643)) }),
    },
    {
      kind: 'words',
      items: [
        { word: t.say(`${K}.word.align`), meaning: t.say(`${K}.meaning.align`) },
        { word: t.say(`${K}.word.carry`), meaning: t.say(`${K}.meaning.carry`) },
        { word: t.say(`${K}.word.add-on`), meaning: t.say(`${K}.meaning.add-on`) },
        { word: t.say(`${K}.word.estimate`), meaning: t.say(`${K}.meaning.estimate`) },
        { word: t.say(`${K}.word.inverse`), meaning: t.say(`${K}.meaning.inverse`) },
      ],
    },
  ],
})
