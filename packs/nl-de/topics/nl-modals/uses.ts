/** "Wozu?" cards of nl.modals (theory.md section 11): an everyday and a trade card. */
import { defineUse, type UseDef } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const TOPIC = 'nl.modals'
const K = 'nl.modals.use'

export const uses: UseDef[] = [
  defineUse({
    id: `${TOPIC}.counter`,
    topic: TOPIC,
    years: [6, 9],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say(`${K}.counter.who`),
      said: t.say(`${K}.counter.said`, {
        q1: t.foreign(NL, 'Mag ik hier parkeren?'),
        q2: t.foreign(NL, 'Kunt u dat herhalen?'),
        s: t.foreign(NL, 'Ik moet morgen werken. Kan ik vrijdag komen?'),
      }),
    }),
  }),
  defineUse({
    id: `${TOPIC}.shop`,
    topic: TOPIC,
    years: [6, 9],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say(`${K}.shop.who`),
      said: t.say(`${K}.shop.said`, {
        q1: t.foreign(NL, 'Kan ik u helpen?'),
        q2: t.foreign(NL, 'Zal ik het inpakken?'),
      }),
    }),
  }),
]
