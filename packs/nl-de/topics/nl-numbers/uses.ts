/** "Wozu?" cards of nl.numbers (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'
import { sayNl } from './words.ts'
import { NL } from '../../src/dutch.ts'

const TOPIC = 'nl.numbers'
const U = 'nl.numbers.use'

export const uses = [
  defineUse({
    id: 'nl.numbers.market',
    topic: TOPIC,
    years: [3, 9],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: sayNl(t, `${U}.market.who`),
      said: sayNl(t, `${U}.market.said`, {
        price: t.foreign(NL, 'Dat is vier euro vijfentwintig.'),
      }),
    }),
  }),
  defineUse({
    id: 'nl.numbers.shop',
    topic: TOPIC,
    years: [4, 9],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: sayNl(t, `${U}.shop.who`),
      said: sayNl(t, `${U}.shop.said`, {
        price: t.foreign(NL, 'Dat is achttien euro vijftig. U krijgt één euro vijftig terug.'),
      }),
    }),
  }),
  defineUse({
    id: 'nl.numbers.address',
    topic: TOPIC,
    years: [3, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: sayNl(t, `${U}.address.who`),
      said: sayNl(t, `${U}.address.said`, {
        age: t.foreign(NL, 'Ik ben vierendertig jaar. Ik woon op nummer drieënvijftig.'),
      }),
    }),
  }),
]
