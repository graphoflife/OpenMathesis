/**
 * Lessons of num.order-of-operations (theory.md sections 3, 4 and 8): the
 * receipt and the Rechenbaum for Punkt vor Strich, brackets first, and
 * calculating cleverly with the laws.
 */
import { E } from '@openmathesis/core'
import { defineLesson, localized, moneyArgs } from '@openmathesis/pack-sdk'
import { BRACKETS_GENERATOR, type BracketsData } from './brackets.ts'
import { LAWS_GENERATOR, type LawsData } from './laws.ts'
import { ORDER_GENERATOR, type OrderData } from './order.ts'
import { br, calcTree, seq } from './term.ts'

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
    names: localized(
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
          ...moneyArgs(t, [300, 500]),
          term: E.add(E.num(3), E.mul(E.num(4), E.num(5))),
          line: E.eq(E.mul(E.num(4), E.num(5)), E.num(20)),
          total: E.eq(E.add(E.num(3), E.num(20)), E.num(23)),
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
    names: localized(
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
          a: E.eq(E.mul(E.num(6), E.num(4)), E.num(24)),
          b: E.eq(E.mul(E.num(3), E.num(5)), E.num(15)),
          sum: E.eq(E.add(E.num(24), E.num(15)), E.num(39)),
        }),
        scene: calcTree(t, seq(6, '·', 4, '+', 3, '·', 5), true)!,
      },
      {
        kind: 'explain',
        said: t.say('num.ops.order.lesson.same', {
          eq: E.eq(E.add(E.num(20), E.neg(E.num(6)), E.num(4)), E.num(18)),
          part: E.add(E.num(6), E.num(4)),
          wrong: E.eq(E.sub(E.num(20), E.group(E.add(E.num(6), E.num(4)))), E.num(10)),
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
    names: localized(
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
          with: E.eq(E.mul(E.group(E.add(E.num(3), E.num(4))), E.num(5)), E.num(35)),
          without: E.eq(E.add(E.num(3), E.mul(E.num(4), E.num(5))), E.num(23)),
        }),
        scene: calcTree(t, seq(br(3, '+', 4), '·', 5), true)!,
      },
      {
        kind: 'explain',
        said: t.say('num.ops.brackets.lesson.nested', {
          term: E.mul(E.num(2), E.group(E.sub(E.num(10), E.group(E.add(E.num(3), E.num(4)))))),
          inner: E.eq(E.add(E.num(3), E.num(4)), E.num(7)),
          next: E.eq(E.mul(E.num(2), E.group(E.sub(E.num(10), E.num(7)))), E.num(6)),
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
    names: localized(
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
          mul: E.eq(
            E.mul(E.num(25), E.num(7), E.num(4)),
            E.mul(E.group(E.mul(E.num(25), E.num(4))), E.num(7)),
          ),
          mulValue: E.eq(E.mul(E.num(100), E.num(7)), E.num(700)),
          add: E.eq(
            E.add(E.num(38), E.num(47), E.num(62)),
            E.add(E.group(E.add(E.num(38), E.num(62))), E.num(47)),
          ),
          addValue: E.eq(E.add(E.num(100), E.num(47)), E.num(147)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('num.ops.laws.lesson.near', {
          task: E.mul(E.num(99), E.num(6)),
          eq: E.eq(
            E.mul(E.num(99), E.num(6)),
            E.sub(E.mul(E.num(100), E.num(6)), E.mul(E.num(1), E.num(6))),
          ),
          value: E.eq(E.sub(E.num(600), E.num(6)), E.num(594)),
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
