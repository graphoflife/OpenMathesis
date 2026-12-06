/**
 * Theory to look at for calc.derivative (PLAN.md section 12): average rate and
 * the derivative as a limit, the power rule and the tangent, the derivatives of
 * sin, cos, eˣ and ln, the product, quotient and chain rules, and the words of
 * section 9.
 */
import { defineSummary } from '@openmathesis/pack-sdk'
import { ROOT_EXAMPLE } from './power.ts'
import { SQUARE_LIMIT } from './rate.ts'
import { CHAIN_EXAMPLE } from './rules.ts'
import { TANGENT_EXAMPLE } from './tangent.ts'

const K = 'calc.derivative.summary'

export const summary = defineSummary({
  topic: 'calc.derivative',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-rate`) },
    { kind: 'rule', said: t.say(`${K}.rate`), math: '\\frac{f(b) - f(a)}{b - a}' },
    {
      kind: 'rule',
      said: t.say(`${K}.limit`),
      math: "f'(a) = \\lim_{h \\to 0} \\frac{f(a + h) - f(a)}{h}",
    },
    {
      kind: 'example',
      generator: 'calc.diff.rate.basic',
      level: 3,
      seed: 'fixed',
      data: SQUARE_LIMIT,
    },
    { kind: 'heading', said: t.say(`${K}.h-power`) },
    {
      kind: 'rule',
      said: t.say(`${K}.power`),
      math: "(x^{n})' = n \\cdot x^{n-1}, \\qquad \\sqrt{x} = x^{\\frac{1}{2}}, \\qquad \\frac{1}{x^{n}} = x^{-n}",
    },
    {
      kind: 'example',
      generator: 'calc.diff.power.basic',
      level: 2,
      seed: 'fixed',
      data: ROOT_EXAMPLE,
    },
    {
      kind: 'rule',
      said: t.say(`${K}.tangent`),
      math: "y = m \\cdot x + q, \\qquad m = f'(a), \\qquad q = f(a) - m \\cdot a",
    },
    {
      kind: 'example',
      generator: 'calc.diff.tangent.basic',
      level: 2,
      seed: 'fixed',
      data: TANGENT_EXAMPLE,
    },
    { kind: 'heading', said: t.say(`${K}.h-rules`) },
    {
      kind: 'rule',
      said: t.say(`${K}.functions`),
      math: "(\\sin x)' = \\cos x, \\quad (\\cos x)' = -\\sin x, \\quad (\\mathrm{e}^{x})' = \\mathrm{e}^{x}, \\quad (\\ln x)' = \\frac{1}{x}",
    },
    {
      kind: 'rule',
      said: t.say(`${K}.rules`),
      math: "(u \\cdot v)' = u' v + u v', \\quad \\left(\\frac{u}{v}\\right)' = \\frac{u' v - u v'}{v^{2}}, \\quad \\big(f(g(x))\\big)' = f'(g(x)) \\cdot g'(x)",
    },
    {
      kind: 'example',
      generator: 'calc.diff.rules.basic',
      level: 2,
      seed: 'fixed',
      data: CHAIN_EXAMPLE,
    },
    {
      kind: 'words',
      items: [
        'derivative',
        'quotient',
        'secant',
        'tangent',
        'power',
        'product',
        'chain',
        'outer',
      ].map((w) => ({
        word: t.say(`${K}.word.${w}`),
        meaning: t.say(`${K}.word.${w}.meaning`),
      })),
    },
  ],
})
