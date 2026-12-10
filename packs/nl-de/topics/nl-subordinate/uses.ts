/** "Wozu?" cards of nl.subordinate (theory.md section 11): an everyday and a trade card. */
import { defineUse, type UseDef } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const TOPIC = 'nl.subordinate'
const K = 'nl.subordinate.use'

export const uses: UseDef[] = [
  defineUse({
    id: `${TOPIC}.train`,
    topic: TOPIC,
    years: [8, 9],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say(`${K}.train.who`),
      said: t.say(`${K}.train.said`, {
        s1: t.foreign(NL, 'Als u een fiets meeneemt, moet u een kaartje kopen.'),
        s2: t.foreign(NL, 'Weet u of ik hier mijn fiets mag neerzetten?'),
      }),
    }),
  }),
  defineUse({
    id: `${TOPIC}.office`,
    topic: TOPIC,
    years: [8, 9],
    perspective: 'trade',
    field: 'office',
    card: (t) => ({
      who: t.say(`${K}.office.who`),
      said: t.say(`${K}.office.said`, {
        s: t.foreign(
          NL,
          'De levering komt twee dagen later, omdat de vrachtwagen in de file heeft gestaan.',
        ),
      }),
    }),
  }),
]
