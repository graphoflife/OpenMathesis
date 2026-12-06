/** "Wozu?" cards of nl.media (theory.md section 11). */
import type { UseDef } from '@openmathesis/pack-sdk'

export const uses: UseDef[] = [
  {
    id: 'nl.media.landlord',
    topic: 'nl.media',
    years: [8, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('nl.media.use.landlord.who'),
      said: t.say('nl.media.use.landlord.said'),
    }),
  },
  {
    id: 'nl.media.support',
    topic: 'nl.media',
    years: [9, 9],
    perspective: 'trade',
    field: 'computing',
    card: (t) => ({
      who: t.say('nl.media.use.support.who'),
      said: t.say('nl.media.use.support.said'),
    }),
  },
]
