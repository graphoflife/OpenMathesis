/**
 * Theory to look at for num.mul-semi (PLAN.md section 12): multiplying with
 * tens and hundreds, one-digit times many digits, the Malkreuz, clever ways
 * and the estimate.
 */
import { E } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { MUL1_GENERATOR, type Mul1Data } from './one-digit.ts'
import { chain, crossScene, product, stripScene, times } from './shared.ts'

const K = 'num.mul-semi.summary'

const LINES_247: Mul1Data = { d: 6, n: 247, way: 'split', form: 'bare' }

export const summary = defineSummary({
  topic: 'num.mul-semi',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-place`) },
    {
      kind: 'rule',
      said: t.say(`${K}.place`),
      math: t.latex(product(30, 40)),
    },
    {
      kind: 'text',
      said: t.say(`${K}.hidden`, { eq: product(50, 40), fact: product(5, 4), s: 20 }),
    },
    { kind: 'heading', said: t.say(`${K}.h-one`) },
    {
      kind: 'rule',
      said: t.say(`${K}.split`),
      math: t.latex(E.eq(times(6, 247), E.add(times(6, 200), times(6, 40), times(6, 7)))),
    },
    {
      kind: 'picture',
      scene: stripScene(t, 6, [200, 40, 7], 3),
      said: t.say(`${K}.strip`, {
        sum: E.eq(E.add(E.num(1200), E.num(240), E.num(42)), E.num(1482)),
      }),
    },
    { kind: 'example', generator: MUL1_GENERATOR, level: 1, seed: 'summary', data: LINES_247 },
    { kind: 'heading', said: t.say(`${K}.h-two`) },
    {
      kind: 'picture',
      scene: crossScene(t, [20, 3], [40, 5], 4),
      said: t.say(`${K}.cross`, {
        sum: E.eq(E.add(E.num(800), E.num(100), E.num(120), E.num(15)), E.num(1035)),
      }),
    },
    {
      kind: 'rule',
      said: t.say(`${K}.four`, { wrong: E.add(times(20, 40), times(3, 5)) }),
      math: t.latex(
        E.eq(times(23, 45), E.add(times(20, 40), times(20, 5), times(3, 40), times(3, 5))),
      ),
    },
    {
      kind: 'text',
      said: t.say(`${K}.easier`, {
        near: chain(t, [times(19, 25), E.sub(times(20, 25), E.num(25)), E.num(475)]),
        halve: chain(t, [times(25, 16), times(50, 8), times(100, 4), E.num(400)]),
      }),
    },
    {
      kind: 'text',
      said: t.say(`${K}.estimate`, { task: times(23, 45), estimate: product(20, 50) }),
    },
    {
      kind: 'words',
      items: [
        {
          word: t.say(`${K}.word.partial`),
          meaning: t.say(`${K}.meaning.partial`, { eq: product(6, 40), task: times(6, 247) }),
        },
        { word: t.say(`${K}.word.cross`), meaning: t.say(`${K}.meaning.cross`) },
        {
          word: t.say(`${K}.word.helper`),
          meaning: t.say(`${K}.meaning.helper`, { task: times(6, 198), helper: times(6, 200) }),
        },
        { word: t.say(`${K}.word.estimate`), meaning: t.say(`${K}.meaning.estimate`) },
      ],
    },
  ],
})
