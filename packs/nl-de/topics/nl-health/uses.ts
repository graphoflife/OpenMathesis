/** "Wozu?" cards of nl.health (theory.md section 11). */
import type { UseDef } from '@openmathesis/pack-sdk'

export const uses: UseDef[] = [
  {
    id: 'nl.health.huisarts',
    topic: 'nl.health',
    years: [8, 8],
    perspective: 'everyday',
    field: 'health',
    card: (t) => ({
      who: t.say('nl.health.use.huisarts.who'),
      said: t.say('nl.health.use.huisarts.said'),
    }),
  },
  {
    id: 'nl.health.drogist',
    topic: 'nl.health',
    years: [8, 8],
    perspective: 'trade',
    field: 'health',
    card: (t) => ({
      who: t.say('nl.health.use.drogist.who'),
      said: t.say('nl.health.use.drogist.said'),
    }),
  },
]
