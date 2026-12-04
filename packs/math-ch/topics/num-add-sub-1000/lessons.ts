import { E } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'
import type { Add1000Data } from './generators.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** The focus example of theory.md: 368 + 275, place by place. */
const FOCUS: Add1000Data = { a: 368, b: 275, missing: 'sum' }

export const lessons = [
  defineLesson({
    id: 'num.add1000.semi.place-value',
    skill: 'num.add1000.semi',
    names: names(
      'Stellenwerte extra: Hunderter, Zehner, Einer',
      `Position par position${NBSP}: centaines, dizaines, unités`,
      'Posizione per posizione: centinaia, decine, unità',
      'Place by place: hundreds, tens, ones',
      'Posiziun per posiziun: tschientainas, dieschinas, unitads',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.add1000.semi.lesson.explain', {
          task: E.add(E.num(368), E.num(275)),
          eq: E.eq(E.add(E.num(500), E.num(130), E.num(13)), E.num(643)),
        }),
        scene: {
          type: 'base-ten-blocks',
          groups: [
            { hundreds: 3, tens: 6, ones: 8, tone: 'a' },
            { hundreds: 2, tens: 7, ones: 5, tone: 'b' },
          ],
        },
      },
      {
        kind: 'example',
        generator: 'num.add1000.semi.basic',
        level: 2,
        seed: 'lesson',
        data: FOCUS,
      },
      {
        kind: 'practice',
        generator: 'num.add1000.semi.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
