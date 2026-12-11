/** Lessons of num.mul-semi (theory.md section 8); num.mul2.semi is the key skill and has two. */
import { E } from '@openmathesis/core'
import { defineLesson, localized } from '@openmathesis/pack-sdk'
import { MUL1_GENERATOR, type Mul1Data } from './one-digit.ts'
import { PLACE_GENERATOR, type PlaceData } from './place.ts'
import { chain, crossScene, product, rectangleScene, stripScene, times } from './shared.ts'
import { MUL2_GENERATOR, type Mul2Data } from './two-digit.ts'

/** Section 8 C: 30 · 40 = 12 hundreds. */
const TENS_30_40: PlaceData = { a0: 3, za: 1, b0: 4, zb: 1, missing: 'none' }
/** Section 8 B: 6 · 247. */
const LINES_247: Mul1Data = { d: 6, n: 247, way: 'split', form: 'bare' }
/** Section 8 A: 23 · 45 in the Malkreuz. */
const CROSS_23_45: Mul2Data = { a: 23, b: 45, way: 'cross', grid: false }
/** Section 8 D: 19 · 25 = 20 · 25 − 25. */
const NEAR_19_25: Mul2Data = { a: 19, b: 25, way: 'compensate', grid: false }

const sum = (...parts: number[]) =>
  E.eq(E.add(...parts.map((v) => E.num(v))), E.num(parts.reduce((s, v) => s + v, 0)))

export const lessons = [
  defineLesson({
    id: 'num.mul.place.units',
    skill: 'num.mul.place',
    names: localized(
      'In Zehnern und Hundertern multiplizieren',
      'Multiplier en dizaines et en centaines',
      'Moltiplicare in decine e centinaia',
      'Multiplying in tens and hundreds',
      'Multiplitgar en dieschers e tschientaners',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.mul.place.lesson.flats', {
          a: 30,
          b: 40,
          a0: 3,
          b0: 4,
          fact: product(3, 4),
          s: 12,
          p: 1200,
        }),
        scene: { type: 'base-ten-blocks', groups: [{ hundreds: 12, tens: 0, ones: 0 }] },
      },
      {
        kind: 'explain',
        said: t.say('num.mul.place.lesson.hidden', {
          fact: product(5, 4),
          s: 20,
          eq: product(50, 40),
        }),
      },
      { kind: 'example', generator: PLACE_GENERATOR, level: 1, seed: 'lesson', data: TENS_30_40 },
      { kind: 'practice', generator: PLACE_GENERATOR, level: 0, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'num.mul1.semi.lines',
    skill: 'num.mul1.semi',
    names: localized(
      'Zeile für Zeile multiplizieren',
      'Multiplier ligne par ligne',
      'Moltiplicare riga per riga',
      'Multiplying line by line',
      'Multiplitgar lingia per lingia',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.mul1.semi.lesson.lines', {
          task: times(6, 247),
          first: product(6, 200),
          second: product(6, 40),
          third: product(6, 7),
          sum: sum(1200, 240, 42),
        }),
        scene: stripScene(t, 6, [200, 40, 7], 3),
      },
      {
        kind: 'explain',
        said: t.say('num.mul1.semi.lesson.easier', {
          round: product(6, 200),
          extra: product(6, 2),
          back: E.eq(E.sub(E.num(1200), E.num(12)), E.num(1188)),
        }),
      },
      { kind: 'example', generator: MUL1_GENERATOR, level: 1, seed: 'lesson', data: LINES_247 },
      { kind: 'practice', generator: MUL1_GENERATOR, level: 0, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'num.mul2.semi.malkreuz',
    skill: 'num.mul2.semi',
    names: localized(
      'Das Malkreuz',
      'Le tableau en croix',
      'La tabella a croce',
      'The multiplication grid',
      'La crusch da multiplitgar',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.mul2.semi.lesson.rectangle', {
          task: times(23, 45),
          c1: product(20, 40),
          c2: product(20, 5),
          c3: product(3, 40),
          c4: product(3, 5),
          sum: sum(800, 100, 120, 15),
        }),
        scene: rectangleScene(t, 23, 45),
      },
      {
        kind: 'explain',
        said: t.say('num.mul2.semi.lesson.cross', {
          first: sum(800, 100),
          second: sum(120, 15),
          total: sum(900, 135),
          wrong: E.eq(E.add(times(20, 40), times(3, 5)), E.num(815)),
        }),
        scene: crossScene(t, [20, 3], [40, 5], 4),
      },
      { kind: 'example', generator: MUL2_GENERATOR, level: 1, seed: 'lesson', data: CROSS_23_45 },
      { kind: 'practice', generator: MUL2_GENERATOR, level: 0, said: t.say('common.your-turn') },
    ],
  }),
  // Second variant of the key skill: make it easier (theory.md section 8 D).
  defineLesson({
    id: 'num.mul2.semi.easier',
    skill: 'num.mul2.semi',
    names: localized(
      'Geschickt multiplizieren',
      'Multiplier habilement',
      'Moltiplicare in modo furbo',
      'Choosing a clever way',
      'Multiplitgar cun gir',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.mul2.semi.lesson.compensate', {
          task: times(19, 25),
          round: product(20, 25),
          back: E.eq(E.sub(E.num(500), E.num(25)), E.num(475)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('num.mul2.semi.lesson.halve', {
          chain: chain(t, [times(25, 16), times(50, 8), times(100, 4), E.num(400)]),
        }),
      },
      {
        kind: 'example',
        generator: MUL2_GENERATOR,
        level: 2,
        seed: 'lesson-easier',
        data: NEAR_19_25,
      },
      { kind: 'practice', generator: MUL2_GENERATOR, level: 2, said: t.say('common.your-turn') },
    ],
  }),
]
