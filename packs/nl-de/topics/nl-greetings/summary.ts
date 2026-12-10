/** Theory to look at for nl.greetings (PLAN.md section 12, theory.md sections 1, 5 and 8). */
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.greetings.summary'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries(words).map(([k, w]) => [k, t.foreign(NL, w)]))

const WORDS: readonly (readonly [string, string])[] = [
  ['het lidwoord', 'article'],
  ['het woord', 'word'],
  ['de zin', 'sentence'],
]

export const summary = defineSummary({
  topic: 'nl.greetings',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-articles`) },
    {
      kind: 'rule',
      said: t.say(`${K}.articles`, dutch(t, { de: 'de', het: 'het', hetHuis: 'het huis' })),
    },
    {
      kind: 'text',
      said: t.say(`${K}.bridge`, dutch(t, { huis: 'huis', hond: 'hond', melk: 'melk' })),
    },
    {
      kind: 'example',
      generator: 'nl.greetings.words.translate',
      level: 2,
      seed: 'summary',
      data: { word: 'brood' },
    },
    { kind: 'heading', said: t.say(`${K}.h-phrases`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.phrases`,
        dutch(t, {
          name: 'Ik heet Anna.',
          bye: 'Tot ziens!',
          how: 'Hoe gaat het met je?',
          live: 'Ik woon in Utrecht.',
        }),
      ),
    },
    {
      kind: 'text',
      said: t.say(`${K}.order`, dutch(t, { inUtrecht: 'In Utrecht woon ik.' })),
    },
    {
      kind: 'example',
      generator: 'nl.greetings.sentences.build',
      level: 1,
      seed: 'summary',
      data: { sentence: 'name' },
    },
    { kind: 'heading', said: t.say(`${K}.h-words`) },
    {
      kind: 'words',
      items: WORDS.map(([word, key]) => ({
        word: t.foreign(NL, word),
        meaning: t.say(`${K}.w.${key}`),
      })),
    },
  ],
})
