/** Lessons of nl.possessives (theory.md section 8), one per skill, shown when the skill is new. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'

const P = 'nl.possessives.possessive'
const O = 'nl.possessives.object'

export const lessons = [
  defineLesson({
    id: `${P}.owner`,
    skill: P,
    names: untranslated('mijn, jouw, zijn, haar'),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${P}.lesson.explain`) },
      { kind: 'explain', said: t.say(`${P}.lesson.one`) },
      { kind: 'explain', said: t.say(`${P}.lesson.ons`) },
      {
        kind: 'example',
        generator: `${P}.basic`,
        level: 2,
        seed: 'lesson',
        data: { form: 'pair', owner: 'wij', noun: 'fiets', frame: 'dit', options: ['ons', 'onze'] },
      },
      { kind: 'practice', generator: `${P}.basic`, level: 0, said: t.say(`${P}.lesson.practice`) },
    ],
  }),
  defineLesson({
    id: `${O}.one-form`,
    skill: O,
    names: untranslated('me, je, hem, haar: ein Wort für mich und mir'),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${O}.lesson.explain`) },
      { kind: 'explain', said: t.say(`${O}.lesson.one`) },
      { kind: 'explain', said: t.say(`${O}.lesson.stress`) },
      {
        kind: 'example',
        generator: `${O}.basic`,
        level: 1,
        seed: 'lesson',
        data: { form: 'gap', obj: 'hem', frame: 'zie' },
      },
      { kind: 'practice', generator: `${O}.basic`, level: 0, said: t.say(`${O}.lesson.practice`) },
    ],
  }),
]
