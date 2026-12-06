/** Lessons of nl.pronouns (theory.md section 8), one per skill, shown when the skill is new. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'

const SUB = 'nl.pronouns.subject'
const Z = 'nl.pronouns.zijn'
const H = 'nl.pronouns.hebben'

export const lessons = [
  defineLesson({
    id: `${SUB}.german`,
    skill: SUB,
    names: untranslated('Ich, du, er auf Niederländisch'),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${SUB}.lesson.explain`) },
      { kind: 'explain', said: t.say(`${SUB}.lesson.short`) },
      { kind: 'explain', said: t.say(`${SUB}.lesson.u`) },
      {
        kind: 'example',
        generator: `${SUB}.match`,
        level: 1,
        seed: 'lesson',
        data: { form: 'german', slot: 'jij' },
      },
      {
        kind: 'practice',
        generator: `${SUB}.match`,
        level: 0,
        said: t.say(`${SUB}.lesson.practice`),
      },
    ],
  }),
  defineLesson({
    id: `${Z}.chant`,
    skill: Z,
    names: untranslated('zijn: ik ben, jij bent, hij is'),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${Z}.lesson.explain`) },
      { kind: 'explain', said: t.say(`${Z}.lesson.german`) },
      { kind: 'explain', said: t.say(`${Z}.lesson.question`) },
      {
        kind: 'example',
        generator: `${Z}.form`,
        level: 2,
        seed: 'lesson',
        data: { person: 'je', part: 'moe', question: true },
      },
      { kind: 'practice', generator: `${Z}.form`, level: 0, said: t.say(`${Z}.lesson.practice`) },
    ],
  }),
  defineLesson({
    id: `${H}.chant`,
    skill: H,
    names: untranslated('hebben: ik heb, jij hebt, hij heeft'),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${H}.lesson.explain`) },
      { kind: 'explain', said: t.say(`${H}.lesson.heeft`) },
      { kind: 'explain', said: t.say(`${H}.lesson.question`) },
      {
        kind: 'example',
        generator: `${H}.form`,
        level: 1,
        seed: 'lesson',
        data: { person: 'hij', part: 'hond', question: false },
      },
      { kind: 'practice', generator: `${H}.form`, level: 0, said: t.say(`${H}.lesson.practice`) },
    ],
  }),
]
