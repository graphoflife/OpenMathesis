/**
 * Lessons (theory.md section 8). Linear inequalities, the key skill, in two
 * ways: A "like an equation, with one extra rule" and B "the mirror", which
 * also shows how to avoid the reversal. Quadratic inequalities with way C:
 * where is the parabola below the x-axis? It also explains "or" once.
 */
import { E } from '@openmathesis/core'
import { defineLesson, localized } from '@openmathesis/pack-sdk'
import type { LinearData } from './linear.ts'
import { polyExpr, type QuadData } from './quadratic.ts'
import { bd, between, outside, ray, relSaid, setSaid, x } from './sets.ts'

const times = (k: number) => E.mul(E.num(k), x)

/** 7 − 2x ≥ 1 → x ≤ 3 (theory.md section 5 and 8). */
export const SEVEN_EXAMPLE: LinearData = {
  form: 'set',
  l: [
    { t: 'n', c: 7 },
    { t: 'x', c: -2 },
  ],
  r: [{ t: 'n', c: 1 }],
  rel: 'ge',
  rot: 0,
}

/** x² − x − 6 < 0 → −2 < x < 3 (theory.md section 1 and 8). */
export const PARABOLA_EXAMPLE: QuadData = {
  kind: 'normal',
  form: 'set',
  a: 1,
  b: -1,
  c: -6,
  rel: 'lt',
  rot: 0,
}

const seven = E.add(E.num(7), E.neg(times(2)))

export const lessons = [
  defineLesson({
    id: 'eq.ineq.linear.equation',
    skill: 'eq.ineq.linear',
    names: localized(
      'Wie eine Gleichung, mit einer Regel mehr',
      'Comme une équation, avec une règle de plus',
      'Come un’equazione, con una regola in più',
      'Like an equation, with one more rule',
      'Sco ina equaziun, cun ina regla dapli',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('eq.ineq.lesson.what', {
          ineq: relSaid(t, [E.add(times(3), E.num(-5)), 'lt', E.num(7)]),
          x,
          sol: relSaid(t, [x, 'lt', E.num(4)]),
          yes: 0,
          no: 5,
        }),
      },
      {
        kind: 'explain',
        said: t.say('eq.ineq.lesson.rule', {
          before: relSaid(t, [times(-2), 'ge', E.num(-6)]),
          after: relSaid(t, [x, 'le', E.num(3)]),
        }),
      },
      {
        kind: 'example',
        generator: 'eq.ineq.linear.basic',
        level: 1,
        seed: 'lesson',
        data: SEVEN_EXAMPLE,
      },
      {
        kind: 'explain',
        said: t.say('eq.ineq.lesson.check', {
          eqx: E.eq(x, E.num(0)),
          ineq: relSaid(t, [seven, 'ge', E.num(1)]),
          stmt: relSaid(t, [E.num(7), 'ge', E.num(1)]),
          set: setSaid(t, ray('le', bd(3))),
        }),
      },
      {
        kind: 'practice',
        generator: 'eq.ineq.linear.basic',
        level: 1,
        said: t.say('eq.ineq.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'eq.ineq.linear.mirror',
    skill: 'eq.ineq.linear',
    names: localized(
      'Der Spiegel bei 0',
      'Le miroir en 0',
      'Lo specchio in 0',
      'The mirror at 0',
      'Il spievel tar 0',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('eq.ineq.lesson.mirror', {
          m: -1,
          small: relSaid(t, [E.num(2), 'lt', E.num(5)]),
          big: relSaid(t, [E.num(-2), 'gt', E.num(-5)]),
        }),
      },
      {
        kind: 'explain',
        said: t.say('eq.ineq.lesson.no-reversal', {
          x,
          a: relSaid(t, [seven, 'ge', E.num(1)]),
          b: relSaid(t, [E.num(6), 'ge', times(2)]),
          c: relSaid(t, [E.num(3), 'ge', x]),
          d: relSaid(t, [x, 'le', E.num(3)]),
        }),
      },
      { kind: 'example', generator: 'eq.ineq.linear.basic', level: 1, seed: 'mirror' },
      {
        kind: 'practice',
        generator: 'eq.ineq.linear.basic',
        level: 1,
        said: t.say('eq.ineq.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'eq.ineq.quadratic.parabola',
    skill: 'eq.ineq.quadratic',
    names: localized(
      'Wo liegt die Parabel unter der Achse?',
      'Où la parabole est-elle sous l’axe ?',
      'Dove sta la parabola sotto l’asse?',
      'Where is the parabola below the axis?',
      'Nua è la parabola sut l’axa?',
    ),
    cards: (t) => {
      const poly = polyExpr(1, -1, -6)
      return [
        {
          kind: 'explain',
          said: t.say('eq.ineq.lesson.parabola', {
            ineq: relSaid(t, [poly, 'lt', E.num(0)]),
            y: E.eq(E.v('y'), poly),
            z1: -2,
            z2: 3,
            set: setSaid(t, between(bd(-2), bd(3), true)),
          }),
        },
        {
          kind: 'explain',
          said: t.say('eq.ineq.lesson.outside', {
            ineq: relSaid(t, [poly, 'gt', E.num(0)]),
            set: setSaid(t, outside(bd(-2), bd(3), true)),
          }),
        },
        {
          kind: 'example',
          generator: 'eq.ineq.quadratic.basic',
          level: 2,
          seed: 'lesson',
          data: PARABOLA_EXAMPLE,
        },
        {
          kind: 'explain',
          said: t.say('eq.ineq.lesson.special', {
            x,
            yes: relSaid(t, [polyExpr(1, 2, 5), 'gt', E.num(0)]),
            no: relSaid(t, [polyExpr(1, 2, 5), 'lt', E.num(0)]),
          }),
        },
        {
          kind: 'practice',
          generator: 'eq.ineq.quadratic.basic',
          level: 1,
          said: t.say('eq.ineq.lesson.practice'),
        },
      ]
    },
  }),
]
