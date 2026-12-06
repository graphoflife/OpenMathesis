/**
 * Lessons of fn.poly (theory.md section 8): way A (symmetry from the sign) for fn.power, way B
 * (move the point, not the curve) for fn.transform, way C (the zero product law) and the
 * substitution u = x² as the two lessons of the key skill fn.poly.zeros, way D (divide out a zero)
 * for fn.poly.division: long division first, Horner's scheme as the shortcut.
 */
import { E } from '@openmathesis/core'
import { defineLesson, localized, type Point } from '@openmathesis/pack-sdk'
import type { FnPolyDivisionData } from './division.ts'
import { call, factoredExpr, polyExpr, x } from './poly.ts'
import type { FnTransformData } from './transform.ts'
import { q } from './poly.ts'

/** Points of xⁿ for x from `from` to `to` in steps of 0.1. */
function curve(n: number, from: number, to: number): Point[] {
  const points: Point[] = []
  for (let i = Math.round(from * 10); i <= Math.round(to * 10); i++) {
    const px = i / 10
    points.push([px, px ** n])
  }
  return points
}

/** y = x² and y = x³ near the origin: (1 | 1) on both, (−1 | 1) and (−1 | −1). */
export const POWER_SCENE = {
  type: 'plane',
  x: [-3, 3],
  y: [-5, 5],
  points: [
    { x: 1, y: 1, label: 'P', tone: 'a' },
    { x: -1, y: 1, tone: 'a' },
    { x: -1, y: -1, tone: 'b' },
  ],
  lines: [
    { kind: 'curve', points: curve(2, -2.2, 2.2), tone: 'a' },
    { kind: 'curve', points: curve(3, -1.7, 1.7), tone: 'b' },
  ],
} as const

/** Values of x² and x³ for x = −2 … 2. */
export const POWER_TABLE = {
  type: 'table',
  rows: [
    ['x', -2, -1, 0, 1, 2],
    ['x²', 4, 1, 0, 1, 4],
    ['x³', -8, -1, 0, 1, 8],
  ],
  firstColumnHeader: true,
} as const

/** g(x) = ½·f(2(x + 1)) − 3 with f(x) = x³: (2 | 8) goes to (0 | 1). */
export const TRANSFORM_EXAMPLE: FnTransformData = {
  ask: 'point',
  n: 3,
  a: q(1, 2),
  b: q(2),
  c: -1,
  d: -3,
  px: 2,
}

/** x³ − 6x² + 11x − 6 divided by (x − 1). */
export const DIVISION_EXAMPLE: FnPolyDivisionData = {
  ask: 'quotient',
  lead: 1,
  roots: [1, 2, 3],
  a: 1,
}

/** The point table of TRANSFORM_EXAMPLE, column by column. */
const TRANSFORM_TABLE = {
  type: 'table',
  rows: [
    ['x', 2, '2 : 2 = 1', '1 − 1 = 0'],
    ['y', 8, '½ · 8 = 4', '4 − 3 = 1'],
  ],
  firstColumnHeader: true,
} as const

const cubic = polyExpr([1, -6, 11, -6])

