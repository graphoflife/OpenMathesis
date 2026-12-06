/**
 * Lessons of alg.powers-logs (theory.md section 8): A keep the laws working for
 * `alg.pow.rational`; B the exponent question and the table of powers (two
 * variants) for the key skill `alg.log.def`; C multiply becomes add for
 * `alg.log.laws`.
 */
import { E } from '@openmathesis/core'
import { defineLesson, localized, type Said, type Toolkit } from '@openmathesis/pack-sdk'
import { LOG2_32, LOG3_NINTH } from './logdef.ts'
import { LOG2_4_TIMES_8 } from './loglaws.ts'
import { chain, ex, join, lg, nm, power, root, said, times, type M } from './notation.ts'
import { EIGHT_TWO_THIRDS } from './rational.ts'

const f = (t: Toolkit, a: number, b: number): M => ex(t, E.frac(E.num(a), E.num(b)))
const n = (t: Toolkit, v: number): M => nm(t, v)

/** Several math pieces separated by commas. */
function list(items: readonly M[]): Said {
  return {
    text: items.map((m) => `$${m.tex}$`).join(', '),
    spoken: items.map((m) => m.sp).join(', '),
  }
}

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
          eq: said(
            chain(
              t,
              power(t, power(t, n(t, 9), f(t, 1, 2)), n(t, 2), true),
              power(t, n(t, 9), join(t, 'mul', f(t, 1, 2), n(t, 2))),
              power(t, n(t, 9), n(t, 1)),
              n(t, 9),
            ),
          ),
          res: said(chain(t, power(t, n(t, 9), f(t, 1, 2)), root(t, 2, n(t, 9)), n(t, 3))),
        }),
      },
      {
        kind: 'explain',
        said: t.say('alg.pow.rational.lesson.rule', {
          eq: said(
            chain(
              t,
              power(t, n(t, 8), f(t, 2, 3)),
              power(t, root(t, 3, n(t, 8)), n(t, 2), true),
              power(t, n(t, 2), n(t, 2)),
              n(t, 4),
            ),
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
          log: said(lg(t, 2, n(t, 8))),
          count: list([n(t, 2), n(t, 4), n(t, 8)]),
          eq: said(chain(t, lg(t, 2, n(t, 8)), n(t, 3))),
        }),
      },
      {
        kind: 'explain',
        said: t.say('alg.log.def.lesson.special', {
          one: said(chain(t, lg(t, 'b', n(t, 1)), n(t, 0))),
          base: said(chain(t, lg(t, 'b', ex(t, E.v('b'))), n(t, 1))),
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
            [1, 2, 3, 4, 5, 6].map((k) => chain(t, power(t, n(t, 2), n(t, k)), n(t, 2 ** k))),
          ),
          eq: said(chain(t, lg(t, 2, n(t, 16)), n(t, 4))),
        }),
      },
      {
        kind: 'explain',
        said: t.say('alg.log.def.lesson.down', {
          row: list([
            chain(t, power(t, n(t, 2), n(t, 0)), n(t, 1)),
            chain(t, power(t, n(t, 2), n(t, -1)), f(t, 1, 2)),
            chain(t, power(t, n(t, 2), n(t, -2)), f(t, 1, 4)),
          ]),
          eq: said(chain(t, lg(t, 2, f(t, 1, 4)), n(t, -2))),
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
      const L = (arg: M) => lg(t, 'b', arg)
      const [u, v, r] = [ex(t, E.v('u')), ex(t, E.v('v')), ex(t, E.v('r'))]
      return [
        {
          kind: 'explain',
          said: t.say('alg.log.laws.lesson.table', {
            eq: said(
              chain(
                t,
                join(t, 'mul', n(t, 4), n(t, 8)),
                join(t, 'mul', power(t, n(t, 2), n(t, 2)), power(t, n(t, 2), n(t, 3))),
                power(t, n(t, 2), n(t, 5)),
              ),
            ),
            log: said(
              chain(
                t,
                lg(t, 2, join(t, 'mul', n(t, 4), n(t, 8))),
                join(t, 'add', n(t, 2), n(t, 3)),
                n(t, 5),
              ),
            ),
          }),
        },
        {
          kind: 'explain',
          said: t.say('alg.log.laws.lesson.laws', {
            p: said(chain(t, L(join(t, 'mul', u, v)), join(t, 'add', L(u), L(v)))),
            q: said(chain(t, L(ex(t, E.frac(E.v('u'), E.v('v')))), join(t, 'sub', L(u), L(v)))),
            r: said(chain(t, L(power(t, u, r)), times(t, r, L(u)))),
          }),
        },
        {
          kind: 'explain',
          said: t.say('alg.log.laws.lesson.careful', {
            eq: said(
              chain(t, lg(t, 10, join(t, 'add', n(t, 100), n(t, 1000))), lg(t, 10, n(t, 1100))),
            ),
            wrong: said(
              chain(t, join(t, 'add', lg(t, 10, n(t, 100)), lg(t, 10, n(t, 1000))), n(t, 5)),
            ),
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
