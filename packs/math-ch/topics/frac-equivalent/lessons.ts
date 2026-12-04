import { E } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import { fracExpr } from '../../src/lib.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

export const lessons = [
  defineLesson({
    id: 'frac.expand.bars',
    skill: 'frac.expand',
    names: names(
      'Erweitern: feiner schneiden',
      'Amplifier : couper plus fin',
      'Amplificare: tagliare più fine',
      'Expanding: cutting finer',
      'Extender: tagliar pli fin',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.expand.lesson.explain', { eq: E.eq(fracExpr(3, 4), fracExpr(9, 12)) }),
        scene: {
          type: 'fraction-bars',
          bars: [
            { parts: 4, shaded: 3, tone: 'a' },
            { parts: 8, shaded: 6, tone: 'b' },
            { parts: 12, shaded: 9, tone: 'c' },
          ],
        },
      },
      { kind: 'example', generator: 'frac.expand.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'frac.expand.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'frac.reduce.bars',
    skill: 'frac.reduce',
    names: names(
      'Kürzen: gröber schneiden',
      'Simplifier : couper plus gros',
      'Semplificare: tagliare più grosso',
      'Reducing: cutting coarser',
      'Scursanir: tagliar pli grond',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.reduce.lesson.explain', { eq: E.eq(fracExpr(6, 8), fracExpr(3, 4)) }),
        scene: {
          type: 'fraction-bars',
          bars: [
            { parts: 8, shaded: 6, tone: 'a' },
            { parts: 4, shaded: 3, tone: 'b' },
          ],
        },
      },
      { kind: 'example', generator: 'frac.reduce.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'frac.reduce.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
