import { E } from '@openmathesis/core'
import { defineLesson, localized, moneyArgs, type Toolkit, NBSP } from '@openmathesis/pack-sdk'
import type { SemiData } from './generators.ts'
import { PLACE_GENERATOR, type PlaceData } from './place.ts'
import { REMAINDER_GENERATOR, type RemainderData } from './remainder.ts'

const divided = (a: number, d: number, q: number) => E.eq(E.divide(E.num(a), E.num(d)), E.num(q))

/** The example of theory.md section 8: three children share Fr. 456. */
const SHARE_456: SemiData = { a: 456, d: 3 }
/** Section 8 C: another three-digit example for the rectangle. */
const AREA_952: SemiData = { a: 952, d: 7 }
/** Section 8 E: 3500 Fr. shared among 7 people. */
const NOTES_3500: PlaceData = { q0: 5, d: 7, place: 2, missing: 'none' }
/** Section 8 D: 38 : 7 = 5 R 3. */
const REST_38: RemainderData = { form: 'fact', a: 38, d: 7, story: 'none', name: '' }

/** "38 : 7 = 5 R 3" in the locale's notation. */
const withRemainder = (t: Toolkit, a: number, d: number) =>
  t.say('num.div1.remainder.notation', {
    eq: E.eq(E.divide(E.num(a), E.num(d)), E.num(Math.floor(a / d))),
    r: a % d,
  })

export const lessons = [
  defineLesson({
    id: 'num.div.place.units',
    skill: 'num.div.place',
    names: localized(
      'In Zehnern und Hundertern teilen',
      'Diviser en dizaines et en centaines',
      'Dividere in decine e centinaia',
      'Dividing in tens and hundreds',
      'Divider en dieschers e tschientaners',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.div.place.lesson.rods', {
          a: 240,
          s: 24,
          d: 6,
          q0: 4,
          q: 40,
          fact: E.eq(E.mul(E.num(4), E.num(6)), E.num(24)),
        }),
        scene: {
          type: 'base-ten-blocks',
          groups: Array.from({ length: 6 }, () => ({ hundreds: 0, tens: 4, ones: 0 })),
        },
      },
      {
        kind: 'explain',
        said: t.say('num.div.place.lesson.money', {
          a: t.money(350000),
          s: 35,
          d: 7,
          q0: 5,
          q: t.money(50000),
          eq: divided(3500, 7, 500),
        }),
      },
      { kind: 'example', generator: PLACE_GENERATOR, level: 1, seed: 'lesson', data: NOTES_3500 },
      { kind: 'practice', generator: PLACE_GENERATOR, level: 0, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'num.div1.semi.rounds',
    skill: 'num.div1.semi',
    names: localized(
      'In Runden verteilen',
      'Partager en plusieurs tours',
      'Distribuire a turni',
      'Sharing in rounds',
      'Distribuir en rundas',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.div1.semi.lesson.explain', {
          ...moneyArgs(t, [200, 5000, 10000, 45600]),
          first: divided(300, 3, 100),
          second: divided(150, 3, 50),
          third: divided(6, 3, 2),
          sum: E.eq(E.add(E.num(100), E.num(50), E.num(2)), E.num(152)),
        }),
        scene: {
          type: 'number-line',
          min: 0,
          max: 456,
          tick: 1,
          labelEvery: 1,
          empty: true,
          marks: [
            { at: 300, tone: 'a' },
            { at: 450, tone: 'a' },
            { at: 456, tone: 'c' },
          ],
          jumps: [
            { from: 0, to: 300, label: t.plain(E.mul(E.num(100), E.num(3))) },
            { from: 300, to: 450, label: t.plain(E.mul(E.num(50), E.num(3))) },
            { from: 450, to: 456, label: t.plain(E.mul(E.num(2), E.num(3))) },
          ],
        },
      },
      {
        kind: 'example',
        generator: 'num.div1.semi.basic',
        level: 3,
        seed: 'lesson',
        data: SHARE_456,
      },
      {
        kind: 'practice',
        generator: 'num.div1.semi.basic',
        level: 2,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  // Second variant of the key skill: the missing side of a rectangle (theory.md section 8 C).
  defineLesson({
    id: 'num.div1.semi.area',
    skill: 'num.div1.semi',
    names: localized(
      'Die fehlende Seite im Rechteck',
      'Le côté qui manque dans le rectangle',
      'Il lato mancante nel rettangolo',
      'The missing side of a rectangle',
      'La vart che manca en il rectangul',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.div1.semi.lesson.area', {
          a: 456,
          d: 3,
          split: E.eq(E.num(456), E.add(E.num(300), E.num(150), E.num(6))),
          w1: divided(300, 3, 100),
          w2: divided(150, 3, 50),
          w3: divided(6, 3, 2),
          sum: E.eq(E.add(E.num(100), E.num(50), E.num(2)), E.num(152)),
        }),
        scene: {
          type: 'area-model',
          rows: ['3'],
          cols: ['100', '50', '2'],
          colSizes: [10, 5, 1.5],
          cells: [['300', '150', '6']],
        },
      },
      {
        kind: 'example',
        generator: 'num.div1.semi.basic',
        level: 3,
        seed: 'lesson-area',
        data: AREA_952,
      },
      {
        kind: 'practice',
        generator: 'num.div1.semi.basic',
        level: 3,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.div1.remainder.left-over',
    skill: 'num.div1.remainder',
    names: localized(
      'Was übrig bleibt: der Rest',
      `Ce qui reste${NBSP}: le reste`,
      'Quello che avanza: il resto',
      'What is left over: the remainder',
      'Quai che resta: il rest',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.div1.remainder.lesson.explain', {
          a: 38,
          d: 7,
          q: 5,
          r: 3,
          result: withRemainder(t, 38, 7),
          check: E.eq(E.add(E.mul(E.num(5), E.num(7)), E.num(3)), E.num(38)),
        }),
        scene: {
          type: 'dot-field',
          rows: 6,
          cols: 7,
          fill: [
            { count: 35, tone: 'a' },
            { count: 3, tone: 'b' },
          ],
        },
      },
      {
        kind: 'explain',
        said: t.say('num.div1.remainder.lesson.story', {
          a: 27,
          d: 4,
          q: 6,
          r: 3,
          k: 7,
          result: withRemainder(t, 27, 4),
        }),
        scene: { type: 'equal-groups', groups: 6, each: 4, loose: 3 },
      },
      { kind: 'example', generator: REMAINDER_GENERATOR, level: 0, seed: 'lesson', data: REST_38 },
      {
        kind: 'practice',
        generator: REMAINDER_GENERATOR,
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
