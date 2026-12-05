import { E, rat, type Equation, type Expr } from '@openmathesis/core'
import { defineLesson, type Said, type Toolkit } from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'
import { br, chain, frac, int } from './calc.ts'
import {
  jumpScene,
  productExpr,
  quotientExpr,
  sumScene,
  type IntMulDivData,
  type TermData,
} from './generators.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** Equations joined by commas, as text and speech. */
export function equationList(t: Toolkit, items: readonly Equation[]): Said {
  return {
    text: items.map((e) => t.math(e)).join(', '),
    spoken: items.map((e) => t.speak(e)).join(', '),
  }
}

/** a = b = c as one line of math; spoken step by step. */
export function chainSaid(t: Toolkit, exprs: readonly Expr[]): Said {
  return {
    text: `$${exprs.map((e) => t.latex(e)).join(' = ')}$`,
    spoken: exprs
      .slice(1)
      .map((e, i) => t.speak(E.eq(exprs[i]!, e)))
      .join(', '),
  }
}

const productEq = (factors: readonly number[]): Equation =>
  E.eq(productExpr(factors), E.num(factors.reduce((p, f) => p * f, 1)))

/** The pattern of theory.md section 8 A: (−4) · 3 = −12, …, (−4) · 0 = 0. */
export function patternDown(t: Toolkit): Said {
  return equationList(
    t,
    [3, 2, 1, 0].map((b) => productEq([-4, b])),
  )
}

/** … and on: (−4) · (−1) = 4, (−4) · (−2) = 8. */
export function patternOn(t: Toolkit): Said {
  return equationList(
    t,
    [-1, -2].map((b) => productEq([-4, b])),
  )
}

/** −3 + 4 · (−2) = −3 + (−8) = −11 (theory.md section 5). */
export const PUNKT_VOR_STRICH: TermData = { term: chain(int(-3), ['+', int(4)], ['*', int(-2)]) }
export function punktVorStrich(t: Toolkit): Said {
  return chainSaid(t, [
    E.add(E.num(-3), E.mul(E.num(4), E.group(E.num(-2)))),
    E.add(E.num(-3), E.group(E.num(-8))),
    E.num(-11),
  ])
}

/** 5 − (3 − 7) = 5 − (−4) = 9 (theory.md section 5). */
export const MINUS_BRACKET: TermData = {
  term: chain(int(5), ['-', br(chain(int(3), ['-', int(7)]))]),
}
export function minusBracket(t: Toolkit): Said {
  return chainSaid(t, [
    E.add(E.num(5), E.neg(E.group(E.add(E.num(3), E.neg(E.num(7)))))),
    E.add(E.num(5), E.neg(E.group(E.num(-4)))),
    E.num(9),
  ])
}

/** −3/4 + 1/2 = −1/4 (theory.md sections 3 and 4). */
export const FRACTION_SUM: TermData = { term: chain(frac(-3, 4), ['+', frac(1, 2)]) }
export const FRACTION_SUM_EQ = E.eq(
  E.add(E.fractionExpr(rat(-3, 4)), E.fractionExpr(rat(1, 2))),
  E.fractionExpr(rat(-1, 4)),
)
export const fractionSumScene = () => sumScene(rat(-3, 4), rat(1, 2), rat(-1, 4))

/** −1 1/2 = −(1 + 1/2) = −3/2. */
export function mixedMinus(t: Toolkit): Said {
  return chainSaid(t, [
    E.mixedExpr(rat(-3, 2)),
    E.neg(E.group(E.add(E.num(1), E.fractionExpr(rat(1, 2))))),
    E.fractionExpr(rat(-3, 2)),
  ])
}

const NEG_TIMES_NEG: IntMulDivData = { form: 'product', factors: [-3, -4] }
const UNDO: IntMulDivData = { form: 'quotient', a: -24, b: -6 }
const FRACTION_PRODUCT: TermData = { term: chain(frac(-2, 3), ['*', frac(3, 4)]) }

