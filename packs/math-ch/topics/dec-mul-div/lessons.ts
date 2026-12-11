/** Lessons of dec.mul-div (theory.md section 8): one per skill, two for dec.mul. */
import { E, rat, toRappen } from '@openmathesis/core'
import { defineLesson, type Said, type Toolkit, localized } from '@openmathesis/pack-sdk'
import { decRelation } from '../dec-add-sub/lessons.ts'
import type { Dec } from '../dec-add-sub/numbers.ts'
import { fitLine, type DecDivData } from './div.ts'
import type { DivWholeData } from './div-whole.ts'
import { partsRectangle, unitSquare, type DecMulData } from './mul.ts'
import type { MulWholeData } from './mul-whole.ts'
import type { Pow10Data } from './pow10.ts'
import { divided, estimate, qty, shiftTable, times } from './shared.ts'

const d = (m: number, p: number): Dec => ({ m, p })
const v = (m: number, p: number) => rat(m, 10 ** p)

/** 0.7 · 100 = 70: an empty place gets a 0 (theory.md section 6). */
export const POW10_EXAMPLE: Pow10Data = {
  form: 'calc',
  a: d(7, 1),
  k: 2,
  times: true,
  conv: null,
  options: [],
}

/** Fr. 2.35 · 4 = Fr. 9.40 (theory.md section 8 B). */
export const MULW_EXAMPLE: MulWholeData = { form: 'money', a: d(235, 2), n: 4, story: null }

/** 1.8 : 4 = 0.45 with a zero appended (theory.md section 5). */
export const DIVW_EXAMPLE: DivWholeData = { form: 'bare', a: d(18, 1), n: 4 }

/** 2.45 · 3.2 = 7.84 (theory.md section 5). */
export const MUL_EXAMPLE: DecMulData = { form: 'bare', a: d(245, 2), b: d(32, 1), options: [] }

/** 3 : 0.5 = 6: how many halves fit into 3 (theory.md section 8 D). */
export const FIT_EXAMPLE: DecDivData = { form: 'fit', a: d(3, 0), b: d(5, 1), story: null }

const rappen = (t: Toolkit, k: number): Said => t.say('dec.mulw.rappen', { n: k })

