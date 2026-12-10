/** Lessons of nl.house (theory.md sections 5 and 8): one per skill. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const C = 'nl.house.cards'
const W = 'nl.house.words'

export const lessons = [
  defineLesson({
    id: `${C}.pairs`,
    skill: C,
    names: untranslated('Haus und Wohnung in Bildern'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(`${C}.lesson.explain`, {
          ex1: t.foreign(NL, 'het huis'),
          ex2: t.foreign(NL, 'de deur'),
          ex3: t.foreign(NL, 'de keuken'),
        }),
      },
      { kind: 'example', generator: `${C}.cards`, level: 0, seed: 'lesson' },
      { kind: 'practice', generator: `${C}.cards`, level: 0, said: t.say(`${C}.lesson.practice`) },
    ],
  }),
  defineLesson({
    id: `${W}.compounds`,
    skill: W,
    names: untranslated('Zimmer und Möbel mit Artikel schreiben'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(`${W}.lesson.explain`, {
          ex1: t.foreign(NL, 'de kamer'),
          ex2: t.foreign(NL, 'de slaapkamer'),
          ex3: t.foreign(NL, 'het raam'),
          ex4: t.foreign(NL, 'de kamer'),
        }),
      },
      { kind: 'example', generator: `${W}.translate`, level: 2, seed: 'lesson' },
      {
        kind: 'practice',
        generator: `${W}.translate`,
        level: 0,
        said: t.say(`${W}.lesson.practice`),
      },
    ],
  }),
]
