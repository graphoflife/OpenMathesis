/**
 * Lessons of pow.laws (theory.md section 8): A count the factors and B test
 * with a number for `pow.laws`, C the staircase and D cancel in a fraction for
 * `pow.negative`.
 */
import { E, type Expr } from '@openmathesis/core'
import { defineLesson, localized } from '@openmathesis/pack-sdk'
import { pw, type LawsData } from './generators.ts'
import type { NegData } from './negative-data.ts'
import { list } from './rows.ts'

const a = E.v('a')
const num = (n: number, d = 1): Expr => E.num(n, d)
/** a · a · … · a with k factors. */
const factors = (k: number): Expr => E.mul(...Array.from({ length: k }, () => a))
/** (a · a · … · a) in brackets. */
const out = (k: number): Expr => E.group(factors(k))

/** a³ · a⁴ (section 8 A). */
const A3_A4: LawsData = { form: 'product', base: 'a', m: 3, n: 4, ask: 'power' }
/** (a⁴)³ (section 8 A: twelve is three groups of four). */
const A4_CUBED: LawsData = { form: 'power', base: 'a', m: 4, n: 3 }
/** 2⁻³ (section 8 C). */
const TWO_MINUS_THREE: NegData = { form: 'value', base: 2, n: 3 }
/** a² : a⁵ (section 8 D). */
const A2_A5: NegData = { form: 'letter-quotient', v: 'a', m: 2, n: 5 }

export const lessons = [
  defineLesson({
    id: 'pow.laws.count-factors',
    skill: 'pow.laws',
    names: localized(
      'Faktoren zählen',
      'Compter les facteurs',
      'Contare i fattori',
      'Count the factors',
      'Dumbrar ils facturs',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('pow.laws.lesson.count', {
          row: E.chain('=', E.dotted(pw('a', 3), pw('a', 4)), E.dotted(out(3), out(4)), pw('a', 7)),
          wrong: pw('a', 12),
          power: E.pow(E.group(pw('a', 4)), 3),
        }),
      },
      {
        kind: 'explain',
        said: t.say('pow.laws.lesson.divide', {
          row: E.chain('=', E.divide(pw('a', 7), pw('a', 3)), pw('a', 4)),
          diff: E.chain('=', E.sub(num(7), num(3)), num(4)),
        }),
      },
      {
        kind: 'example',
        generator: 'pow.laws.basic',
        level: 0,
        seed: 'lesson',
        data: A3_A4,
      },
      {
        kind: 'practice',
        generator: 'pow.laws.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'pow.laws.test-number',
    skill: 'pow.laws',
    names: localized(
      'Mit einer Zahl testen',
      'Tester avec un nombre',
      'Verificare con un numero',
      'Test with a number',
      'Testar cun in numer',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('pow.laws.lesson.test', {
          claim: E.chain('=', E.dotted(pw(2, 3), pw(2, 4)), pw(2, 12)),
          left: E.chain('=', E.dotted(pw(2, 3), pw(2, 4)), E.dotted(num(8), num(16)), num(128)),
          right: E.chain('=', pw(2, 12), num(4096)),
          good: E.chain('=', pw(2, 7), num(128)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('pow.laws.lesson.power', {
          row: E.chain(
            '=',
            E.pow(E.group(pw('a', 4)), 3),
            E.dotted(pw('a', 4), pw('a', 4), pw('a', 4)),
            pw('a', 12),
          ),
          test: E.chain('=', E.pow(E.group(pw(2, 2)), 3), E.pow(num(4), 3), num(64), pw(2, 6)),
        }),
      },
      {
        kind: 'example',
        generator: 'pow.laws.basic',
        level: 2,
        seed: 'lesson',
        data: A4_CUBED,
      },
      {
        kind: 'practice',
        generator: 'pow.laws.basic',
        level: 2,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'pow.negative.staircase',
    skill: 'pow.negative',
    names: localized(
      'Die Zehnertreppe',
      'L’escalier des puissances de dix',
      'La scala delle potenze di dieci',
      'The staircase of tens',
      'La stgala da las potenzas da diesch',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('pow.negative.lesson.stairs', {
          down: list(
            t,
            [3, 2, 1, 0].map((k) => E.chain('=', E.pow(num(10), k), num(10 ** k))),
          ),
          on: list(t, [
            E.chain('=', pw(10, -1), num(1, 10)),
            E.chain('=', pw(10, -2), num(1, 100)),
          ]),
        }),
      },
      {
        kind: 'explain',
        said: t.say('pow.negative.lesson.reciprocal', {
          row: E.chain('=', pw(2, -3), E.frac(num(1), pw(2, 3)), E.frac(num(1), num(8))),
        }),
      },
      {
        kind: 'example',
        generator: 'pow.negative.basic',
        level: 0,
        seed: 'lesson',
        data: TWO_MINUS_THREE,
      },
      {
        kind: 'practice',
        generator: 'pow.negative.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'pow.negative.cancel',
    skill: 'pow.negative',
    names: localized(
      'Kürzen im Bruch',
      'Simplifier une fraction',
      'Semplificare una frazione',
      'Cancel in a fraction',
      'Simplifitgar en ina fracziun',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('pow.negative.lesson.cancel', {
          row: E.chain(
            '=',
            E.frac(pw('a', 2), pw('a', 5)),
            E.frac(factors(2), factors(5)),
            E.frac(num(1), pw('a', 3)),
          ),
          law: E.chain(
            '=',
            pw('a', E.sub(num(2), num(5))),
            pw('a', -3),
            E.frac(num(1), pw('a', 3)),
          ),
        }),
      },
      {
        kind: 'example',
        generator: 'pow.negative.basic',
        level: 3,
        seed: 'lesson',
        data: A2_A5,
      },
      {
        kind: 'practice',
        generator: 'pow.negative.basic',
        level: 3,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
