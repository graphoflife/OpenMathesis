/** Theory to look at for nl.town (PLAN.md section 12): words with article, directions, shopping. */
import { defineSummary, inLanguage } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.town.summary'

/** Words of section 9 with their German meaning. */
const WORDS = ['rechtdoor', 'links, rechts', 'goedkoop', 'duur', 'open, dicht', 'lopen', 'pinnen']
const MEANINGS = ['rechtdoor', 'links', 'goedkoop', 'duur', 'dicht', 'lopen', 'pinnen']

export const summary = defineSummary({
  topic: 'nl.town',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-words`) },
    { kind: 'text', said: t.say(`${K}.words`) },
    { kind: 'rule', said: t.say(`${K}.rule-het`) },
    { kind: 'text', said: t.say(`${K}.traps`) },
    { kind: 'example', generator: 'nl.town.words.translate', level: 3, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-spelling`) },
    { kind: 'text', said: t.say(`${K}.spelling`) },
    { kind: 'heading', said: t.say(`${K}.h-way`) },
    { kind: 'text', said: t.say(`${K}.way`) },
    { kind: 'rule', said: t.say(`${K}.rule-imperative`) },
    { kind: 'heading', said: t.say(`${K}.h-shop`) },
    { kind: 'text', said: t.say(`${K}.shop`) },
    { kind: 'example', generator: 'nl.town.phrases.build', level: 1, seed: 'summary' },
    {
      kind: 'words',
      items: WORDS.map((w, i) => ({
        word: { text: inLanguage(NL, w), spoken: inLanguage(NL, w) },
        meaning: t.say(`${K}.w-${MEANINGS[i]!}`),
      })),
    },
  ],
})
