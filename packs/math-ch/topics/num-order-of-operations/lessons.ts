/**
 * Lessons of num.order-of-operations (theory.md sections 3, 4 and 8): the
 * receipt and the Rechenbaum for Punkt vor Strich, brackets first, and
 * calculating cleverly with the laws.
 */
import { E } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import { BRACKETS_GENERATOR, type BracketsData } from './brackets.ts'
import { LAWS_GENERATOR, type LawsData } from './laws.ts'
import { ORDER_GENERATOR, type OrderData } from './order.ts'
import { br, calcTree, n, seq } from './term.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** Section 5, the worked solution: 30 − 4 · 5 + 2 = 12. */
const CALC_30: OrderData = { form: 'calc', term: seq(30, '−', 4, '·', 5, '+', 2) }
/** Section 1: 24 : 4 · 2 = 12, same rank from left to right. */
const SAME_24: OrderData = { form: 'calc', term: seq(24, ':', 4, '·', 2) }
/** A bracket with Punkt vor Strich outside: 30 − (2 + 4) · 3 = 12. */
const BRACKET_30: BracketsData = { form: 'calc', term: seq(30, '−', br(2, '+', 4), '·', 3) }
/** Section 8 D: 99 · 6 = 600 − 6 = 594. */
const COMP_99: LawsData = { form: 'comp', k: 6, a: 100, op: '−', b: 1, kFirst: false }

export const lessons = [
  defineLesson({
    id: 'num.ops.order.receipt',
    skill: 'num.ops.order',
    names: names(
      'Punkt vor Strich: der Kassenzettel',
      'Multiplier d’abord : le ticket de caisse',
      'Prima moltiplicare: lo scontrino',
      'Multiply first: the receipt',
      'Punct avant strich: il quittanza',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.ops.order.lesson.receipt', {
          term: E.add(n(3), E.mul(n(4), n(5))),
          line: E.eq(E.mul(n(4), n(5)), n(20)),
          total: E.eq(E.add(n(3), n(20)), n(23)),
        }),
        scene: calcTree(t, seq(3, '+', 4, '·', 5), true)!,
      },
      { kind: 'explain', said: t.say('num.ops.order.lesson.rule') },
      { kind: 'example', generator: ORDER_GENERATOR, level: 1, seed: 'receipt', data: CALC_30 },
      { kind: 'practice', generator: ORDER_GENERATOR, level: 0, said: t.say('common.your-turn') },
    ],
  }),
  // Second lesson of the key skill: the Rechenbaum and same rank (section 8 C).
  defineLesson({
    id: 'num.ops.order.tree',
    skill: 'num.ops.order',
    names: names(
      'Der Rechenbaum',
      'L’arbre de calcul',
      'L’albero delle operazioni',
      'The calculation tree',
      'La planta da quint',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.ops.order.lesson.tree', {
          a: E.eq(E.mul(n(6), n(4)), n(24)),
          b: E.eq(E.mul(n(3), n(5)), n(15)),
          sum: E.eq(E.add(n(24), n(15)), n(39)),
        }),
        scene: calcTree(t, seq(6, '·', 4, '+', 3, '·', 5), true)!,
      },
      {
        kind: 'explain',
        said: t.say('num.ops.order.lesson.same', {
          eq: E.eq(E.add(n(20), E.neg(n(6)), n(4)), n(18)),
          part: E.add(n(6), n(4)),
          wrong: E.eq(E.sub(n(20), E.group(E.add(n(6), n(4)))), n(10)),
        }),
        scene: {
          type: 'number-line',
          min: 0,
          max: 20,
          tick: 1,
          labelEvery: 2,
          marks: [
            { at: 20, tone: 'a' },
            { at: 18, tone: 'c' },
          ],
          jumps: [
            { from: 20, to: 14 },
            { from: 14, to: 18 },
          ],
        },
      },
      { kind: 'example', generator: ORDER_GENERATOR, level: 2, seed: 'tree', data: SAME_24 },
      { kind: 'practice', generator: ORDER_GENERATOR, level: 1, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'num.ops.brackets.first',
    skill: 'num.ops.brackets',
    names: names(
      'Die Klammer zuerst',
      'La parenthèse d’abord',
      'Prima la parentesi',
      'Brackets first',
      'L’emprim la parantesa',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.ops.brackets.lesson.first', {
          with: E.eq(E.mul(E.group(E.add(n(3), n(4))), n(5)), n(35)),
          without: E.eq(E.add(n(3), E.mul(n(4), n(5))), n(23)),
        }),
        scene: calcTree(t, seq(br(3, '+', 4), '·', 5), true)!,
      },
      {
        kind: 'explain',
        said: t.say('num.ops.brackets.lesson.nested', {
          term: E.mul(n(2), E.group(E.sub(n(10), E.group(E.add(n(3), n(4)))))),
          inner: E.eq(E.add(n(3), n(4)), n(7)),
          next: E.eq(E.mul(n(2), E.group(E.sub(n(10), n(7)))), n(6)),
        }),
      },
      { kind: 'example', generator: BRACKETS_GENERATOR, level: 1, seed: 'first', data: BRACKET_30 },
      {
        kind: 'practice',
        generator: BRACKETS_GENERATOR,
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.ops.laws.easy',
    skill: 'num.ops.laws',
    names: names(
      'Geschickt rechnen',
      'Calculer astucieusement',
      'Calcolare in modo furbo',
      'Calculating cleverly',
      'Quintar cun giudizi',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.ops.laws.lesson.swap', {
          mul: E.eq(E.mul(n(25), n(7), n(4)), E.mul(E.group(E.mul(n(25), n(4))), n(7))),
          mulValue: E.eq(E.mul(n(100), n(7)), n(700)),
          add: E.eq(E.add(n(38), n(47), n(62)), E.add(E.group(E.add(n(38), n(62))), n(47))),
          addValue: E.eq(E.add(n(100), n(47)), n(147)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('num.ops.laws.lesson.near', {
          task: E.mul(n(99), n(6)),
          eq: E.eq(E.mul(n(99), n(6)), E.sub(E.mul(n(100), n(6)), E.mul(n(1), n(6)))),
          value: E.eq(E.sub(n(600), n(6)), n(594)),
        }),
        scene: {
          type: 'area-model',
          rows: [t.num(6)],
          cols: [t.num(99), t.num(1)],
          colSizes: [4, 1],
          cells: [[t.num(594), t.num(6)]],
        },
      },
      { kind: 'example', generator: LAWS_GENERATOR, level: 3, seed: 'easy', data: COMP_99 },
      { kind: 'practice', generator: LAWS_GENERATOR, level: 0, said: t.say('common.your-turn') },
    ],
  }),
]
