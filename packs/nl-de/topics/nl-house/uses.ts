/** "Wozu?" cards of nl.house (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const TOPIC = 'nl.house'
const U = 'nl.house.use'

export const uses = [
  defineUse({
    id: `${TOPIC}.visit`,
    topic: TOPIC,
    years: [4, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say(`${U}.visit.who`),
      said: t.say(`${U}.visit.said`, {
        ex1: t.foreign(NL, 'Appartement met twee slaapkamers en balkon.'),
      }),
    }),
  }),
  defineUse({
    id: `${TOPIC}.bathroom`,
    topic: TOPIC,
    years: [4, 9],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say(`${U}.bathroom.who`),
      said: t.say(`${U}.bathroom.said`, { ex1: t.foreign(NL, 'De wastafel lekt.') }),
    }),
  }),
]
