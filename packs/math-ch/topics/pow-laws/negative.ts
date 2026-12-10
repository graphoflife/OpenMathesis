/**
 * Negative exponents (theory.md): stages 1–5 of `pow.negative` in section 3
 * as five levels, the bug rules of section 6, the staircase C and the
 * cancelling D of section 8. A missing exponent is a number field; a typed
 * notation only has a one-digit factor (no decimal point on the term keypad);
 * "without negative exponents" items use the core form check
 * `positiveExponents`. Levels, sampling, answer and bugs are in negative-data.ts;
 * this file has the texts (prompt, explanation, hints, feedback) and the generator.
 */
import { E, R, rat, type Expr } from '@openmathesis/core'
import {
  defineGenerator,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { sciExpr, sciValue, shiftScene } from '../pow-basics/ten.ts'
import { pw } from './generators.ts'
import { list } from './rows.ts'
import {
  answerOf,
  bugsOf,
  candidate,
  expDiff,
  expProd,
  expSum,
  FALLBACK,
  givenExpr,
  ipow,
  lettersOf,
  LEVELS,
  type NegData,
  normalise,
  overPower,
  powE,
  problems,
  RELATION_WORDS,
  relationIndex,
  RELATIONS,
  sciCalc,
  smallValue,
  TAG,
  TEN,
} from './negative-data.ts'

// Texts ---------------------------------------------------------------------------------

const DECIMAL = { kind: 'number', keypad: 'decimal' } as const
const SIGNED = { kind: 'number', keypad: 'signed' } as const

function render(d: NegData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'value':
      return {
        ...t.say(d.base === 10 ? 'pow.negative.prompt.decimal' : 'pow.negative.prompt.fraction', {
          expr: pw(d.base, -d.n),
        }),
        input: d.base === 10 ? DECIMAL : { kind: 'fraction' },
      }
    case 'back': {
      const left =
        d.base === 10 ? E.num(R.pow(TEN, -d.n)) : E.frac(E.num(1), E.num(ipow(d.base, d.n)))
      return {
        ...t.say('pow.negative.prompt.exponent', { eq: E.chain('=', left, pw(d.base, E.BOX)) }),
        input: SIGNED,
      }
    }
    case 'to-exponent':
      return {
        ...t.say('pow.negative.prompt.exponent', {
          eq: E.chain('=', E.num(smallValue(d.m, d.n)), sciExpr(d.m, E.BOX)),
        }),
        input: SIGNED,
      }
    case 'to-number':
      return {
        ...t.say('pow.negative.prompt.decimal', { expr: sciExpr(d.m, -d.n) }),
        input: DECIMAL,
      }
    case 'write':
      return {
        ...t.say('pow.negative.prompt.write', { x: smallValue(d.m, d.n) }),
        input: { kind: 'expression', variables: [] },
      }
    case 'law-product':
    case 'law-quotient':
    case 'law-power':
    case 'letter-product':
    case 'letter-power':
      return {
        ...t.say('pow.negative.prompt.power', { expr: givenExpr(d) }),
        input: { kind: 'expression', variables: lettersOf(d) },
      }
    case 'letter-quotient':
    case 'coef-quotient':
    case 'rewrite':
      return {
        ...t.say('pow.negative.prompt.positive', { expr: givenExpr(d) }),
        input: { kind: 'expression', variables: lettersOf(d) },
      }
    case 'sci-product':
    case 'sci-quotient': {
      const c = sciCalc(d)
      return {
        ...t.say('pow.negative.prompt.exponent', {
          eq: E.chain('=', givenExpr(d), sciExpr(c.m, E.BOX)),
        }),
        input: SIGNED,
      }
    }
    case 'sci-normalise': {
      const { m } = normalise(d.a)
      return {
        ...t.say('pow.negative.prompt.normalise', {
          eq: E.chain('=', sciExpr(d.a, d.p), sciExpr(m, E.BOX)),
        }),
        input: SIGNED,
      }
    }
    case 'sci-compare':
      return {
        ...t.say('pow.sci.prompt.compare', {
          pair: {
            text: `$${t.latex(sciExpr(d.left.m, d.left.n))} \\quad \\square \\quad ${t.latex(sciExpr(d.right.m, d.right.n))}$`,
            spoken: `${t.speak(sciExpr(d.left.m, d.left.n))}, ${t.speak(sciExpr(d.right.m, d.right.n))}`,
          },
        }),
        input: { kind: 'choice', options: RELATIONS.map((r) => `$${r}$`) },
      }
  }
}

