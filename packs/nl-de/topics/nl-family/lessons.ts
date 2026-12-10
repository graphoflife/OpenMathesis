/** Lessons of nl.family (theory.md sections 5 and 8): one per skill. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const C = 'nl.family.cards'
const W = 'nl.family.words'

export const lessons = [
  defineLesson({
    id: `${C}.pairs`,
    skill: C,
    names: untranslated('Familie in Bildern'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(`${C}.lesson.explain`, {
          ex1: t.foreign(NL, 'de moeder'),
          ex2: t.foreign(NL, 'de vader'),
          de: t.foreign(NL, 'de'),
          het: t.foreign(NL, 'het'),
          ex3: t.foreign(NL, 'het kind'),
          ex4: t.foreign(NL, 'het meisje'),
          ex5: t.foreign(NL, 'het gezin'),
        }),
      },
      { kind: 'example', generator: `${C}.cards`, level: 0, seed: 'lesson' },
      { kind: 'practice', generator: `${C}.cards`, level: 0, said: t.say(`${C}.lesson.practice`) },
    ],
  }),
  defineLesson({
    id: `${W}.bridges`,
    skill: W,
    names: untranslated('Familie mit Artikel schreiben'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(`${W}.lesson.explain`, {
          ex1: t.foreign(NL, 'de vader'),
          ex2: t.foreign(NL, 'de moeder'),
          ex3: t.foreign(NL, 'de vrouw'),
          ex4: t.foreign(NL, 'het gezin'),
          ex5: t.foreign(NL, 'de baby'),
        }),
      },
      { kind: 'example', generator: `${W}.translate`, level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: `${W}.translate`,
        level: 0,
        said: t.say(`${W}.lesson.practice`),
      },
    ],
  }),
]
