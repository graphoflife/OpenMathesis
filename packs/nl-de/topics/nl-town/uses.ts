/** "Wozu?" cards of nl.town (theory.md section 11). */
import type { UseDef } from '@openmathesis/pack-sdk'

export const uses: UseDef[] = [
  {
    id: 'nl.town.utrecht',
    topic: 'nl.town',
    years: [6, 6],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('nl.town.use.utrecht.who'),
      said: t.say('nl.town.use.utrecht.said'),
    }),
  },
  {
    id: 'nl.town.shop',
    topic: 'nl.town',
    years: [6, 6],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say('nl.town.use.shop.who'),
      said: t.say('nl.town.use.shop.said'),
    }),
  },
]
