/** Lessons of geo.pythagoras (theory.md section 8): squares and the puzzle for the key skill. */
import { E } from '@openmathesis/core'
import { defineLesson, type FigureScene, localized } from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'
import { squaresFigure } from './common.ts'
import type { HypData } from './hyp.ts'
import type { LegData } from './leg.ts'
import type { ApplyData } from './apply.ts'

const sq = (x: number | string) => E.pow(typeof x === 'string' ? E.v(x) : E.num(x), 2)

/**
 * The puzzle proof for a = 3, b = 4 (theory.md section 1): left, four triangles around the tilted
 * square c²; right, the same four triangles as two rectangles beside the squares a² and b².
 */
export const PUZZLE: FigureScene = {
  type: 'figure',
  grid: { width: 15, height: 7 },
  items: [
    {
      kind: 'polygon',
      points: [
        [3, 0],
        [7, 3],
        [4, 7],
        [0, 4],
      ],
      fill: true,
      tone: 'c',
    },
    {
      kind: 'polygon',
      points: [
        [0, 0],
        [3, 0],
        [0, 4],
      ],
    },
    {
      kind: 'polygon',
      points: [
        [7, 0],
        [7, 3],
        [3, 0],
      ],
    },
    {
      kind: 'polygon',
      points: [
        [7, 7],
        [4, 7],
        [7, 3],
      ],
    },
    {
      kind: 'polygon',
      points: [
        [0, 7],
        [0, 4],
        [4, 7],
      ],
    },
    {
      kind: 'polygon',
      points: [
        [8, 0],
        [11, 0],
        [11, 3],
        [8, 3],
      ],
      fill: true,
      tone: 'a',
    },
    {
      kind: 'polygon',
      points: [
        [11, 3],
        [15, 3],
        [15, 7],
        [11, 7],
      ],
      fill: true,
      tone: 'b',
    },
    {
      kind: 'polygon',
      points: [
        [11, 0],
        [15, 0],
        [15, 3],
      ],
    },
    {
      kind: 'polygon',
      points: [
        [11, 0],
        [11, 3],
        [15, 3],
      ],
    },
    {
      kind: 'polygon',
      points: [
        [8, 3],
        [11, 3],
        [11, 7],
      ],
    },
    {
      kind: 'polygon',
      points: [
        [8, 3],
        [8, 7],
        [11, 7],
      ],
    },
  ],
}

/** The 5-12-13 triangle with the leg b asked. */
const LEG_FIGURE: FigureScene = {
  type: 'figure',
  items: [
    {
      kind: 'polygon',
      points: [
        [0, 0],
        [12, 0],
        [0, 5],
      ],
      sideLabels: ['?', 'c = 13 cm', 'a = 5 cm'],
      rightAngles: [0],
    },
  ],
}

/** A rectangle 8 × 6 with its diagonal: two right triangles. */
const RECT_FIGURE: FigureScene = {
  type: 'figure',
  items: [
    {
      kind: 'polygon',
      points: [
        [0, 0],
        [8, 0],
        [8, 6],
        [0, 6],
      ],
      sideLabels: ['8 m', '6 m', null, null],
      rightAngles: [0, 1, 2, 3],
    },
    { kind: 'segment', from: [0, 0], to: [8, 6], label: '?', tone: 'a' },
  ],
}

export const HYP_EXAMPLE: HypData = {
  form: 'hyp',
  tri: { legs: [6, 8], hyp: 10, names: ['a', 'b', 'c'], orient: 0, unit: 'cm', bare: false },
}

export const LEG_EXAMPLE: LegData = {
  tri: { legs: [5, 12], hyp: 13, names: ['a', 'b', 'c'], orient: 0, unit: 'cm', bare: false },
  asked: 1,
}

export const lessons = [
  defineLesson({
    id: 'geo.pyth.hyp.squares',
    skill: 'geo.pyth.hyp',
    names: localized(
      'Quadrate über den Seiten',
      'Des carrés sur les côtés',
      'Quadrati sui lati',
      'Squares on the sides',
      'Quadrats sin las varts',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.pyth.hyp.lesson.squares', {
          eq: E.eq(E.add(sq('a'), sq('b')), sq('c')),
          sum: E.eq(E.add(E.num(9), E.num(16)), E.num(25)),
        }),
        scene: squaresFigure(3, 4, false),
      },
      {
        kind: 'explain',
        said: t.say('geo.pyth.hyp.lesson.recipe'),
      },
      {
        kind: 'example',
        generator: 'geo.pyth.hyp.basic',
        level: 1,
        seed: 'lesson',
        data: HYP_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'geo.pyth.hyp.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.pyth.hyp.puzzle',
    skill: 'geo.pyth.hyp',
    names: localized(
      'Das Puzzle: Warum der Satz stimmt',
      `Le puzzle${NBSP}: pourquoi le théorème est vrai`,
      'Il puzzle: perché il teorema è vero',
      'The puzzle: why the theorem is true',
      'Il puzzle: pertge che la sentenza è vaira',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.pyth.hyp.lesson.puzzle'),
        scene: PUZZLE,
      },
      {
        kind: 'explain',
        said: t.say('geo.pyth.hyp.lesson.puzzle-end', {
          eq: E.eq(E.add(sq('a'), sq('b')), sq('c')),
        }),
      },
      {
        kind: 'example',
        generator: 'geo.pyth.hyp.basic',
        level: 2,
        seed: 'lesson',
        data: {
          form: 'which',
          tri: {
            legs: [8, 6],
            hyp: 10,
            names: ['c', 'a', 'b'],
            orient: 4,
            unit: 'cm',
            bare: false,
          },
        } satisfies HypData,
      },
      {
        kind: 'practice',
        generator: 'geo.pyth.hyp.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.pyth.leg.subtract',
    skill: 'geo.pyth.leg',
    names: localized(
      'Kathete: Quadrate subtrahieren',
      `Cathète${NBSP}: soustraire les carrés`,
      'Cateto: sottrarre i quadrati',
      'A leg: subtract the squares',
      'Catheta: subtrahar ils quadrats',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.pyth.leg.lesson.explain', {
          eq: E.eq(sq('b'), E.sub(sq('c'), sq('a'))),
        }),
        scene: LEG_FIGURE,
      },
      {
        kind: 'example',
        generator: 'geo.pyth.leg.basic',
        level: 0,
        seed: 'lesson',
        data: LEG_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'geo.pyth.leg.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.pyth.apply.find-triangle',
    skill: 'geo.pyth.apply',
    names: localized(
      'Das rechtwinklige Dreieck finden',
      'Trouver le triangle rectangle',
      'Trovare il triangolo rettangolo',
      'Finding the right triangle',
      'Chattar il triangel cun angel dretg',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('geo.pyth.apply.lesson.explain'), scene: RECT_FIGURE },
      {
        kind: 'example',
        generator: 'geo.pyth.apply.basic',
        level: 1,
        seed: 'lesson',
        data: { form: 'ladder', foot: 1.4, height: 4.8, len: 5, ask: 'height' } satisfies ApplyData,
      },
      {
        kind: 'example',
        generator: 'geo.pyth.apply.basic',
        level: 2,
        seed: 'lesson',
        data: { form: 'dist', from: [1, 2], to: [4, 6] } satisfies ApplyData,
      },
      {
        kind: 'practice',
        generator: 'geo.pyth.apply.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
