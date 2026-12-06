/** Theory to look at for nl.sounds (PLAN.md section 12): letter groups, then vowel length. */
import { defineSummary } from '@openmathesis/pack-sdk'

const K = 'nl.sounds.summary'

export const summary = defineSummary({
  topic: 'nl.sounds',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-letters`) },
    { kind: 'text', said: t.say(`${K}.letters`) },
    { kind: 'rule', said: t.say(`${K}.same`) },
    { kind: 'text', said: t.say(`${K}.bridge`) },
    { kind: 'example', generator: 'nl.sounds.letters.spell', level: 1, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-length`) },
    { kind: 'rule', said: t.say(`${K}.closed`) },
    { kind: 'rule', said: t.say(`${K}.open`) },
    { kind: 'text', said: t.say(`${K}.consonant`) },
    { kind: 'example', generator: 'nl.sounds.length.spell', level: 2, seed: 'summary' },
    {
      kind: 'words',
      items: ['vowel', 'consonant', 'syllable', 'long'].map((w) => ({
        word: t.say(`${K}.w.${w}`),
        meaning: t.say(`${K}.w.${w}.meaning`),
      })),
    },
  ],
})