export const lessons = [
  defineLesson({
    id: 'dec.pow10.shift',
    skill: 'dec.pow10',
    names: localized(
      'Die Ziffern rücken',
      'Les chiffres se déplacent',
      'Le cifre si spostano',
      'The digits move',
      'Las cifras sa spostan',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('dec.pow10.lesson.move', {
          eq: E.eq(times(E.num(v(345, 2)), E.num(100)), E.num(345)),
          a: qty(t, v(345, 2), 'm'),
          b: qty(t, rat(345), 'cm'),
        }),
        scene: shiftTable(d(345, 2), d(345, 0)),
      },
      {
        kind: 'explain',
        said: t.say('dec.pow10.lesson.zeros', {
          eq: E.eq(divided(E.num(3), E.num(100)), E.num(v(3, 2))),
        }),
        scene: shiftTable(d(3, 0), d(3, 2)),
      },
      {
        kind: 'example',
        generator: 'dec.pow10.basic',
        level: 0,
        seed: 'lesson',
        data: POW10_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'dec.pow10.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'dec.mul.whole.units',
    skill: 'dec.mul.whole',
    names: localized(
      'In Rappen rechnen',
      'Calculer en centimes',
      'Calcolare in centesimi',
      'Working in centimes',
      'Quintar en raps',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('dec.mulw.lesson.units', {
          price: t.money(toRappen(v(235, 2))),
          rp: rappen(t, 235),
          eq: E.eq(times(E.num(235), E.num(4)), E.num(940)),
          back: rappen(t, 940),
          total: t.money(toRappen(v(940, 2))),
        }),
      },
      {
        kind: 'explain',
        said: t.say('dec.mulw.lesson.estimate', {
          est: estimate(t, times(E.num(v(235, 2)), E.num(4)), times(E.num(2), E.num(4)), rat(8)),
          wrong: E.num(rat(940)),
        }),
      },
      {
        kind: 'example',
        generator: 'dec.mul.whole.basic',
        level: 1,
        seed: 'lesson',
        data: MULW_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'dec.mul.whole.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'dec.div.whole.units',
    skill: 'dec.div.whole',
    names: localized(
      'Kleinere Einheit, Nullen anhängen',
      'Unité plus petite, ajouter des zéros',
      'Unità più piccola, aggiungere zeri',
      'A smaller unit, appending zeros',
      'Unitad pli pitschna, agiuntar nullas',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('dec.divw.lesson.units', {
          a: qty(t, v(18, 1), 'm'),
          cm: qty(t, rat(180), 'cm'),
          eq: E.eq(divided(E.num(180), E.num(4)), E.num(45)),
          piece: qty(t, rat(45), 'cm'),
          result: qty(t, v(45, 2), 'm'),
        }),
      },
      {
        kind: 'explain',
        said: t.say('dec.divw.lesson.zeros', {
          pad: decRelation(t, d(18, 1), '=', d(180, 2)),
          eq: E.eq(divided(E.num(v(18, 1)), E.num(4)), E.num(v(45, 2))),
          check: E.eq(times(E.num(v(45, 2)), E.num(4)), E.num(v(18, 1))),
        }),
      },
      {
        kind: 'example',
        generator: 'dec.div.whole.basic',
        level: 2,
        seed: 'lesson',
        data: DIVW_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'dec.div.whole.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'dec.mul.square',
    skill: 'dec.mul',
    names: localized(
      'Zehntel mal Zehntel im Quadrat',
      'Dixièmes fois dixièmes dans le carré',
      'Decimi per decimi nel quadrato',
      'Tenths times tenths in the square',
      'Dieschavels giadas dieschavels en il quadrat',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('dec.mul.lesson.square', {
          a: E.num(v(3, 1)),
          b: E.num(v(2, 1)),
          eq: E.eq(times(E.num(v(3, 1)), E.num(v(2, 1))), E.num(v(6, 2))),
        }),
        scene: unitSquare(t, 3, 2),
      },
      {
        kind: 'explain',
        said: t.say('dec.mul.lesson.fractions', {
          eq: E.eq(times(E.frac(3, 10), E.frac(2, 10)), E.frac(6, 100)),
        }),
      },
      {
        kind: 'example',
        generator: 'dec.mul.basic',
        level: 0,
        seed: 'lesson',
        data: { form: 'bare', a: d(4, 1), b: d(5, 1), options: [] } satisfies DecMulData,
      },
      {
        kind: 'practice',
        generator: 'dec.mul.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'dec.mul.count-places',
    skill: 'dec.mul',
    names: localized(
      'Ohne Punkt rechnen, Stellen zählen',
      'Calculer sans virgule, compter les décimales',
      'Calcolare senza virgola, contare le cifre decimali',
      'Multiply without the point, count the places',
      'Quintar senza punct, dumbrar las plazzas',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('dec.mul.lesson.count', {
          expr: times(E.num(v(245, 2)), E.num(v(32, 1))),
          whole: E.eq(times(E.num(245), E.num(32)), E.num(7840)),
          count: E.eq(E.add(E.num(2), E.num(1)), E.num(3)),
          shown: decRelation(t, d(7840, 3), '=', d(784, 2)),
          est: estimate(
            t,
            times(E.num(v(245, 2)), E.num(v(32, 1))),
            times(E.num(2), E.num(3)),
            rat(6),
          ),
        }),
      },
      {
        kind: 'explain',
        said: t.say('dec.mul.lesson.parts', {
          expr: times(E.num(v(25, 1)), E.num(v(15, 1))),
          wrong: E.num(v(225, 2)),
          eq: E.eq(E.add(E.num(2), E.num(1), E.num(v(5, 1)), E.num(v(25, 2))), E.num(v(375, 2))),
        }),
        scene: partsRectangle(t, d(25, 1), d(15, 1)),
      },
      {
        kind: 'example',
        generator: 'dec.mul.basic',
        level: 2,
        seed: 'lesson',
        data: MUL_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'dec.mul.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'dec.div.expand',
    skill: 'dec.div',
    names: localized(
      'Wie oft passt es? Den Divisor ganz machen',
      'Combien de fois ? Rendre le diviseur entier',
      'Quante volte ci sta? Rendere intero il divisore',
      'How often does it fit? Make the divisor whole',
      'Quantas giadas? Far il divisur entir',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('dec.div.lesson.fit', {
          b: E.num(v(5, 1)),
          eq: E.eq(divided(E.num(3), E.num(v(5, 1))), E.num(6)),
        }),
        scene: fitLine(FIT_EXAMPLE),
      },
      {
        kind: 'explain',
        said: t.say('dec.div.lesson.money', {
          expr: divided(E.num(v(48, 1)), E.num(v(6, 1))),
          a: t.money(toRappen(v(48, 1))),
          ra: rappen(t, 480),
          rb: rappen(t, 60),
          eq: E.eq(divided(E.num(480), E.num(60)), E.num(8)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('dec.div.lesson.expand', {
          eq: E.eq(divided(E.num(v(48, 1)), E.num(v(6, 1))), divided(E.num(48), E.num(6))),
          inner: E.eq(divided(E.num(48), E.num(6)), E.num(8)),
        }),
      },
      {
        kind: 'example',
        generator: 'dec.div.basic',
        level: 2,
        seed: 'lesson',
        data: { form: 'bare', a: d(36, 2), b: d(8, 1), story: null } satisfies DecDivData,
      },
      {
        kind: 'practice',
        generator: 'dec.div.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
