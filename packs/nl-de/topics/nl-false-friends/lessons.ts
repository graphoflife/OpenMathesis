/** Lesson of nl.false-friends (theory.md section 8): the trap first, then the word. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'

const F = 'nl.false-friends.meaning'

export const lessons = [
  defineLesson({
    id: `${F}.trap-first`,
    skill: F,
    names: untranslated('Falsche Freunde'),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${F}.lesson.explain`) },
      { kind: 'explain', said: t.say(`${F}.lesson.examples`) },
      { kind: 'explain', said: t.say(`${F}.lesson.strategy`) },
      { kind: 'example', generator: `${F}.basic`, level: 1, seed: 'lesson' },
      { kind: 'practice', generator: `${F}.basic`, level: 0, said: t.say(`${F}.lesson.practice`) },
    ],
  }),
]
