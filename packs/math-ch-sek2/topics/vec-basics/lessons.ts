/**
 * Lessons of vec.basics (theory.md section 8): steps on a map for vec.coords and vec.length (way A),
 * shadows and the angle for the key skill vec.dot (way B) with a second lesson from the cosine rule,
 * and the area that makes the cross product (way C).
 */
import { defineLesson, localized, type Scene, type Toolkit } from '@openmathesis/pack-sdk'
import { lower, pointSaid, vecSaid } from './vec.ts'

/** A(1 | 2) and B(4 | 6) with the arrow between them. */
export const ARROW_SCENE: Scene = {
  type: 'plane',
  x: [-1, 7],
  y: [-1, 8],
  points: [
    { x: 1, y: 2, label: 'A', tone: 'b' },
    { x: 4, y: 6, label: 'B', tone: 'a' },
  ],
  lines: [
    { kind: 'segment', from: [1, 2], to: [4, 2], tone: 'b', label: '3' },
    { kind: 'segment', from: [4, 2], to: [4, 6], tone: 'b', label: '4' },
    { kind: 'segment', from: [1, 2], to: [4, 6], tone: 'a', label: '5' },
  ],
}

/** The parallelogram spanned by a = (4, 1) and b = (1, 3). */
export const PARALLELOGRAM_SCENE: Scene = {
  type: 'plane',
  x: [-1, 6],
  y: [-1, 5],
  points: [{ x: 0, y: 0, label: 'O', tone: 'b' }],
  polygons: [
    {
      points: [
        [0, 0],
        [4, 1],
        [5, 4],
        [1, 3],
      ],
      tone: 'a',
      fill: true,
    },
  ],
  lines: [
    { kind: 'segment', from: [0, 0], to: [4, 1], tone: 'b', label: 'a' },
    { kind: 'segment', from: [0, 0], to: [1, 3], tone: 'b', label: 'b' },
  ],
}

const ab = (t: Toolkit) => ({
  a: vecSaid(t, [3, 4], lower('a')),
  b: vecSaid(t, [4, 3], lower('b')),
})

export const lessons = [
  defineLesson({
    id: 'vec.coords.steps',
    skill: 'vec.coords',
    names: localized(
      'Schritte auf der Karte',
      'Des pas sur la carte',
      'Passi sulla mappa',
      'Steps on a map',
      'Pass sin la charta',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('vec.coords.lesson.steps', {
          A: pointSaid(t, 'A', [1, 2]),
          B: pointSaid(t, 'B', [4, 6]),
          v: vecSaid(t, [3, 4]),
        }),
        scene: ARROW_SCENE,
      },
      { kind: 'explain', said: t.say('vec.coords.lesson.end-minus-start') },
      { kind: 'example', generator: 'vec.coords.basic', level: 0, seed: 'lesson' },
      { kind: 'explain', said: t.say('vec.coords.lesson.combine') },
      { kind: 'example', generator: 'vec.coords.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'vec.coords.basic',
        level: 0,
        said: t.say('vec.coords.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'vec.length.pythagoras',
    skill: 'vec.length',
    names: localized(
      'Länge mit Pythagoras',
      'La norme avec Pythagore',
      'Il modulo con Pitagora',
      'Length with Pythagoras',
      'Lunghezza cun Pitagoras',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('vec.length.lesson.explain', { v: vecSaid(t, [3, 4]) }),
        scene: ARROW_SCENE,
      },
      { kind: 'explain', said: t.say('vec.length.lesson.space') },
      { kind: 'explain', said: t.say('vec.length.lesson.distance') },
      { kind: 'example', generator: 'vec.length.basic', level: 2, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'vec.length.basic',
        level: 0,
        said: t.say('vec.length.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'vec.dot.shadow',
    skill: 'vec.dot',
    names: localized(
      'Skalarprodukt und Winkel',
      'Produit scalaire et angle',
      'Prodotto scalare e angolo',
      'Dot product and angle',
      'Product scalar ed angul',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('vec.dot.lesson.meaning') },
      { kind: 'explain', said: t.say('vec.dot.lesson.compute', ab(t)) },
      { kind: 'explain', said: t.say('vec.dot.lesson.angle') },
      { kind: 'example', generator: 'vec.dot.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'vec.dot.basic',
        level: 0,
        said: t.say('vec.dot.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'vec.dot.cosine-rule',
    skill: 'vec.dot',
    names: localized(
      'Aus dem Kosinussatz',
      'À partir du théorème du cosinus',
      'Dal teorema del coseno',
      'From the cosine rule',
      'Ord la regla dal cosinus',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('vec.dot.lesson.cosine-rule') },
      { kind: 'explain', said: t.say('vec.dot.lesson.expand') },
      { kind: 'explain', said: t.say('vec.dot.lesson.right-angle') },
      { kind: 'example', generator: 'vec.dot.basic', level: 2, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'vec.dot.basic',
        level: 2,
        said: t.say('vec.dot.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'vec.cross.area',
    skill: 'vec.cross',
    names: localized(
      'Die Fläche macht das Vektorprodukt',
      'L’aire fait le produit vectoriel',
      'L’area fa il prodotto vettoriale',
      'The area makes the cross product',
      'La surfatscha fa il product vectorial',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('vec.cross.lesson.plane', {
          a: vecSaid(t, [4, 1], lower('a')),
          b: vecSaid(t, [1, 3], lower('b')),
        }),
        scene: PARALLELOGRAM_SCENE,
      },
      { kind: 'explain', said: t.say('vec.cross.lesson.space') },
      { kind: 'explain', said: t.say('vec.cross.lesson.pattern') },
      { kind: 'example', generator: 'vec.cross.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'vec.cross.basic',
        level: 0,
        said: t.say('vec.cross.lesson.practice'),
      },
    ],
  }),
]
