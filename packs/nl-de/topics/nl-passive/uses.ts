/** "Wozu?" cards of nl.passive (theory.md section 11). */
import { defineUse, type UseDef } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const TOPIC = 'nl.passive'
const K = 'nl.passive.use'

export const uses: UseDef[] = [
  defineUse({
    id: `${TOPIC}.notice`,
    topic: TOPIC,
    years: [9, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say(`${K}.notice.who`),
      said: t.say(`${K}.notice.said`, {
        s1: t.foreign(NL, 'De winkel wordt om zes uur gesloten.'),
        s2: t.foreign(NL, 'Uw pakket is bezorgd.'),
      }),
    }),
  }),
]