/** bᵏ for k = 2 down to −n: the staircase of section 8 C. */
function stairs(t: Toolkit, base: number, n: number): Said {
  const ks = Array.from({ length: Math.min(n, 3) + 3 }, (_, i) => 2 - i)
  return list(
    t,
    ks.map((k) =>
      E.chain('=', E.pow(E.num(base), k), k >= 0 ? E.num(ipow(base, k)) : stairValue(base, -k)),
    ),
  )
}

/** 10⁻² = 0.01; 2⁻² = 1/4. */
const stairValue = (base: number, n: number): Expr =>
  base === 10 ? E.num(R.pow(TEN, -n)) : E.frac(E.num(1), E.num(ipow(base, n)))

function explainMeaning(d: Extract<NegData, { form: 'value' | 'back' }>, t: Toolkit): Step[] {
  const power = pw(d.base, -d.n)
  const recip = E.frac(E.num(1), pw(d.base, d.n))
  const frac = E.frac(E.num(1), E.num(ipow(d.base, d.n)))
  const value = stairValue(d.base, d.n)
  if (d.form === 'value') {
    return [
      t.say('pow.negative.step.stairs', { list: stairs(t, d.base, d.n), a: d.base }),
      t.say('pow.negative.step.reciprocal', {
        eq:
          d.n === 1
            ? E.chain('=', power, value)
            : d.base === 10
              ? E.chain('=', power, recip, frac, value)
              : E.chain('=', power, recip, frac),
      }),
      t.say('common.result', { result: E.chain('=', power, value) }),
    ]
  }
  return [
    t.say('pow.negative.step.as-fraction', {
      eq: d.base === 10 ? E.chain('=', value, frac, recip) : E.chain('=', frac, recip),
    }),
    t.say('pow.negative.step.reciprocal-back', { eq: E.chain('=', recip, power) }),
    t.say('common.result', { result: E.chain('=', d.base === 10 ? value : frac, power) }),
  ]
}

function explainSmall(
  d: Extract<NegData, { form: 'to-exponent' | 'to-number' | 'write' }>,
  t: Toolkit,
): Step[] {
  const x = smallValue(d.m, d.n)
  const notation = sciExpr(d.m, -d.n)
  if (d.form === 'to-number') {
    return [
      {
        ...t.say('pow.negative.step.shift', {
          p: E.pow(E.num(10), -d.n),
          m: d.m,
          n: d.n,
        }),
        scene: shiftScene(d.m, x),
        uses: 'dec.pow10',
      },
      t.say('pow.negative.step.fill'),
      t.say('common.result', { result: E.chain('=', notation, E.num(x)) }),
    ]
  }
  return [
    t.say('pow.sci.step.point', { m: d.m }),
    {
      ...t.say('pow.negative.step.jumps', { x, m: d.m, n: d.n, k: -d.n }),
      scene: shiftScene(d.m, x),
    },
    t.say('common.result', { result: E.chain('=', E.num(x), notation) }),
  ]
}

/** Laws with negative exponents: one row with the exponent calculation. */
function lawStep(t: Toolkit, key: string, given: Expr, exp: Expr, result: Expr): Step {
  const base = result.t === 'pow' ? result.base : result
  return t.say(key, { eq: E.chain('=', given, E.pow(base, exp), result) })
}

