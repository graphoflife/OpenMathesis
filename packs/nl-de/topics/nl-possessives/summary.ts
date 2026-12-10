/** Theory to look at for nl.possessives (PLAN.md section 12): possessive and object pronouns. */
import { defineSummary } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.possessives.summary'

export const summary = defineSummary({
  topic: 'nl.possessives',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-possessive`) },
    { kind: 'text', said: t.say(`${K}.possessive`) },
    { kind: 'text', said: t.say(`${K}.one`) },
    { kind: 'rule', said: t.say(`${K}.ons`) },
    { kind: 'text', said: t.say(`${K}.owner`) },
    {
      kind: 'example',
      generator: 'nl.possessives.possessive.basic',
      level: 3,
      seed: 'summary',
      data: { form: 'whose', owner: 'zij', noun: 'broer', frame: 'anna' },
    },
    { kind: 'heading', said: t.say(`${K}.h-object`) },
    { kind: 'text', said: t.say(`${K}.object`) },
    { kind: 'rule', said: t.say(`${K}.case`) },
    { kind: 'text', said: t.say(`${K}.stress`) },
    {
      kind: 'words',
      items: [
        {
          word: t.foreign(NL, 'het bezittelijk voornaamwoord'),
          meaning: t.say(`${K}.w.possessive`),
        },
        { word: t.foreign(NL, 'het voorwerp'), meaning: t.say(`${K}.w.object`) },
      ],
    },
  ],
})
