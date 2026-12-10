/** "Wozu?" cards of nl.possessives (theory.md section 11): an everyday and a trade card. */
import { defineUse, type UseDef } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

export const uses: UseDef[] = [
  defineUse({
    id: 'nl.possessives.neighbours',
    topic: 'nl.possessives',
    years: [6, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('nl.possessives.use.neighbours.who'),
      said: t.say('nl.possessives.use.neighbours', {
        s: t.foreign(NL, 'Dit is mijn zus, haar man en hun kinderen.'),
      }),
    }),
  }),
  defineUse({
    id: 'nl.possessives.shop',
    topic: 'nl.possessives',
    years: [6, 9],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say('nl.possessives.use.shop.who'),
      said: t.say('nl.possessives.use.shop', {
        q: t.foreign(NL, 'Is dit uw tas?'),
        r: t.foreign(NL, 'Wij bellen u terug.'),
      }),
    }),
  }),
]
