/**
 * Lessons of calc.derivative (theory.md section 8): way A (zooming in on a
 * curve) and way B (speed) for the key skill calc.diff.rate, way C (rules as
 * moves) for the power rule, the functions and the product, quotient and chain
 * rules, and the tangent in three steps.
 */
import { defineLesson, localized } from '@openmathesis/pack-sdk'
import { MIXED_EXAMPLE } from './functions.ts'
import { POLY_EXAMPLE, ROOT_EXAMPLE } from './power.ts'
import { SQUARE_LIMIT, SQUARE_SECANT, SQUARE_SMALL, TABLE_BIKE } from './rate.ts'
import { CHAIN_EXAMPLE, PRODUCT_EXAMPLE } from './rules.ts'
import { TANGENT_EXAMPLE } from './tangent.ts'

export const lessons = [
  defineLesson({
    id: 'calc.diff.rate.zoom',
    skill: 'calc.diff.rate',
    names: localized(
      'In die Kurve hineinzoomen',
      'Zoomer sur la courbe',
      'Ingrandire la curva',
      'Zooming in on a curve',
      'Zoomar en la curva',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('calc.diff.rate.lesson.secant') },
      {
        kind: 'example',
        generator: 'calc.diff.rate.basic',
        level: 1,
        seed: 'fixed',
        data: SQUARE_SECANT,
      },
      { kind: 'explain', said: t.say('calc.diff.rate.lesson.zoom') },
      {
        kind: 'example',
        generator: 'calc.diff.rate.basic',
        level: 4,
        seed: 'fixed',
        data: SQUARE_SMALL,
      },
      {
        kind: 'example',
        generator: 'calc.diff.rate.basic',
        level: 3,
        seed: 'fixed',
        data: SQUARE_LIMIT,
      },
      {
        kind: 'practice',
        generator: 'calc.diff.rate.basic',
        level: 1,
        said: t.say('calc.diff.rate.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'calc.diff.rate.speed',
    skill: 'calc.diff.rate',
    names: localized('Geschwindigkeit', 'La vitesse', 'La velocità', 'Speed', 'La sveltezza'),
    cards: (t) => [
      { kind: 'explain', said: t.say('calc.diff.rate.lesson.average-speed') },
      {
        kind: 'example',
        generator: 'calc.diff.rate.basic',
        level: 0,
        seed: 'fixed',
        data: TABLE_BIKE,
      },
      { kind: 'explain', said: t.say('calc.diff.rate.lesson.speedometer') },
      {
        kind: 'practice',
        generator: 'calc.diff.rate.basic',
        level: 0,
        said: t.say('calc.diff.rate.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'calc.diff.power.moves',
    skill: 'calc.diff.power',
    names: localized(
      'Die Potenzregel',
      'La dérivée d’une puissance',
      'La derivata della potenza',
      'The power rule',
      'La regla da la potenza',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('calc.diff.power.lesson.rule') },
      {
        kind: 'example',
        generator: 'calc.diff.power.basic',
        level: 1,
        seed: 'fixed',
        data: POLY_EXAMPLE,
      },
      { kind: 'explain', said: t.say('calc.diff.power.lesson.rewrite') },
      {
        kind: 'example',
        generator: 'calc.diff.power.basic',
        level: 2,
        seed: 'fixed',
        data: ROOT_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'calc.diff.power.basic',
        level: 0,
        said: t.say('calc.diff.power.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'calc.diff.tangent.steps',
    skill: 'calc.diff.tangent',
    names: localized(
      'Die Tangente in drei Schritten',
      'La tangente en trois étapes',
      'La tangente in tre passi',
      'The tangent in three steps',
      'La tangenta en trais pass',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('calc.diff.tangent.lesson.idea') },
      { kind: 'explain', said: t.say('calc.diff.tangent.lesson.steps') },
      {
        kind: 'example',
        generator: 'calc.diff.tangent.basic',
        level: 2,
        seed: 'fixed',
        data: TANGENT_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'calc.diff.tangent.basic',
        level: 0,
        said: t.say('calc.diff.tangent.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'calc.diff.functions.table',
    skill: 'calc.diff.functions',
    names: localized(
      'Vier neue Ableitungen',
      'Quatre nouvelles dérivées',
      'Quattro nuove derivate',
      'Four new derivatives',
      'Quatter novas derivaziuns',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('calc.diff.functions.lesson.table') },
      { kind: 'explain', said: t.say('calc.diff.functions.lesson.why-e') },
      {
        kind: 'example',
        generator: 'calc.diff.functions.basic',
        level: 2,
        seed: 'fixed',
        data: MIXED_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'calc.diff.functions.basic',
        level: 0,
        said: t.say('calc.diff.functions.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'calc.diff.rules.moves',
    skill: 'calc.diff.rules',
    names: localized(
      'Produkt, Quotient und Kette',
      'Produit, quotient et composée',
      'Prodotto, quoziente e composizione',
      'Product, quotient and chain',
      'Product, quozient e chadaina',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('calc.diff.rules.lesson.product') },
      {
        kind: 'example',
        generator: 'calc.diff.rules.basic',
        level: 1,
        seed: 'fixed',
        data: PRODUCT_EXAMPLE,
      },
      { kind: 'explain', said: t.say('calc.diff.rules.lesson.chain') },
      {
        kind: 'example',
        generator: 'calc.diff.rules.basic',
        level: 2,
        seed: 'fixed',
        data: CHAIN_EXAMPLE,
      },
      { kind: 'explain', said: t.say('calc.diff.rules.lesson.quotient') },
      {
        kind: 'practice',
        generator: 'calc.diff.rules.basic',
        level: 2,
        said: t.say('calc.diff.rules.lesson.practice'),
      },
    ],
  }),
]
