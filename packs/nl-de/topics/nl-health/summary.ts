/** Theory to look at for nl.health (PLAN.md section 12): words with article, being ill, pain, the doctor. */
import { defineSummary, inLanguage } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.health.summary'

/** Words of section 9 with their German meaning. */
const WORDS = [
  'Beterschap!',
  'Gezondheid!',
  'ziek, gezond',
  'pijn doen',
  'een afspraak maken',
  'nodig hebben',
]
const MEANINGS = ['beterschap', 'gezondheid', 'ziek', 'pijn', 'afspraak', 'nodig']

export const summary = defineSummary({
  topic: 'nl.health',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-words`) },
    { kind: 'text', said: t.say(`${K}.words`) },
    { kind: 'rule', said: t.say(`${K}.rule-article`) },
    { kind: 'example', generator: 'nl.health.words.translate', level: 1, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-ill`) },
    { kind: 'text', said: t.say(`${K}.ill`) },
    { kind: 'rule', said: t.say(`${K}.rule-pain`) },
    { kind: 'example', generator: 'nl.health.phrases.build', level: 0, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-visit`) },
    { kind: 'text', said: t.say(`${K}.visit`) },
    { kind: 'rule', said: t.say(`${K}.rule-perfect`) },
    {
      kind: 'words',
      items: WORDS.map((w, i) => ({
        word: { text: inLanguage(NL, w), spoken: inLanguage(NL, w) },
        meaning: t.say(`${K}.w-${MEANINGS[i]!}`),
      })),
    },
  ],
})
