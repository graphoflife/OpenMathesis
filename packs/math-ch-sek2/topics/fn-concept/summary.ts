/**
 * Theory to look at for fn.concept (PLAN.md section 12): function values, domain and range, the
 * inverse function, composition, in teaching order.
 */
import { E } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { MIRROR_PICTURE } from './lessons.ts'
import { call, callInverse, x } from './shared.ts'

const K = 'fn.concept.summary'

export const summary = defineSummary({
  topic: 'fn.concept',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-function`) },
    { kind: 'text', said: t.say(`${K}.function`) },
    { kind: 'rule', said: t.say(`${K}.brackets`), math: '(-3)^2 = 9 \\quad -3^2 = -9' },
    { kind: 'example', generator: 'fn.notation.basic', level: 1, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-domain`) },
    { kind: 'text', said: t.say(`${K}.domain`) },
    { kind: 'rule', said: t.say(`${K}.range`), math: '(x - h)^2 + k \\geq k' },
    { kind: 'heading', said: t.say(`${K}.h-inverse`) },
    {
      kind: 'rule',
      said: t.say(`${K}.inverse`),
      math: t.latex(E.eq(call('f', callInverse('f', x)), x)),
    },
    { kind: 'picture', scene: MIRROR_PICTURE, said: t.say(`${K}.mirror`) },
    { kind: 'heading', said: t.say(`${K}.h-compose`) },
    { kind: 'rule', said: t.say(`${K}.compose`), math: '(f \\circ g)(x) = f(g(x))' },
    { kind: 'example', generator: 'fn.compose.basic', level: 2, seed: 'summary' },
    {
      kind: 'words',
      items: ['domain', 'range', 'inverse', 'compose', 'inner-outer'].map((w) => ({
        word: t.say(`${K}.word.${w}`),
        meaning: t.say(`${K}.word.${w}.meaning`),
      })),
    },
  ],
})
