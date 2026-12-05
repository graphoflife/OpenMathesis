/**
 * Lessons for quadratic equations (theory.md section 8): way A for the pure
 * skill with the number line, way B (zero is special) and way C (the
 * rectangle puzzle) for the factored skill.
 */
import { E, rat } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import { NNBSP } from '../../src/lib.ts'
import type { FactoredData } from './factored.ts'
import type { PureData } from './pure.ts'
import { x, xSquared } from './sets.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const times = (k: number) => E.mul(E.num(k), x)
const zero = { t: 'poly', c2: 0, c1: 0, c0: 0 } as const

/** Section 3, stage 2: 3x² − 12 = 63, so x² = 25. */
const ISOLATE_EXAMPLE: PureData = {
  form: 'square',
  a: 3,
  b: -12,
  c: rat(63),
  ask: 'set',
  options: [[], [rat(-5), rat(5)], [rat(25, 2)], [rat(5)]],
}

/** Way B: (x − 3)(x + 5) = 0. */
export const PRODUCT_EXAMPLE: FactoredData = {
  form: 'product',
  l: {
    t: 'prod',
    k: 1,
    f: [
      { a: 1, b: -3 },
      { a: 1, b: 5 },
    ],
  },
  r: zero,
  ask: 'set',
  options: [[rat(-3), rat(5)], [rat(-5), rat(3)], [rat(3)], []],
}

/** x² − 5x = 0: factor out x, never divide by it. */
const COMMON_EXAMPLE: FactoredData = {
  form: 'common',
  l: { t: 'poly', c2: 1, c1: -5, c0: 0 },
  r: zero,
  ask: 'larger',
}

/** Way C: x² + 5x + 6 = 0, the rectangle (x + 2) by (x + 3). */
export const RECTANGLE_EXAMPLE: FactoredData = {
  form: 'trinomial',
  l: { t: 'poly', c2: 1, c1: 5, c0: 6 },
  r: zero,
  ask: 'set',
  options: [[rat(2), rat(3)], [], [rat(-3), rat(-2)], [rat(-3)]],
}

/** The tiles of x² + 5x + 6 laid out to a rectangle. */
export const RECTANGLE_SCENE = {
  type: 'area-model',
  rows: ['x', '2'],
  cols: ['x', '3'],
  rowSizes: [4, 2],
  colSizes: [4, 3],
  cells: [
    ['x²', '3x'],
    ['2x', '6'],
  ],
} as const

export const lessons = [
  defineLesson({
    id: 'eq.quadratic.pure.two-roots',
    skill: 'eq.quadratic.pure',
    names: names(
      'Welche Zahlen ergeben quadriert 49?',
      `Quels nombres donnent 49 au carré${NNBSP}?`,
      'Quali numeri al quadrato danno 49?',
      'Which numbers squared give 49?',
      'Tge dumbers dattan quadrads 49?',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('eq.quadratic.pure.lesson.explain', {
          eq: E.eq(xSquared, E.num(49)),
          pos: E.eq(E.mul(E.num(7), E.num(7)), E.num(49)),
          neg: E.eq(E.mul(E.group(E.num(-7)), E.group(E.num(-7))), E.num(49)),
        }),
        scene: {
          type: 'number-line',
          min: -8,
          max: 8,
          tick: 1,
          labelEvery: 1,
          marks: [
            { at: -7, tone: 'a' },
            { at: 7, tone: 'a' },
          ],
          jumps: [
            { from: 0, to: 7, label: '7' },
            { from: 0, to: -7, label: '7' },
          ],
        },
      },
      {
        kind: 'explain',
        said: t.say('eq.quadratic.pure.lesson.cases', {
          none: E.eq(xSquared, E.num(-25)),
          zero: E.eq(xSquared, E.num(0)),
        }),
      },
      {
        kind: 'example',
        generator: 'eq.quadratic.pure.basic',
        level: 1,
        seed: 'lesson',
        data: ISOLATE_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'eq.quadratic.pure.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'eq.quadratic.factored.zero-product',
    skill: 'eq.quadratic.factored',
    names: names(
      'Null ist besonders',
      'Zéro est spécial',
      'Lo zero è speciale',
      'Zero is special',
      'Nulla è spezial',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('eq.quadratic.factored.lesson.explain', {
          eq: E.eq(E.mul(E.group(E.add(x, E.num(-3))), E.group(E.add(x, E.num(5)))), E.num(0)),
          a: E.eq(E.add(x, E.num(-3)), E.num(0)),
          b: E.eq(E.add(x, E.num(5)), E.num(0)),
        }),
      },
      {
        kind: 'example',
        generator: 'eq.quadratic.factored.basic',
        level: 0,
        seed: 'lesson',
        data: PRODUCT_EXAMPLE,
      },
      { kind: 'explain', said: t.say('eq.quadratic.factored.lesson.one-side', { x }) },
      {
        kind: 'example',
        generator: 'eq.quadratic.factored.basic',
        level: 1,
        seed: 'lesson',
        data: COMMON_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'eq.quadratic.factored.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'eq.quadratic.factored.rectangle',
    skill: 'eq.quadratic.factored',
    names: names(
      'Das Rechteck-Puzzle',
      'Le puzzle du rectangle',
      'Il puzzle del rettangolo',
      'The rectangle puzzle',
      'Il puzzle dal rectangul',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('eq.quadratic.factored.lesson.rectangle', {
          term: E.add(xSquared, times(5), E.num(6)),
          strips: 5,
          units: 6,
          a: E.add(x, E.num(2)),
          b: E.add(x, E.num(3)),
        }),
        scene: RECTANGLE_SCENE,
      },
      {
        kind: 'example',
        generator: 'eq.quadratic.factored.basic',
        level: 3,
        seed: 'lesson',
        data: RECTANGLE_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'eq.quadratic.factored.basic',
        level: 3,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