function explainLaw(d: NegData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'law-product':
    case 'letter-product': {
      const b = d.form === 'law-product' ? d.base : d.v
      const result = pw(b, d.m + d.n)
      const given = givenExpr(d)
      return [
        t.say('pow.negative.step.product', {
          eq: E.chain('=', given, E.pow(pw(b, 1), expSum(d.m, d.n)), result),
        }),
        ...(d.m + d.n < 0 && typeof b === 'number'
          ? [t.say('pow.negative.step.check-small', { r: result })]
          : []),
        t.say('common.result', { result: E.chain('=', given, result) }),
      ]
    }
    case 'law-quotient': {
      const k = d.m - d.n
      const result = pw(d.base, k)
      const given = givenExpr(d)
      return [
        t.say('pow.negative.step.quotient', {
          eq: E.chain('=', given, E.pow(E.num(d.base), expDiff(d.m, d.n)), result),
        }),
        ...(k < 0 ? [t.say('pow.negative.step.check-small', { r: result })] : []),
        t.say('common.result', { result: E.chain('=', given, result) }),
      ]
    }
    case 'law-power':
    case 'letter-power': {
      const b = d.form === 'law-power' ? d.base : d.v
      const result = pw(b, d.m * d.n)
      const given = givenExpr(d)
      return [
        lawStep(t, 'pow.negative.step.power', given, expProd(d.m, d.n), result),
        t.say('common.result', { result: E.chain('=', given, result) }),
      ]
    }
    default:
      return []
  }
}

function explainLetters(d: NegData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'letter-quotient': {
      const r = d.n - d.m
      const given = givenExpr(d)
      const answer = overPower(1, d.v, r)
      return [
        t.say('pow.negative.step.cancel', {
          eq: E.chain('=', given, E.frac(writtenOut(d.v, d.m), writtenOut(d.v, d.n)), answer),
          r,
          v: E.v(d.v),
        }),
        t.say('pow.negative.step.law-agrees', {
          eq: E.chain('=', E.pow(E.v(d.v), expDiff(d.m, d.n)), pw(d.v, -r), answer),
        }),
        t.say('common.result', { result: E.chain('=', given, answer) }),
      ]
    }
    case 'coef-quotient': {
      const r = d.n - d.m
      const k = d.c1 / d.c2
      const given = givenExpr(d)
      const answer = overPower(k, d.v, r)
      return [
        t.say('pow.negative.step.sort-div', {
          nums: E.chain('=', E.divide(E.num(d.c1), E.num(d.c2)), E.num(k)),
          pows: E.chain('=', E.divide(pw(d.v, d.m), pw(d.v, d.n)), overPower(1, d.v, r)),
        }),
        t.say('common.result', { result: E.chain('=', given, answer) }),
      ]
    }
    case 'rewrite': {
      const given = pw(d.v, -d.n)
      const answer = overPower(1, d.v, d.n)
      return [
        t.say('pow.negative.step.reciprocal', { eq: E.chain('=', given, answer) }),
        t.say('common.result', { result: E.chain('=', given, answer) }),
      ]
    }
    default:
      return explainLaw(d, t)
  }
}

/** a · a · … · a (k factors). */
const writtenOut = (v: string, k: number): Expr =>
  k === 1 ? E.v(v) : E.mul(...Array.from({ length: k }, () => E.v(v)))

