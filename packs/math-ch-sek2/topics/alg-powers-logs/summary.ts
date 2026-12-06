/** Theory to look at for alg.powers-logs (PLAN.md section 12): rational exponents, roots, logarithms and their laws. */
import { E, rat } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { LOG4_8 } from './logdef.ts'
import { chain, ex, join, lg, lit, nm, power, root, times, type M } from './notation.ts'
import { SQRT_TIMES_CBRT } from './rational.ts'

const K = 'alg.powers-logs.summary'

const apart = (...parts: readonly M[]): string => parts.map((p) => p.tex).join(' \\qquad ')

export const summary = defineSummary({
  topic: 'alg.powers-logs',
  blocks: (t: Toolkit) => {
    const n = (v: number) => nm(t, v)
    const f = (a: number, b: number) => ex(t, E.frac(E.num(a), E.num(b)))
    const v = (name: string) => ex(t, E.v(name))
    const [a, b, u, w, r, x] = ['a', 'b', 'u', 'v', 'r', 'x'].map(v) as [M, M, M, M, M, M]
    const mn = ex(t, E.frac(E.v('m'), E.v('n')))
    const Lb = (arg: M) => lg(t, 'b', arg)
    return [
      { kind: 'heading', said: t.say(`${K}.h-roots`) },
      {
        kind: 'rule',
        said: t.say(`${K}.rational`),
        math: apart(
          chain(
            t,
            power(t, a, mn),
            lit('\\left(\\sqrt[n]{a}\\right)^{m}', ''),
            lit('\\sqrt[n]{a^{m}}', ''),
          ),
          chain(t, power(t, n(8), f(2, 3)), power(t, root(t, 3, n(8)), n(2), true), n(4)),
          chain(t, power(t, n(27), ex(t, E.neg(E.frac(E.num(2), E.num(3))))), f(1, 9)),
        ),
      },
      {
        kind: 'rule',
        said: t.say(`${K}.roots`),
        math: apart(
          chain(t, join(t, 'mul', root(t, 2, a), root(t, 2, b)), root(t, 2, join(t, 'mul', a, b))),
          chain(
            t,
            root(t, 2, n(72)),
            root(t, 2, join(t, 'mul', n(36), n(2))),
            lit(`6\\sqrt{2}`, ''),
          ),
        ),
      },
      {
        kind: 'rule',
        said: t.say(`${K}.no-sum`),
        math: apart(
          chain(t, root(t, 2, join(t, 'add', n(9), n(16))), root(t, 2, n(25)), n(5)),
          chain(t, join(t, 'add', root(t, 2, n(9)), root(t, 2, n(16))), n(7)),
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
          lit(`${chain(t, Lb(a), x).tex} \\iff ${chain(t, power(t, b, x), a).tex}`, ''),
          chain(t, lg(t, 2, n(8)), n(3)),
          chain(t, lg(t, 3, f(1, 9)), n(-2)),
        ),
      },
      {
        kind: 'rule',
        said: t.say(`${K}.special`),
        math: apart(
          chain(t, Lb(n(1)), n(0)),
          chain(t, Lb(b), n(1)),
          chain(t, Lb(power(t, b, x)), x),
        ),
      },
      { kind: 'text', said: t.say(`${K}.notation`) },
      { kind: 'example', generator: 'alg.log.def.basic', level: 3, seed: 'summary', data: LOG4_8 },
      { kind: 'heading', said: t.say(`${K}.h-laws`) },
      {
        kind: 'rule',
        said: t.say(`${K}.laws`),
        math: apart(
          chain(t, Lb(join(t, 'mul', u, w)), join(t, 'add', Lb(u), Lb(w))),
          chain(t, Lb(ex(t, E.frac(E.v('u'), E.v('v')))), join(t, 'sub', Lb(u), Lb(w))),
          chain(t, Lb(power(t, u, r)), times(t, r, Lb(u))),
        ),
      },
      {
        kind: 'rule',
        said: t.say(`${K}.change`),
        math: apart(
          lit(`\\log_{b} a = \\frac{\\log a}{\\log b} = \\frac{\\ln a}{\\ln b}`, ''),
          lit(
            `\\log_{3} 20 = \\frac{\\ln 20}{\\ln 3} \\approx ${t.latex(E.num(rat(273, 100)))}`,
            '',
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
