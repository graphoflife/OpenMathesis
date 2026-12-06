/** Lessons of nl.sounds (theory.md section 8): one per skill, German with Dutch examples. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'

const L = 'nl.sounds.letters'
const N = 'nl.sounds.length'

export const lessons = [
  defineLesson({
    id: `${L}.bridge`,
    skill: L,
    names: untranslated('Laute und ihre Schreibung'),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${L}.lesson.explain`) },
      { kind: 'explain', said: t.say(`${L}.lesson.bridge`) },
      { kind: 'example', generator: `${L}.spell`, level: 0, seed: 'lesson' },
      { kind: 'practice', generator: `${L}.spell`, level: 0, said: t.say(`${L}.lesson.practice`) },
    ],
  }),
  defineLesson({
    id: `${N}.syllables`,
    skill: N,
    names: untranslated('Lange und kurze Vokale'),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${N}.lesson.explain`) },
      { kind: 'example', generator: `${N}.spell`, level: 0, seed: 'lesson' },
      { kind: 'explain', said: t.say(`${N}.lesson.open`) },
      { kind: 'example', generator: `${N}.spell`, level: 2, seed: 'lesson' },
      { kind: 'practice', generator: `${N}.spell`, level: 0, said: t.say(`${N}.lesson.practice`) },
    ],
  }),
]
