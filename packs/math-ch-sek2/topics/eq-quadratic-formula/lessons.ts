/**
 * Lessons of eq.quadratic-formula (theory.md section 8): way A (complete the square, then it is
 * year 9) and way B (midpoint plus or minus a distance) for the formula, the sign of D for the
 * number of solutions, and the checklist for word problems.
 */
import { E } from '@openmathesis/core'
import { defineLesson, localized } from '@openmathesis/pack-sdk'
import type { FormulaData } from './formula.ts'
import { formulaSaid } from './formula.ts'
import { poly, x, xSquared } from './quad.ts'

const zero = poly(0, 0, 0)

/** x² − 2x − 15 = 0: a = 1, b = −2, c = −15, D = 64, L = {−3; 5}. */
export const CLASSIC_EXAMPLE: FormulaData = {
  stage: 1,
  form: 'normal',
  l: poly(1, -2, -15),
  r: zero,
  ask: 'larger',
}

/** 2x² − x − 3 = 0: L = {−1; 3/2}. */
const FRACTION_EXAMPLE: FormulaData = {
  stage: 2,
  form: 'normal',
  l: poly(2, -1, -3),
  r: zero,
  ask: 'larger',
}

/** x² + 6x as a square with two strips of 3; the missing corner is 9. */
export const SQUARE_SCENE = {
  type: 'area-model',
  rows: ['x', '3'],
  cols: ['x', '3'],
  rowSizes: [4, 1.5],
  colSizes: [4, 1.5],
  cells: [
    ['x²', '3x'],
    ['3x', '?'],
  ],
} as const

/** Midpoint 1, distance 4: the solutions −3 and 5 of x² − 2x − 15 = 0. */
export const MIDPOINT_SCENE = {
  type: 'number-line',
  min: -5,
  max: 7,
  tick: 1,
  labelEvery: 1,
  marks: [
    { at: -3, tone: 'a' },
    { at: 1, tone: 'b' },
    { at: 5, tone: 'a' },
  ],
  jumps: [
    { from: 1, to: 5, label: '4' },
    { from: 1, to: -3, label: '4' },
  ],
} as const

const plus = (n: number) => E.add(x, E.num(n))

export const lessons = [
  defineLesson({
    id: 'eq.quad.formula.complete-square',
    skill: 'eq.quad.formula',
    names: localized(
      'Quadratisch ergänzen',
      'Compléter le carré',
      'Completare il quadrato',
      'Completing the square',
      'Cumplettar il quadrat',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('eq.quad.formula.lesson.square', {
          eq: E.eq(E.add(xSquared, E.mul(E.num(6), x), E.num(-7)), E.num(0)),
          term: E.add(xSquared, E.mul(E.num(6), x)),
        }),
        scene: SQUARE_SCENE,
      },
      {
        kind: 'explain',
        said: t.say('eq.quad.formula.lesson.square-solve', {
          added: E.eq(E.add(xSquared, E.mul(E.num(6), x), E.num(9)), E.num(16)),
          sq: E.eq(E.pow(E.group(plus(3)), 2), E.num(16)),
          a: E.eq(plus(3), E.num(4)),
          b: E.eq(plus(3), E.num(-4)),
          s1: E.eq(x, E.num(1)),
          s2: E.eq(x, E.num(-7)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('eq.quad.formula.lesson.formula', { formula: formulaSaid(t) }),
      },
      {
        kind: 'example',
        generator: 'eq.quad.formula.basic',
        level: 0,
        seed: 'lesson',
        data: CLASSIC_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'eq.quad.formula.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'eq.quad.formula.midpoint',
    skill: 'eq.quad.formula',
    names: localized(
      'Mitte plus oder minus Abstand',
      'Milieu plus ou moins une distance',
      'Punto medio più o meno una distanza',
      'Midpoint plus or minus a distance',
      'Mez plus u minus ina distanza',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('eq.quad.formula.lesson.midpoint', {
          eq: E.eq(E.add(xSquared, E.mul(E.num(-2), x), E.num(-15)), E.num(0)),
        }),
        scene: MIDPOINT_SCENE,
      },
      { kind: 'explain', said: t.say('eq.quad.formula.lesson.cases') },
      {
        kind: 'example',
        generator: 'eq.quad.formula.basic',
        level: 1,
        seed: 'lesson',
        data: FRACTION_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'eq.quad.formula.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'eq.quad.discriminant.sign',
    skill: 'eq.quad.discriminant',
    names: localized(
      'Das Vorzeichen von D',
      'Le signe de D',
      'Il segno di D',
      'The sign of D',
      'Il segn da D',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('eq.quad.discriminant.lesson.explain') },
      { kind: 'example', generator: 'eq.quad.discriminant.basic', level: 1, seed: 'lesson' },
      { kind: 'explain', said: t.say('eq.quad.discriminant.lesson.param') },
      {
        kind: 'practice',
        generator: 'eq.quad.discriminant.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'eq.quad.word.checklist',
    skill: 'eq.quad.word',
    names: localized(
      'Ansetzen, lösen, prüfen',
      'Poser, résoudre, vérifier',
      'Impostare, risolvere, verificare',
      'Set up, solve, check',
      'Scriver, schliar, controllar',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('eq.quad.word.lesson.explain') },
      { kind: 'example', generator: 'eq.quad.word.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'eq.quad.word.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
