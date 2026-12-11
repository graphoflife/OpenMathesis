/**
 * Theory to look at for num.multiples-divisors (PLAN.md section 12): multiples
 * and divisors, the divisibility rules, primes, ggT and kgV, and the prime
 * factorisation.
 */
import { E } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { DIVISIBILITY_GENERATOR, type DivisibilityData } from './divisibility.ts'
import { factorEq, splitTree, treeScene } from './factors.ts'
import { divisorsOf, listSaid, primesBetween } from './helpers.ts'

const K = 'num.multiples-divisors.summary'

/** Section 5: 4'572 has the digit sum 18, divisible by 9. */
const SUM_4572: DivisibilityData = { form: 'yesno', n: 4572, d: 9 }

export const summary = defineSummary({
  topic: 'num.multiples-divisors',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-basics`) },
    {
      kind: 'rule',
      said: t.say(`${K}.basics`, { list: listSaid(t, divisorsOf(24)) }),
      math: t.latex(E.eq(E.num(24), E.mul(E.num(4), E.num(6)))),
    },
    { kind: 'heading', said: t.say(`${K}.h-rules`) },
    { kind: 'text', said: t.say(`${K}.rules`) },
    {
      kind: 'example',
      generator: DIVISIBILITY_GENERATOR,
      level: 2,
      seed: 'summary',
      data: SUM_4572,
    },
    { kind: 'heading', said: t.say(`${K}.h-primes`) },
    { kind: 'rule', said: t.say(`${K}.primes`) },
    {
      kind: 'picture',
      scene: {
        type: 'hundred-chart',
        start: 1,
        marks: primesBetween(2, 100).map((at) => ({ at, tone: 'a' as const })),
      },
      said: t.say(`${K}.sieve`),
    },
    { kind: 'heading', said: t.say(`${K}.h-common`) },
    { kind: 'rule', said: t.say(`${K}.common`) },
    { kind: 'heading', said: t.say(`${K}.h-factors`) },
    {
      kind: 'picture',
      scene: treeScene(t, splitTree(60)),
      said: t.say(`${K}.tree`, { eq: factorEq(60, true) }),
    },
    {
      kind: 'rule',
      said: t.say(`${K}.factors`, {
        fa: factorEq(60, true),
        fb: factorEq(84, true),
        g: E.eq(E.mul(E.pow(E.num(2), 2), E.num(3)), E.num(12)),
        l: E.eq(E.mul(E.pow(E.num(2), 2), E.num(3), E.num(5), E.num(7)), E.num(420)),
      }),
    },
    {
      kind: 'words',
      items: [
        { word: t.say(`${K}.word.multiple`), meaning: t.say(`${K}.meaning.multiple`) },
        { word: t.say(`${K}.word.divisor`), meaning: t.say(`${K}.meaning.divisor`) },
        { word: t.say(`${K}.word.digit-sum`), meaning: t.say(`${K}.meaning.digit-sum`) },
        { word: t.say(`${K}.word.prime`), meaning: t.say(`${K}.meaning.prime`) },
        { word: t.say(`${K}.word.coprime`), meaning: t.say(`${K}.meaning.coprime`) },
      ],
    },
  ],
})
