/** Theory to look at for nl.food (PLAN.md section 12): words with article, spelling, ordering. */
import { defineSummary, inLanguage } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.food.summary'

/** Words of section 9 with their German meaning. */
const WORDS = ['graag', 'lekker', 'de rekening', 'pinnen', 'lusten', 'Smakelijk eten!']
const MEANINGS = ['graag', 'lekker', 'rekening', 'pinnen', 'lusten', 'smakelijk']

export const summary = defineSummary({
  topic: 'nl.food',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-words`) },
    { kind: 'text', said: t.say(`${K}.words`) },
    { kind: 'rule', said: t.say(`${K}.rule-het`) },
    { kind: 'text', said: t.say(`${K}.traps`) },
    { kind: 'example', generator: 'nl.food.words.translate', level: 3, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-spelling`) },
    { kind: 'text', said: t.say(`${K}.spelling`) },
    { kind: 'heading', said: t.say(`${K}.h-phrases`) },
    { kind: 'text', said: t.say(`${K}.phrases`) },
    { kind: 'rule', said: t.say(`${K}.rule-geen`) },
    { kind: 'example', generator: 'nl.food.phrases.build', level: 1, seed: 'summary' },
    {
      kind: 'words',
      items: WORDS.map((w, i) => ({
        word: { text: inLanguage(NL, w), spoken: inLanguage(NL, w) },
        meaning: t.say(`${K}.w-${MEANINGS[i]!}`),
      })),
    },
  ],
})
