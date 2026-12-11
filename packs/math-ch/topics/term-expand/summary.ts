/**
 * Theory to look at for expanding and factoring (PLAN.md section 12): the
 * distributive law with its rectangle, the minus before a bracket, factoring,
 * two binomials, the binomial formulas and factoring with them.
 */
import { E, type Expr } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { BINOMIAL_GRID, EXPAND_AREA, FACTOR_FIRST, FORMULA_SQUARE } from './lessons.ts'

const x = E.v('x')
const a = E.v('a')
const b = E.v('b')
const kx = (k: number, v: Expr = x) => E.mul(E.num(k), v)
const sum = (...parts: Expr[]) => E.add(...parts)
const minus = (e: Expr) => E.neg(e)
const br = (e: Expr) => E.group(e)
const sq = (e: Expr) => E.pow(e, 2)

export const summary = defineSummary({
  topic: 'term.expand',
  blocks: (t) => {
    const gap = '\\qquad '
    const line = (...es: Parameters<typeof t.latex>[0][]) => es.map((e) => t.latex(e)).join(gap)
    return [
      { kind: 'heading', said: t.say('term.expand.summary.heading.expand') },
      {
        kind: 'rule',
        said: t.say('term.expand.summary.expand'),
        math: line(
          E.eq(E.mul(E.num(3), br(sum(x, E.num(4)))), sum(kx(3), E.num(12))),
          E.eq(E.mul(E.num(-2), br(sum(x, minus(E.num(5))))), sum(kx(-2), E.num(10))),
          E.eq(E.mul(x, br(sum(x, E.num(3)))), sum(sq(x), kx(3))),
        ),
      },
      {
        kind: 'picture',
        scene: EXPAND_AREA,
        said: t.say('term.expand.summary.area', {
          term: E.mul(E.num(3), br(sum(x, E.num(4)))),
          a: kx(3),
          b: E.num(12),
        }),
      },
      {
        kind: 'rule',
        said: t.say('term.expand.summary.minus'),
        math: [
          sum(kx(7), minus(br(sum(kx(2), E.num(3))))),
          sum(kx(7), minus(kx(2)), minus(E.num(3))),
          sum(kx(5), minus(E.num(3))),
        ]
          .map((e) => t.latex(e))
          .join(' = '),
      },
      { kind: 'heading', said: t.say('term.expand.summary.heading.factor') },
      {
        kind: 'rule',
        said: t.say('term.expand.summary.factor'),
        math: line(
          E.eq(sum(kx(6), E.num(9)), E.mul(E.num(3), br(sum(kx(2), E.num(3))))),
          E.eq(
            sum(kx(4, sq(x)), minus(kx(6))),
            E.mul(E.num(2), x, br(sum(kx(2), minus(E.num(3))))),
          ),
        ),
      },
      {
        kind: 'example',
        generator: 'term.factor.basic',
        level: 0,
        seed: 'summary',
        data: FACTOR_FIRST,
      },
      { kind: 'heading', said: t.say('term.expand.summary.heading.binomial') },
      {
        kind: 'picture',
        scene: BINOMIAL_GRID,
        said: t.say('term.expand.summary.binomial', {
          eq: E.eq(
            E.mul(br(sum(x, minus(E.num(2)))), br(sum(x, E.num(7)))),
            sum(sq(x), kx(5), minus(E.num(14))),
          ),
        }),
      },
      {
        kind: 'picture',
        scene: FORMULA_SQUARE,
        said: t.say('term.expand.summary.square', {
          formula: E.eq(sq(br(sum(a, b))), sum(sq(a), E.mul(E.num(2), a, b), sq(b))),
        }),
      },
      {
        kind: 'rule',
        said: t.say('term.expand.summary.formulas'),
        math: line(
          E.eq(sq(br(sum(a, minus(b)))), sum(sq(a), minus(E.mul(E.num(2), a, b)), sq(b))),
          E.eq(E.mul(br(sum(a, b)), br(sum(a, minus(b)))), sum(sq(a), minus(sq(b)))),
        ),
      },
      {
        kind: 'rule',
        said: t.say('term.expand.summary.factor-binomial'),
        math: line(
          E.eq(
            sum(sq(x), minus(E.num(49))),
            E.mul(br(sum(x, E.num(7))), br(sum(x, minus(E.num(7))))),
          ),
          E.eq(
            sum(kx(2, sq(x)), minus(E.num(18))),
            E.mul(E.num(2), br(sum(x, E.num(3))), br(sum(x, minus(E.num(3))))),
          ),
        ),
      },
      {
        kind: 'text',
        said: t.say('term.expand.summary.check', {
          value: E.eq(x, E.num(4)),
          term: sum(sq(x), E.num(9)),
        }),
      },
      {
        kind: 'words',
        items: ['distributive', 'expand', 'factor', 'binomial', 'formulas', 'middle'].map((w) => ({
          word: t.say(`term.expand.summary.word.${w}`),
          meaning: t.say(`term.expand.summary.word.${w}.meaning`),
        })),
      },
    ]
  },
})
