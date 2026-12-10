/** "Wozu?" cards of nl.relative (theory.md section 11): an everyday and a trade card. */
import { defineUse, type UseDef } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const TOPIC = 'nl.relative'
const K = 'nl.relative.use'

export const uses: UseDef[] = [
  defineUse({
    id: `${TOPIC}.station`,
    topic: TOPIC,
    years: [8, 9],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say(`${K}.station.who`),
      said: t.say(`${K}.station.said`, {
        s: t.foreign(NL, 'Reizigers die naar Utrecht gaan, stappen hier over.'),
      }),
    }),
  }),
  defineUse({
    id: `${TOPIC}.workshop`,
    topic: TOPIC,
    years: [8, 9],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say(`${K}.workshop.who`),
      said: t.say(`${K}.workshop.said`, {
        s1: t.foreign(NL, 'Het onderdeel dat u moet vervangen, zit onderaan.'),
        s2: t.foreign(NL, 'Dit is het gereedschap waarmee ik werk.'),
      }),
    }),
  }),
]
