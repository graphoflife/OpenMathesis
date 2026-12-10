/**
 * Lessons of fn.linear (theory.md section 8). fn.equation, the key skill, has two: way A (steps in
 * the table) and way C (story first). fn.slope takes way B (walk on the graph).
 */
import { E, rat } from '@openmathesis/core'
import {
  defineLesson,
  localized,
  moneyArgs,
  type PlaneScene,
  type TableScene,
} from '@openmathesis/pack-sdk'
import type { FnEquationData } from './equation.ts'
import { insertTerm, lineEq, linePlane, triangle } from './shared.ts'

const table = (xs: readonly number[], ys: readonly (number | string | null)[]): TableScene => ({
  type: 'table',
  rows: [
    ['x', ...xs],
    ['y', ...ys],
  ],
  firstColumnHeader: true,
})

/** Way C: the taxi, Fr. 6.– to get in and Fr. 3.50 per km (theory.md section 8). */
export const TAXI_EXAMPLE: FnEquationData = {
  form: 'story',
  story: 'taxi',
  r: 7,
  d: 2,
  q: 6,
  x1: 0,
  x2: 0,
}

/** y = 2x + 1 with a slope triangle from Q(0|1) (summary and lessons). */
export const LINE_PICTURE: PlaneScene = linePlane(rat(2), 1, {
  points: [
    { x: 0, y: 1, label: 'Q', tone: 'a' },
    { x: 1, y: 3, label: 'B', tone: 'a' },
  ],
  lines: triangle(0, 1, 1, 2),
})

export const lessons = [
  defineLesson({
    id: 'fn.table.machine',
    skill: 'fn.table',
    names: localized(
      'Die Regel als Maschine',
      'La règle comme une machine',
      'La regola come una macchina',
      'The rule as a machine',
      'La regla sco maschina',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('fn.table.lesson.machine', {
          eq: lineEq(rat(2), rat(1)),
          calc: E.eq(insertTerm(rat(2), 1, 3), E.num(7)),
        }),
        scene: table([0, 1, 2, 3], [1, 3, 5, 7]),
      },
      {
        kind: 'explain',
        said: t.say('fn.table.lesson.negative', {
          calc: E.eq(insertTerm(rat(2), 1, -3), E.num(-5)),
        }),
      },
      { kind: 'example', generator: 'fn.table.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'fn.table.basic',
        level: 0,
        said: t.say('fn.table.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.graph.read.walk',
    skill: 'fn.graph.read',
    names: localized(
      'Am Graphen ablesen',
      'Lire sur le graphique',
      'Leggere sul grafico',
      'Reading off the graph',
      'Leger sin il grafic',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('fn.graph.read.lesson.walk'),
        scene: linePlane(rat(1), 2, {
          points: [{ x: 4, y: 6, label: 'P', tone: 'a' }],
          lines: [
            { kind: 'segment', from: [4, 0], to: [4, 6], tone: 'b' },
            { kind: 'segment', from: [4, 6], to: [0, 6], tone: 'c' },
          ],
        }),
      },
      { kind: 'explain', said: t.say('fn.graph.read.lesson.labels') },
      { kind: 'example', generator: 'fn.graph.read.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'fn.graph.read.basic',
        level: 0,
        said: t.say('fn.graph.read.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.slope.walk',
    skill: 'fn.slope',
    names: localized(
      'Auf der Geraden gehen',
      'Marcher sur la droite',
      'Camminare sulla retta',
      'Walking on the line',
      'Ir sin la lingia',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('fn.slope.lesson.walk'), scene: LINE_PICTURE },
      {
        kind: 'explain',
        said: t.say('fn.slope.lesson.falling'),
        scene: linePlane(rat(-1), 3, { lines: triangle(1, 2, 1, -1) }),
      },
      {
        kind: 'explain',
        said: t.say('fn.slope.lesson.big-triangle'),
        scene: linePlane(rat(1, 2), 1, {
          lines: [...(triangle(-4, -1, 2, 1) ?? []), ...(triangle(2, 2, 4, 2) ?? [])],
        }),
      },
      { kind: 'example', generator: 'fn.slope.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'fn.slope.basic',
        level: 0,
        said: t.say('fn.slope.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.equation.table',
    skill: 'fn.equation',
    names: localized(
      'Schritte in der Tabelle',
      'Les pas dans le tableau',
      'I passi nella tabella',
      'Steps in the table',
      'Pass en la tabella',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('fn.equation.lesson.table', { eq: lineEq(rat(3), rat(2)) }),
        scene: table([0, 1, 2, 3], [2, 5, 8, 11]),
      },
      {
        kind: 'explain',
        said: t.say('fn.equation.lesson.check', {
          calc: E.eq(insertTerm(rat(3), 2, 3), E.num(11)),
        }),
      },
      { kind: 'example', generator: 'fn.equation.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'fn.equation.basic',
        level: 1,
        said: t.say('fn.equation.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.equation.story',
    skill: 'fn.equation',
    names: localized(
      'Zuerst die Geschichte',
      'D’abord l’histoire',
      'Prima la storia',
      'Story first',
      'L’emprim l’istorgia',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('fn.equation.lesson.story', {
          ...moneyArgs(t, [350, 600]),
          eq: lineEq(rat(7, 2), rat(6), true),
        }),
      },
      {
        kind: 'explain',
        said: t.say('fn.equation.lesson.graph', { eq: lineEq(rat(2), rat(1)) }),
        scene: LINE_PICTURE,
      },
      {
        kind: 'example',
        generator: 'fn.equation.basic',
        level: 4,
        seed: 'lesson',
        data: TAXI_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'fn.equation.basic',
        level: 0,
        said: t.say('fn.equation.lesson.practice'),
      },
    ],
  }),
]
