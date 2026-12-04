import { E } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import { exprOf, moveScene, type IntAddSubData } from './generators.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** The thermometer example of theory.md section 8 A: −7 + 3 = −4. */
const WARMER: IntAddSubData = { first: -7, moves: [{ op: 'add', n: 3 }] }

export const lessons = [
  defineLesson({
    id: 'int.addsub.number-line',
    skill: 'int.addsub',
    names: names(
      'Auf der Zahlengeraden gehen',
      'Avancer sur la droite numérique',
      'Muoversi sulla retta numerica',
      'Moving on the number line',
      'Ir sin la lingia da numers',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('int.addsub.lesson.explain', {
          a: -7,
          m: 3,
          eq: E.eq(exprOf(WARMER), E.num(-4)),
        }),
        scene: moveScene(t, -7, 3),
      },
      { kind: 'example', generator: 'int.addsub.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'int.addsub.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
