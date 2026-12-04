import { E } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import { fracExpr } from '../../src/lib.ts'
import type { AddUnlikeData } from './generators.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** The example of PLAN.md 7.3. */
const QUARTER_PLUS_SIXTH: AddUnlikeData = { a: 1, b: 4, c: 1, d: 6 }

export const lessons = [
  defineLesson({
    id: 'frac.add.like.count',
    skill: 'frac.add.like',
    names: names(
      'Gleich grosse Stücke zusammenzählen',
      'Compter des parts de même taille',
      'Contare parti uguali',
      'Counting pieces of the same size',
      'Dumbrar parts tuttina grondas',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.add.like.lesson.explain', {
          eq: E.eq(E.add(fracExpr(2, 7), fracExpr(3, 7)), fracExpr(5, 7)),
        }),
        scene: {
          type: 'fraction-bars',
          bars: [
            { parts: 7, shaded: 2, tone: 'a' },
            { parts: 7, shaded: 3, tone: 'b' },
            { parts: 7, shaded: 5, tone: 'c' },
          ],
        },
      },
      { kind: 'example', generator: 'frac.add.like.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'frac.add.like.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'frac.add.unlike.twelfths',
    skill: 'frac.add.unlike',
    names: names(
      'Verschieden grosse Stücke: gleich machen',
      'Des parts de tailles différentes : les rendre égales',
      'Parti di grandezza diversa: renderle uguali',
      'Pieces of different sizes: make them equal',
      'Parts da grondezza differenta: far ellas tuttina grondas',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.add.unlike.lesson.explain', {
          f1: fracExpr(1, 4),
          f2: fracExpr(1, 6),
          eq: E.eq(E.add(fracExpr(3, 12), fracExpr(2, 12)), fracExpr(5, 12)),
        }),
        scene: {
          type: 'fraction-bars',
          bars: [
            { parts: 4, shaded: 1, tone: 'a' },
            { parts: 6, shaded: 1, tone: 'b' },
            { parts: 12, shaded: 3, tone: 'a' },
            { parts: 12, shaded: 2, tone: 'b' },
          ],
        },
      },
      {
        kind: 'example',
        generator: 'frac.add.unlike.basic',
        level: 1,
        seed: 'lesson',
        data: QUARTER_PLUS_SIXTH,
      },
      {
        kind: 'practice',
        generator: 'frac.add.unlike.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
