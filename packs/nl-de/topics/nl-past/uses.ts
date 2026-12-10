/** "Wozu?" cards of nl.past (theory.md section 11): telling a story and reading. */
import { defineUse, type UseDef } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

export const uses: UseDef[] = [
  defineUse({
    id: 'nl.past.holiday',
    topic: 'nl.past',
    years: [8, 9],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('nl.past.card.holiday.who'),
      said: t.say('nl.past.card.holiday', {
        s1: t.foreign(NL, 'We fietsten langs de zee en aten elke dag vis.'),
        s2: t.foreign(NL, 'Het was warm, maar het water was koud.'),
      }),
    }),
  }),
  defineUse({
    id: 'nl.past.reading',
    topic: 'nl.past',
    years: [8, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('nl.past.card.reading.who'),
      said: t.say('nl.past.card.reading', {
        s: t.foreign(
          NL,
          'De trein vertrok te laat, en veel reizigers wachtten een uur op het perron.',
        ),
      }),
    }),
  }),
]
