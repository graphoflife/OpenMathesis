/**
 * Lessons of vec.lines (theory.md section 8): a line as a walk (A) and as a table of equal
 * steps for the key skill vec.line; insert and solve (C) for two lines and for a line and a
 * plane; the normal vector rules the plane (B).
 */
import { defineLesson, localized } from '@openmathesis/pack-sdk'
import { lineSaid, planeSaid, vecSaid } from './common.ts'
import { DISTANCE_EXAMPLE, INTERSECT_EXAMPLE } from './intersect.ts'
import { LINE_EXAMPLE, stepTable } from './line.ts'
import { PLANE_EXAMPLE } from './plane.ts'
import { MEET_EXAMPLE } from './position.ts'

export const lessons = [
  defineLesson({
    id: 'vec.line.walk',
    skill: 'vec.line',
    names: localized(
      'Eine Gerade als Weg',
      'Une droite comme chemin',
      'Una retta come cammino',
      'A line as a walk',
      'Ina lingia sco via',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('vec.line.lesson.walk', { g: lineSaid(t, 'g', [1, 2, 4], [2, -1, 2], 't') }),
      },
      { kind: 'explain', said: t.say('vec.line.lesson.components') },
      {
        kind: 'example',
        generator: 'vec.line.basic',
        level: 0,
        seed: 'lesson',
        data: LINE_EXAMPLE,
      },
      { kind: 'example', generator: 'vec.line.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'vec.line.basic',
        level: 0,
        said: t.say('vec.line.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'vec.line.table',
    skill: 'vec.line',
    names: localized(
      'Punkte in gleichen Schritten',
      'Des points à pas égaux',
      'Punti a passi uguali',
      'Points in equal steps',
      'Puncts en pass eguals',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('vec.line.lesson.table', { v: vecSaid(t, [2, -1, 2], '\\vec{v}') }),
        scene: stepTable([1, 2, 4], [2, -1, 2]),
      },
      { kind: 'explain', said: t.say('vec.line.lesson.two-points') },
      { kind: 'example', generator: 'vec.line.basic', level: 2, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'vec.line.basic',
        level: 2,
        said: t.say('vec.line.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'vec.line.position.insert',
    skill: 'vec.line.position',
    names: localized(
      'Vier Fälle, eine Methode',
      'Quatre cas, une méthode',
      'Quattro casi, un metodo',
      'Four cases, one method',
      'Quatter cas, ina metoda',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('vec.line.position.lesson.cases') },
      { kind: 'explain', said: t.say('vec.line.position.lesson.method') },
      {
        kind: 'example',
        generator: 'vec.line.position.basic',
        level: 2,
        seed: 'lesson',
        data: MEET_EXAMPLE,
      },
      { kind: 'example', generator: 'vec.line.position.basic', level: 3, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'vec.line.position.basic',
        level: 0,
        said: t.say('vec.line.position.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'vec.plane.normal',
    skill: 'vec.plane',
    names: localized(
      'Der Normalenvektor bestimmt die Ebene',
      'Le vecteur normal détermine le plan',
      'Il vettore normale determina il piano',
      'The normal vector rules the plane',
      'Il vectur normal determinescha il plaun',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('vec.plane.lesson.normal', { e: planeSaid(t, [2, -1, 2], 6) }),
      },
      { kind: 'example', generator: 'vec.plane.basic', level: 0, seed: 'lesson' },
      { kind: 'explain', said: t.say('vec.plane.lesson.three-points') },
      {
        kind: 'example',
        generator: 'vec.plane.basic',
        level: 4,
        seed: 'lesson',
        data: PLANE_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'vec.plane.basic',
        level: 0,
        said: t.say('vec.plane.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'vec.plane.intersect.insert',
    skill: 'vec.plane.intersect',
    names: localized(
      'Einsetzen und lösen',
      'Substituer et résoudre',
      'Sostituire e risolvere',
      'Insert and solve',
      'Inserir e schliar',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('vec.plane.intersect.lesson.insert') },
      {
        kind: 'example',
        generator: 'vec.plane.intersect.basic',
        level: 1,
        seed: 'lesson',
        data: INTERSECT_EXAMPLE,
      },
      { kind: 'explain', said: t.say('vec.plane.intersect.lesson.distance') },
      {
        kind: 'example',
        generator: 'vec.plane.intersect.basic',
        level: 2,
        seed: 'lesson',
        data: DISTANCE_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'vec.plane.intersect.basic',
        level: 0,
        said: t.say('vec.plane.intersect.lesson.practice'),
      },
    ],
  }),
]
