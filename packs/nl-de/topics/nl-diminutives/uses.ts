/** "Wozu?" cards of nl.diminutives (theory.md section 11): an everyday and a trade card. */
import { defineUse, type UseDef } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

export const uses: UseDef[] = [
  defineUse({
    id: 'nl.diminutives.cafe',
    topic: 'nl.diminutives',
    years: [6, 9],
    perspective: 'everyday',
    field: 'food',
    card: (t) => ({
      who: t.say('nl.diminutives.use.cafe.who'),
      said: t.say('nl.diminutives.use.cafe', {
        s: t.foreign(NL, 'Een kopje koffie en een koekje, alstublieft.'),
      }),
    }),
  }),
  defineUse({
    id: 'nl.diminutives.bakery',
    topic: 'nl.diminutives',
    years: [6, 9],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say('nl.diminutives.use.bakery.who'),
      said: t.say('nl.diminutives.use.bakery', {
        s: t.foreign(NL, 'Een broodje, een taartje en een koekje.'),
      }),
    }),
  }),
]
