/** "Wozu?" cards of nl.society (theory.md section 11). */
import type { UseDef } from '@openmathesis/pack-sdk'

export const uses: UseDef[] = [
  {
    id: 'nl.society.rent',
    topic: 'nl.society',
    years: [9, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('nl.society.use.rent.who'),
      said: t.say('nl.society.use.rent.said'),
    }),
  },
  {
    id: 'nl.society.letter',
    topic: 'nl.society',
    years: [9, 9],
    perspective: 'trade',
    field: 'office',
    card: (t) => ({
      who: t.say('nl.society.use.letter.who'),
      said: t.say('nl.society.use.letter.said'),
    }),
  },
]
