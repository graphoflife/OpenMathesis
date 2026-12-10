/** Theory to look at for nl.diminutives (PLAN.md section 12): the five endings, het, plural -s. */
import { defineSummary } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.diminutives.summary'

export const summary = defineSummary({
  topic: 'nl.diminutives',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-what`) },
    { kind: 'text', said: t.say(`${K}.what`) },
    { kind: 'rule', said: t.say(`${K}.het`) },
    { kind: 'heading', said: t.say(`${K}.h-shapes`) },
    { kind: 'rule', said: t.say(`${K}.etje`) },
    { kind: 'rule', said: t.say(`${K}.tje`) },
    { kind: 'rule', said: t.say(`${K}.pje`) },
    { kind: 'rule', said: t.say(`${K}.je`) },
    { kind: 'text', said: t.say(`${K}.kje`) },
    {
      kind: 'example',
      generator: 'nl.diminutives.form.basic',
      level: 4,
      seed: 'summary',
      data: { form: 'typed', word: 'man' },
    },
    {
      kind: 'words',
      items: [
        { word: t.foreign(NL, 'het verkleinwoord'), meaning: t.say(`${K}.w.dim`) },
        { word: t.foreign(NL, 'de uitgang'), meaning: t.say(`${K}.w.suffix`) },
        { word: t.foreign(NL, 'verdubbelen'), meaning: t.say(`${K}.w.double`) },
      ],
    },
  ],
})
