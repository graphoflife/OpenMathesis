/**
 * Lessons of stoch.combinatorics (theory.md section 8): slots for the product rule and for
 * arrangements (way A), "count ordered, then forget the order" (way B) and "who stays home" with
 * Pascal's triangle (way C) for the binomial coefficient, and the two questions for counting in
 * steps.
 */
import { E } from '@openmathesis/core'
import { defineLesson, localized, type Scene } from '@openmathesis/pack-sdk'
import type { BinomData } from './binomial.ts'
import { pascalScene } from './binomial.ts'
import { binomSaid, factSaid, mathSaid } from './count.ts'
import type { PermData } from './permutation.ts'

const product = (...vs: number[]) => E.mul(...vs.map((v) => E.num(v)))

/** 3 T-shirts (1, 2, 3) and 4 trousers (a, b, c, d): the 12 pairs. */
export const PAIRS_SCENE: Scene = {
  type: 'table',
  rows: [
    [null, 'a', 'b', 'c', 'd'],
    ['1', '1a', '1b', '1c', '1d'],
    ['2', '2a', '2b', '2c', '2d'],
    ['3', '3a', '3b', '3c', '3d'],
  ],
  firstColumnHeader: true,
}

/** A podium of 3 from 8 runners: 8 · 7 · 6 = 336. */
export const PODIUM_EXAMPLE: PermData = { stage: 3, form: 'ordered', ctx: 'podium', n: 8, k: 3 }

/** A team of 3 from 8: C(8, 3) = 56. */
export const TEAM_EXAMPLE: BinomData = { stage: 2, form: 'choose', ctx: 'team', n: 8, k: 3 }

/** 18 of 20 on the trip: C(20, 18) = C(20, 2) = 190. */
const STAY_EXAMPLE: BinomData = { stage: 3, form: 'stay', ctx: 'trip', n: 20, k: 18 }

export const lessons = [
  defineLesson({
    id: 'comb.product.slots',
    skill: 'comb.product',
    names: localized(
      'Kästchen und Produktregel',
      'Cases et règle du produit',
      'Caselle e regola del prodotto',
      'Slots and the counting principle',
      'Chaschettas e regla dal product',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('comb.product.lesson.tree', { eq: E.eq(product(3, 4), E.num(12)) }),
        scene: PAIRS_SCENE,
      },
      {
        kind: 'explain',
        said: t.say('comb.product.lesson.slots', {
          eq: E.eq(product(10, 10, 10, 10), E.pow(E.num(10), 4)),
          total: 10000,
        }),
      },
      { kind: 'example', generator: 'comb.product.basic', level: 2, seed: 'lesson' },
      {
        kind: 'explain',
        said: t.say('comb.product.lesson.restriction', {
          eq: E.eq(product(9, 10, 10), E.num(900)),
        }),
      },
      {
        kind: 'practice',
        generator: 'comb.product.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'comb.permutation.slots',
    skill: 'comb.permutation',
    names: localized(
      'Plätze besetzen',
      'Occuper des places',
      'Occupare posti',
      'Filling places',
      'Occupar plazzas',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('comb.permutation.lesson.factorial', {
          f: factSaid(t, 5),
          eq: E.eq(product(5, 4, 3, 2, 1), E.num(120)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('comb.permutation.lesson.stop', { eq: E.eq(product(8, 7, 6), E.num(336)) }),
      },
      {
        kind: 'example',
        generator: 'comb.permutation.basic',
        level: 2,
        seed: 'lesson',
        data: PODIUM_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'comb.permutation.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'comb.binomial.forget-order',
    skill: 'comb.binomial',
    names: localized(
      'Geordnet zählen, dann teilen',
      'Compter dans l’ordre, puis diviser',
      'Contare in ordine, poi dividere',
      'Count in order, then divide',
      'Dumbrar en urden, lura divider',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('comb.binomial.lesson.order', {
          eq: E.eq(product(8, 7, 6), E.num(336)),
          f: factSaid(t, 3),
        }),
      },
      {
        kind: 'explain',
        said: t.say('comb.binomial.lesson.binom', {
          eq: E.eq(E.divide(E.num(336), E.num(6)), E.num(56)),
          b: binomSaid(t, 8, 3),
          formula: mathSaid(
            '\\binom{n}{k} = \\frac{n!}{k! \\cdot (n-k)!}',
            t.say('comb.binomial.lesson.formula.spoken'),
          ),
        }),
      },
      {
        kind: 'example',
        generator: 'comb.binomial.basic',
        level: 1,
        seed: 'lesson',
        data: TEAM_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'comb.binomial.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'comb.binomial.who-stays',
    skill: 'comb.binomial',
    names: localized(
      'Wer bleibt zu Hause? Das Pascalsche Dreieck',
      'Qui reste à la maison ? Le triangle de Pascal',
      'Chi resta a casa? Il triangolo di Tartaglia',
      "Who stays home? Pascal's triangle",
      'Tgi resta a chasa? Il triangul da Pascal',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('comb.binomial.lesson.stay', {
          a: binomSaid(t, 20, 18),
          b: binomSaid(t, 20, 2),
          total: 190,
        }),
      },
      {
        kind: 'example',
        generator: 'comb.binomial.basic',
        level: 2,
        seed: 'lesson',
        data: STAY_EXAMPLE,
      },
      { kind: 'explain', said: t.say('comb.binomial.lesson.pascal'), scene: pascalScene(5) },
      {
        kind: 'practice',
        generator: 'comb.binomial.basic',
        level: 3,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'comb.mixed.two-questions',
    skill: 'comb.mixed',
    names: localized(
      'Zwei Fragen, vier Formeln',
      'Deux questions, quatre formules',
      'Due domande, quattro formule',
      'Two questions, four formulas',
      'Duas dumondas, quatter formlas',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('comb.mixed.lesson.questions') },
      { kind: 'explain', said: t.say('comb.mixed.lesson.steps') },
      { kind: 'example', generator: 'comb.mixed.basic', level: 0, seed: 'lesson' },
      { kind: 'explain', said: t.say('comb.mixed.lesson.complement') },
      { kind: 'example', generator: 'comb.mixed.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'comb.mixed.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
