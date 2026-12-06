/** "Wozu?" cards of nl.food (theory.md section 11). */
import type { UseDef } from '@openmathesis/pack-sdk'

export const uses: UseDef[] = [
  {
    id: 'nl.food.cafe',
    topic: 'nl.food',
    years: [3, 4],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('nl.food.use.cafe.who'),
      said: t.say('nl.food.use.cafe.said'),
    }),
  },
  {
    id: 'nl.food.restaurant',
    topic: 'nl.food',
    years: [3, 4],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say('nl.food.use.restaurant.who'),
      said: t.say('nl.food.use.restaurant.said'),
    }),
  },
]
