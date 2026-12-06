/** Theory to look at for nl.false-friends (PLAN.md section 12). */
import { defineSummary } from '@openmathesis/pack-sdk'

const K = 'nl.false-friends.summary'
const WORDS = [
  'bellen',
  'durven',
  'raar',
  'eng',
  'slim',
  'tuin',
  'winkel',
  'kantoor',
  'tafel',
  'uur',
]

export const summary = defineSummary({
  topic: 'nl.false-friends',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-what`) },
    { kind: 'text', said: t.say(`${K}.what`) },
    { kind: 'rule', said: t.say(`${K}.strategy`) },
    { kind: 'example', generator: 'nl.false-friends.meaning.basic', level: 0, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-list`) },
    {
      kind: 'words',
      items: WORDS.map((w) => ({
        word: t.say(`${K}.w.${w}`),
        meaning: t.say(`${K}.w.${w}.meaning`),
      })),
    },
    { kind: 'text', said: t.say(`${K}.pairs`) },
    { kind: 'text', said: t.say(`${K}.true`) },
  ],
})
