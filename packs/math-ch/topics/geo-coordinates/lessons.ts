/** Lessons of geo.coordinates (theory.md section 8): walk then climb, the order, four quadrants, corners. */
import { defineLesson, localized, type PlaneScene } from '@openmathesis/pack-sdk'
import type { Read1Data } from './read1.ts'
import type { ShapesData } from './shapes.ts'

/** P(3|5) with the way from O: 3 to the right, then 5 up. */
export const WALK_CLIMB: PlaneScene = {
  type: 'plane',
  x: [0, 8],
  y: [0, 8],
  points: [{ x: 3, y: 5, label: 'P' }],
  lines: [
    { kind: 'segment', from: [0, 0], to: [3, 0], tone: 'b' },
    { kind: 'segment', from: [3, 0], to: [3, 5], tone: 'c' },
  ],
}

/** One point in each quadrant. */
export const FOUR_QUADRANTS: PlaneScene = {
  type: 'plane',
  x: [-6, 6],
  y: [-6, 6],
  points: [
    { x: 4, y: 2, label: 'A' },
    { x: -3, y: 4, label: 'B' },
    { x: -5, y: -2, label: 'C' },
    { x: 2, y: -4, label: 'D' },
  ],
}

export const lessons = [
  defineLesson({
    id: 'geo.coord.read1.walk-climb',
    skill: 'geo.coord.read1',
    names: localized(
      'Erst gehen, dann klettern',
      'D’abord marcher, puis grimper',
      'Prima camminare, poi salire',
      'Walk first, then climb',
      'Emprima ir, lura rampignar',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('geo.coord.lesson.walk.explain'), scene: WALK_CLIMB },
      { kind: 'explain', said: t.say('geo.coord.lesson.walk.rule') },
      { kind: 'example', generator: 'geo.coord.read1.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'geo.coord.read1.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.coord.read1.order',
    skill: 'geo.coord.read1',
    names: localized(
      'Die Reihenfolge zählt',
      'L’ordre compte',
      'L’ordine conta',
      'The order matters',
      'L’urden quinta',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.coord.lesson.order.explain'),
        scene: {
          type: 'plane',
          x: [0, 8],
          y: [0, 8],
          points: [
            { x: 3, y: 5, label: 'A' },
            { x: 5, y: 3, label: 'B', tone: 'b' },
          ],
        },
      },
      { kind: 'explain', said: t.say('geo.coord.lesson.order.lines') },
      {
        kind: 'example',
        generator: 'geo.coord.read1.basic',
        level: 2,
        seed: 'lesson',
        data: {
          form: 'pick',
          step: 1,
          max: 10,
          target: [6, 0],
          points: [
            [0, 6],
            [3, 4],
            [6, 0],
            [7, 1],
            [4, 3],
          ],
        } satisfies Read1Data,
      },
      {
        kind: 'practice',
        generator: 'geo.coord.read1.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.coord.read4.quadrants',
    skill: 'geo.coord.read4',
    names: localized(
      'Vier Quadranten',
      'Quatre quadrants',
      'Quattro quadranti',
      'Four quadrants',
      'Quatter quadrants',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('geo.coord.lesson.quadrants.explain') },
      { kind: 'explain', said: t.say('geo.coord.lesson.quadrants.names'), scene: FOUR_QUADRANTS },
      { kind: 'example', generator: 'geo.coord.read4.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'geo.coord.read4.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.coord.shapes.fourth-corner',
    skill: 'geo.coord.shapes',
    names: localized(
      'Das vierte Eck',
      'Le quatrième sommet',
      'Il quarto vertice',
      'The fourth corner',
      'Il quart cantun',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('geo.coord.lesson.corner.explain') },
      { kind: 'example', generator: 'geo.coord.shapes.basic', level: 0, seed: 'lesson' },
      { kind: 'explain', said: t.say('geo.coord.lesson.corner.move') },
      {
        kind: 'example',
        generator: 'geo.coord.shapes.basic',
        level: 2,
        seed: 'lesson',
        data: {
          form: 'corner',
          shape: 'parallelogram',
          corners: [
            [-4, -2],
            [1, -2],
            [3, 2],
          ],
          min: -6,
          max: 6,
        } satisfies ShapesData,
      },
      {
        kind: 'practice',
        generator: 'geo.coord.shapes.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
