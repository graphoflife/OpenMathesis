/** Theory to look at for nl.society (PLAN.md section 12): words with article, false friends, opinions. */
import { defineSummary, inLanguage } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.society.summary'

/** Words of section 9 with the key of their German meaning. */
const WORDS: readonly (readonly [string, string])[] = [
  ['de regering', 'regering'],
  ['de belasting', 'belasting'],
  ['de huur', 'huur'],
  ['de mening', 'mening'],
  ['omdat, want', 'omdat'],
  ['hoewel', 'hoewel'],
  ['stemmen', 'stemmen'],
]

export const summary = defineSummary({
  topic: 'nl.society',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-words`) },
    { kind: 'text', said: t.say(`${K}.words`) },
    { kind: 'rule', said: t.say(`${K}.rule-endings`) },
    { kind: 'text', said: t.say(`${K}.traps`) },
    { kind: 'example', generator: 'nl.society.words.translate', level: 3, seed: 'summary' },
    { kind: 'example', generator: 'nl.society.words.meaning', level: 0, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-opinion`) },
    { kind: 'text', said: t.say(`${K}.opinion`) },
    { kind: 'rule', said: t.say(`${K}.rule-order`) },
    { kind: 'example', generator: 'nl.society.phrases.build', level: 1, seed: 'summary' },
    {
      kind: 'words',
      items: WORDS.map(([w, key]) => ({
        word: { text: inLanguage(NL, w), spoken: inLanguage(NL, w) },
        meaning: t.say(`${K}.w-${key}`),
      })),
    },
  ],
})
