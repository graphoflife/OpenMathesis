/** "Wozu?" cards of nl.present (theory.md section 11): an everyday and a trade card. */
import { defineUse, type UseDef } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

export const uses: UseDef[] = [
  defineUse({
    id: 'nl.present.neighbours',
    topic: 'nl.present',
    years: [4, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('nl.present.use.everyday.who'),
      said: t.say('nl.present.use.everyday', {
        s1: t.foreign(NL, 'Ik woon in Utrecht.'),
        s2: t.foreign(NL, 'Ik werk bij de bakker.'),
        q: t.foreign(NL, 'Waar woon jij?'),
      }),
    }),
  }),
  defineUse({
    id: 'nl.present.shop',
    topic: 'nl.present',
    years: [4, 9],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say('nl.present.use.shop.who'),
      said: t.say('nl.present.use.shop', {
        q: t.foreign(NL, 'Zoekt u iets?'),
        s: t.foreign(NL, 'Wij sluiten om zes uur.'),
      }),
    }),
  }),
]
