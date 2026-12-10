/**
 * Theory to look at for fn.exp-log (PLAN.md section 12): the exponential
 * function and its factor, growth and decay, doubling time and half-life, the
 * logarithm function as the mirror image, shifted logs, and the words of
 * section 9.
 */
import { E, type Equation, type Expr } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { SAVINGS } from './growth.ts'
import { CS_137, HALVING_80 } from './halflife.ts'
import { MIRROR_SCENE } from './lessons.ts'
import { SHIFTED_2 } from './loggraph.ts'
import { x } from './notation.ts'

const K = 'fn.exp-log.summary'

const [a, b, p, h, k, t, y] = ['a', 'b', 'p', 'h', 'k', 't', 'y'].map((name) => E.v(name)) as [
  Expr,
  Expr,
  Expr,
  Expr,
  Expr,
  Expr,
  Expr,
]
const one = E.num(1)
const half = E.frac(one, E.num(2))
const f = (arg: Expr): Expr => E.apply('f', arg)
const ln = (arg: Expr): Expr => E.log(E.EULER, arg)
/** b = 1 ± p/100. */
const factor = (sign: 1 | -1): Equation =>
  E.eq(b, E.add(one, sign === 1 ? E.frac(p, E.num(100)) : E.neg(E.frac(p, E.num(100)))))

export const summary = defineSummary({
  topic: 'fn.exp-log',
  blocks: (tk) => {
    /** Formulas side by side. */
    const apart = (...parts: readonly (Expr | Equation)[]): string =>
      parts.map((e) => tk.latex(e)).join(', \\qquad ')
    return [
      { kind: 'heading', said: tk.say(`${K}.h-exp`) },
      {
        kind: 'rule',
        said: tk.say(`${K}.exp`),
        math: apart(
          E.eq(f(x), E.dotted(a, E.pow(b, x))),
          E.eq(f(E.add(x, one)), E.dotted(b, f(x))),
        ),
      },
      {
        kind: 'rule',
        said: tk.say(`${K}.factor`),
        math: apart(factor(1), factor(-1)),
      },
      { kind: 'example', generator: 'fn.exp.growth.basic', level: 1, seed: 'fixed', data: SAVINGS },
      { kind: 'heading', said: tk.say(`${K}.h-half`) },
      {
        kind: 'rule',
        said: tk.say(`${K}.half`),
        math: apart(
          E.eq(E.v('T_d'), E.frac(ln(E.num(2)), ln(b))),
          E.eq(E.v('T_{1/2}'), E.frac(ln(half), ln(b))),
        ),
      },
      {
        kind: 'rule',
        said: tk.say(`${K}.half-formula`),
        math: apart(
          E.eq(f(t), E.dotted(a, E.pow(E.group(half), E.frac(t, E.v('T_{1/2}'))))),
          E.eq(f(t), E.dotted(a, E.pow(E.num(2), E.frac(t, E.v('T_d'))))),
        ),
      },
      {
        kind: 'example',
        generator: 'fn.exp.halflife.basic',
        level: 0,
        seed: 'fixed',
        data: HALVING_80,
      },
      {
        kind: 'example',
        generator: 'fn.exp.halflife.basic',
        level: 4,
        seed: 'fixed',
        data: CS_137,
      },
      { kind: 'heading', said: tk.say(`${K}.h-log`) },
      { kind: 'picture', scene: MIRROR_SCENE, said: tk.say(`${K}.mirror`) },
      {
        kind: 'rule',
        said: tk.say(`${K}.shifted`),
        math: `${tk.latex(E.eq(y, E.add(E.log(b, E.sub(x, h)), k)))}: \\qquad ${apart(
          E.rel(x, '>', h),
          E.eq(x, h),
        )}`,
      },
      {
        kind: 'example',
        generator: 'fn.log.graph.basic',
        level: 2,
        seed: 'fixed',
        data: SHIFTED_2,
      },
      {
        kind: 'words',
        items: [
          'exp',
          'factor',
          'decay',
          'doubling',
          'half-life',
          'log',
          'asymptote',
          'inverse',
        ].map((w) => ({
          word: tk.say(`${K}.word.${w}`),
          meaning: tk.say(`${K}.word.${w}.meaning`),
        })),
      },
    ]
  },
})
