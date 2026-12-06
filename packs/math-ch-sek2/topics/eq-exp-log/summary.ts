/** Theory to look at for eq.exp-log (PLAN.md section 12): same base, taking logarithms, logarithmic equations. */
import { E, rat } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { THREE_105 } from './explog.ts'
import { LOG_X_X3 } from './logeq.ts'
import { approx, chain, ex, lg, lit, nm, power, type M } from './notation.ts'
import { TWO_3X_FOUR } from './samebase.ts'

const K = 'eq.exp-log.summary'

const apart = (...parts: readonly M[]): string => parts.map((p) => p.tex).join(' \\qquad ')
const iff = (a: M, b: M): M => lit(`${a.tex} \\iff ${b.tex}`, '')

export const summary = defineSummary({
  topic: 'eq.exp-log',
  blocks: (t: Toolkit) => {
    const v = (name: string) => ex(t, E.v(name))
    const [b, u, w, x, c, k] = ['b', 'u', 'v', 'x', 'c', 'k'].map(v) as [M, M, M, M, M, M]
    const n = (value: number) => nm(t, value)
    const lnFrac = (top: number, bottom: number) =>
      ex(t, E.frac(E.fn('ln', E.num(top)), E.fn('ln', E.num(bottom))))
    return [
      { kind: 'heading', said: t.say(`${K}.h-same`) },
      {
        kind: 'rule',
        said: t.say(`${K}.same`),
        math: apart(
          iff(chain(t, power(t, b, u), power(t, b, w)), chain(t, u, w)),
          chain(t, power(t, n(4), x), n(8)),
          chain(t, power(t, n(2), ex(t, E.mul(E.num(2), E.v('x')))), power(t, n(2), n(3))),
          chain(t, x, ex(t, E.frac(E.num(3), E.num(2)))),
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
          iff(
            chain(t, power(t, b, x), c),
            chain(t, x, ex(t, E.frac(E.fn('ln', E.v('c')), E.fn('ln', E.v('b'))))),
          ),
          chain(t, power(t, n(2), x), n(10)),
          approx(t, chain(t, x, lnFrac(10, 2)), nm(t, rat(332, 100))),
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
          iff(chain(t, lg(t, 'b', u), k), chain(t, u, power(t, b, k))),
          iff(chain(t, lg(t, 'b', u), lg(t, 'b', w)), chain(t, u, w)),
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