export const lessons = [
  defineLesson({
    id: 'fn.power.symmetry',
    skill: 'fn.power',
    names: localized(
      'Gerade und ungerade Potenzen',
      'Puissances paires et impaires',
      'Potenze pari e dispari',
      'Even and odd powers',
      'Potenzas pèras e dispèras',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('fn.power.lesson.explain', {
          sq: E.eq(E.v('y'), E.pow(x, 2)),
          cube: E.eq(E.v('y'), E.pow(x, 3)),
        }),
        scene: POWER_SCENE,
      },
      {
        kind: 'explain',
        said: t.say('fn.power.lesson.sign', {
          rule: E.eq(
            E.pow(E.group(E.neg(x)), E.v('n')),
            E.mul(E.pow(E.group(E.num(-1)), E.v('n')), E.pow(x, E.v('n'))),
          ),
        }),
        scene: POWER_TABLE,
      },
      {
        kind: 'explain',
        said: t.say('fn.power.lesson.negative', {
          rule: E.eq(E.pow(x, -2), E.frac(E.num(1), E.pow(x, 2))),
          value: E.eq(E.pow(E.num(2), -3), E.frac(E.num(1), E.num(8))),
        }),
      },
      { kind: 'example', generator: 'fn.power.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'fn.power.basic',
        level: 0,
        said: t.say('fn.power.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.transform.points',
    skill: 'fn.transform',
    names: localized(
      'Den Punkt bewegen, nicht die Kurve',
      'Déplacer le point, pas la courbe',
      'Spostare il punto, non la curva',
      'Move the point, not the curve',
      'Spustar il punct, betg la curva',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('fn.transform.lesson.explain', {
          g: E.eq(
            call('g', x),
            E.add(
              E.mul(
                E.v('a'),
                E.v('f'),
                E.group(E.mul(E.v('b'), E.group(E.add(x, E.neg(E.v('c')))))),
              ),
              E.v('d'),
            ),
          ),
        }),
      },
      {
        kind: 'explain',
        said: t.say('fn.transform.lesson.inside', {
          shifted: E.eq(call('g', x), E.mul(E.v('f'), E.group(E.add(x, E.num(-3))))),
          zero: E.eq(E.add(x, E.num(-3)), E.num(0)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('fn.transform.lesson.order', {
          g: E.eq(
            call('g', x),
            E.add(
              E.mul(
                E.frac(E.num(1), E.num(2)),
                E.v('f'),
                E.group(E.mul(E.num(2), E.group(E.add(x, E.num(1))))),
              ),
              E.num(-3),
            ),
          ),
        }),
        scene: TRANSFORM_TABLE,
      },
      {
        kind: 'example',
        generator: 'fn.transform.basic',
        level: 2,
        seed: 'lesson',
        data: TRANSFORM_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'fn.transform.basic',
        level: 0,
        said: t.say('fn.transform.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.poly.zeros.factor',
    skill: 'fn.poly.zeros',
    names: localized(
      'Faktorisieren und ablesen',
      'Factoriser et lire',
      'Fattorizzare e leggere',
      'Factor and read off',
      'Factorisar e leger giu',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('fn.poly.zeros.lesson.explain', {
          p: E.eq(
            call('p', x),
            factoredExpr(1, [
              { r: 3, m: 1 },
              { r: -2, m: 1 },
              { r: 5, m: 1 },
            ]),
          ),
        }),
      },
      {
        kind: 'explain',
        said: t.say('fn.poly.zeros.lesson.common', {
          eq: E.eq(
            polyExpr([1, 0, -4, 0]),
            factoredExpr(1, [
              { r: 0, m: 1 },
              { r: 2, m: 1 },
              { r: -2, m: 1 },
            ]),
          ),
        }),
      },
      {
        kind: 'explain',
        said: t.say('fn.poly.zeros.lesson.multiplicity', {
          p: E.eq(
            call('p', x),
            factoredExpr(1, [
              { r: 1, m: 2 },
              { r: -2, m: 1 },
            ]),
          ),
        }),
      },
      { kind: 'example', generator: 'fn.poly.zeros.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'fn.poly.zeros.basic',
        level: 0,
        said: t.say('fn.poly.zeros.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.poly.zeros.substitute',
    skill: 'fn.poly.zeros',
    names: localized(
      'Substitution u = x²',
      'Substitution u = x²',
      'Sostituzione u = x²',
      'Substituting u = x²',
      'Substituziun u = x²',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('fn.poly.zeros.lesson.substitute', {
          eq: E.eq(polyExpr([1, 0, -5, 0, 4]), E.num(0)),
          u: E.eq(E.add(E.pow(E.v('u'), 2), E.mul(E.num(-5), E.v('u')), E.num(4)), E.num(0)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('fn.poly.zeros.lesson.back', {
          one: E.eq(E.pow(x, 2), E.num(1)),
          four: E.eq(E.pow(x, 2), E.num(4)),
        }),
      },
      { kind: 'example', generator: 'fn.poly.zeros.basic', level: 2, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'fn.poly.zeros.basic',
        level: 2,
        said: t.say('fn.poly.zeros.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.poly.division.divide',
    skill: 'fn.poly.division',
    names: localized(
      'Eine Nullstelle abspalten',
      'Factoriser par un zéro',
      'Scomporre con uno zero',
      'Dividing out a zero',
      'Separar in punct zero',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('fn.poly.division.lesson.explain', {
          p: E.eq(call('p', x), cubic),
          test: E.eq(call('p', 1), E.num(0)),
        }),
      },
      {
        kind: 'example',
        generator: 'fn.poly.division.basic',
        level: 1,
        seed: 'lesson',
        data: DIVISION_EXAMPLE,
      },
      {
        kind: 'explain',
        said: t.say('fn.poly.division.lesson.horner', {
          eq: E.eq(call('q', x), polyExpr([1, -5, 6])),
        }),
      },
      {
        kind: 'practice',
        generator: 'fn.poly.division.basic',
        level: 0,
        said: t.say('fn.poly.division.lesson.practice'),
      },
    ],
  }),
]
