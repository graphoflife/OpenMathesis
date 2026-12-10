/** Theory to look at for nl.media (PLAN.md section 12): words with article and plural, separable verbs. */
import { defineSummary, inLanguage } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.media.summary'

/** Words of section 9 with the key of their German meaning. */
const WORDS: readonly (readonly [string, string])[] = [
  ['opladen', 'opladen'],
  ['aanzetten, uitzetten', 'aanzetten'],
  ['inloggen', 'inloggen'],
  ['sturen', 'sturen'],
  ['zoeken', 'zoeken'],
  ['(op)bellen', 'bellen'],
  ['het journaal', 'journaal'],
]

export const summary = defineSummary({
  topic: 'nl.media',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-words`) },
    { kind: 'text', said: t.say(`${K}.words`) },
    { kind: 'rule', said: t.say(`${K}.rule-het`) },
    { kind: 'text', said: t.say(`${K}.traps`) },
    { kind: 'example', generator: 'nl.media.words.translate', level: 3, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-plural`) },
    { kind: 'text', said: t.say(`${K}.plural`) },
    { kind: 'heading', said: t.say(`${K}.h-phrases`) },
    { kind: 'text', said: t.say(`${K}.phrases`) },
    { kind: 'rule', said: t.say(`${K}.rule-separable`) },
    { kind: 'example', generator: 'nl.media.phrases.build', level: 1, seed: 'summary' },
    {
      kind: 'words',
      items: WORDS.map(([w, key]) => ({
        word: { text: inLanguage(NL, w), spoken: inLanguage(NL, w) },
        meaning: t.say(`${K}.w-${key}`),
      })),
    },
  ],
})
