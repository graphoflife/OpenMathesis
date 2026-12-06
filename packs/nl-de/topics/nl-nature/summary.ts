/** Theory to look at for nl.nature (PLAN.md section 12): words with article and plural, the passive. */
import { defineSummary, inLanguage } from '@openmathesis/pack-sdk'
import { NL } from '../../src/vocab.ts'

const K = 'nl.nature.summary'

/** Words of section 9 with the key of their German meaning. */
const WORDS: readonly (readonly [string, string])[] = [
  ['de natuur', 'natuur'],
  ['het milieu', 'milieu'],
  ['het meer, de zee', 'zee'],
  ['beschermen', 'beschermen'],
  ['vervuilen', 'vervuilen'],
  ['de dijk', 'dijk'],
  ['worden', 'worden'],
]

export const summary = defineSummary({
  topic: 'nl.nature',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-words`) },
    { kind: 'text', said: t.say(`${K}.words`) },
    { kind: 'rule', said: t.say(`${K}.rule-het`) },
    { kind: 'text', said: t.say(`${K}.traps`) },
    { kind: 'example', generator: 'nl.nature.words.translate', level: 3, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-plural`) },
    { kind: 'text', said: t.say(`${K}.plural`) },
    { kind: 'heading', said: t.say(`${K}.h-passive`) },
    { kind: 'text', said: t.say(`${K}.passive`) },
    { kind: 'rule', said: t.say(`${K}.rule-passive`) },
    { kind: 'example', generator: 'nl.nature.phrases.build', level: 1, seed: 'summary' },
    {
      kind: 'words',
      items: WORDS.map(([w, key]) => ({
        word: { text: inLanguage(NL, w), spoken: inLanguage(NL, w) },
        meaning: t.say(`${K}.w-${key}`),
      })),
    },
  ],
})
