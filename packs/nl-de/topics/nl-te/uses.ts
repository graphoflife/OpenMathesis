/** "Wozu?" cards of nl.te (theory.md section 11). */
import { defineUse, type UseDef } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const TOPIC = 'nl.te'
const K = 'nl.te.use'

export const uses: UseDef[] = [
  defineUse({
    id: `${TOPIC}.why`,
    topic: TOPIC,
    years: [8, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say(`${K}.why.who`),
      said: t.say(`${K}.why.said`, {
        s1: t.foreign(NL, 'Ik leer Nederlands om in Utrecht te kunnen werken.'),
        q: t.foreign(NL, 'Wat zit je te doen?'),
        s2: t.foreign(NL, 'Ik zit te lezen.'),
      }),
    }),
  }),
]
