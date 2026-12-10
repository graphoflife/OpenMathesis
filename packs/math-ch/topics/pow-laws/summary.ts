/** Theory to look at for pow.laws (PLAN.md section 12): the laws of powers and negative exponents. */
import { E, rat, type Expr } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { sciExpr, shiftScene } from '../pow-basics/ten.ts'
import { pw, type LawsData } from './generators.ts'
import type { NegData } from './negative-data.ts'

const num = (n: number, d = 1): Expr => E.num(n, d)
const a = E.v('a')

/** 3x² · 4x⁵ = 12x⁷ (stage 5). */
const COEF_EXAMPLE: LawsData = { form: 'coef-product', v: 'x', c1: 3, m: 2, c2: 4, n: 5 }
/** 10⁵ · 10⁻⁸ = 10⁻³. */
const NEG_EXAMPLE: NegData = { form: 'law-product', base: 10, m: 5, n: -8 }

const apart = (...parts: string[]) => parts.join(' \\qquad ')

export const summary = defineSummary({
  topic: 'pow.laws',
  blocks: (t) => [
    { kind: 'heading', said: t.say('pow.laws.summary.h-laws') },
    {
      kind: 'rule',
      said: t.say('pow.laws.summary.product'),
      math: t.latex(E.chain('=', E.dotted(pw('a', 3), pw('a', 4)), pw('a', 7))),
    },
    {
      kind: 'rule',
      said: t.say('pow.laws.summary.quotient'),
      math: apart(
        t.latex(E.chain('=', E.divide(pw('a', 7), pw('a', 3)), pw('a', 4))),
        t.latex(E.chain('=', E.frac(pw(5, 9), pw(5, 7)), pw(5, 2))),
      ),
    },
    {
      kind: 'rule',
      said: t.say('pow.laws.summary.power'),
      math: t.latex(E.chain('=', E.pow(E.group(pw('a', 4)), 3), pw('a', 12))),
    },
    {
      kind: 'rule',
      said: t.say('pow.laws.summary.same-exp'),
      math: apart(
        t.latex(
          E.chain('=', E.pow(E.group(E.mul(num(3), pw('a', 2))), 3), E.mul(num(27), pw('a', 6))),
        ),
        t.latex(E.chain('=', E.dotted(pw(2, 6), pw(5, 6)), pw(10, 6))),
      ),
    },
    {
      kind: 'rule',
      said: t.say('pow.laws.summary.careful'),
      math: apart(
        `${t.latex(E.add(pw('a', 3), pw('a', 4)))} \\neq ${t.latex(pw('a', 7))}`,
        t.latex(E.chain('=', E.add(pw(2, 3), pw(2, 4)), num(24))),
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
        .map((k) =>
          t.latex(
            E.chain('=', E.pow(num(10), k), num(10 ** Math.max(k, 0), 10 ** Math.max(-k, 0))),
          ),
        )
        .join(', \\; '),
    },
    {
      kind: 'rule',
      said: t.say('pow.laws.summary.reciprocal'),
      math: apart(
        t.latex(E.chain('=', pw(2, -3), E.frac(num(1), pw(2, 3)), E.frac(num(1), num(8)))),
        t.latex(E.chain('=', E.pow(a, -2), E.frac(num(1), pw('a', 2)))),
      ),
    },
    {
      kind: 'picture',
      scene: shiftScene(rat(42, 10), rat(42, 100000)),
      said: t.say('pow.laws.summary.small', {
        eq: E.chain('=', sciExpr(rat(42, 10), -4), num(42, 100000)),
        p: pw(10, -4),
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
          meaning: t.say('pow.laws.word.base.meaning', { p: pw('a', 5) }),
        },
        {
          word: t.say('pow.laws.word.law'),
          meaning: t.say('pow.laws.word.law.meaning'),
        },
        {
          word: t.say('pow.laws.word.reciprocal'),
          meaning: t.say('pow.laws.word.reciprocal.meaning', {
            eq: E.chain('=', pw(10, -3), E.frac(num(1), pw(10, 3))),
          }),
        },
      ],
    },
  ],
})
