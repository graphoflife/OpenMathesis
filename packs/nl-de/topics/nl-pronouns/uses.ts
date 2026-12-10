/** "Wozu?" cards of nl.pronouns (theory.md section 11): an everyday and a trade card. */
import { defineUse, type UseDef } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

export const uses: UseDef[] = [
  defineUse({
    id: 'nl.pronouns.neighbour',
    topic: 'nl.pronouns',
    years: [3, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('nl.pronouns.use.everyday.who'),
      said: t.say('nl.pronouns.use.everyday', {
        s: t.foreign(NL, 'Ik ben Anna, en dit is mijn vriend. Wij zijn nieuw hier.'),
      }),
    }),
  }),
  defineUse({
    id: 'nl.pronouns.kitchen',
    topic: 'nl.pronouns',
    years: [3, 9],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say('nl.pronouns.use.kitchen.who'),
      said: t.say('nl.pronouns.use.kitchen', {
        q: t.foreign(NL, 'Heeft u een allergie?'),
      }),
    }),
  }),
]
