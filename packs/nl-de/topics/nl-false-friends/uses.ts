/** "Wozu?" cards of nl.false-friends (theory.md section 11). */
import { defineUse, type UseDef } from '@openmathesis/pack-sdk'

const U = 'nl.false-friends.use'

export const uses: UseDef[] = [
  defineUse({
    id: 'nl.false-friends.phone',
    topic: 'nl.false-friends',
    years: [7, 9],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({ who: t.say(`${U}.phone.who`), said: t.say(`${U}.phone`) }),
  }),
  defineUse({
    id: 'nl.false-friends.flat',
    topic: 'nl.false-friends',
    years: [7, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({ who: t.say(`${U}.flat.who`), said: t.say(`${U}.flat`) }),
  }),
]