function explainCalc(d: NegData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'sci-product':
    case 'sci-quotient': {
      const c = sciCalc(d)
      const given = givenExpr(d)
      const exp = d.form === 'sci-product' ? expSum(d.p, d.q) : expDiff(d.p, d.q)
      const numbers =
        d.form === 'sci-product' ? E.mul(E.num(d.a), E.num(d.b)) : E.divide(E.num(d.a), E.num(d.b))
      const steps: Step[] = [
        t.say(
          d.form === 'sci-product'
            ? 'pow.negative.step.sci-product'
            : 'pow.negative.step.sci-quotient',
          {
            eq: E.chain(
              '=',
              given,
              E.mul(E.group(numbers), E.pow(E.num(10), exp)),
              sciExpr(c.raw, c.k),
            ),
          },
        ),
      ]
      if (c.shift !== 0)
        steps.push(
          t.say('pow.negative.step.sci-normalise', {
            a: c.raw,
            eq: E.chain('=', sciExpr(c.raw, c.k), sciExpr(c.m, c.exponent)),
          }),
        )
      steps.push(t.say('common.result', { result: E.chain('=', given, sciExpr(c.m, c.exponent)) }))
      return steps
    }
    case 'sci-normalise': {
      const { m, shift } = normalise(d.a)
      const k = d.p + shift
      return [
        t.say('pow.sci.step.split', { eq: E.chain('=', E.num(d.a), sciExpr(m, shift)) }),
        t.say('pow.negative.step.sci-add', {
          eq: E.chain(
            '=',
            E.dotted(E.num(m), E.pow(E.num(10), shift), E.pow(E.num(10), d.p)),
            E.mul(E.num(m), E.pow(E.num(10), expSum(shift, d.p))),
            sciExpr(m, k),
          ),
        }),
        t.say('common.result', { result: E.chain('=', sciExpr(d.a, d.p), sciExpr(m, k)) }),
      ]
    }
    case 'sci-compare': {
      const { left: l, right: r } = d
      const rel = RELATIONS[relationIndex(l, r)]!
      const ls = sciExpr(l.m, l.n)
      const rs = sciExpr(r.m, r.n)
      return [
        l.n === r.n
          ? t.say('pow.sci.step.same-rung', { n: l.n, a: l.m, b: r.m })
          : t.say('pow.sci.step.rung', { a: l.n, b: r.n }),
        ...(l.n !== r.n
          ? [t.say('pow.negative.step.larger-exponent', { a: Math.max(l.n, r.n) })]
          : []),
        t.say('pow.sci.step.relation', {
          pair: {
            text: `$${t.latex(sciExpr(l.m, l.n))} ${rel} ${t.latex(sciExpr(r.m, r.n))}$`,
            spoken: `${t.speak(ls)}, ${t.msg(`pow.sci.word.${RELATION_WORDS[rel]}`)}, ${t.speak(rs)}`,
          },
        }),
      ]
    }
    default:
      return []
  }
}

function explain(d: NegData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'value':
    case 'back':
      return explainMeaning(d, t)
    case 'to-exponent':
    case 'to-number':
    case 'write':
      return explainSmall(d, t)
    case 'sci-product':
    case 'sci-quotient':
    case 'sci-normalise':
    case 'sci-compare':
      return explainCalc(d, t)
    default:
      return explainLetters(d, t)
  }
}

function hints(d: NegData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'value':
      return [
        t.say('pow.negative.hint.stairs', { a: d.base }),
        t.say('pow.negative.hint.reciprocal'),
      ]
    case 'back':
      return [t.say('pow.negative.hint.as-power'), t.say('pow.negative.hint.reciprocal')]
    case 'to-exponent':
    case 'write':
      return [t.say('pow.sci.hint.point'), t.say('pow.negative.hint.jumps')]
    case 'to-number':
      return [
        t.say('pow.negative.hint.table', { p: E.pow(E.num(10), -1) }),
        t.say('pow.negative.hint.smaller'),
      ]
    case 'law-product':
    case 'letter-product':
      return [t.say('pow.negative.hint.law-product'), t.say('pow.negative.hint.signs')]
    case 'law-quotient':
      return [t.say('pow.negative.hint.law-quotient'), t.say('pow.negative.hint.signs')]
    case 'law-power':
    case 'letter-power':
      return [t.say('pow.negative.hint.law-power'), t.say('pow.negative.hint.signs')]
    case 'letter-quotient':
    case 'coef-quotient':
      return [t.say('pow.negative.hint.cancel'), t.say('pow.negative.hint.below')]
    case 'rewrite':
      return [t.say('pow.negative.hint.reciprocal'), t.say('pow.negative.hint.below')]
    case 'sci-product':
      return [t.say('pow.negative.hint.sci-product'), t.say('pow.negative.hint.normalise')]
    case 'sci-quotient':
      return [t.say('pow.negative.hint.sci-quotient'), t.say('pow.negative.hint.normalise')]
    case 'sci-normalise':
      return [
        t.say('pow.sci.hint.split', { a: d.a, b: normalise(d.a).m }),
        t.say('pow.negative.hint.law-product'),
      ]
    case 'sci-compare':
      return [t.say('pow.sci.hint.rung'), t.say('pow.negative.hint.larger-exponent')]
  }
}

