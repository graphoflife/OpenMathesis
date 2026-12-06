/**
 * Lessons of eq.exp-log (theory.md section 8): A same base, same exponent for
 * `eq.exp.same-base`; B bring the exponent down, and the table of powers with
 * interval nesting (two variants) for the key skill `eq.exp.log`; C the log
 * has a gate for `eq.log`.
 */
import { E, rat } from '@openmathesis/core'
import { defineLesson, localized, type Toolkit } from '@openmathesis/pack-sdk'
import { TWO_X_10, TWO_X_10_EXACT } from './explog.ts'
import { LOG_X_X3 } from './logeq.ts'
import { approx, chain, ex, list, nm, said, type M, mth } from './notation.ts'
import { FOUR_X_8, TWO_X_32 } from './samebase.ts'

const x = E.v('x')
const pw = (t: Toolkit, b: number, e: number | ReturnType<typeof E.num>): M =>
  ex(t, E.pow(E.num(b), e))
const n = (t: Toolkit, v: number): M => nm(t, v)

/** x = ln 10 / ln 2 ≈ 3.32 */
const exact = (t: Toolkit): M =>
  approx(
    t,
    chain(t, ex(t, x), ex(t, E.frac(E.fn('ln', E.num(10)), E.fn('ln', E.num(2))))),
    nm(t, rat(332, 100)),
  )

export const lessons = [
  defineLesson({
    id: 'eq.exp.same-base.same-exponent',
    skill: 'eq.exp.same-base',
    names: localized(
      'Gleiche Basis, gleiche Hochzahl',
      'Même base, même exposant',
      'Stessa base, stesso esponente',
      'Same base, same exponent',
      'Medema basa, medem exponent',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('eq.exp.same-base.lesson.idea', {
          eq1: mth(t, E.eq(E.pow(E.num(2), x), E.num(32))),
          eq2: mth(t, E.eq(E.pow(E.num(2), x), E.pow(E.num(2), 5))),
        }),
      },
      {
        kind: 'explain',
        said: t.say('eq.exp.same-base.lesson.common', {
          eq1: mth(t, E.eq(E.pow(E.num(4), x), E.num(8))),
          eq2: mth(t, E.eq(E.pow(E.num(2), E.mul(E.num(2), x)), E.pow(E.num(2), 3))),
          lin: said(
            chain(
              t,
              ex(t, E.mul(E.num(2), x)),
              n(t, 3),
              ex(t, x),
              ex(t, E.frac(E.num(3), E.num(2))),
            ),
          ),
        }),
      },
      {
        kind: 'example',
        generator: 'eq.exp.same-base.basic',
        level: 0,
        seed: 'lesson',
        data: TWO_X_32,
      },
      {
        kind: 'example',
        generator: 'eq.exp.same-base.basic',
        level: 2,
        seed: 'lesson',
        data: FOUR_X_8,
      },
      {
        kind: 'practice',
        generator: 'eq.exp.same-base.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'eq.exp.log.bring-down',
    skill: 'eq.exp.log',
    names: localized(
      'Die Hochzahl herunterholen',
      'Faire passer l’exposant devant',
      'Portare giù l’esponente',
      'Bring the exponent down',
      'Prender giu l’exponent',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('eq.exp.log.lesson.no-base', {
          eq: mth(t, E.eq(E.pow(E.num(2), x), E.num(10))),
          low: said(chain(t, pw(t, 2, 3), n(t, 8))),
          high: said(chain(t, pw(t, 2, 4), n(t, 16))),
        }),
      },
      {
        kind: 'explain',
        said: t.say('eq.exp.log.lesson.bring-down', {
          eq: said(chain(t, ex(t, E.mul(x, E.fn('ln', E.num(2)))), ex(t, E.fn('ln', E.num(10))))),
        }),
      },
      {
        kind: 'explain',
        said: t.say('eq.exp.log.lesson.check', {
          eq: said(approx(t, pw(t, 2, E.num(rat(332, 100))), nm(t, rat(9987, 1000)))),
        }),
      },
      { kind: 'example', generator: 'eq.exp.log.basic', level: 0, seed: 'lesson', data: TWO_X_10 },
      {
        kind: 'practice',
        generator: 'eq.exp.log.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'eq.exp.log.between-powers',
    skill: 'eq.exp.log',
    names: localized(
      'Zwischen zwei Potenzen',
      'Entre deux puissances',
      'Tra due potenze',
      'Between two powers',
      'Tranter duas potenzas',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('eq.exp.log.lesson.table', {
          row: list([1, 2, 3, 4, 5].map((k) => chain(t, pw(t, 2, k), n(t, 2 ** k)))),
          eq: mth(t, E.eq(E.pow(E.num(2), x), E.num(10))),
        }),
      },
      {
        kind: 'explain',
        said: t.say('eq.exp.log.lesson.nesting', {
          a: said(approx(t, pw(t, 2, E.num(rat(33, 10))), nm(t, rat(985, 100)))),
          b: said(approx(t, pw(t, 2, E.num(rat(34, 10))), nm(t, rat(1056, 100)))),
        }),
      },
      {
        kind: 'explain',
        said: t.say('eq.exp.log.lesson.exact', { eq: said(exact(t)) }),
      },
      {
        kind: 'example',
        generator: 'eq.exp.log.basic',
        level: 0,
        seed: 'lesson',
        data: TWO_X_10_EXACT,
      },
      {
        kind: 'practice',
        generator: 'eq.exp.log.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'eq.log.gate',
    skill: 'eq.log',
    names: localized(
      'Der Logarithmus hat ein Tor',
      'Le logarithme a une porte',
      'Il logaritmo ha una porta',
      'The logarithm has a gate',
      'Il logaritmus ha ina porta',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('eq.log.lesson.gate') },
      { kind: 'explain', said: t.say('eq.log.lesson.steps') },
      {
        kind: 'explain',
        said: t.say('eq.log.lesson.why', {
          eq: mth(t, E.eq(E.sub(E.pow(x, 2), E.mul(E.num(3), x)), E.num(10))),
        }),
      },
      { kind: 'example', generator: 'eq.log.basic', level: 2, seed: 'lesson', data: LOG_X_X3 },
      {
        kind: 'practice',
        generator: 'eq.log.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
