/** "Wozu?" cards of nl.family (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const TOPIC = 'nl.family'
const U = 'nl.family.use'

export const uses = [
  defineUse({
    id: `${TOPIC}.introduce`,
    topic: TOPIC,
    years: [3, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say(`${U}.introduce.who`),
      said: t.say(`${U}.introduce.said`, {
        ex1: t.foreign(NL, 'Dit is mijn vrouw, en dit zijn onze kinderen.'),
      }),
    }),
  }),
  defineUse({
    id: `${TOPIC}.kita`,
    topic: TOPIC,
    years: [3, 9],
    perspective: 'trade',
    field: 'health',
    card: (t) => ({
      who: t.say(`${U}.kita.who`),
      said: t.say(`${U}.kita.said`, { ex1: t.foreign(NL, 'Ik ben de oma van Lotte.') }),
    }),
  }),
]
