/** "Wozu?" cards of nl.perfect (theory.md section 11): an everyday and a trade card. */
import { defineUse, type UseDef } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

export const uses: UseDef[] = [
  defineUse({
    id: 'nl.perfect.weekend',
    topic: 'nl.perfect',
    years: [6, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('nl.perfect.use.weekend.who'),
      said: t.say('nl.perfect.use.weekend', {
        q: t.foreign(NL, 'Wat heb je dit weekend gedaan?'),
        s1: t.foreign(NL, 'Ik heb gefietst en pizza gegeten.'),
        s2: t.foreign(NL, 'Zondag ben ik in Amsterdam geweest.'),
      }),
    }),
  }),
  defineUse({
    id: 'nl.perfect.kitchen',
    topic: 'nl.perfect',
    years: [6, 9],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say('nl.perfect.use.kitchen.who'),
      said: t.say('nl.perfect.use.kitchen', {
        s: t.foreign(NL, 'Ik heb de soep gekookt en de groenten gesneden.'),
      }),
    }),
  }),
]
