/**
 * Theory to look at for calc.limits (PLAN.md section 12): the limit at a point (approach, f(a)
 * does not count, 0/0 and cancelling, one-sided limits and poles), the behaviour at infinity
 * (three cases, asymptotes), continuity (three conditions, joining pieces) and the words of
 * section 9.
 */
import { E } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { APPROACH_TABLE, GAP_EXAMPLE, LEADING_EXAMPLE, PARAM_EXAMPLE } from './lessons.ts'
import { fx } from './shared.ts'

const K = 'calc.limits.summary'

const a = E.v('a')

export const summary = defineSummary({
  topic: 'calc.limits',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-point`) },
    {
      kind: 'rule',
      said: t.say(`${K}.point`),
      math: t.latex(E.chain('=', E.limit(fx, 'x', a), E.v('L'))),
    },
    { kind: 'picture', scene: APPROACH_TABLE, said: t.say(`${K}.approach`) },
    {
      kind: 'rule',
      said: t.say(`${K}.cancel`),
      math: '\\frac{x^2 - 4}{x - 2} = \\frac{(x - 2)(x + 2)}{x - 2} = x + 2 \\quad\\Rightarrow\\quad \\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2} = 4',
    },
    {
      kind: 'example',
      generator: 'calc.limit.point.basic',
      level: 2,
      seed: 'summary',
      data: GAP_EXAMPLE,
    },
    {
      kind: 'rule',
      said: t.say(`${K}.sides`),
      math: '\\lim_{x \\to 2^{-}} \\frac{1}{x - 2} = -\\infty \\qquad \\lim_{x \\to 2^{+}} \\frac{1}{x - 2} = +\\infty',
    },
    { kind: 'heading', said: t.say(`${K}.h-infinity`) },
    {
      kind: 'rule',
      said: t.say(`${K}.infinity`),
      math: '\\lim_{x \\to \\pm\\infty} \\frac{a x^m + \\ldots}{b x^n + \\ldots} = \\begin{cases} 0 & m < n \\\\ \\frac{a}{b} & m = n \\\\ \\pm\\infty & m > n \\end{cases}',
    },
    {
      kind: 'example',
      generator: 'calc.limit.infinity.basic',
      level: 2,
      seed: 'summary',
      data: LEADING_EXAMPLE,
    },
    { kind: 'text', said: t.say(`${K}.asymptotes`) },
    { kind: 'heading', said: t.say(`${K}.h-continuity`) },
    {
      kind: 'rule',
      said: t.say(`${K}.continuity`),
      math: t.latex(
        E.chain('=', E.limit(fx, 'x', a, 'left'), E.limit(fx, 'x', a, 'right'), E.apply('f', a)),
      ),
    },
    {
      kind: 'example',
      generator: 'calc.continuity.basic',
      level: 2,
      seed: 'summary',
      data: PARAM_EXAMPLE,
    },
    {
      kind: 'words',
      items: ['limit', 'one-sided', 'gap', 'pole', 'asymptote', 'continuous', 'jump'].map((w) => ({
        word: t.say(`${K}.word.${w}`),
        meaning: t.say(`${K}.word.${w}.meaning`),
      })),
    },
  ],
})
