/** Lesson of nl.diminutives (theory.md section 8), shown when the skill is new. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'

const F = 'nl.diminutives.form'

export const lessons = [
  defineLesson({
    id: `${F}.ending`,
    skill: F,
    names: untranslated('huisje, stoeltje, mannetje'),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${F}.lesson.explain`) },
      { kind: 'explain', said: t.say(`${F}.lesson.het`) },
      { kind: 'explain', said: t.say(`${F}.lesson.shapes`) },
      {
        kind: 'example',
        generator: `${F}.basic`,
        level: 3,
        seed: 'lesson',
        data: { form: 'typed', word: 'stoel' },
      },
      { kind: 'practice', generator: `${F}.basic`, level: 0, said: t.say(`${F}.lesson.practice`) },
    ],
  }),
]
