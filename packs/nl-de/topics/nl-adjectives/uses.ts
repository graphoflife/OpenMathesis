/** "Wozu?" cards of nl.adjectives (theory.md section 11). */
import { defineUse, type UseDef } from '@openmathesis/pack-sdk'

const U = 'nl.adjectives.use'

export const uses: UseDef[] = [
  defineUse({
    id: 'nl.adjectives.flat',
    topic: 'nl.adjectives',
    years: [6, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({ who: t.say(`${U}.flat.who`), said: t.say(`${U}.flat`) }),
  }),
  defineUse({
    id: 'nl.adjectives.shop',
    topic: 'nl.adjectives',
    years: [6, 9],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({ who: t.say(`${U}.shop.who`), said: t.say(`${U}.shop`) }),
  }),
]
