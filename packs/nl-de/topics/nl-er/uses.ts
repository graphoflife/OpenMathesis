/** "Wozu?" cards of nl.er (theory.md section 11): an everyday and a trade card. */
import { defineUse, type UseDef } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const TOPIC = 'nl.er'
const K = 'nl.er.use'

export const uses: UseDef[] = [
  defineUse({
    id: `${TOPIC}.flat`,
    topic: TOPIC,
    years: [8, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say(`${K}.flat.who`),
      said: t.say(`${K}.flat.said`, {
        q: t.foreign(NL, 'Is er een lift?'),
        a: t.foreign(NL, 'Nee, maar er zijn twee slaapkamers en er is een grote tuin.'),
      }),
    }),
  }),
  defineUse({
    id: `${TOPIC}.care`,
    topic: TOPIC,
    years: [8, 9],
    perspective: 'trade',
    field: 'health',
    card: (t) => ({
      who: t.say(`${K}.care.who`),
      said: t.say(`${K}.care.said`, {
        s1: t.foreign(NL, 'Er is een nieuwe patiënt op kamer drie.'),
        s2: t.foreign(NL, 'Er zijn nog twee bedden vrij.'),
      }),
    }),
  }),
]
