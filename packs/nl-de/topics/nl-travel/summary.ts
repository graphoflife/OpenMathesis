/** Theory to look at for nl.travel (PLAN.md section 12): words with article, weather, station. */
import { defineSummary, inLanguage } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.travel.summary'

/** Words of section 9 with their German meaning. */
const WORDS = [
  'retour',
  'enkele reis',
  'vertrekken',
  'aankomen',
  'overstappen',
  'de vertraging',
  'het regent',
  'het waait',
]
const MEANINGS = [
  'retour',
  'enkele-reis',
  'vertrekken',
  'aankomen',
  'overstappen',
  'vertraging',
  'het-regent',
  'het-waait',
]

export const summary = defineSummary({
  topic: 'nl.travel',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-words`) },
    { kind: 'text', said: t.say(`${K}.words`) },
    { kind: 'rule', said: t.say(`${K}.rule-het`) },
    { kind: 'text', said: t.say(`${K}.traps`) },
    { kind: 'example', generator: 'nl.travel.words.translate', level: 3, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-weather`) },
    { kind: 'text', said: t.say(`${K}.weather`) },
    { kind: 'rule', said: t.say(`${K}.rule-graden`) },
    { kind: 'example', generator: 'nl.travel.phrases.build', level: 0, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-station`) },
    { kind: 'text', said: t.say(`${K}.station`) },
    { kind: 'example', generator: 'nl.travel.phrases.build', level: 2, seed: 'summary' },
    {
      kind: 'words',
      items: WORDS.map((w, i) => ({
        word: { text: inLanguage(NL, w), spoken: inLanguage(NL, w) },
        meaning: t.say(`${K}.w-${MEANINGS[i]!}`),
      })),
    },
  ],
})