export const lessons = [
  defineLesson({
    id: 'int.muldiv.pattern',
    skill: 'int.muldiv',
    names: names(
      'Sprünge und die Reihe',
      'Des sauts et une suite',
      'Salti e una serie',
      'Jumps and a pattern',
      'Sigls ed ina retscha',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('int.muldiv.lesson.jumps', { eq: productEq([3, -4]), p: 3, n: -4, r: -12 }),
        scene: jumpScene(t, 3, -4),
      },
      {
        kind: 'explain',
        said: t.say('int.muldiv.lesson.pattern', { list: patternDown(t), more: patternOn(t) }),
      },
      { kind: 'explain', said: t.say('int.muldiv.lesson.rule') },
      {
        kind: 'example',
        generator: 'int.muldiv.basic',
        level: 1,
        seed: 'lesson',
        data: NEG_TIMES_NEG,
      },
      {
        kind: 'practice',
        generator: 'int.muldiv.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'int.muldiv.time',
    skill: 'int.muldiv',
    names: names(
      'Zeit und Änderung: der Wassertank',
      `Temps et variation${NBSP}: le réservoir`,
      'Tempo e variazione: il serbatoio',
      'Time and change: the water tank',
      'Temp e midada: il bassin d’aua',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('int.muldiv.lesson.tank', {
          loss: 3,
          rate: -3,
          m: 4,
          past: -4,
          d: 12,
          eq1: productEq([4, -3]),
          eq2: productEq([-4, -3]),
        }),
      },
      {
        kind: 'explain',
        said: t.say('int.muldiv.lesson.undo', {
          expr: quotientExpr(-24, -6),
          b: E.group(E.num(-6)),
          a: -24,
          q: 4,
          eq: productEq([4, -6]),
        }),
      },
      { kind: 'example', generator: 'int.muldiv.basic', level: 2, seed: 'lesson', data: UNDO },
      { kind: 'example', generator: 'int.muldiv.basic', level: 2, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'int.muldiv.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'int.mixed.steps',
    skill: 'int.mixed',
    names: names(
      'Schritt für Schritt mit Vorzeichen',
      'Pas à pas avec les signes',
      'Passo dopo passo con i segni',
      'Step by step with signs',
      'Pass per pass cun segns',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('int.mixed.lesson.steps', { eq: punktVorStrich(t) }) },
      {
        kind: 'example',
        generator: 'int.mixed.basic',
        level: 0,
        seed: 'lesson',
        data: PUNKT_VOR_STRICH,
      },
      { kind: 'explain', said: t.say('int.mixed.lesson.minus-bracket', { eq: minusBracket(t) }) },
      {
        kind: 'example',
        generator: 'int.mixed.basic',
        level: 1,
        seed: 'lesson',
        data: MINUS_BRACKET,
      },
      { kind: 'practice', generator: 'int.mixed.basic', level: 0, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'rat.ops.sign-first',
    skill: 'rat.ops',
    names: names(
      'Zuerst das Vorzeichen, dann der Betrag',
      'D’abord le signe, puis la valeur absolue',
      'Prima il segno, poi il valore assoluto',
      'The sign first, then the size',
      'L’emprim il segn, lura la valur absoluta',
    ),
    cards: (t) => {
      const scene = fractionSumScene()
      return [
        {
          kind: 'explain',
          said: t.say('rat.ops.lesson.sign-first', {
            x: E.fractionExpr(rat(-3, 4)),
            s: E.fractionExpr(rat(1, 2)),
            eq: FRACTION_SUM_EQ,
          }),
          ...(scene ? { scene } : {}),
        },
        {
          kind: 'example',
          generator: 'rat.ops.basic',
          level: 0,
          seed: 'lesson',
          data: FRACTION_SUM,
        },
        { kind: 'explain', said: t.say('rat.ops.lesson.mixed', { eq: mixedMinus(t) }) },
        {
          kind: 'example',
          generator: 'rat.ops.basic',
          level: 1,
          seed: 'lesson',
          data: FRACTION_PRODUCT,
        },
        { kind: 'practice', generator: 'rat.ops.basic', level: 0, said: t.say('common.your-turn') },
      ]
    },
  }),
]
