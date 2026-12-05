import { E } from '@openmathesis/core'
import { defineLesson, type NumberLineScene } from '@openmathesis/pack-sdk'
import { fracExpr, NBSP } from '../../src/lib.ts'
import { relation } from '../frac-equivalent/generators.ts'
import type { AddSubMixedData, AddUnlikeData, SubUnlikeData } from './generators.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** The example of PLAN.md 7.3. */
export const QUARTER_PLUS_SIXTH: AddUnlikeData = { a: 1, b: 4, c: 1, d: 6 }
/** 1/2 + 1/3, the classic size check of theory.md section 1. */
export const HALF_PLUS_THIRD: AddUnlikeData = { a: 1, b: 2, c: 1, d: 3 }
const HALF_MINUS_THIRD: SubUnlikeData = { a: 1, b: 2, c: 1, d: 3 }
/** 3 1/4 − 1 3/4, the exchange of theory.md section 1. */
export const EXCHANGE_EXAMPLE: AddSubMixedData = {
  op: 'sub',
  x: { w: 3, n: 1, d: 4 },
  y: { w: 1, n: 3, d: 4 },
}

/** 2 3/8 + 1 7/8 on the number line: one whole, then seven eighths. */
const MIXED_JUMPS: NumberLineScene = {
  type: 'number-line',
  min: 0,
  max: 5,
  tick: 0.125,
  labelEvery: 8,
  fractions: { den: 8, mixed: true },
  marks: [
    { at: 2.375, tone: 'a' },
    { at: 4.25, tone: 'c' },
  ],
  jumps: [
    { from: 2.375, to: 3.375, label: '+1' },
    { from: 3.375, to: 4.25, label: '+7/8' },
  ],
}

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
    id: 'frac.sub.like.count',
    skill: 'frac.sub.like',
    names: names(
      'Gleich grosse Stücke wegnehmen',
      'Enlever des parts de même taille',
      'Togliere parti uguali',
      'Taking away pieces of the same size',
      'Prender davent parts tuttina grondas',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.sub.like.lesson.explain', {
          eq: E.eq(E.sub(fracExpr(5, 8), fracExpr(2, 8)), fracExpr(3, 8)),
        }),
        scene: {
          type: 'fraction-bars',
          bars: [
            { parts: 8, shaded: 5, tone: 'a' },
            { parts: 8, shaded: 2, tone: 'b' },
            { parts: 8, shaded: 3, tone: 'c' },
          ],
        },
      },
      { kind: 'example', generator: 'frac.sub.like.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'frac.sub.like.basic',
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
      `Des parts de tailles différentes${NBSP}: les rendre égales`,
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
  defineLesson({
    id: 'frac.add.unlike.size-check',
    skill: 'frac.add.unlike',
    names: names(
      'Warum man Nenner nicht addiert',
      'Pourquoi on n’additionne pas les dénominateurs',
      'Perché non si addizionano i denominatori',
      'Why denominators are not added',
      'Pertge che ins na addescha betg ils numnaders',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.add.unlike.lesson.size-check', {
          claim: E.eq(E.add(fracExpr(1, 2), fracExpr(1, 3)), fracExpr(2, 5)),
          rel: relation(t, fracExpr(2, 5), 'lt', fracExpr(1, 2)),
          eq: E.eq(E.add(fracExpr(3, 6), fracExpr(2, 6)), fracExpr(5, 6)),
        }),
        scene: {
          type: 'fraction-bars',
          bars: [
            { parts: 2, shaded: 1, tone: 'a' },
            { parts: 5, shaded: 2, tone: 'b' },
            { parts: 6, shaded: 5, tone: 'c' },
          ],
        },
      },
      {
        kind: 'example',
        generator: 'frac.add.unlike.basic',
        level: 1,
        seed: 'lesson',
        data: HALF_PLUS_THIRD,
      },
      {
        kind: 'practice',
        generator: 'frac.add.unlike.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'frac.sub.unlike.common',
    skill: 'frac.sub.unlike',
    names: names(
      'Subtrahieren mit gemeinsamem Nenner',
      'Soustraire avec un dénominateur commun',
      'Sottrarre con un denominatore comune',
      'Subtracting with a common denominator',
      'Subtrahar cun in numnader cuminaivel',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.sub.unlike.lesson.explain', {
          f1: fracExpr(1, 2),
          f2: fracExpr(1, 3),
          eq: E.eq(E.sub(fracExpr(3, 6), fracExpr(2, 6)), fracExpr(1, 6)),
        }),
        scene: {
          type: 'fraction-bars',
          bars: [
            { parts: 2, shaded: 1, tone: 'a' },
            { parts: 3, shaded: 1, tone: 'b' },
            { parts: 6, shaded: 3, tone: 'a' },
            { parts: 6, shaded: 2, tone: 'b' },
          ],
        },
      },
      {
        kind: 'example',
        generator: 'frac.sub.unlike.basic',
        level: 1,
        seed: 'lesson',
        data: HALF_MINUS_THIRD,
      },
      {
        kind: 'practice',
        generator: 'frac.sub.unlike.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'frac.addsub.mixed.wholes',
    skill: 'frac.addsub.mixed',
    names: names(
      'Ganze zu Ganzen, Brüche zu Brüchen',
      'Les entiers avec les entiers, les fractions avec les fractions',
      'Interi con interi, frazioni con frazioni',
      'Wholes with wholes, fractions with fractions',
      'Entirs cun entirs, fracziuns cun fracziuns',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.addsub.mixed.lesson.explain', {
          wholes: E.eq(E.add(E.num(2), E.num(1)), E.num(3)),
          fractions: E.eq(E.add(fracExpr(3, 8), fracExpr(7, 8)), fracExpr(10, 8)),
          carry: E.eq(fracExpr(10, 8), E.mixed(1, 2, 8)),
          eq: E.eq(E.add(E.mixed(2, 3, 8), E.mixed(1, 7, 8)), E.mixed(4, 1, 4)),
        }),
        scene: MIXED_JUMPS,
      },
      {
        kind: 'example',
        generator: 'frac.addsub.mixed.basic',
        level: 1,
        seed: 'lesson',
        data: EXCHANGE_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'frac.addsub.mixed.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
