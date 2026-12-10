/** "Wozu?" cards of nl.greetings (theory.md section 11): an everyday and a trade card. */
import { defineUse, type UseDef } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

export const uses: UseDef[] = [
  defineUse({
    id: 'nl.greetings.neighbour',
    topic: 'nl.greetings',
    years: [3, 3],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('nl.greetings.use.everyday.who'),
      said: t.say('nl.greetings.use.everyday', {
        s1: t.foreign(NL, 'Ik heet Anna.'),
        s2: t.foreign(NL, 'Ik woon in Utrecht.'),
        q: t.foreign(NL, 'Hoe gaat het met je?'),
      }),
    }),
  }),
  defineUse({
    id: 'nl.greetings.shop',
    topic: 'nl.greetings',
    years: [3, 3],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say('nl.greetings.use.shop.who'),
      said: t.say('nl.greetings.use.shop', {
        s: t.foreign(NL, 'Tot ziens!'),
      }),
    }),
  }),
]
