/**
 * Lessons for expanding and factoring (theory.md sections 4, 5 and 8): area
 * first, arcs and the minus before a bracket as the second way for the key
 * skill term.expand, then factoring backwards, the grid, the square of the
 * formulas and the formulas read backwards.
 */
import { E, type Expr } from '@openmathesis/core'
import { defineLesson, type Scene, localized } from '@openmathesis/pack-sdk'
import type { BinomialData } from './binomial.ts'
import type { ExpandData } from './expand.ts'
import type { FactorBinomialData } from './factor-binomial.ts'
import type { FactorData } from './factor.ts'
import type { FormulaData } from './formulas.ts'
import { mono } from './terms.ts'

const x = E.v('x')
const a = E.v('a')
const b = E.v('b')
const kx = (k: number, v: Expr = x) => E.mul(E.num(k), v)
const sum = (...parts: Expr[]) => E.add(...parts)
const minus = (e: Expr) => E.neg(e)
const br = (e: Expr) => E.group(e)
const sq = (e: Expr) => E.pow(e, 2)

/** Section 4: 3(x + 4) as a rectangle 3 high, split into 3x and 12. */
export const EXPAND_AREA: Scene = {
  type: 'area-model',
  rows: ['3'],
  cols: ['x', '4'],
  colSizes: [3, 2],
  cells: [['3x', '12']],
}

/** (x + 3)(x + 5): four parts. */
export const BINOMIAL_AREA: Scene = {
  type: 'area-model',
  rows: ['x', '3'],
  cols: ['x', '5'],
  rowSizes: [3, 1.5],
  colSizes: [3, 2.5],
  cells: [
    ['x²', '5x'],
    ['3x', '15'],
  ],
}

/** (x − 2)(x + 7) in the Malkreuz. */
export const BINOMIAL_GRID: Scene = {
  type: 'area-model',
  rows: ['x', '−2'],
  cols: ['x', '7'],
  cross: true,
  cells: [
    ['x²', '7x'],
    ['−2x', '−14'],
  ],
}

/** (a + b)²: the square with a², b² and two rectangles ab. */
export const FORMULA_SQUARE: Scene = {
  type: 'area-model',
  rows: ['a', 'b'],
  cols: ['a', 'b'],
  rowSizes: [3, 1.5],
  colSizes: [3, 1.5],
  cells: [
    ['a²', 'ab'],
    ['ab', 'b²'],
  ],
}

export const EXPAND_FIRST: ExpandData = { parts: [{ k: mono(3), b: [mono(1, 'x'), mono(4)] }] }
const EXPAND_NEGATIVE: ExpandData = { parts: [{ k: mono(-2), b: [mono(1, 'x'), mono(-5)] }] }
export const EXPAND_MINUS: ExpandData = {
  lead: mono(7, 'x'),
  parts: [{ k: mono(-1), b: [mono(2, 'x'), mono(3)] }],
}
export const FACTOR_FIRST: FactorData = { form: 'factor', k: mono(3), b: [mono(2, 'x'), mono(3)] }
const FACTOR_LETTER: FactorData = { form: 'factor', k: mono(1, 'x'), b: [mono(1, 'x'), mono(4)] }
export const BINOMIAL_MINUS: BinomialData = {
  p: [mono(1, 'x'), mono(-2)],
  q: [mono(1, 'x'), mono(7)],
}
export const FORMULA_FIRST: FormulaData = {
  kind: 'plus',
  p: mono(1, 'x'),
  q: mono(3),
  form: 'expand',
}
export const FB_DIFF: FactorBinomialData = { kind: 'diff', k: 1, p: mono(1, 'x'), q: mono(7) }
const FB_SQUARE: FactorBinomialData = { kind: 'minus', k: 1, p: mono(1, 'x'), q: mono(3) }