function feedback(tag: string, d: NegData, t: Toolkit): Said | undefined {
  switch (tag) {
    case TAG.negative: {
      const [b, n] =
        d.form === 'value' ? [pw(d.base, 1), d.n] : d.form === 'rewrite' ? [E.v(d.v), d.n] : []
      if (!b || n === undefined) return undefined
      return t.say('pow.negative.feedback.negative-value', {
        eq: E.chain('=', E.pow(b, -n), E.frac(E.num(1), powE(b, n))),
      })
    }
    case TAG.sign:
      switch (d.form) {
        case 'back':
        case 'to-exponent':
        case 'to-number':
        case 'write':
          return t.say('pow.negative.feedback.sign-dropped-number', {
            x: d.form === 'back' ? R.pow(rat(d.base), -d.n) : smallValue(d.m, d.n),
          })
        case 'sci-compare':
          return t.say('pow.negative.feedback.sign-dropped-compare', {
            a: Math.max(d.left.n, d.right.n),
            b: Math.min(d.left.n, d.right.n),
          })
        default:
          return t.say('pow.negative.feedback.sign-dropped')
      }
    case TAG.zeros: {
      if (d.form === 'back')
        return t.say('pow.negative.feedback.zeros-counted', { x: R.pow(TEN, -d.n), m: 1, n: d.n })
      if (d.form !== 'to-exponent' && d.form !== 'to-number' && d.form !== 'write') return undefined
      return t.say('pow.negative.feedback.zeros-counted', {
        x: smallValue(d.m, d.n),
        m: d.m,
        n: d.n,
      })
    }
    case TAG.smaller: {
      const [v, m, n] =
        d.form === 'letter-quotient' || d.form === 'coef-quotient'
          ? [E.v(d.v), d.m, d.n]
          : d.form === 'law-quotient'
            ? [E.num(d.base), d.m, d.n]
            : []
      if (!v || m === undefined || n === undefined) return undefined
      return t.say('pow.negative.feedback.smaller-from-larger', {
        eq: E.chain('=', E.divide(powE(v, m), powE(v, n)), E.pow(v, expDiff(m, n)), powE(v, m - n)),
      })
    }
    case TAG.wrongWay:
      if (d.form !== 'sci-normalise') return undefined
      return t.say('pow.sci.feedback.wrong-way', {
        x: sciValue(d.a, d.p),
        side: R.compare(d.a, TEN) >= 0 ? 'big' : 'small',
      })
    case TAG.byFactor:
      return t.say('pow.sci.feedback.compare-by-factor')
    default:
      return undefined
  }
}

export const powNegativeGenerator = defineGenerator({
  id: 'pow.negative.basic',
  skill: 'pow.negative',
  levels: LEVELS,
  candidate,
  fallback: (level) => FALLBACK[level.stage],
  check: problems,
  answer: answerOf,
  bugs: bugsOf,
  render,
  explain,
  hints,
  feedback,
})
