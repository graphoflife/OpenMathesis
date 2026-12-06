/** "Wozu?" cards of nl.travel (theory.md section 11). */
import type { UseDef } from '@openmathesis/pack-sdk'

export const uses: UseDef[] = [
  {
    id: 'nl.travel.station',
    topic: 'nl.travel',
    years: [6, 7],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('nl.travel.use.station.who'),
      said: t.say('nl.travel.use.station.said'),
    }),
  },
  {
    id: 'nl.travel.hotel',
    topic: 'nl.travel',
    years: [6, 7],
    perspective: 'trade',
    field: 'travel',
    card: (t) => ({
      who: t.say('nl.travel.use.hotel.who'),
      said: t.say('nl.travel.use.hotel.said'),
    }),
  },
]
