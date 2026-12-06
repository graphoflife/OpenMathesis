/** "Wozu?" cards of nl.sounds (theory.md section 11). */
import { defineUse, type UseDef } from '@openmathesis/pack-sdk'

const U = 'nl.sounds.use'

export const uses: UseDef[] = [
  defineUse({
    id: 'nl.sounds.signs',
    topic: 'nl.sounds',
    years: [3, 9],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({ who: t.say(`${U}.signs.who`), said: t.say(`${U}.signs`) }),
  }),
]
