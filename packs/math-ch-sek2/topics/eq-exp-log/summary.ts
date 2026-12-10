/** Theory to look at for eq.exp-log (PLAN.md section 12): same base, taking logarithms, logarithmic equations. */
import { E, rat, type Equation, type Expr } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { THREE_105 } from './explog.ts'
import { LOG_X_X3 } from './logeq.ts'
import { TWO_3X_FOUR } from './samebase.ts'

const K = 'eq.exp-log.summary'

export const summary = defineSummary({
  topic: 'eq.exp-log',
  blocks: (t: Toolkit) => {
    const apart = (...parts: readonly string[]): string => parts.join(' \\qquad ')
    const iff = (a: Expr | Equation, b: Expr | Equation): string =>
      `${t.latex(a)} \\iff ${t.latex(b)}`
    const show = (e: Expr | Equation): string => t.latex(e)
    const [b, u, w, x, c, k] = ['b', 'u', 'v', 'x', 'c', 'k'].map((name) => E.v(name)) as [
      Expr,
      Expr,
      Expr,
      Expr,
      Expr,
      Expr,
    ]
    const n = (value: number) => E.num(value)
    const lnFrac = (top: Expr, bottom: Expr) => E.frac(E.fn('ln', top), E.fn('ln', bottom))
    return [
      { kind: 'heading', said: t.say(`${K}.h-same`) },
      {
        kind: 'rule',
        said: t.say(`${K}.same`),
        math: apart(
          iff(E.eq(E.pow(b, u), E.pow(b, w)), E.eq(u, w)),
          show(E.eq(E.pow(n(4), x), n(8))),
          show(E.eq(E.pow(n(2), E.mul(n(2), x)), E.pow(n(2), n(3)))),
          show(E.eq(x, E.frac(n(3), n(2)))),
        ),
      },
      {
        kind: 'example',
        generator: 'eq.exp.same-base.basic',
        level: 3,
        seed: 'summary',
        data: TWO_3X_FOUR,
      },
      { kind: 'heading', said: t.say(`${K}.h-log`) },
      {
        kind: 'rule',
        said: t.say(`${K}.log`),
        math: apart(
          iff(E.eq(E.pow(b, x), c), E.eq(x, lnFrac(c, b))),
          show(E.eq(E.pow(n(2), x), n(10))),
          show(E.rel(x, '=', lnFrac(n(10), n(2)), '≈', E.num(rat(332, 100)))),
        ),
      },
      { kind: 'text', said: t.say(`${K}.isolate`) },
      {
        kind: 'example',
        generator: 'eq.exp.log.basic',
        level: 1,
        seed: 'summary',
        data: THREE_105,
      },
      { kind: 'heading', said: t.say(`${K}.h-logeq`) },
      {
        kind: 'rule',
        said: t.say(`${K}.logeq`),
        math: apart(
          iff(E.eq(E.log(b, u), k), E.eq(u, E.pow(b, k))),
          iff(E.eq(E.log(b, u), E.log(b, w)), E.eq(u, w)),
        ),
      },
      { kind: 'text', said: t.say(`${K}.gate`) },
      { kind: 'example', generator: 'eq.log.basic', level: 2, seed: 'summary', data: LOG_X_X3 },
      {
        kind: 'words',
        items: ['exp', 'log', 'take', 'domain', 'false'].map((w) => ({
          word: t.say(`${K}.word.${w}`),
          meaning: t.say(`${K}.word.${w}.meaning`),
        })),
      },
    ]
  },
})
