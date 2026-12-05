/** "Wozu?" cards of zeit.spannen (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'

export const uses = [
  defineUse({
    id: 'zeit.spannen.film',
    topic: 'zeit.spannen',
    years: [3, 4],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('zeit.spannen.use.film.who'),
      said: t.say('zeit.spannen.use.film.said'),
    }),
  }),
  defineUse({
    id: 'zeit.spannen.baker',
    topic: 'zeit.spannen',
    years: [3, 4],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say('zeit.spannen.use.baker.who'),
      said: t.say('zeit.spannen.use.baker.said'),
    }),
  }),
]
