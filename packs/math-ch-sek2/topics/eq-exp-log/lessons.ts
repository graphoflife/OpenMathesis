/**
 * Lessons of eq.exp-log (theory.md section 8): A same base, same exponent for
 * `eq.exp.same-base`; B bring the exponent down, and the table of powers with
 * interval nesting (two variants) for the key skill `eq.exp.log`; C the log
 * has a gate for `eq.log`.
 */
import { E, rat, type Equation, type Expr, type Rational } from '@openmathesis/core'
import { defineLesson, localized, type Said, type Toolkit } from '@openmathesis/pack-sdk'
import { TWO_X_10, TWO_X_10_EXACT } from './explog.ts'
import { LOG_X_X3 } from './logeq.ts'
import { FOUR_X_8, TWO_X_32 } from './samebase.ts'

const x = E.v('x')
const pw = (b: number, e: number | Expr): Expr => E.pow(E.num(b), e)
const n = (v: number | Rational): Expr => E.num(v)

/** Several equations separated by commas. */
const list = (t: Toolkit, items: readonly Equation[]): Said => ({
  text: items.map((e) => t.math(e)).join(', '),
  spoken: items.map((e) => t.speak(e)).join(', '),
})

/** x = ln 10 / ln 2 ≈ 3.32 */
const exact: Expr = E.rel(
  x,
  '=',
  E.frac(E.fn('ln', E.num(10)), E.fn('ln', E.num(2))),
  '≈',
  n(rat(332, 100)),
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
          eq1: E.eq(E.pow(E.num(2), x), E.num(32)),
          eq2: E.eq(E.pow(E.num(2), x), E.pow(E.num(2), 5)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('eq.exp.same-base.lesson.common', {
          eq1: E.eq(E.pow(E.num(4), x), E.num(8)),
          eq2: E.eq(E.pow(E.num(2), E.mul(E.num(2), x)), E.pow(E.num(2), 3)),
          lin: E.chain('=', E.mul(E.num(2), x), n(3), x, E.frac(E.num(3), E.num(2))),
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
          eq: E.eq(E.pow(E.num(2), x), E.num(10)),
          low: E.eq(pw(2, 3), n(8)),
          high: E.eq(pw(2, 4), n(16)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('eq.exp.log.lesson.bring-down', {
          eq: E.eq(E.mul(x, E.fn('ln', E.num(2))), E.fn('ln', E.num(10))),
        }),
      },
      {
        kind: 'explain',
        said: t.say('eq.exp.log.lesson.check', {
          eq: E.rel(pw(2, n(rat(332, 100))), '≈', n(rat(9987, 1000))),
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
          row: list(
            t,
            [1, 2, 3, 4, 5].map((k) => E.eq(pw(2, k), n(2 ** k))),
          ),
          eq: E.eq(E.pow(E.num(2), x), E.num(10)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('eq.exp.log.lesson.nesting', {
          a: E.rel(pw(2, n(rat(33, 10))), '≈', n(rat(985, 100))),
          b: E.rel(pw(2, n(rat(34, 10))), '≈', n(rat(1056, 100))),
        }),
      },
      {
        kind: 'explain',
        said: t.say('eq.exp.log.lesson.exact', { eq: exact }),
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
          eq: E.eq(E.sub(E.pow(x, 2), E.mul(E.num(3), x)), E.num(10)),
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
