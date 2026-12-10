/** Theory to look at for pow.laws (PLAN.md section 12): the laws of powers and negative exponents. */
import { E, rat, type Expr } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { sciExpr, shiftScene } from '../pow-basics/ten.ts'
import { pw, type LawsData } from './generators.ts'
import type { NegData } from './negative-data.ts'
import { row, type Side } from './rows.ts'

const num = (n: number, d = 1): Expr => E.num(n, d)
const a = E.v('a')

/** 3x² · 4x⁵ = 12x⁷ (stage 5). */
const COEF_EXAMPLE: LawsData = { form: 'coef-product', v: 'x', c1: 3, m: 2, c2: 4, n: 5 }
/** 10⁵ · 10⁻⁸ = 10⁻³. */
const NEG_EXAMPLE: NegData = { form: 'law-product', base: 10, m: 5, n: -8 }

/** A row as display math (without the $ delimiters). */
const math = (t: Toolkit, ...sides: Side[]): string => row(t, ...sides).text.slice(1, -1)
const apart = (...parts: string[]) => parts.join(' \\qquad ')

export const summary = defineSummary({
  topic: 'pow.laws',
  blocks: (t) => [
    { kind: 'heading', said: t.say('pow.laws.summary.h-laws') },
    {
      kind: 'rule',
      said: t.say('pow.laws.summary.product'),
      math: math(t, [pw('a', 3), pw('a', 4)], pw('a', 7)),
    },
    {
      kind: 'rule',
      said: t.say('pow.laws.summary.quotient'),
      math: apart(
        math(t, E.divide(pw('a', 7), pw('a', 3)), pw('a', 4)),
        math(t, E.frac(pw(5, 9), pw(5, 7)), pw(5, 2)),
      ),
    },
    {
      kind: 'rule',
      said: t.say('pow.laws.summary.power'),
      math: math(t, E.pow(E.group(pw('a', 4)), 3), pw('a', 12)),
    },
    {
      kind: 'rule',
      said: t.say('pow.laws.summary.same-exp'),
      math: apart(
        math(t, E.pow(E.group(E.mul(num(3), pw('a', 2))), 3), E.mul(num(27), pw('a', 6))),
        math(t, [pw(2, 6), pw(5, 6)], pw(10, 6)),
      ),
    },
    {
      kind: 'rule',
      said: t.say('pow.laws.summary.careful'),
      math: apart(
        `${t.latex(E.add(pw('a', 3), pw('a', 4)))} \\neq ${t.latex(pw('a', 7))}`,
        math(t, E.add(pw(2, 3), pw(2, 4)), num(24)),
      ),
    },
    {
      kind: 'example',
      generator: 'pow.laws.basic',
      level: 4,
      seed: 'summary',
      data: COEF_EXAMPLE,
    },
    { kind: 'heading', said: t.say('pow.laws.summary.h-negative') },
    {
      kind: 'rule',
      said: t.say('pow.laws.summary.stairs'),
      math: [2, 1, 0, -1, -2]
        .map((k) => math(t, E.pow(num(10), k), num(10 ** Math.max(k, 0), 10 ** Math.max(-k, 0))))
        .join(', \\; '),
    },
    {
      kind: 'rule',
      said: t.say('pow.laws.summary.reciprocal'),
      math: apart(
        math(t, pw(2, -3), E.frac(num(1), pw(2, 3)), E.frac(num(1), num(8))),
        math(t, E.pow(a, -2), E.frac(num(1), pw('a', 2))),
      ),
    },
    {
      kind: 'picture',
      scene: shiftScene(rat(42, 10), rat(42, 100000)),
      said: t.say('pow.laws.summary.small', {
        eq: row(t, sciExpr(rat(42, 10), -4), num(42, 100000)),
        p: row(t, pw(10, -4)),
        n: 4,
      }),
    },
    {
      kind: 'example',
      generator: 'pow.negative.basic',
      level: 2,
      seed: 'summary',
      data: NEG_EXAMPLE,
    },
    {
      kind: 'words',
      items: [
        {
          word: t.say('pow.laws.word.base'),
          meaning: t.say('pow.laws.word.base.meaning', { p: row(t, pw('a', 5)) }),
        },
        {
          word: t.say('pow.laws.word.law'),
          meaning: t.say('pow.laws.word.law.meaning'),
        },
        {
          word: t.say('pow.laws.word.reciprocal'),
          meaning: t.say('pow.laws.word.reciprocal.meaning', {
            eq: row(t, pw(10, -3), E.frac(num(1), pw(10, 3))),
          }),
        },
      ],
    },
  ],
})
