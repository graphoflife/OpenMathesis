/**
 * Lessons of alg.powers-logs (theory.md section 8): A keep the laws working for
 * `alg.pow.rational`; B the exponent question and the table of powers (two
 * variants) for the key skill `alg.log.def`; C multiply becomes add for
 * `alg.log.laws`.
 */
import { E, type Expr } from '@openmathesis/core'
import { defineLesson, localized } from '@openmathesis/pack-sdk'
import { LOG2_32, LOG3_NINTH } from './logdef.ts'
import { LOG2_4_TIMES_8 } from './loglaws.ts'
import { EIGHT_TWO_THIRDS } from './rational.ts'
import { mathList as list } from './shared.ts'

const f = (a: number, b: number): Expr => E.frac(E.num(a), E.num(b))
const n = E.num

export const lessons = [
  defineLesson({
    id: 'alg.pow.rational.keep-laws',
    skill: 'alg.pow.rational',
    names: localized(
      'Die Gesetze gelten weiter',
      'Les règles restent valables',
      'Le regole continuano a valere',
      'Keep the laws working',
      'Las leschas valan vinavant',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('alg.pow.rational.lesson.square', {
          eq: E.chain(
            '=',
            E.pow(E.pow(n(9), f(1, 2)), 2),
            E.pow(n(9), E.mul(f(1, 2), n(2))),
            E.pow(n(9), 1),
            n(9),
          ),
          res: E.chain('=', E.pow(n(9), f(1, 2)), E.root(2, n(9)), n(3)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('alg.pow.rational.lesson.rule', {
          eq: E.chain(
            '=',
            E.pow(n(8), f(2, 3)),
            E.pow(E.group(E.root(3, n(8))), 2),
            E.pow(n(2), 2),
            n(4),
          ),
        }),
      },
      {
        kind: 'example',
        generator: 'alg.pow.rational.basic',
        level: 1,
        seed: 'lesson',
        data: EIGHT_TWO_THIRDS,
      },
      {
        kind: 'practice',
        generator: 'alg.pow.rational.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'alg.log.def.exponent-question',
    skill: 'alg.log.def',
    names: localized(
      'Die Frage nach der Hochzahl',
      'La question de l’exposant',
      'La domanda sull’esponente',
      'The exponent question',
      'La dumonda suenter l’exponent',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('alg.log.def.lesson.question', {
          log: E.log(2, n(8)),
          count: list(t, [n(2), n(4), n(8)]),
          eq: E.chain('=', E.log(2, n(8)), n(3)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('alg.log.def.lesson.special', {
          one: E.chain('=', E.log(E.v('b'), n(1)), n(0)),
          base: E.chain('=', E.log(E.v('b'), E.v('b')), n(1)),
        }),
      },
      { kind: 'example', generator: 'alg.log.def.basic', level: 0, seed: 'lesson', data: LOG2_32 },
      {
        kind: 'practice',
        generator: 'alg.log.def.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'alg.log.def.table',
    skill: 'alg.log.def',
    names: localized(
      'In der Potenztabelle ablesen',
      'Lire dans la table des puissances',
      'Leggere nella tabella delle potenze',
      'Reading the table of powers',
      'Leger en la tabella da las potenzas',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('alg.log.def.lesson.table', {
          row: list(
            t,
            [1, 2, 3, 4, 5, 6].map((k) => E.chain('=', E.pow(n(2), k), n(2 ** k))),
          ),
          eq: E.chain('=', E.log(2, n(16)), n(4)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('alg.log.def.lesson.down', {
          row: list(t, [
            E.chain('=', E.pow(n(2), 0), n(1)),
            E.chain('=', E.pow(n(2), -1), f(1, 2)),
            E.chain('=', E.pow(n(2), -2), f(1, 4)),
          ]),
          eq: E.chain('=', E.log(2, f(1, 4)), n(-2)),
        }),
      },
      {
        kind: 'example',
        generator: 'alg.log.def.basic',
        level: 1,
        seed: 'lesson',
        data: LOG3_NINTH,
      },
      {
        kind: 'practice',
        generator: 'alg.log.def.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'alg.log.laws.multiply-add',
    skill: 'alg.log.laws',
    names: localized(
      'Aus mal wird plus',
      'La multiplication devient addition',
      'La moltiplicazione diventa addizione',
      'Multiplying becomes adding',
      'Ord giada daventa plus',
    ),
    cards: (t) => {
      const L = (arg: Expr) => E.log(E.v('b'), arg)
      const [u, v, r] = [E.v('u'), E.v('v'), E.v('r')]
      return [
        {
          kind: 'explain',
          said: t.say('alg.log.laws.lesson.table', {
            eq: E.chain(
              '=',
              E.mul(n(4), n(8)),
              E.dotted(E.pow(n(2), 2), E.pow(n(2), 3)),
              E.pow(n(2), 5),
            ),
            log: E.chain('=', E.log(2, E.mul(n(4), n(8))), E.add(n(2), n(3)), n(5)),
          }),
        },
        {
          kind: 'explain',
          said: t.say('alg.log.laws.lesson.laws', {
            p: E.chain('=', L(E.dotted(u, v)), E.add(L(u), L(v))),
            q: E.chain('=', L(E.frac(u, v)), E.sub(L(u), L(v))),
            r: E.chain('=', L(E.pow(u, r)), E.dotted(r, L(u))),
          }),
        },
        {
          kind: 'explain',
          said: t.say('alg.log.laws.lesson.careful', {
            eq: E.chain('=', E.log(10, E.add(n(100), n(1000))), E.log(10, n(1100))),
            wrong: E.chain('=', E.add(E.log(10, n(100)), E.log(10, n(1000))), n(5)),
          }),
        },
        {
          kind: 'example',
          generator: 'alg.log.laws.basic',
          level: 0,
          seed: 'lesson',
          data: LOG2_4_TIMES_8,
        },
        {
          kind: 'practice',
          generator: 'alg.log.laws.basic',
          level: 0,
          said: t.say('common.your-turn'),
        },
      ]
    },
  }),
]