export const lessons = [
  defineLesson({
    id: 'term.expand.area',
    skill: 'term.expand',
    names: localized(
      'Klammern als Rechteck',
      'La parenthèse comme rectangle',
      'La parentesi come rettangolo',
      'A bracket as a rectangle',
      'La parantesa sco rectangel',
    ),
    // Way A of theory.md section 8.
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('term.expand.lesson.area', {
          term: E.mul(E.num(3), br(sum(x, E.num(4)))),
          a: kx(3),
          b: E.num(12),
          result: E.eq(E.mul(E.num(3), br(sum(x, E.num(4)))), sum(kx(3), E.num(12))),
        }),
        scene: EXPAND_AREA,
      },
      {
        kind: 'example',
        generator: 'term.expand.basic',
        level: 0,
        seed: 'lesson',
        data: EXPAND_FIRST,
      },
      {
        kind: 'explain',
        said: t.say('term.expand.lesson.area-minus', {
          eq: E.eq(E.mul(E.num(4), br(sum(x, minus(E.num(3))))), sum(kx(4), minus(E.num(12)))),
        }),
      },
      {
        kind: 'example',
        generator: 'term.expand.basic',
        level: 1,
        seed: 'lesson',
        data: EXPAND_NEGATIVE,
      },
      {
        kind: 'practice',
        generator: 'term.expand.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'term.expand.arcs',
    skill: 'term.expand',
    names: localized(
      'Bögen und das Minus vor der Klammer',
      'Des arcs et le moins devant la parenthèse',
      'Archi e il meno davanti alla parentesi',
      'Arcs and the minus before a bracket',
      'Artgs ed il minus avant la parantesa',
    ),
    // Way B of section 8 and the strategy "minus before a bracket = times (−1)" of section 5.
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('term.expand.lesson.arcs', {
          factor: E.num(5),
          eq: E.eq(
            E.mul(E.num(5), br(sum(kx(2, a), E.num(1)))),
            sum(E.mul(E.num(5), E.num(2), a), E.mul(E.num(5), E.num(1))),
          ),
          result: sum(kx(10, a), E.num(5)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('term.expand.lesson.minus', {
          eq: E.eq(minus(br(sum(a, minus(b)))), E.mul(br(E.num(-1)), br(sum(a, minus(b))))),
          result: sum(minus(a), b),
        }),
      },
      {
        kind: 'example',
        generator: 'term.expand.basic',
        level: 2,
        seed: 'lesson',
        data: EXPAND_MINUS,
      },
      {
        kind: 'explain',
        said: t.say('term.expand.lesson.order', {
          term: sum(E.num(5), minus(E.mul(E.num(2), br(sum(x, E.num(1)))))),
          product: E.mul(E.num(2), br(sum(x, E.num(1)))),
        }),
      },
      {
        kind: 'practice',
        generator: 'term.expand.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'term.factor.backwards',
    skill: 'term.factor',
    names: localized(
      'Ausklammern ist Ausmultiplizieren rückwärts',
      'Mettre en évidence, c’est développer à l’envers',
      'Raccogliere è moltiplicare al contrario',
      'Factoring is expanding backwards',
      'Metter avant la parantesa è multiplitgar ora enavos',
    ),
    // Way D of section 8.
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('term.factor.lesson.backwards', {
          forward: E.eq(E.mul(E.num(3), br(sum(kx(2), E.num(3)))), sum(kx(6), E.num(9))),
          backward: E.eq(sum(kx(6), E.num(9)), E.mul(E.num(3), br(sum(kx(2), E.num(3))))),
        }),
      },
      {
        kind: 'explain',
        said: t.say('term.factor.lesson.common', {
          a: E.eq(kx(6), E.mul(E.num(3), E.num(2), x)),
          b: E.eq(E.num(9), E.mul(E.num(3), E.num(3))),
          k: E.num(3),
        }),
      },
      {
        kind: 'example',
        generator: 'term.factor.basic',
        level: 0,
        seed: 'lesson',
        data: FACTOR_FIRST,
      },
      {
        kind: 'example',
        generator: 'term.factor.basic',
        level: 1,
        seed: 'lesson',
        data: FACTOR_LETTER,
      },
      {
        kind: 'practice',
        generator: 'term.factor.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'term.binomial.grid',
    skill: 'term.binomial',
    names: localized(
      'Jeder mit jedem',
      'Chacun avec chacun',
      'Ognuno con ognuno',
      'Each with each',
      'Mintgin cun mintgin',
    ),
    // Area model first, the grid as soon as minus signs appear (section 4).
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('term.binomial.lesson.area', {
          term: E.mul(br(sum(x, E.num(3))), br(sum(x, E.num(5)))),
          result: sum(sq(x), kx(8), E.num(15)),
        }),
        scene: BINOMIAL_AREA,
      },
      {
        kind: 'explain',
        said: t.say('term.binomial.lesson.grid', {
          term: E.mul(br(sum(x, minus(E.num(2)))), br(sum(x, E.num(7)))),
          result: sum(sq(x), kx(5), minus(E.num(14))),
        }),
        scene: BINOMIAL_GRID,
      },
      {
        kind: 'example',
        generator: 'term.binomial.basic',
        level: 1,
        seed: 'lesson',
        data: BINOMIAL_MINUS,
      },
      {
        kind: 'practice',
        generator: 'term.binomial.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'term.binomial-formulas.square',
    skill: 'term.binomial-formulas',
    names: localized(
      'Das Quadrat und der mittlere Summand',
      'Le carré et le double produit',
      'Il quadrato e il doppio prodotto',
      'The square and the middle term',
      'Il quadrat ed il summand dal center',
    ),
    // Area model (section 4) and the test with a number (way C of section 8).
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('term.binomial-formulas.lesson.square', {
          formula: E.eq(sq(br(sum(a, b))), sum(sq(a), E.mul(E.num(2), a, b), sq(b))),
        }),
        scene: FORMULA_SQUARE,
      },
      {
        kind: 'explain',
        said: t.say('term.binomial-formulas.lesson.test', {
          claim: E.eq(sq(br(sum(x, E.num(3)))), sum(sq(x), E.num(9))),
          value: E.eq(x, E.num(4)),
          right: E.eq(sq(br(sum(E.num(4), E.num(3)))), E.num(49)),
          wrong: E.eq(sum(sq(E.num(4)), E.num(9)), E.num(25)),
          gap: E.eq(E.mul(E.num(2), E.num(3), E.num(4)), E.num(24)),
          middle: kx(6),
        }),
      },
      {
        kind: 'explain',
        said: t.say('term.binomial-formulas.lesson.others', {
          minus: E.eq(sq(br(sum(a, minus(b)))), sum(sq(a), minus(E.mul(E.num(2), a, b)), sq(b))),
          diff: E.eq(E.mul(br(sum(a, b)), br(sum(a, minus(b)))), sum(sq(a), minus(sq(b)))),
        }),
      },
      {
        kind: 'example',
        generator: 'term.binomial-formulas.basic',
        level: 0,
        seed: 'lesson',
        data: FORMULA_FIRST,
      },
      {
        kind: 'practice',
        generator: 'term.binomial-formulas.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'term.factor.binomial.backwards',
    skill: 'term.factor.binomial',
    names: localized(
      'Die Formeln rückwärts lesen',
      'Lire les identités à l’envers',
      'Leggere le formule al contrario',
      'Reading the formulas backwards',
      'Leger las furmlas enavos',
    ),
    // Section 5: two summands with minus → third formula; three summands → check outer squares and middle.
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('term.factor.binomial.lesson.backwards', {
          diff: E.eq(
            sum(sq(x), minus(E.num(49))),
            E.mul(br(sum(x, E.num(7))), br(sum(x, minus(E.num(7))))),
          ),
          square: E.eq(sum(sq(x), kx(10), E.num(25)), sq(br(sum(x, E.num(5))))),
        }),
      },
      {
        kind: 'example',
        generator: 'term.factor.binomial.basic',
        level: 0,
        seed: 'lesson',
        data: FB_DIFF,
      },
      {
        kind: 'explain',
        said: t.say('term.factor.binomial.lesson.check', {
          term: sum(sq(x), kx(10), E.num(16)),
          last: E.eq(E.num(16), sq(E.num(4))),
          middle: E.eq(E.mul(E.num(2), E.num(4), x), kx(8)),
        }),
      },
      {
        kind: 'example',
        generator: 'term.factor.binomial.basic',
        level: 1,
        seed: 'lesson',
        data: FB_SQUARE,
      },
      {
        kind: 'practice',
        generator: 'term.factor.binomial.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
