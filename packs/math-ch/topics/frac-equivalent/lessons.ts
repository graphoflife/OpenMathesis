import { E } from '@openmathesis/core'
import { defineLesson, type FractionBarsScene } from '@openmathesis/pack-sdk'
import { fracExpr, NBSP } from '../../src/lib.ts'
import { relation, type CompareData } from './generators.ts'

/** 2/3 and 3/4, then both in twelfths (theory.md section 1). */
export const TWO_THIRDS_THREE_QUARTERS: FractionBarsScene = {
  type: 'fraction-bars',
  bars: [
    { parts: 3, shaded: 2, tone: 'a' },
    { parts: 4, shaded: 3, tone: 'b' },
    { parts: 12, shaded: 8, tone: 'a' },
    { parts: 12, shaded: 9, tone: 'b' },
  ],
}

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
      `Amplifier${NBSP}: couper plus fin`,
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
      `Simplifier${NBSP}: couper plus gros`,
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
  defineLesson({
    id: 'frac.compare.common',
    skill: 'frac.compare',
    names: names(
      'Vergleichen: gleich grosse Stücke machen',
      `Comparer${NBSP}: faire des parts de même taille`,
      'Confrontare: fare parti uguali',
      'Comparing: make the pieces the same size',
      'Cumparegliar: far tocs egualmain gronds',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.compare.lesson.explain', {
          eq1: E.eq(fracExpr(2, 3), fracExpr(8, 12)),
          eq2: E.eq(fracExpr(3, 4), fracExpr(9, 12)),
          rel: relation(t, fracExpr(2, 3), 'lt', fracExpr(3, 4)),
        }),
        scene: TWO_THIRDS_THREE_QUARTERS,
      },
      {
        kind: 'example',
        generator: 'frac.compare.basic',
        level: 2,
        seed: 'lesson',
        data: {
          form: 'relation',
          fractions: [
            { n: 2, d: 3 },
            { n: 3, d: 4 },
          ],
          method: 'common',
        } satisfies CompareData,
      },
      {
        kind: 'practice',
        generator: 'frac.compare.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
