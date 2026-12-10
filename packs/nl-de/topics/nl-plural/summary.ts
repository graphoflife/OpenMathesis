/** Theory to look at for nl.plural (PLAN.md section 12): -en and its spelling, -s, special plurals. */
import { defineSummary } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.plural.summary'

export const summary = defineSummary({
  topic: 'nl.plural',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-two`) },
    { kind: 'text', said: t.say(`${K}.two`) },
    { kind: 'heading', said: t.say(`${K}.h-en`) },
    { kind: 'rule', said: t.say(`${K}.short`) },
    { kind: 'rule', said: t.say(`${K}.long`) },
    { kind: 'text', said: t.say(`${K}.zv`) },
    {
      kind: 'example',
      generator: 'nl.plural.en.form',
      level: 1,
      seed: 'summary',
      data: { word: 'kat' },
    },
    { kind: 'heading', said: t.say(`${K}.h-s`) },
    { kind: 'rule', said: t.say(`${K}.s`) },
    { kind: 'rule', said: t.say(`${K}.apo`) },
    { kind: 'heading', said: t.say(`${K}.h-irregular`) },
    { kind: 'text', said: t.say(`${K}.irregular`) },
    {
      kind: 'words',
      items: [
        { word: t.foreign(NL, 'het meervoud'), meaning: t.say(`${K}.w.plural`) },
        { word: t.foreign(NL, 'het enkelvoud'), meaning: t.say(`${K}.w.singular`) },
        { word: t.foreign(NL, 'de uitgang'), meaning: t.say(`${K}.w.ending`) },
      ],
    },
  ],
})
