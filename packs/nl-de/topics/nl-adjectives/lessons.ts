/** Lessons of nl.adjectives (theory.md section 8): one per skill, German with Dutch examples. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'

const E = 'nl.adjectives.ending'
const C = 'nl.adjectives.comparison'

export const lessons = [
  defineLesson({
    id: `${E}.one-rule`,
    skill: E,
    names: untranslated('Die Endung -e'),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${E}.lesson.explain`) },
      { kind: 'explain', said: t.say(`${E}.lesson.een`) },
      { kind: 'explain', said: t.say(`${E}.lesson.spelling`) },
      { kind: 'example', generator: `${E}.basic`, level: 2, seed: 'lesson' },
      { kind: 'practice', generator: `${E}.basic`, level: 0, said: t.say(`${E}.lesson.practice`) },
    ],
  }),
  defineLesson({
    id: `${C}.dan`,
    skill: C,
    names: untranslated('groter dan, het grootst'),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${C}.lesson.explain`) },
      { kind: 'explain', said: t.say(`${C}.lesson.than`) },
      { kind: 'explain', said: t.say(`${C}.lesson.sup`) },
      { kind: 'example', generator: `${C}.basic`, level: 2, seed: 'lesson' },
      { kind: 'practice', generator: `${C}.basic`, level: 0, said: t.say(`${C}.lesson.practice`) },
    ],
  }),
]
