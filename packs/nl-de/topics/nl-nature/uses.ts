/** "Wozu?" cards of nl.nature (theory.md section 11). */
import type { UseDef } from '@openmathesis/pack-sdk'

export const uses: UseDef[] = [
  {
    id: 'nl.nature.waste',
    topic: 'nl.nature',
    years: [8, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('nl.nature.use.waste.who'),
      said: t.say('nl.nature.use.waste.said'),
    }),
  },
  {
    id: 'nl.nature.forest',
    topic: 'nl.nature',
    years: [9, 9],
    perspective: 'trade',
    field: 'nature',
    card: (t) => ({
      who: t.say('nl.nature.use.forest.who'),
      said: t.say('nl.nature.use.forest.said'),
    }),
  },
]
