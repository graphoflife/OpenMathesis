/** Theory to look at for nl.pronouns (PLAN.md section 12): pronouns, zijn, hebben. */
import { defineSummary } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.pronouns.summary'

export const summary = defineSummary({
  topic: 'nl.pronouns',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-pronouns`) },
    { kind: 'text', said: t.say(`${K}.pronouns`) },
    { kind: 'text', said: t.say(`${K}.pronouns.plural`) },
    { kind: 'text', said: t.say(`${K}.short`) },
    { kind: 'rule', said: t.say(`${K}.u`) },
    { kind: 'heading', said: t.say(`${K}.h-zijn`) },
    { kind: 'rule', said: t.say(`${K}.zijn`) },
    { kind: 'heading', said: t.say(`${K}.h-hebben`) },
    { kind: 'rule', said: t.say(`${K}.hebben`) },
    { kind: 'text', said: t.say(`${K}.question`) },
    {
      kind: 'example',
      generator: 'nl.pronouns.hebben.form',
      level: 2,
      seed: 'summary',
      data: { person: 'jij', part: 'tijd', question: true },
    },
    {
      kind: 'words',
      items: [
        { word: t.foreign(NL, 'het onderwerp'), meaning: t.say(`${K}.w.subject`) },
        { word: t.foreign(NL, 'zijn'), meaning: t.say(`${K}.w.zijn`) },
        { word: t.foreign(NL, 'hebben'), meaning: t.say(`${K}.w.hebben`) },
      ],
    },
  ],
})
