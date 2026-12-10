/** "Wozu?" cards of nl.time (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'
import { sayNl } from './words.ts'
import { NL } from '../../src/dutch.ts'

const TOPIC = 'nl.time'
const U = 'nl.time.use'

export const uses = [
  defineUse({
    id: 'nl.time.appointment',
    topic: TOPIC,
    years: [4, 9],
    perspective: 'everyday',
    field: 'office',
    card: (t) => ({
      who: sayNl(t, `${U}.appointment.who`),
      said: sayNl(t, `${U}.appointment.said`, {
        example: t.foreign(NL, 'Zullen we woensdag om half drie afspreken?'),
      }),
    }),
  }),
  defineUse({
    id: 'nl.time.care',
    topic: TOPIC,
    years: [4, 9],
    perspective: 'trade',
    field: 'health',
    card: (t) => ({
      who: sayNl(t, `${U}.care.who`),
      said: sayNl(t, `${U}.care.said`, {
        example: t.foreign(NL, 'Het bezoekuur is van half drie tot vijf uur.'),
      }),
    }),
  }),
  defineUse({
    id: 'nl.time.train',
    topic: TOPIC,
    years: [4, 9],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: sayNl(t, `${U}.train.who`),
      said: sayNl(t, `${U}.train.said`, {
        example: t.foreign(NL, 'De trein gaat om kwart over vijf.'),
      }),
      scene: { type: 'clock', hours: 5, minutes: 15 },
    }),
  }),
]
