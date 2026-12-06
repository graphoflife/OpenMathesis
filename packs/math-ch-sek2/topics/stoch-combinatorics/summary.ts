/**
 * Theory to look at for stoch.combinatorics (PLAN.md section 12): the product rule, factorials and
 * ordered choices, the binomial coefficient with symmetry and Pascal's triangle, and the two
 * questions that pick the formula.
 */
import { defineSummary } from '@openmathesis/pack-sdk'
import { pascalScene } from './binomial.ts'
import { TEAM_EXAMPLE } from './lessons.ts'

const K = 'stoch.combinatorics.summary'

export const summary = defineSummary({
  topic: 'stoch.combinatorics',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-product`) },
    {
      kind: 'rule',
      said: t.say(`${K}.product`),
      math: 'n_1 \\cdot n_2 \\cdot \\ldots \\cdot n_k \\qquad n^k',
    },
    { kind: 'heading', said: t.say(`${K}.h-order`) },
    {
      kind: 'rule',
      said: t.say(`${K}.factorial`),
      math: 'n! = n \\cdot (n-1) \\cdot \\ldots \\cdot 2 \\cdot 1, \\qquad 0! = 1',
    },
    {
      kind: 'rule',
      said: t.say(`${K}.ordered`),
      math: 'n \\cdot (n-1) \\cdot \\ldots \\cdot (n-k+1) = \\frac{n!}{(n-k)!}',
    },
    { kind: 'heading', said: t.say(`${K}.h-binom`) },
    {
      kind: 'rule',
      said: t.say(`${K}.binom`),
      math: '\\binom{n}{k} = \\frac{n!}{k! \\cdot (n-k)!} = \\frac{n \\cdot (n-1) \\cdot \\ldots \\cdot (n-k+1)}{k!}',
    },
    {
      kind: 'example',
      generator: 'comb.binomial.basic',
      level: 1,
      seed: 'summary',
      data: TEAM_EXAMPLE,
    },
    {
      kind: 'rule',
      said: t.say(`${K}.properties`),
      math: '\\binom{n}{k} = \\binom{n}{n-k} \\qquad \\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}',
    },
    { kind: 'picture', scene: pascalScene(5), said: t.say(`${K}.pascal`) },
    { kind: 'heading', said: t.say(`${K}.h-steps`) },
    { kind: 'text', said: t.say(`${K}.models`) },
    { kind: 'text', said: t.say(`${K}.complement`) },
    {
      kind: 'words',
      items: [
        'product',
        'factorial',
        'permutation',
        'variation',
        'combination',
        'binomial',
        'repetition',
      ].map((w) => ({
        word: t.say(`${K}.word.${w}`),
        meaning: t.say(`${K}.word.${w}.meaning`),
      })),
    },
  ],
})
