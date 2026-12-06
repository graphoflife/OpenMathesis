/** "Wozu?" cards of nl.work (theory.md section 11). */
import type { UseDef } from '@openmathesis/pack-sdk'

export const uses: UseDef[] = [
  {
    id: 'nl.work.colleagues',
    topic: 'nl.work',
    years: [7, 7],
    perspective: 'everyday',
    field: 'office',
    card: (t) => ({
      who: t.say('nl.work.use.colleagues.who'),
      said: t.say('nl.work.use.colleagues.said'),
    }),
  },
  {
    id: 'nl.work.club',
    topic: 'nl.work',
    years: [7, 7],
    perspective: 'everyday',
    field: 'sport',
    card: (t) => ({
      who: t.say('nl.work.use.club.who'),
      said: t.say('nl.work.use.club.said'),
    }),
  },
]
