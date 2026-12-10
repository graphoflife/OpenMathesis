/** Theory to look at for nl.body (PLAN.md section 12): nouns with article, colours bare. */
import { defineSummary, inLanguage } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.body.summary'

/** Words of section 9 with their German meaning. */
const WORDS = [
  ['het lichaam', 'lichaam'],
  ['het hoofd', 'hoofd'],
  ['de kleren', 'kleren'],
  ['de kleur', 'kleur'],
  ['Mijn hand doet pijn.', 'pijn'],
] as const

export const summary = defineSummary({
  topic: 'nl.body',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-body`) },
    { kind: 'text', said: t.say(`${K}.body`) },
    { kind: 'text', said: t.say(`${K}.shifts`) },
    { kind: 'rule', said: t.say(`${K}.rule-het`) },
    { kind: 'text', said: t.say(`${K}.traps`) },
    { kind: 'example', generator: 'nl.body.words.translate', level: 2, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-colours`) },
    { kind: 'rule', said: t.say(`${K}.rule-colour`) },
    { kind: 'text', said: t.say(`${K}.colour-note`) },
    { kind: 'example', generator: 'nl.body.words.translate', level: 1, seed: 'summary' },
    {
      kind: 'words',
      items: WORDS.map(([word, key]) => ({
        word: { text: inLanguage(NL, word), spoken: inLanguage(NL, word) },
        meaning: t.say(`${K}.w-${key}`),
      })),
    },
  ],
})
