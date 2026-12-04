import { E, rat } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import { columnTable, padded, type DecAddSubData } from './generators.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** The example of theory.md: 3.45 + 2.7 = 6.15 (and not 3.72 or 5.52). */
const EXAMPLE: DecAddSubData = {
  terms: [
    { m: 345, p: 2 },
    { m: 27, p: 1 },
  ],
  op: 'add',
}

export const lessons = [
  defineLesson({
    id: 'dec.addsub.align',
    skill: 'dec.addsub',
    names: names(
      'Punkt unter Punkt',
      'Virgule sous virgule',
      'Virgola sotto virgola',
      'Point under point',
      'Punct sut punct',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('dec.addsub.lesson.explain', {
          fill: padded(t, { m: 27, p: 1 }, 2),
          eq: E.eq(E.add(E.num(rat(345, 100)), E.num(rat(27, 10))), E.num(rat(615, 100))),
        }),
        scene: columnTable(EXAMPLE, true, true),
      },
      { kind: 'example', generator: 'dec.addsub.basic', level: 2, seed: 'lesson', data: EXAMPLE },
      {
        kind: 'practice',
        generator: 'dec.addsub.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
