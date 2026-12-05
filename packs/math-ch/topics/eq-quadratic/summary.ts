/**
 * Theory to look at for quadratic equations (PLAN.md section 12): pure
 * equations and their three cases, the product-zero rule, the ways to
 * factor, never dividing by x, and the negative solution in contexts.
 */
import { E, rat } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import type { FactoredData } from './factored.ts'
import { RECTANGLE_SCENE } from './lessons.ts'
import { x, xSquared } from './sets.ts'

const times = (k: number) => E.mul(E.num(k), x)
const minus = (n: number) => E.add(x, E.num(-n))
const plus = (n: number) => E.add(x, E.num(n))

/** Section 3, stage 5: x(x + 2) = 24, so x² + 2x − 24 = 0 and L = {−6; 4}. */
const MOVED_EXAMPLE: FactoredData = {
  form: 'moved',
  l: {
    t: 'prod',
    k: 1,
    f: [
      { a: 1, b: 0 },
      { a: 1, b: 2 },
    ],
  },
  r: { t: 'poly', c2: 0, c1: 0, c0: 24 },
  ask: 'set',
  options: [[rat(-4), rat(6)], [rat(4)], [rat(-6), rat(4)], []],
}

export const summary = defineSummary({
  topic: 'eq.quadratic',
  blocks: (t) => {
    const or = `\\;\\text{${t.msg('eq.quadratic.summary.or')}}\\;`
    const eq0 = (e: Parameters<typeof E.eq>[0]) => t.latex(E.eq(e, E.num(0)))
    return [
      { kind: 'heading', said: t.say('eq.quadratic.summary.heading.pure') },
      {
        kind: 'rule',
        said: t.say('eq.quadratic.summary.pure', { sq: xSquared, eq: E.eq(xSquared, E.v('d')) }),
        math: `${t.latex(E.eq(xSquared, E.num(25)))}:\\quad ${t.latex(E.eq(x, E.num(5)))}${or}${t.latex(
          E.eq(x, E.num(-5)),
        )}`,
      },
      {
        kind: 'picture',
        scene: {
          type: 'number-line',
          min: -8,
          max: 8,
          tick: 1,
          labelEvery: 1,
          marks: [
            { at: -7, tone: 'a' },
            { at: 7, tone: 'a' },
          ],
          jumps: [
            { from: 0, to: 7, label: '7' },
            { from: 0, to: -7, label: '7' },
          ],
        },
        said: t.say('eq.quadratic.summary.number-line'),
      },
      { kind: 'example', generator: 'eq.quadratic.pure.basic', level: 3, seed: 'summary' },
      { kind: 'heading', said: t.say('eq.quadratic.summary.heading.factored') },
      {
        kind: 'rule',
        said: t.say('eq.quadratic.summary.zero-rule'),
        math: `${eq0(E.mul(E.group(minus(3)), E.group(plus(5))))}:\\quad ${eq0(minus(3))}${or}${eq0(
          plus(5),
        )}`,
      },
      { kind: 'text', said: t.say('eq.quadratic.summary.how', { x }) },
      {
        kind: 'picture',
        scene: RECTANGLE_SCENE,
        said: t.say('eq.quadratic.summary.rectangle', {
          a: plus(2),
          b: plus(3),
          term: E.add(xSquared, times(5), E.num(6)),
        }),
      },
      {
        kind: 'example',
        generator: 'eq.quadratic.factored.basic',
        level: 4,
        seed: 'summary',
        data: MOVED_EXAMPLE,
      },
      {
        kind: 'rule',
        said: t.say('eq.quadratic.summary.never-divide', { x }),
        math: `${t.latex(E.eq(xSquared, times(5)))}\\quad\\Rightarrow\\quad ${eq0(
          E.add(xSquared, E.neg(times(5))),
        )}\\quad\\Rightarrow\\quad ${eq0(E.mul(x, E.group(minus(5))))}`,
      },
      { kind: 'text', said: t.say('eq.quadratic.summary.context') },
      {
        kind: 'words',
        items: ['quadratic', 'set', 'empty', 'zero-rule', 'factor', 'double'].map((w) => ({
          word: t.say(`eq.quadratic.summary.word.${w}`),
          meaning: t.say(`eq.quadratic.summary.word.${w}.meaning`),
        })),
      },
    ]
  },
})
