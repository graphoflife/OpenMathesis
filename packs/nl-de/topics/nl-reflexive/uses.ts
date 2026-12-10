/** "Wozu?" cards of nl.reflexive (theory.md section 11): an everyday and a trade card. */
import { defineUse, type UseDef } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const TOPIC = 'nl.reflexive'
const K = 'nl.reflexive.use'

export const uses: UseDef[] = [
  defineUse({
    id: `${TOPIC}.neighbours`,
    topic: TOPIC,
    years: [8, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say(`${K}.neighbours.who`),
      said: t.say(`${K}.neighbours.said`, {
        s1: t.foreign(NL, 'Mag ik me even voorstellen?'),
        s2: t.foreign(NL, 'Ik heb me verslapen en moest me haasten.'),
      }),
    }),
  }),
  defineUse({
    id: `${TOPIC}.care`,
    topic: TOPIC,
    years: [8, 9],
    perspective: 'trade',
    field: 'health',
    card: (t) => ({
      who: t.say(`${K}.care.who`),
      said: t.say(`${K}.care.said`, {
        s1: t.foreign(NL, 'Voelt u zich vandaag beter?'),
        s2: t.foreign(NL, 'Hebt u zich bezeerd?'),
      }),
    }),
  }),
]
