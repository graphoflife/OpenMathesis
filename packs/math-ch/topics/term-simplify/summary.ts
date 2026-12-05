/**
 * Theory to look at for terms (PLAN.md section 12): writing a term, its value,
 * collecting like terms with the test by a number, and products of monomials,
 * in teaching order.
 */
import { E, type Expr } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { MUL_RECTANGLE, THEORY_EXAMPLE } from './lessons.ts'

const x = E.v('x')
const a = E.v('a')
const b = E.v('b')
const n = E.v('n')
const times = (k: number, v: Expr = x) => E.mul(E.num(k), v)
const plus = (e: Expr, c: number) => E.add(e, E.num(c))

export const summary = defineSummary({
  topic: 'term.simplify',
  blocks: (t) => {
    const gap = '\\qquad '
    const minus3 = E.group(E.num(-3))
    return [
      { kind: 'heading', said: t.say('term.simplify.summary.heading.write') },
      {
        kind: 'rule',
        said: t.say('term.simplify.summary.write', { x }),
        math: [plus(x, -5), times(2, E.group(plus(x, 3))), plus(times(2), 3)]
          .map((e) => t.latex(e))
          .join(gap),
      },
      {
        kind: 'text',
        said: t.say('term.simplify.summary.sequence', {
          n,
          term: plus(times(3, n), 1),
          other: E.add(E.num(4), E.mul(E.num(3), E.group(plus(n, -1)))),
        }),
      },
      { kind: 'heading', said: t.say('term.simplify.summary.heading.evaluate') },
      {
        kind: 'rule',
        said: t.say('term.simplify.summary.evaluate', {
          term: E.add(E.pow(x, 2), E.neg(x)),
          value: E.eq(x, E.num(-3)),
        }),
        math: [E.add(E.pow(minus3, 2), E.neg(minus3)), E.add(E.num(9), E.num(3)), E.num(12)]
          .map((e) => t.latex(e))
          .join(' = '),
      },
      { kind: 'heading', said: t.say('term.simplify.summary.heading.collect') },
      {
        kind: 'rule',
        said: t.say('term.simplify.summary.collect'),
        math: `${t.latex(E.eq(E.add(times(3), times(5)), times(8)))}${gap}${t.latex(
          E.add(times(4), E.num(3)),
        )}`,
      },
      {
        kind: 'example',
        generator: 'term.collect.basic',
        level: 2,
        seed: 'summary',
        data: THEORY_EXAMPLE,
      },
      {
        kind: 'text',
        said: t.say('term.simplify.summary.test', {
          values: t.say('term.evaluate.values-two', {
            a: E.eq(x, E.num(3)),
            b: E.eq(E.v('y'), E.num(5)),
          }),
        }),
      },
      { kind: 'heading', said: t.say('term.simplify.summary.heading.mul') },
      {
        kind: 'rule',
        said: t.say('term.simplify.summary.mul'),
        math: [
          E.eq(E.mul(times(3, a), times(4, b)), E.mul(E.num(12), a, b)),
          E.eq(E.mul(times(2, a), a), times(2, E.pow(a, 2))),
          E.eq(E.mul(E.group(E.neg(times(2, a))), times(3, b)), E.neg(E.mul(E.num(6), a, b))),
        ]
          .map((e) => t.latex(e))
          .join(gap),
      },
      {
        kind: 'picture',
        scene: MUL_RECTANGLE,
        said: t.say('term.simplify.summary.rectangle', {
          a: times(3, a),
          b: times(4, b),
          term: E.mul(E.num(12), a, b),
        }),
      },
      {
        kind: 'words',
        items: ['term', 'variable', 'value', 'like', 'equivalent', 'coefficient'].map((w) => ({
          word: t.say(`term.simplify.summary.word.${w}`),
          meaning: t.say(`term.simplify.summary.word.${w}.meaning`),
        })),
      },
    ]
  },
})
