/**
 * Lessons of calc.curves (theory.md section 8): way A (the slope tells the
 * story) for monotony and, as the sign change of f′, for the key skill
 * calc.curve.extrema; way B (how the bend changes) as the f″ test for extrema
 * and for inflection points; way C (optimisation as a recipe) for calc.optimize.
 */
import { defineLesson, localized, type Point } from '@openmathesis/pack-sdk'
import { CLASSIFY_3, HIGH_POINT, SADDLE_X3 } from './extrema.ts'
import { W_EXAMPLE, X4_EXAMPLE } from './inflection.ts'
import { FALLS_EXAMPLE } from './monotony.ts'
import { BOX_24, FENCE_40 } from './optimize.ts'

/** Points of f for x from `from` to `to` in steps of 0.05. */
function curve(f: (v: number) => number, from: number, to: number): Point[] {
  const points: Point[] = []
  for (let i = Math.round(from * 20); i <= Math.round(to * 20); i++) {
    const px = i / 20
    points.push([px, Math.round(f(px) * 1000) / 1000])
  }
  return points
}

/** f(x) = x³ − 6x² + 9x + 1 with H(1 | 5), W(2 | 3) and T(3 | 1). */
export const CURVE_SCENE = {
  type: 'plane',
  x: [-1, 5],
  y: [-2, 8],
  points: [
    { x: 1, y: 5, label: 'H', tone: 'a' },
    { x: 2, y: 3, label: 'W', tone: 'c' },
    { x: 3, y: 1, label: 'T', tone: 'b' },
  ],
  lines: [
    {
      kind: 'curve',
      points: curve((v) => v ** 3 - 6 * v * v + 9 * v + 1, -0.2, 4.25),
      tone: 'a',
      label: 'f',
    },
  ],
} as const

export const lessons = [
  defineLesson({
    id: 'calc.curve.monotony.slope',
    skill: 'calc.curve.monotony',
    names: localized(
      'Die Steigung erzählt',
      'La pente raconte',
      'La pendenza racconta',
      'The slope tells the story',
      'La pendenza raquinta',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('calc.curve.monotony.lesson.walk'), scene: CURVE_SCENE },
      { kind: 'explain', said: t.say('calc.curve.monotony.lesson.stationary') },
      { kind: 'explain', said: t.say('calc.curve.monotony.lesson.chart') },
      {
        kind: 'example',
        generator: 'calc.curve.monotony.basic',
        level: 2,
        seed: 'fixed',
        data: FALLS_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'calc.curve.monotony.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'calc.curve.extrema.second',
    skill: 'calc.curve.extrema',
    names: localized(
      'Der Test mit f″',
      'Le test avec f″',
      'Il test con f″',
      'The test with f″',
      'Il test cun f″',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('calc.curve.extrema.lesson.candidates'), scene: CURVE_SCENE },
      { kind: 'explain', said: t.say('calc.curve.extrema.lesson.bend') },
      {
        kind: 'example',
        generator: 'calc.curve.extrema.basic',
        level: 0,
        seed: 'fixed',
        data: CLASSIFY_3,
      },
      { kind: 'explain', said: t.say('calc.curve.extrema.lesson.y') },
      {
        kind: 'example',
        generator: 'calc.curve.extrema.basic',
        level: 2,
        seed: 'fixed',
        data: HIGH_POINT,
      },
      {
        kind: 'practice',
        generator: 'calc.curve.extrema.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'calc.curve.extrema.sign',
    skill: 'calc.curve.extrema',
    names: localized(
      'Bergauf, flach, bergab',
      'En montée, à plat, en descente',
      'In salita, in piano, in discesa',
      'Uphill, flat, downhill',
      'Ensi, plat, engiu',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('calc.curve.extrema.lesson.top') },
      { kind: 'explain', said: t.say('calc.curve.extrema.lesson.change') },
      {
        kind: 'example',
        generator: 'calc.curve.extrema.basic',
        level: 3,
        seed: 'fixed',
        data: SADDLE_X3,
      },
      { kind: 'explain', said: t.say('calc.curve.extrema.lesson.local') },
      {
        kind: 'practice',
        generator: 'calc.curve.extrema.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'calc.curve.inflection.bend',
    skill: 'calc.curve.inflection',
    names: localized(
      'Wo die Kurve umschlägt',
      'Où la courbe change de courbure',
      'Dove la curva cambia curvatura',
      'Where the curve switches',
      'Nua che la curva mida la curvadira',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('calc.curve.inflection.lesson.left-right'),
        scene: CURVE_SCENE,
      },
      { kind: 'explain', said: t.say('calc.curve.inflection.lesson.change') },
      {
        kind: 'example',
        generator: 'calc.curve.inflection.basic',
        level: 2,
        seed: 'fixed',
        data: W_EXAMPLE,
      },
      { kind: 'explain', said: t.say('calc.curve.inflection.lesson.x4') },
      {
        kind: 'example',
        generator: 'calc.curve.inflection.basic',
        level: 0,
        seed: 'fixed',
        data: X4_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'calc.curve.inflection.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'calc.optimize.recipe',
    skill: 'calc.optimize',
    names: localized(
      'Das Rezept für Extremalaufgaben',
      'La méthode pour l’optimisation',
      'Il procedimento per l’ottimizzazione',
      'The recipe for optimisation',
      'La recepta per l’optimaziun',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('calc.optimize.lesson.recipe') },
      {
        kind: 'example',
        generator: 'calc.optimize.basic',
        level: 1,
        seed: 'fixed',
        data: FENCE_40,
      },
      { kind: 'explain', said: t.say('calc.optimize.lesson.question') },
      {
        kind: 'example',
        generator: 'calc.optimize.basic',
        level: 2,
        seed: 'fixed',
        data: BOX_24,
      },
      {
        kind: 'practice',
        generator: 'calc.optimize.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
