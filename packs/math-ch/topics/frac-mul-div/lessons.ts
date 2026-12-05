/** Lessons of frac.mul-div: one per skill, two for frac.mul (theory.md sections 3 and 8). */
import { E } from '@openmathesis/core'
import {
  defineLesson,
  type FractionBarsScene,
  type NumberLineScene,
  localized,
} from '@openmathesis/pack-sdk'
import { fracExpr, NBSP, NNBSP } from '../../src/lib.ts'
import { chain } from '../frac-convert/generators.ts'
import type { DivData } from './div.ts'
import type { DivWholeData } from './div-whole.ts'
import type { MulData } from './mul.ts'
import type { MulWholeData } from './mul-whole.ts'
import { cellGrid, fraction, rectScene } from './shared.ts'

/** 3 · 2/5, the example of theory.md section 8 A. */
export const THREE_TWO_FIFTHS: MulWholeData = {
  form: 'times',
  n: 3,
  f: fraction(2, 5),
  story: null,
  person: null,
  order: [],
}
/** 3/4 : 2 by re-cutting (section 8 D). */
export const THREE_QUARTERS_SHARED: DivWholeData = {
  form: 'share',
  n: 2,
  f: fraction(3, 4),
  story: null,
  person: null,
}
const TWO_THIRDS_FOUR_FIFTHS: MulData = {
  form: 'bare',
  factors: [fraction(2, 3), fraction(4, 5)],
  story: null,
  person: null,
  order: [],
}
/** 5/6 · 3/10: reduce 5 with 10 and 3 with 6 before multiplying. */
export const CANCEL_EXAMPLE: MulData = {
  form: 'bare',
  factors: [fraction(5, 6), fraction(3, 10)],
  story: null,
  person: null,
  order: [],
}
/** 2/3 : 4/5 = 5/6, the reciprocal example of section 3. */
export const RECIPROCAL_EXAMPLE: DivData = {
  form: 'bare',
  x: fraction(2, 3),
  y: fraction(4, 5),
  story: null,
  person: null,
  order: [],
}

/** Three bars of two fifths, regrouped into one whole and one fifth. */
export const THREE_TWO_FIFTHS_BARS: FractionBarsScene = {
  type: 'fraction-bars',
  bars: [
    { parts: 5, shaded: 2, tone: 'a' },
    { parts: 5, shaded: 2, tone: 'a' },
    { parts: 5, shaded: 2, tone: 'a' },
    { parts: 5, shaded: 5, tone: 'c' },
    { parts: 5, shaded: 1, tone: 'c' },
  ],
}

/** Jumps of 1/5 from 0 to 2: ten fifths. */
const FIFTHS_IN_TWO: NumberLineScene = {
  type: 'number-line',
  min: 0,
  max: 2,
  tick: 0.2,
  labelEvery: 5,
  fractions: { den: 5, mixed: true },
  marks: [{ at: 2, tone: 'c' }],
  jumps: Array.from({ length: 10 }, (_, k) => ({ from: k / 5, to: (k + 1) / 5 })),
}

/** Jumps of 1/8 from 0 to 3/4: six eighths. */
export const EIGHTHS_IN_THREE_QUARTERS: NumberLineScene = {
  type: 'number-line',
  min: 0,
  max: 1,
  tick: 0.125,
  labelEvery: 8,
  fractions: { den: 8 },
  marks: [{ at: 0.75, tone: 'c' }],
  jumps: Array.from({ length: 6 }, (_, k) => ({ from: k / 8, to: (k + 1) / 8 })),
}

const TWO_THIRDS = { n: 2, d: 3 }
const THREE_QUARTERS = { n: 3, d: 4 }

