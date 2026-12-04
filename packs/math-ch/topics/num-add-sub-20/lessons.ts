import { E } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'
import type { Add20Data } from './generators.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** The focus example of theory.md: 8 + 5, filling up to ten. */
const EIGHT_PLUS_FIVE: Add20Data = { a: 8, b: 5, missing: 'sum' }

export const lessons = [
  defineLesson({
    id: 'num.bonds10.row',
    skill: 'num.bonds10',
    names: names(
      'Zehnerpartner',
      'Les compléments à 10',
      'Gli amici del 10',
      'Partners of ten',
      'Ils partenaris da diesch',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.bonds10.lesson.explain', {
          eq: E.eq(E.add(E.num(7), E.num(3)), E.num(10)),
        }),
        scene: {
          type: 'twenty-frame',
          counters: [
            { count: 7, tone: 'a' },
            { count: 3, tone: 'b' },
          ],
        },
      },
      { kind: 'example', generator: 'num.bonds10.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'num.bonds10.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.add20.cross.fill-ten',
    skill: 'num.add20.cross',
    names: names(
      'Über den Zehner: zuerst die 10 voll machen',
      `Passage de la dizaine${NBSP}: d’abord compléter à 10`,
      'Passaggio della decina: prima completare a 10',
      'Crossing ten: make ten first',
      'Sur la diesch: l’emprim cumplettar fin 10',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.add20.cross.lesson.explain', {
          task: E.add(E.num(8), E.num(5)),
          eq: E.eq(E.add(E.num(8), E.num(5)), E.num(13)),
        }),
        scene: {
          type: 'twenty-frame',
          counters: [
            { count: 8, tone: 'a' },
            { count: 5, tone: 'b' },
          ],
        },
      },
      {
        kind: 'example',
        generator: 'num.add20.cross.basic',
        level: 0,
        seed: 'lesson',
        data: EIGHT_PLUS_FIVE,
      },
      {
        kind: 'practice',
        generator: 'num.add20.cross.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
