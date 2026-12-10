/** "Wozu?" cards of nl.negation (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const TOPIC = 'nl.negation'
const K = 'nl.negation.use'

export const uses = [
  defineUse({
    id: `${TOPIC}.everyday`,
    topic: TOPIC,
    years: [5, 9],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say(`${K}.everyday.who`),
      said: t.say(`${K}.everyday.said`, {
        ex1: t.foreign(NL, 'Ik spreek geen Nederlands.'),
        ex2: t.foreign(NL, 'Ik heb geen tijd.'),
      }),
    }),
  }),
  defineUse({
    id: `${TOPIC}.care`,
    topic: TOPIC,
    years: [5, 9],
    perspective: 'trade',
    field: 'health',
    card: (t) => ({
      who: t.say(`${K}.care.who`),
      said: t.say(`${K}.care.said`, {
        ex1: t.foreign(NL, 'Ik heb geen pijn.'),
        ex2: t.foreign(NL, 'Het doet niet meer pijn.'),
      }),
    }),
  }),
]
