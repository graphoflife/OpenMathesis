/** Theory to look at for alg.powers-logs (PLAN.md section 12): rational exponents, roots, logarithms and their laws. */
import { E, rat, type Expr } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { LOG4_8 } from './logdef.ts'
import { SQRT_TIMES_CBRT } from './rational.ts'

const K = 'alg.powers-logs.summary'

export const summary = defineSummary({
  topic: 'alg.powers-logs',
  blocks: (t: Toolkit) => {
    /** Formulas side by side; a string is LaTeX that core does not write (a root with index n, ⇔). */
    const apart = (...parts: readonly (Expr | string)[]): string =>
      parts.map((p) => (typeof p === 'string' ? p : t.latex(p))).join(' \\qquad ')
    const f = (a: number, b: number) => E.frac(a, b)
    const [a, b, u, w, r, x] = ['a', 'b', 'u', 'v', 'r', 'x'].map(E.v) as [
      Expr,
      Expr,
      Expr,
      Expr,
      Expr,
      Expr,
    ]
    const Lb = (arg: Expr) => E.log(b, arg)
    const ln = (arg: Expr) => E.log(E.EULER, arg)
    return [
      { kind: 'heading', said: t.say(`${K}.h-roots`) },
      {
        kind: 'rule',
        said: t.say(`${K}.rational`),
        math: apart(
          `${t.latex(E.pow(a, E.frac(E.v('m'), E.v('n'))))} = \\left(\\sqrt[n]{a}\\right)^{m} = \\sqrt[n]{a^{m}}`,
          E.chain('=', E.pow(E.num(8), f(2, 3)), E.pow(E.group(E.root(3, E.num(8))), 2), E.num(4)),
          E.chain('=', E.pow(E.num(27), E.neg(f(2, 3))), f(1, 9)),
        ),
      },
      {
        kind: 'rule',
        said: t.say(`${K}.roots`),
        math: apart(
          E.chain('=', E.dotted(E.root(2, a), E.root(2, b)), E.root(2, E.dotted(a, b))),
          E.chain(
            '=',
            E.root(2, E.num(72)),
            E.root(2, E.mul(E.num(36), E.num(2))),
            E.mul(E.num(6), E.root(2, E.num(2))),
          ),
        ),
      },
      {
        kind: 'rule',
        said: t.say(`${K}.no-sum`),
        math: apart(
          E.chain('=', E.root(2, E.add(E.num(9), E.num(16))), E.root(2, E.num(25)), E.num(5)),
          E.chain('=', E.add(E.root(2, E.num(9)), E.root(2, E.num(16))), E.num(7)),
        ),
      },
      {
        kind: 'example',
        generator: 'alg.pow.rational.basic',
        level: 3,
        seed: 'summary',
        data: SQRT_TIMES_CBRT,
      },
      { kind: 'heading', said: t.say(`${K}.h-log`) },
      {
        kind: 'rule',
        said: t.say(`${K}.definition`),
        math: apart(
          `${t.latex(E.chain('=', Lb(a), x))} \\iff ${t.latex(E.chain('=', E.pow(b, x), a))}`,
          E.chain('=', E.log(2, E.num(8)), E.num(3)),
          E.chain('=', E.log(3, f(1, 9)), E.num(-2)),
        ),
      },
      {
        kind: 'rule',
        said: t.say(`${K}.special`),
        math: apart(
          E.chain('=', Lb(E.num(1)), E.num(0)),
          E.chain('=', Lb(b), E.num(1)),
          E.chain('=', Lb(E.pow(b, x)), x),
        ),
      },
      { kind: 'text', said: t.say(`${K}.notation`) },
      { kind: 'example', generator: 'alg.log.def.basic', level: 3, seed: 'summary', data: LOG4_8 },
      { kind: 'heading', said: t.say(`${K}.h-laws`) },
      {
        kind: 'rule',
        said: t.say(`${K}.laws`),
        math: apart(
          E.chain('=', Lb(E.dotted(u, w)), E.add(Lb(u), Lb(w))),
          E.chain('=', Lb(E.frac(u, w)), E.sub(Lb(u), Lb(w))),
          E.chain('=', Lb(E.pow(u, r)), E.dotted(r, Lb(u))),
        ),
      },
      {
        kind: 'rule',
        said: t.say(`${K}.change`),
        math: apart(
          E.chain('=', Lb(a), E.frac(E.log(10, a), E.log(10, b)), E.frac(ln(a), ln(b))),
          E.rel(
            E.log(3, E.num(20)),
            '=',
            E.frac(ln(E.num(20)), ln(E.num(3))),
            '≈',
            E.num(rat(273, 100)),
          ),
        ),
      },
      {
        kind: 'words',
        items: [
          { word: t.say(`${K}.word.radicand`), meaning: t.say(`${K}.word.radicand.meaning`) },
          { word: t.say(`${K}.word.numerus`), meaning: t.say(`${K}.word.numerus.meaning`) },
          { word: t.say(`${K}.word.lg`), meaning: t.say(`${K}.word.lg.meaning`) },
          { word: t.say(`${K}.word.change`), meaning: t.say(`${K}.word.change.meaning`) },
        ],
      },
    ]
  },
})
