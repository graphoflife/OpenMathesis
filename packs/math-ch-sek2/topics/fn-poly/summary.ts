/**
 * Theory to look at for fn.poly (PLAN.md section 12): power functions and their symmetry,
 * transformations point by point, zeros by factoring and substitution with multiplicity, and
 * dividing out a zero; then the words of section 9.
 */
import { defineSummary } from '@openmathesis/pack-sdk'
import { DIVISION_EXAMPLE, POWER_SCENE, TRANSFORM_EXAMPLE } from './lessons.ts'

const K = 'fn.poly.summary'

const WORDS = [
  'power',
  'even-odd',
  'polynomial',
  'degree',
  'zero',
  'multiplicity',
  'biquadratic',
  'division',
] as const

export const summary = defineSummary({
  topic: 'fn.poly',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-power`) },
    {
      kind: 'rule',
      said: t.say(`${K}.power`),
      math: 'x^{-n} = \\frac{1}{x^n}, \\qquad (-x)^n = (-1)^n \\cdot x^n',
    },
    { kind: 'text', said: t.say(`${K}.symmetry`) },
    { kind: 'picture', scene: POWER_SCENE, said: t.say(`${K}.picture`) },
    { kind: 'heading', said: t.say(`${K}.h-transform`) },
    {
      kind: 'rule',
      said: t.say(`${K}.transform`),
      math: 'g(x) = a \\cdot f\\big(b(x - c)\\big) + d: \\quad (x \\,|\\, y) \\mapsto \\left(\\frac{x}{b} + c \\,\\middle|\\, a \\cdot y + d\\right)',
    },
    {
      kind: 'example',
      generator: 'fn.transform.basic',
      level: 2,
      seed: 'summary',
      data: TRANSFORM_EXAMPLE,
    },
    { kind: 'heading', said: t.say(`${K}.h-zeros`) },
    {
      kind: 'rule',
      said: t.say(`${K}.zeros`),
      math: 'x^3 - 4x = x(x - 2)(x + 2) = 0 \\;\\Rightarrow\\; x = 0,\\ x = 2,\\ x = -2',
    },
    { kind: 'text', said: t.say(`${K}.biquad`) },
    { kind: 'heading', said: t.say(`${K}.h-division`) },
    {
      kind: 'rule',
      said: t.say(`${K}.division`),
      math: 'p(a) = 0 \\;\\Rightarrow\\; p(x) = (x - a) \\cdot q(x)',
    },
    {
      kind: 'example',
      generator: 'fn.poly.division.basic',
      level: 1,
      seed: 'summary',
      data: DIVISION_EXAMPLE,
    },
    {
      kind: 'words',
      items: WORDS.map((w) => ({
        word: t.say(`${K}.word.${w}`),
        meaning: t.say(`${K}.word.${w}.meaning`),
      })),
    },
  ],
})
