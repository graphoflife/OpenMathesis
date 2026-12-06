/** "Wozu?" cards of nl.articles (theory.md section 11). */
import { defineUse, type UseDef } from '@openmathesis/pack-sdk'

const U = 'nl.articles.use'

export const uses: UseDef[] = [
  defineUse({
    id: 'nl.articles.shop',
    topic: 'nl.articles',
    years: [3, 9],
    perspective: 'everyday',
    field: 'food',
    card: (t) => ({ who: t.say(`${U}.shop.who`), said: t.say(`${U}.shop`) }),
  }),
]
