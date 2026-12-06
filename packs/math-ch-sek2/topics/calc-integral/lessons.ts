/**
 * Lessons of calc.integral (theory.md section 8): way C (undoing the
 * derivative) for antiderivatives, way B (strips of area) and way A
 * (accumulating a rate) for the key skill calc.int.definite, signed areas for
 * calc.int.area, and stock, mean and discs for calc.int.apply.
 */
import { defineLesson, localized, type Point } from '@openmathesis/pack-sdk'
import { CHECK_X3, FUNCTIONS_EXAMPLE, POWERS_EXAMPLE } from './antiderivative.ts'
import { MEAN_X2, SQRT_VOLUME, TANK_EXAMPLE } from './apply.ts'
import { LINE_PARABOLA, PARABOLA_X2_4X } from './area.ts'
import { E2X_0_1, SIN_0_PI, X2_1_3 } from './definite.ts'

/** Points of f from `from` to `to` in steps of 0.1. */
function curve(f: (v: number) => number, from: number, to: number): Point[] {
  const points: Point[] = []
  for (let i = Math.round(from * 10); i <= Math.round(to * 10); i++) {
    const px = i / 10
    points.push([px, Math.round(f(px) * 1000) / 1000])
  }
  return points
}

const sq = (v: number) => v * v

/** y = x² with four strips of width 0.5 from 1 to 3 (left heights). */
export const STRIPS_SCENE = {
  type: 'plane',
  x: [-1, 4],
  y: [-1, 10],
  polygons: Array.from({ length: 4 }, (_, i) => {
    const a = 1 + i / 2
    const h = Math.round(sq(a) * 1000) / 1000
    return {
      points: [
        [a, 0],
        [a, h],
        [a + 0.5, h],
        [a + 0.5, 0],
      ] as Point[],
      tone: 'b' as const,
      fill: true,
    }
  }),
  lines: [{ kind: 'curve', points: curve(sq, -0.5, 3.1), tone: 'a', label: 'f' }],
} as const

const cubic = (v: number) => v ** 3 - v

/** y = x³ − x: the piece above the axis (−1 to 0) and the piece below (0 to 1). */
export const SIGNED_SCENE = {
  type: 'plane',
  x: [-2, 2],
  y: [-2, 2],
  polygons: [
    { points: [...curve(cubic, -1, 0), [0, 0]] as Point[], tone: 'b', fill: true },
    { points: [...curve(cubic, 0, 1), [1, 0]] as Point[], tone: 'c', fill: true },
  ],
  lines: [{ kind: 'curve', points: curve(cubic, -1.5, 1.5), tone: 'a', label: 'f' }],
} as const

/** y = 2x + 3 above y = x² between −1 and 3. */
export const BETWEEN_SCENE = {
  type: 'plane',
  x: [-2, 4],
  y: [-1, 10],
  polygons: [
    {
      points: [
        ...Array.from({ length: 9 }, (_, i): Point => [-1 + i / 2, sq(-1 + i / 2)]),
        [-1, 1],
      ] as Point[],
      tone: 'b',
      fill: true,
    },
  ],
  lines: [
    { kind: 'curve', points: curve(sq, -1.8, 3.1), tone: 'a', label: 'f' },
    { kind: 'line', m: 2, q: 3, tone: 'c', label: 'g' },
  ],
} as const

