/** "Wozu?" cards of nl.body (theory.md section 11). */
import type { UseDef } from '@openmathesis/pack-sdk'

export const uses: UseDef[] = [
  {
    id: 'nl.body.doctor',
    topic: 'nl.body',
    years: [4, 5],
    perspective: 'everyday',
    field: 'health',
    card: (t) => ({
      who: t.say('nl.body.use.doctor.who'),
      said: t.say('nl.body.use.doctor.said'),
    }),
  },
  {
    id: 'nl.body.shop',
    topic: 'nl.body',
    years: [4, 5],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say('nl.body.use.shop.who'),
      said: t.say('nl.body.use.shop.said'),
    }),
  },
]
