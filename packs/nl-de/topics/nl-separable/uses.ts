/** "Wozu?" cards of nl.separable (theory.md section 11): an everyday and a trade card. */
import { defineUse, type UseDef } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const TOPIC = 'nl.separable'
const K = 'nl.separable.use'

export const uses: UseDef[] = [
  defineUse({
    id: `${TOPIC}.phone`,
    topic: TOPIC,
    years: [7, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say(`${K}.phone.who`),
      said: t.say(`${K}.phone.said`, {
        q: t.foreign(NL, 'Wij bellen u zo snel mogelijk terug.'),
        s: t.foreign(NL, 'Ik bel morgen terug.'),
      }),
    }),
  }),
  defineUse({
    id: `${TOPIC}.logistics`,
    topic: TOPIC,
    years: [7, 9],
    perspective: 'trade',
    field: 'technical',
    card: (t) => ({
      who: t.say(`${K}.logistics.who`),
      said: t.say(`${K}.logistics.said`, {
        s1: t.foreign(NL, 'De lading komt om drie uur aan.'),
        s2: t.foreign(NL, 'De lading is om drie uur aangekomen.'),
      }),
    }),
  }),
]
