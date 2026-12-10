/** "Wozu?" cards of nl.plural (theory.md section 11): an everyday and a trade card. */
import { defineUse, type UseDef } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

export const uses: UseDef[] = [
  defineUse({
    id: 'nl.plural.market',
    topic: 'nl.plural',
    years: [4, 9],
    perspective: 'everyday',
    field: 'food',
    card: (t) => ({
      who: t.say('nl.plural.use.market.who'),
      said: t.say('nl.plural.use.market', {
        s: t.foreign(NL, 'Twee broden en drie appels, alstublieft.'),
      }),
    }),
  }),
  defineUse({
    id: 'nl.plural.stock',
    topic: 'nl.plural',
    years: [4, 9],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say('nl.plural.use.stock.who'),
      said: t.say('nl.plural.use.stock', {
        s: t.foreign(NL, 'We hebben nog veertig flessen en twaalf dozen.'),
      }),
    }),
  }),
]
