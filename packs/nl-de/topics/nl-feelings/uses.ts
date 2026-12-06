/** "Wozu?" cards of nl.feelings (theory.md section 11). */
import type { UseDef } from '@openmathesis/pack-sdk'

export const uses: UseDef[] = [
  {
    id: 'nl.feelings.friend',
    topic: 'nl.feelings',
    years: [8, 8],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('nl.feelings.use.friend.who'),
      said: t.say('nl.feelings.use.friend.said'),
    }),
  },
  {
    id: 'nl.feelings.care',
    topic: 'nl.feelings',
    years: [8, 8],
    perspective: 'trade',
    field: 'health',
    card: (t) => ({
      who: t.say('nl.feelings.use.care.who'),
      said: t.say('nl.feelings.use.care.said'),
    }),
  },
]
