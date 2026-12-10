/** Theory to look at for nl.work (PLAN.md section 12): words with article, false friends, talking about work and free time. */
import { defineSummary, inLanguage } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.work.summary'

/** Words of section 9 with their German meaning. */
const WORDS = ['werken', 'spelen', 'lezen', 'gisteren', 'de vrije tijd', 'Fijn weekend!']
const MEANINGS = ['werken', 'spelen', 'lezen', 'gisteren', 'vrije-tijd', 'fijn-weekend']

export const summary = defineSummary({
  topic: 'nl.work',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-words`) },
    { kind: 'text', said: t.say(`${K}.words`) },
    { kind: 'rule', said: t.say(`${K}.rule-het`) },
    { kind: 'text', said: t.say(`${K}.traps`) },
    { kind: 'example', generator: 'nl.work.words.translate', level: 3, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-false-friends`) },
    { kind: 'text', said: t.say(`${K}.false-friends`) },
    { kind: 'heading', said: t.say(`${K}.h-phrases`) },
    { kind: 'text', said: t.say(`${K}.phrases`) },
    { kind: 'rule', said: t.say(`${K}.rule-perfect`) },
    { kind: 'example', generator: 'nl.work.phrases.build', level: 2, seed: 'summary' },
    {
      kind: 'words',
      items: WORDS.map((w, i) => ({
        word: { text: inLanguage(NL, w), spoken: inLanguage(NL, w) },
        meaning: t.say(`${K}.w-${MEANINGS[i]!}`),
      })),
    },
  ],
})
