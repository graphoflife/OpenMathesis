/** Theory to look at for nl.feelings (PLAN.md section 12): feelings, character, frames, reasons. */
import { defineSummary, inLanguage } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.feelings.summary'

/** Words of section 9 with their German meaning. */
const WORDS = ['blij, verdrietig', 'boos, bang', 'aardig', 'brutaal', 'eng', 'omdat, want']
const MEANINGS = ['blij', 'boos', 'aardig', 'brutaal', 'eng', 'omdat']

export const summary = defineSummary({
  topic: 'nl.feelings',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-words`) },
    { kind: 'text', said: t.say(`${K}.words`) },
    { kind: 'rule', said: t.say(`${K}.rule-ending`) },
    { kind: 'example', generator: 'nl.feelings.words.translate', level: 2, seed: 'summary' },
    { kind: 'text', said: t.say(`${K}.false-friends`) },
    { kind: 'heading', said: t.say(`${K}.h-frames`) },
    { kind: 'text', said: t.say(`${K}.frames`) },
    { kind: 'rule', said: t.say(`${K}.rule-kalt`) },
    { kind: 'heading', said: t.say(`${K}.h-because`) },
    { kind: 'rule', said: t.say(`${K}.rule-omdat`) },
    { kind: 'example', generator: 'nl.feelings.phrases.build', level: 1, seed: 'summary' },
    {
      kind: 'words',
      items: WORDS.map((w, i) => ({
        word: { text: inLanguage(NL, w), spoken: inLanguage(NL, w) },
        meaning: t.say(`${K}.w-${MEANINGS[i]!}`),
      })),
    },
  ],
})
