/** "Wozu?" cards of nl.word-order (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const TOPIC = 'nl.word-order'
const K = 'nl.word-order.use'

export const uses = [
  defineUse({
    id: `${TOPIC}.station`,
    topic: TOPIC,
    years: [4, 9],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say(`${K}.station.who`),
      said: t.say(`${K}.station.said`, {
        q1: t.foreign(NL, 'Waar is het toilet?'),
        q2: t.foreign(NL, 'Hoe laat gaat de trein?'),
        a: t.foreign(NL, 'Om drie uur gaat de trein.'),
      }),
    }),
  }),
  defineUse({
    id: `${TOPIC}.care`,
    topic: TOPIC,
    years: [4, 9],
    perspective: 'trade',
    field: 'health',
    card: (t) => ({
      who: t.say(`${K}.care.who`),
      said: t.say(`${K}.care.said`, {
        q1: t.foreign(NL, 'Waar doet het pijn?'),
        q2: t.foreign(NL, 'Hoe voelt u zich?'),
      }),
    }),
  }),
]
