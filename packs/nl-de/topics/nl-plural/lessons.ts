/** Lessons of nl.plural (theory.md section 8), one per skill, shown when the skill is new. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'

const EN = 'nl.plural.en'
const SS = 'nl.plural.s'
const IR = 'nl.plural.irregular'

export const lessons = [
  defineLesson({
    id: `${EN}.syllables`,
    skill: EN,
    names: untranslated('Mehrzahl mit -en'),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${EN}.lesson.explain`) },
      { kind: 'explain', said: t.say(`${EN}.lesson.short`) },
      { kind: 'explain', said: t.say(`${EN}.lesson.long`) },
      { kind: 'explain', said: t.say(`${EN}.lesson.zv`) },
      {
        kind: 'example',
        generator: `${EN}.form`,
        level: 2,
        seed: 'lesson',
        data: { word: 'boom' },
      },
      { kind: 'practice', generator: `${EN}.form`, level: 0, said: t.say(`${EN}.lesson.practice`) },
    ],
  }),
  defineLesson({
    id: `${SS}.ending`,
    skill: SS,
    names: untranslated("Mehrzahl mit -s und -'s"),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${SS}.lesson.explain`) },
      { kind: 'explain', said: t.say(`${SS}.lesson.je`) },
      { kind: 'explain', said: t.say(`${SS}.lesson.apo`) },
      {
        kind: 'example',
        generator: `${SS}.form`,
        level: 3,
        seed: 'lesson',
        data: { word: 'auto' },
      },
      { kind: 'practice', generator: `${SS}.form`, level: 0, said: t.say(`${SS}.lesson.practice`) },
    ],
  }),
  defineLesson({
    id: `${IR}.words`,
    skill: IR,
    names: untranslated('Besondere Mehrzahlformen'),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${IR}.lesson.explain`) },
      { kind: 'explain', said: t.say(`${IR}.lesson.german`) },
      {
        kind: 'example',
        generator: `${IR}.form`,
        level: 1,
        seed: 'lesson',
        data: { word: 'kind' },
      },
      { kind: 'practice', generator: `${IR}.form`, level: 0, said: t.say(`${IR}.lesson.practice`) },
    ],
  }),
]
