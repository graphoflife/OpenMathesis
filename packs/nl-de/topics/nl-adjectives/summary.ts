/** Theory to look at for nl.adjectives (PLAN.md section 12): the ending -e, then comparison. */
import { defineSummary } from '@openmathesis/pack-sdk'

const K = 'nl.adjectives.summary'

export const summary = defineSummary({
  topic: 'nl.adjectives',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-ending`) },
    { kind: 'text', said: t.say(`${K}.ending`) },
    { kind: 'rule', said: t.say(`${K}.rule`) },
    { kind: 'text', said: t.say(`${K}.spelling`) },
    { kind: 'example', generator: 'nl.adjectives.ending.basic', level: 2, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-comparison`) },
    { kind: 'rule', said: t.say(`${K}.comparison`) },
    { kind: 'text', said: t.say(`${K}.superlative`) },
    { kind: 'example', generator: 'nl.adjectives.comparison.basic', level: 3, seed: 'summary' },
    {
      kind: 'words',
      items: ['adjective', 'comparative', 'superlative'].map((w) => ({
        word: t.say(`${K}.w.${w}`),
        meaning: t.say(`${K}.w.${w}.meaning`),
      })),
    },
  ],
})