export const lessons = [
  defineLesson({
    id: 'calc.int.antiderivative.reverse',
    skill: 'calc.int.antiderivative',
    names: localized(
      'Ableiten rückwärts',
      'Dériver à l’envers',
      'Derivare al contrario',
      'Differentiating backwards',
      'Derivar enavos',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('calc.int.antiderivative.lesson.undo') },
      {
        kind: 'example',
        generator: 'calc.int.antiderivative.basic',
        level: 0,
        seed: 'fixed',
        data: CHECK_X3,
      },
      { kind: 'explain', said: t.say('calc.int.antiderivative.lesson.rules') },
      {
        kind: 'example',
        generator: 'calc.int.antiderivative.basic',
        level: 1,
        seed: 'fixed',
        data: POWERS_EXAMPLE,
      },
      { kind: 'explain', said: t.say('calc.int.antiderivative.lesson.functions') },
      {
        kind: 'example',
        generator: 'calc.int.antiderivative.basic',
        level: 2,
        seed: 'fixed',
        data: FUNCTIONS_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'calc.int.antiderivative.basic',
        level: 1,
        said: t.say('calc.int.antiderivative.lesson.check'),
      },
    ],
  }),
  defineLesson({
    id: 'calc.int.definite.strips',
    skill: 'calc.int.definite',
    names: localized(
      'Streifen unter dem Graphen',
      'Bandes sous le graphe',
      'Strisce sotto il grafico',
      'Strips under the graph',
      'Strivlas sut il grafic',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('calc.int.definite.lesson.strips'), scene: STRIPS_SCENE },
      { kind: 'explain', said: t.say('calc.int.definite.lesson.theorem') },
      {
        kind: 'example',
        generator: 'calc.int.definite.basic',
        level: 1,
        seed: 'fixed',
        data: X2_1_3,
      },
      {
        kind: 'practice',
        generator: 'calc.int.definite.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'calc.int.definite.accumulate',
    skill: 'calc.int.definite',
    names: localized(
      'Eine Rate aufsummieren',
      'Additionner un débit',
      'Sommare un flusso',
      'Adding up a rate',
      'Summar ina rata',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('calc.int.definite.lesson.tap') },
      { kind: 'explain', said: t.say('calc.int.definite.lesson.no-c') },
      {
        kind: 'example',
        generator: 'calc.int.definite.basic',
        level: 2,
        seed: 'fixed',
        data: SIN_0_PI,
      },
      {
        kind: 'example',
        generator: 'calc.int.definite.basic',
        level: 3,
        seed: 'fixed',
        data: E2X_0_1,
      },
      {
        kind: 'practice',
        generator: 'calc.int.definite.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'calc.int.area.split',
    skill: 'calc.int.area',
    names: localized(
      'Bei den Nullstellen teilen',
      'Couper aux zéros',
      'Dividere agli zeri',
      'Splitting at the zeros',
      'Divider tar ils puncts zero',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('calc.int.area.lesson.signed'), scene: SIGNED_SCENE },
      { kind: 'explain', said: t.say('calc.int.area.lesson.method') },
      {
        kind: 'example',
        generator: 'calc.int.area.basic',
        level: 1,
        seed: 'fixed',
        data: PARABOLA_X2_4X,
      },
      { kind: 'explain', said: t.say('calc.int.area.lesson.between'), scene: BETWEEN_SCENE },
      {
        kind: 'example',
        generator: 'calc.int.area.basic',
        level: 3,
        seed: 'fixed',
        data: LINE_PARABOLA,
      },
      {
        kind: 'practice',
        generator: 'calc.int.area.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'calc.int.apply.accumulate',
    skill: 'calc.int.apply',
    names: localized(
      'Bestand, Mittelwert und Volumen',
      'Stock, moyenne et volume',
      'Quantità, media e volume',
      'Stock, mean and volume',
      'Stock, media e volumen',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('calc.int.apply.lesson.stock') },
      {
        kind: 'example',
        generator: 'calc.int.apply.basic',
        level: 0,
        seed: 'fixed',
        data: TANK_EXAMPLE,
      },
      { kind: 'explain', said: t.say('calc.int.apply.lesson.mean') },
      {
        kind: 'example',
        generator: 'calc.int.apply.basic',
        level: 1,
        seed: 'fixed',
        data: MEAN_X2,
      },
      { kind: 'explain', said: t.say('calc.int.apply.lesson.discs') },
      {
        kind: 'example',
        generator: 'calc.int.apply.basic',
        level: 3,
        seed: 'fixed',
        data: SQRT_VOLUME,
      },
      {
        kind: 'practice',
        generator: 'calc.int.apply.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
