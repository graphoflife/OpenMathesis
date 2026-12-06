/**
 * Lessons of calc.limits (theory.md section 8): way A (approach from both sides, a value table) and
 * way B (cancel the troublemaker) for the key skill calc.limit.point, way C (leading terms win) for
 * the behaviour at infinity, and way D (no lifting the pencil, then the three conditions) for
 * continuity.
 */
import { E } from '@openmathesis/core'
import { defineLesson, localized } from '@openmathesis/pack-sdk'
import type { CalcContinuityData } from './continuity.ts'
import type { CalcLimitInfinityData } from './infinity.ts'
import type { CalcLimitPointData } from './point.ts'
import { equals, factor, fx, lim, linExpr, poly, said, x } from './shared.ts'

/** (x² − 4)/(x − 2). */
export const GAP_TERM = E.frac(poly([1, 0, -4]), linExpr(2))

/** Values of (x² − 4)/(x − 2) near 2: not defined at 2, the values approach 4. */
export const APPROACH_TABLE = {
  type: 'table',
  rows: [
    ['x', 1.9, 1.99, 1.999, 2, 2.001, 2.01, 2.1],
    ['f(x)', 3.9, 3.99, 3.999, null, 4.001, 4.01, 4.1],
  ],
  firstColumnHeader: true,
} as const

/** The classic 0/0 example: (x² − 5x + 6)/(x − 3) → 1. */
export const GAP_EXAMPLE: CalcLimitPointData = { form: 'gap', a: 3, s: 2, fa: null }

/** (3x² + 1)/(2x² − 5) → 3/2. */
export const LEADING_EXAMPLE: CalcLimitInfinityData = {
  form: 'equal',
  num: [3, 0, 1],
  den: [2, 0, -5],
  to: 'inf',
  rot: 0,
}

/** k·x + 1 for x < 2, x² − 1 for x ≥ 2: 2k + 1 = 3, k = 1. */
export const PARAM_EXAMPLE: CalcContinuityData = {
  form: 'param',
  layout: 'slope',
  a: 2,
  k: 1,
  c: 1,
  p: 0,
  q: -1,
}

export const lessons = [
  defineLesson({
    id: 'calc.limit.point.approach',
    skill: 'calc.limit.point',
    names: localized(
      'Von beiden Seiten annähern',
      'Se rapprocher des deux côtés',
      'Avvicinarsi da entrambi i lati',
      'Approaching from both sides',
      'S’avischinar da omaduas varts',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('calc.limit.point.lesson.approach', { f: E.eq(fx, GAP_TERM) }),
        scene: APPROACH_TABLE,
      },
      {
        kind: 'explain',
        said: t.say('calc.limit.point.lesson.value', {
          eq: equals(t, lim(t, GAP_TERM, 2), E.num(4)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('calc.limit.point.lesson.sides', {
          left: said(lim(t, fx, 2, 'left')),
          right: said(lim(t, fx, 2, 'right')),
        }),
      },
      { kind: 'example', generator: 'calc.limit.point.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'calc.limit.point.basic',
        level: 0,
        said: t.say('calc.limit.point.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'calc.limit.point.cancel',
    skill: 'calc.limit.point',
    names: localized(
      'Faktorisieren und kürzen',
      'Factoriser et simplifier',
      'Scomporre e semplificare',
      'Factor and cancel',
      'Far facturs e scursanir',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('calc.limit.point.lesson.zero', {
          q: E.frac(E.num(0), E.num(0)),
          f: factor(2),
        }),
      },
      {
        kind: 'explain',
        said: t.say('calc.limit.point.lesson.cancel', {
          eq: E.eq(GAP_TERM, E.frac(E.mul(factor(2), factor(-2)), linExpr(2))),
          rest: linExpr(-2),
        }),
      },
      {
        kind: 'explain',
        said: t.say('calc.limit.point.lesson.hole', { line: E.eq(E.v('y'), linExpr(-2)) }),
      },
      {
        kind: 'example',
        generator: 'calc.limit.point.basic',
        level: 2,
        seed: 'lesson',
        data: GAP_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'calc.limit.point.basic',
        level: 2,
        said: t.say('calc.limit.point.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'calc.limit.infinity.leading',
    skill: 'calc.limit.infinity',
    names: localized(
      'Die höchste Potenz gewinnt',
      'La plus haute puissance l’emporte',
      'Vince la potenza più alta',
      'Leading terms win',
      'La pli auta potenza gudogna',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('calc.limit.infinity.lesson.basic', {
          eq: equals(t, lim(t, E.frac(E.num(1), x), 'inf'), E.num(0)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('calc.limit.infinity.lesson.leading', {
          eq: E.eq(
            E.frac(E.mul(E.num(3), E.pow(x, 2)), E.mul(E.num(2), E.pow(x, 2))),
            E.frac(E.num(3), E.num(2)),
          ),
        }),
      },
      { kind: 'explain', said: t.say('calc.limit.infinity.lesson.cases') },
      {
        kind: 'example',
        generator: 'calc.limit.infinity.basic',
        level: 2,
        seed: 'lesson',
        data: LEADING_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'calc.limit.infinity.basic',
        level: 2,
        said: t.say('calc.limit.infinity.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'calc.continuity.pencil',
    skill: 'calc.continuity',
    names: localized(
      'Ohne den Stift abzusetzen',
      'Sans lever le crayon',
      'Senza sollevare la matita',
      'Without lifting the pencil',
      'Senza metter giu il lapis',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('calc.continuity.lesson.pencil') },
      { kind: 'explain', said: t.say('calc.continuity.lesson.three') },
      { kind: 'explain', said: t.say('calc.continuity.lesson.kinds') },
      {
        kind: 'example',
        generator: 'calc.continuity.basic',
        level: 2,
        seed: 'lesson',
        data: PARAM_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'calc.continuity.basic',
        level: 0,
        said: t.say('calc.continuity.lesson.practice'),
      },
    ],
  }),
]