export const lessons = [
  defineLesson({
    id: 'frac.mul.whole.count',
    skill: 'frac.mul.whole',
    names: localized(
      'Mehrmals gleich viel: die Stücke zählen',
      `Plusieurs fois la même quantité${NBSP}: compter les parts`,
      'Più volte la stessa quantità: contare le parti',
      'The same amount several times: count the pieces',
      'Pliras giadas tuttina bler: dumbrar ils tocs',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.mul.whole.lesson.explain', {
          eq: E.eq(E.mul(E.num(3), fracExpr(2, 5)), fracExpr(6, 5)),
          mixed: E.eq(fracExpr(6, 5), E.mixed(1, 1, 5)),
        }),
        scene: THREE_TWO_FIFTHS_BARS,
      },
      {
        kind: 'example',
        generator: 'frac.mul.whole.basic',
        level: 1,
        seed: 'lesson',
        data: THREE_TWO_FIFTHS,
      },
      {
        kind: 'practice',
        generator: 'frac.mul.whole.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'frac.div.whole.fit-share',
    skill: 'frac.div.whole',
    names: localized(
      'Wie oft passt es? Wie viel bekommt jeder Teil?',
      `Combien de fois${NNBSP}? Combien pour chaque part${NNBSP}?`,
      'Quante volte ci sta? Quanto riceve ogni parte?',
      'How often does it fit? How much does each part get?',
      'Quantas giadas cabe quai? Quant survegn mintga part?',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.div.whole.lesson.fit', {
          u: fracExpr(1, 5),
          eq: E.eq(E.divide(E.num(2), fracExpr(1, 5)), E.num(10)),
        }),
        scene: FIFTHS_IN_TWO,
      },
      {
        kind: 'explain',
        said: t.say('frac.div.whole.lesson.share', {
          f: fracExpr(3, 4),
          eq: chain(
            t,
            E.divide(fracExpr(3, 4), E.num(2)),
            E.divide(fracExpr(6, 8), E.num(2)),
            fracExpr(3, 8),
          ),
        }),
        scene: {
          type: 'fraction-bars',
          bars: [
            { parts: 4, shaded: 3, tone: 'a' },
            { parts: 8, shaded: 6, tone: 'a' },
            { parts: 8, shaded: 3, tone: 'b' },
          ],
        },
      },
      {
        kind: 'example',
        generator: 'frac.div.whole.basic',
        level: 2,
        seed: 'lesson',
        data: THREE_QUARTERS_SHARED,
      },
      {
        kind: 'practice',
        generator: 'frac.div.whole.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'frac.mul.rectangle',
    skill: 'frac.mul',
    names: localized(
      'Bruch mal Bruch im Rechteck',
      'Fraction fois fraction dans le rectangle',
      'Frazione per frazione nel rettangolo',
      'Fraction times fraction in the rectangle',
      'Fracziun giada fracziun en il rectangul',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.mul.lesson.rectangle', {
          eq: chain(t, E.mul(fracExpr(2, 3), fracExpr(3, 4)), fracExpr(6, 12), fracExpr(1, 2)),
        }),
        scene: rectScene(TWO_THIRDS, THREE_QUARTERS, '6/12'),
      },
      {
        kind: 'explain',
        said: t.say('frac.mul.lesson.count', {
          top: E.eq(E.mul(E.num(2), E.num(3)), E.num(6)),
          bottom: E.eq(E.mul(E.num(3), E.num(4)), E.num(12)),
        }),
        scene: cellGrid(TWO_THIRDS, THREE_QUARTERS)!,
      },
      {
        kind: 'example',
        generator: 'frac.mul.basic',
        level: 1,
        seed: 'lesson',
        data: TWO_THIRDS_FOUR_FIFTHS,
      },
      {
        kind: 'practice',
        generator: 'frac.mul.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'frac.mul.cancel',
    skill: 'frac.mul',
    names: localized(
      'Die Regel: vor dem Ausrechnen kürzen',
      `La règle${NBSP}: simplifier avant de calculer`,
      'La regola: semplificare prima di calcolare',
      'The rule: reduce before multiplying',
      'La regla: scursanir avant che quintar',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.mul.lesson.cancel', {
          eq: chain(
            t,
            E.mul(fracExpr(3, 4), fracExpr(2, 3)),
            E.frac(E.mul(E.num(3), E.num(2)), E.mul(E.num(4), E.num(3))),
            E.frac(E.mul(E.num(1), E.num(1)), E.mul(E.num(2), E.num(1))),
            fracExpr(1, 2),
          ),
        }),
        scene: cellGrid(THREE_QUARTERS, TWO_THIRDS)!,
      },
      {
        kind: 'example',
        generator: 'frac.mul.basic',
        level: 2,
        seed: 'lesson',
        data: CANCEL_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'frac.mul.basic',
        level: 2,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'frac.div.reciprocal',
    skill: 'frac.div',
    names: localized(
      'Wie oft passt ein Bruch? Der Kehrwert',
      `Combien de fois une fraction${NNBSP}? L’inverse`,
      'Quante volte ci sta una frazione? Il reciproco',
      'How often does a fraction fit? The reciprocal',
      'Quantas giadas cabe ina fracziun? La valur inversa',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.div.lesson.fit', {
          f: fracExpr(3, 4),
          u: fracExpr(1, 8),
          eq: chain(
            t,
            E.divide(fracExpr(3, 4), fracExpr(1, 8)),
            E.divide(fracExpr(6, 8), fracExpr(1, 8)),
            E.num(6),
          ),
        }),
        scene: EIGHTHS_IN_THREE_QUARTERS,
      },
      {
        kind: 'explain',
        said: t.say('frac.div.lesson.reciprocal', {
          eq1: chain(
            t,
            E.divide(fracExpr(3, 4), fracExpr(1, 8)),
            E.mul(fracExpr(3, 4), E.num(8)),
            E.num(6),
          ),
          eq2: chain(
            t,
            E.divide(fracExpr(3, 4), fracExpr(3, 8)),
            E.mul(fracExpr(3, 4), fracExpr(8, 3)),
            E.num(2),
          ),
          r: fracExpr(8, 3),
          y: fracExpr(3, 8),
        }),
      },
      {
        kind: 'example',
        generator: 'frac.div.basic',
        level: 2,
        seed: 'lesson',
        data: RECIPROCAL_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'frac.div.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
