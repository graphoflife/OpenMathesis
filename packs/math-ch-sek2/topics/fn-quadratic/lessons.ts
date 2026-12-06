/**
 * Lessons of fn.quadratic (theory.md section 8): way A (move the standard
 * parabola) and ways B and C (symmetry, completing the square) for the key
 * skill fn.quad.vertex, then the zeros and the three forms.
 */
import { E, rat } from '@openmathesis/core'
import { defineLesson, localized, type Point } from '@openmathesis/pack-sdk'
import type { FnQuadFormsData } from './forms.ts'
import { factoredExpr, fEq, normalExpr, vertexExpr, x, xSquared } from './quad.ts'
import type { FnQuadVertexData } from './vertex.ts'

const q = (n: number, d = 1) => rat(n, d)

/** Points of a(x − u)² + v for x from `from` to `to` in steps of 0.25. */
export function curve(a: number, u: number, v: number, from: number, to: number): Point[] {
  const points: Point[] = []
  for (let i = from * 4; i <= to * 4; i++) {
    const px = i / 4
    points.push([px, a * (px - u) ** 2 + v])
  }
  return points
}

/** y = x² and y = (x − 3)² − 4: the standard parabola moved by (3, −4). */
export const SHIFT_SCENE = {
  type: 'plane',
  x: [-4, 7],
  y: [-5, 9],
  points: [
    { x: 0, y: 0, label: 'O', tone: 'b' },
    { x: 3, y: -4, label: 'S', tone: 'a' },
  ],
  lines: [
    { kind: 'curve', points: curve(1, 0, 0, -3, 3), tone: 'b' },
    { kind: 'curve', points: curve(1, 3, -4, 0, 6), tone: 'a' },
  ],
} as const

/** f(x) = x² − 6x + 5 for x = 0 … 6: equal values lie symmetric about x = 3. */
export const SYMMETRY_TABLE = {
  type: 'table',
  rows: [
    ['x', 0, 1, 2, 3, 4, 5, 6],
    ['f(x)', 5, 0, -3, -4, -3, 0, 5],
  ],
  firstColumnHeader: true,
} as const

/** Way B, the classic example: 2x² − 8x + 3, S(2|−5). */
const NORMAL_EXAMPLE: FnQuadVertexData = {
  given: 'normal',
  ask: 'point',
  a: q(2),
  u: q(2),
  v: q(-5),
}

/** x² − 6x + 5 = (x − 3)² − 4 = (x − 1)(x − 5). */
export const FORMS_EXAMPLE: FnQuadFormsData = {
  task: 'to-vertex',
  a: q(1),
  u: q(3),
  v: q(-4),
}

const minus = (n: number) => E.add(x, E.num(-n))

export const lessons = [
  defineLesson({
    id: 'fn.quad.vertex.shift',
    skill: 'fn.quad.vertex',
    names: localized(
      'Die Normalparabel verschieben',
      'Déplacer la parabole de base',
      'Spostare la parabola di base',
      'Moving the standard parabola',
      'Spustar la parabola normala',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('fn.quad.vertex.lesson.shift', {
          std: E.eq(E.v('y'), xSquared),
          eq: E.eq(E.v('y'), vertexExpr(q(1), q(3), q(-4))),
          zero: E.eq(minus(3), E.num(0)),
        }),
        scene: SHIFT_SCENE,
      },
      {
        kind: 'explain',
        said: t.say('fn.quad.vertex.lesson.sign', {
          eq: E.eq(E.v('y'), vertexExpr(q(1), q(-3), q(2))),
          zero: E.eq(E.add(x, E.num(3)), E.num(0)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('fn.quad.vertex.lesson.a', { a: E.v('a') }),
      },
      { kind: 'example', generator: 'fn.quad.vertex.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'fn.quad.vertex.basic',
        level: 0,
        said: t.say('fn.quad.vertex.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.quad.vertex.symmetry',
    skill: 'fn.quad.vertex',
    names: localized(
      'Symmetrie und quadratische Ergänzung',
      'Symétrie et complétion du carré',
      'Simmetria e completamento del quadrato',
      'Symmetry and completing the square',
      'Simetria e cumplettaziun quadratica',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('fn.quad.vertex.lesson.symmetry', {
          f: fEq(normalExpr(q(1), q(-6), q(5))),
          axis: E.eq(x, E.num(3)),
        }),
        scene: SYMMETRY_TABLE,
      },
      {
        kind: 'explain',
        said: t.say('fn.quad.vertex.lesson.complete', {
          part: E.add(xSquared, E.mul(E.num(-6), x)),
          square: E.eq(E.pow(E.group(minus(3)), 2), normalExpr(q(1), q(-6), q(9))),
          result: E.eq(normalExpr(q(1), q(-6), q(5)), vertexExpr(q(1), q(3), q(-4))),
        }),
      },
      {
        kind: 'explain',
        said: t.say('fn.quad.vertex.lesson.formula', {
          u: E.eq(E.v('u'), E.neg(E.frac(E.v('b'), E.mul(E.num(2), E.v('a'))))),
        }),
      },
      {
        kind: 'example',
        generator: 'fn.quad.vertex.basic',
        level: 2,
        seed: 'lesson',
        data: NORMAL_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'fn.quad.vertex.basic',
        level: 1,
        said: t.say('fn.quad.vertex.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.quad.zeros.three-ways',
    skill: 'fn.quad.zeros',
    names: localized(
      'Nullstellen finden',
      'Trouver les zéros',
      'Trovare gli zeri',
      'Finding the zeros',
      'Chattar ils puncts zero',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('fn.quad.zeros.lesson.explain', {
          f: fEq(factoredExpr(q(2), q(1), q(5))),
          a: E.eq(x, E.num(1)),
          b: E.eq(x, E.num(5)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('fn.quad.zeros.lesson.vertex', {
          f: fEq(vertexExpr(q(1), q(3), q(-4))),
          sq: E.eq(E.pow(E.group(minus(3)), 2), E.num(4)),
          a: E.eq(x, E.num(1)),
          b: E.eq(x, E.num(5)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('fn.quad.zeros.lesson.count'),
        scene: SHIFT_SCENE,
      },
      { kind: 'example', generator: 'fn.quad.zeros.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'fn.quad.zeros.basic',
        level: 0,
        said: t.say('fn.quad.zeros.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.quad.forms.three-forms',
    skill: 'fn.quad.forms',
    names: localized(
      'Drei Formen, eine Funktion',
      'Trois formes, une fonction',
      'Tre forme, una funzione',
      'Three forms, one function',
      'Trais furmas, ina funcziun',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('fn.quad.forms.lesson.explain', {
          normal: fEq(normalExpr(q(1), q(-6), q(5))),
          vertex: fEq(vertexExpr(q(1), q(3), q(-4))),
          factored: fEq(factoredExpr(q(1), q(1), q(5))),
        }),
      },
      {
        kind: 'explain',
        said: t.say('fn.quad.forms.lesson.keep-a', {
          right: fEq(factoredExpr(q(2), q(-1), q(3))),
          wrong: fEq(factoredExpr(q(1), q(-1), q(3))),
        }),
      },
      {
        kind: 'example',
        generator: 'fn.quad.forms.basic',
        level: 2,
        seed: 'lesson',
        data: FORMS_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'fn.quad.forms.basic',
        level: 0,
        said: t.say('fn.quad.forms.lesson.practice'),
      },
    ],
  }),
]
