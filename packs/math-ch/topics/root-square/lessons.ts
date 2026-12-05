/**
 * Lessons of root.square (theory.md section 8): the side of a square (A) and
 * undoing squaring with halved zeros and places (B, D) for the key skill
 * `root.square`; between two squares (C) for `root.estimate`.
 */
import { E, rat, type Rational } from '@openmathesis/core'
import { defineLesson, type AreaModelScene } from '@openmathesis/pack-sdk'
import {
  chain,
  mJoin,
  mNum,
  rootLine,
  rootOf,
  said,
  squareField,
  type RootEstimateData,
  type RootSquareData,
} from './generators.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** base² = value. */
export const squareEq = (base: number | Rational, value: number | Rational) =>
  E.eq(E.pow(E.num(base), 2), E.num(value))

/** A square of area 49 with side 7. */
const SQUARE_49: AreaModelScene = {
  type: 'area-model',
  rows: ['7'],
  cols: ['7'],
  rowSizes: [1],
  colSizes: [1],
  cells: [['49']],
}

export const lessons = [
  defineLesson({
    id: 'root.square.side',
    skill: 'root.square',
    names: names(
      'Die Seite eines Quadrats',
      'Le côté d’un carré',
      'Il lato di un quadrato',
      'The side of a square',
      'La vart d’in quadrat',
    ),
    cards: (t) => {
      const root49 = said(mJoin(t, 'eq', rootOf(t, rat(49)), mNum(t, 7)))
      return [
        {
          kind: 'explain',
          said: t.say('root.square.lesson.field', { eq: root49 }),
          scene: squareField(7),
        },
        {
          kind: 'explain',
          said: t.say('root.square.lesson.question', {
            calc: E.eq(E.mul(E.num(7), E.num(7)), E.num(49)),
            eq: root49,
          }),
          scene: SQUARE_49,
        },
        {
          kind: 'example',
          generator: 'root.square.basic',
          level: 0,
          seed: 'lesson-side',
          data: { form: 'root', a: rat(64), fraction: false } satisfies RootSquareData,
        },
        { kind: 'explain', said: t.say('root.square.lesson.check') },
        {
          kind: 'practice',
          generator: 'root.square.basic',
          level: 0,
          said: t.say('common.your-turn'),
        },
      ]
    },
  }),
  defineLesson({
    id: 'root.square.undo',
    skill: 'root.square',
    names: names(
      'Quadrieren rückgängig machen',
      'Défaire l’élévation au carré',
      'Tornare indietro dal quadrato',
      'Undoing squaring',
      'Turnar enavos dal quadrat',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('root.square.lesson.undo', {
          sq: squareEq(7, 49),
          root: said(mJoin(t, 'eq', rootOf(t, rat(49)), mNum(t, 7))),
        }),
      },
      {
        kind: 'explain',
        said: t.say('root.square.lesson.zeros', {
          sq: squareEq(60, 3600),
          root: said(mJoin(t, 'eq', rootOf(t, rat(3600)), mNum(t, 60))),
        }),
      },
      {
        kind: 'example',
        generator: 'root.square.basic',
        level: 2,
        seed: 'lesson-zeros',
        data: { form: 'root', a: rat(2500), fraction: false } satisfies RootSquareData,
      },
      {
        kind: 'explain',
        said: t.say('root.square.lesson.places', {
          sq: squareEq(rat(3, 10), rat(9, 100)),
          root: said(mJoin(t, 'eq', rootOf(t, rat(9, 100)), mNum(t, rat(3, 10)))),
          other: said(rootOf(t, rat(9, 10))),
          r: rat(3, 10),
        }),
      },
      {
        kind: 'example',
        generator: 'root.square.basic',
        level: 3,
        seed: 'lesson-places',
        data: { form: 'root', a: rat(144, 100), fraction: false } satisfies RootSquareData,
      },
      {
        kind: 'practice',
        generator: 'root.square.basic',
        level: 2,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'root.estimate.between',
    skill: 'root.estimate',
    names: names(
      'Zwischen zwei Quadratzahlen',
      'Entre deux carrés',
      'Tra due quadrati',
      'Between two square numbers',
      'Tranter dus dumbers quadrats',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('root.estimate.lesson.not-square', { a: 40, lo: 36, hi: 49 }),
        scene: {
          type: 'number-line',
          min: 30,
          max: 50,
          tick: 1,
          labelEvery: 5,
          marks: [
            { at: 36, tone: 'b' },
            { at: 40, tone: 'a' },
            { at: 49, tone: 'b' },
          ],
        },
      },
      {
        kind: 'explain',
        said: t.say('root.estimate.lesson.between', { chain: said(chain(t, 6, rat(40), 7)) }),
        scene: rootLine(t, rat(40), 6, 7),
      },
      {
        kind: 'explain',
        said: t.say('root.estimate.lesson.nearer', {
          a: 40,
          lo: 36,
          hi: 49,
          approx: said(mJoin(t, 'approx', rootOf(t, rat(40)), mNum(t, 6))),
        }),
      },
      {
        kind: 'example',
        generator: 'root.estimate.basic',
        level: 1,
        seed: 'lesson-nearest',
        data: { form: 'nearest', a: 40 } satisfies RootEstimateData,
      },
      {
        kind: 'practice',
        generator: 'root.estimate.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
