/**
 * seq.sum.basic (theory.md section 4): partial sums.
 *
 * L1 1 + 2 + … + n and 2 + 4 + … + 2n (n ≤ 200); L2 an arithmetic sum from a₁, d and n, or written
 * out up to its last term (n ≤ 50); L3 the sum sign Σ (ak + b) from k = 1 or k = m > 1; L4 geometric
 * sums with q in {2, 3, 1/2, −2}, n ≤ 12 (whole terms); L5 a savings plan with a yearly deposit and
 * interest (Fr., 2 decimals), or the number of terms n from the sum.
 */
import { E, R, rat, toRappen, type AnswerSpec, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  moneyInput,
  numberValue,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { A, S, fx, linear, m, n, nx, plusList, round2, round2Loose, say, sigma } from './shared.ts'

type Form = 'gauss' | 'evens' | 'params' | 'list' | 'sigma' | 'geom' | 'savings' | 'count'

export interface SeqSumData {
  readonly form: Form
  /** First term (sigma: b in ak + b; savings: the deposit). */
  readonly a1: number
  /** Difference (sigma: a in ak + b). */
  readonly d: number
  /** geom, savings: the ratio. */
  readonly q: Rational
  /** The number of terms (sigma: the upper bound). */
  readonly n: number
  /** sigma: the lower bound. */
  readonly from: number
  /** savings: the interest in percent. */
  readonly p: number
}

interface SumLevel extends LevelDef {
  readonly stage: 1 | 2 | 3 | 4 | 5
}

const LEVELS: readonly SumLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      '1 + 2 + … + n',
      '1 + 2 + … + n',
      '1 + 2 + … + n',
      '1 + 2 + … + n',
      '1 + 2 + … + n',
    ),
  },
  {
    b: -0.6,
    stage: 2,
    names: localized(
      'Arithmetische Summen',
      'Sommes arithmétiques',
      'Somme aritmetiche',
      'Arithmetic sums',
      'Summas aritmeticas',
    ),
  },
  {
    b: 0.1,
    stage: 3,
    names: localized(
      'Das Summenzeichen',
      'Le symbole de somme',
      'Il simbolo di sommatoria',
      'The sum sign',
      'Il segn da summa',
    ),
  },
  {
    b: 0.7,
    stage: 4,
    names: localized(
      'Geometrische Summen',
      'Sommes géométriques',
      'Somme geometriche',
      'Geometric sums',
      'Summas geometricas',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Sparplan, Anzahl Glieder',
      'Plan d’épargne, nombre de termes',
      'Piano di risparmio, numero di termini',
      'Savings plan, number of terms',
      'Plan da spargn, dumber d’elements',
    ),
  },
]

const TAG = {
  noHalving: 'seq.sum.no-halving',
  termCount: 'seq.sum.term-count',
  lastExponent: 'seq.sum.geom-last-exponent',
} as const

const base = { a1: 1, d: 1, q: rat(1), n: 0, from: 1, p: 0 }

const nonZero = (rng: Rng, lo: number, hi: number) => {
  const v = rng.int(lo, hi - 1)
  return v >= 0 ? v + 1 : v
}

function candidate(stage: SumLevel['stage'], rng: Rng): SeqSumData {
  switch (stage) {
    case 1:
      return rng.chance(0.6)
        ? { ...base, form: 'gauss', n: rng.int(20, 200) }
        : { ...base, form: 'evens', a1: 2, d: 2, n: rng.int(20, 200) }
    case 2:
      return {
        ...base,
        form: rng.pick(['params', 'list'] as const),
        a1: rng.int(-20, 50),
        d: nonZero(rng, -9, 9),
        n: rng.int(10, 50),
      }
    case 3: {
      const from = rng.chance(0.5) ? 1 : rng.int(2, 10)
      return {
        ...base,
        form: 'sigma',
        a1: rng.int(-10, 10),
        d: rng.int(1, 6) * (rng.chance(0.85) ? 1 : -1),
        from,
        n: rng.int(from + 5, 40),
      }
    }
    case 4: {
      const q = rng.pick([rat(2), rat(3), rat(1, 2), rat(-2)])
      if (q.d === 2) {
        const nn = rng.int(5, 8)
        return { ...base, form: 'geom', q, n: nn, a1: rng.int(1, 3) * 2 ** (nn - 1) }
      }
      const nn = q.n === 3 ? rng.int(5, 9) : rng.int(6, 12)
      return { ...base, form: 'geom', q, n: nn, a1: rng.int(1, 9) * (rng.chance(0.85) ? 1 : -1) }
    }
    case 5: {
      if (rng.chance(0.5)) {
        const p = rng.int(1, 5)
        return {
          ...base,
          form: 'savings',
          a1: rng.pick([500, 1000, 1200, 2000, 2400, 3000]),
          q: rat(100 + p, 100),
          n: rng.int(5, 20),
          p,
        }
      }
      return { ...base, form: 'count', a1: rng.int(1, 10), d: rng.int(1, 6), n: rng.int(8, 30) }
    }
  }
}

const FORMS: Record<SumLevel['stage'], readonly Form[]> = {
  1: ['gauss', 'evens'],
  2: ['params', 'list'],
  3: ['sigma'],
  4: ['geom'],
  5: ['savings', 'count'],
}

/** First term, step and number of terms of an arithmetic sum. */
function arith(d: SeqSumData): { first: number; step: number; count: number } {
  if (d.form === 'sigma') return { first: d.d * d.from + d.a1, step: d.d, count: d.n - d.from + 1 }
  return { first: d.a1, step: d.d, count: d.n }
}

const arithSum = (first: number, step: number, count: number) =>
  (count * (2 * first + (count - 1) * step)) / 2

/** a₁ (qⁿ − 1)/(q − 1). */
const geomSum = (a1: number, q: Rational, count: number): Rational =>
  R.div(R.mul(rat(a1), R.sub(R.pow(q, count), rat(1))), R.sub(q, rat(1)))

/** The same in floating point, for interest over many years. */
const geomSumF = (a1: number, q: Rational, count: number) => {
  const qf = R.toNumber(q)
  return (a1 * (qf ** count - 1)) / (qf - 1)
}

function answerValue(d: SeqSumData): Rational {
  switch (d.form) {
    case 'geom':
      return geomSum(d.a1, d.q, d.n)
    case 'savings':
      return round2(geomSumF(d.a1, d.q, d.n)) ?? rat(0)
    case 'count':
      return rat(d.n)
    default: {
      const { first, step, count } = arith(d)
      return rat(arithSum(first, step, count))
    }
  }
}

/** The sum shown in a count item. */
const countTotal = (d: SeqSumData) => arithSum(d.a1, d.d, d.n)

function fits(d: SeqSumData, level: SumLevel): string[] {
  const p: string[] = []
  if (!FORMS[level.stage].includes(d.form)) p.push(`form ${d.form} not in the level`)
  switch (d.form) {
    case 'gauss':
    case 'evens':
      if (d.n < 2 || d.n > 200) p.push('n ≤ 200')
      if (d.a1 !== d.d || d.a1 !== (d.form === 'gauss' ? 1 : 2)) p.push('1 + 2 + … or 2 + 4 + …')
      break
    case 'params':
    case 'list':
      if (d.n < 10 || d.n > 50 || d.d === 0) p.push('n ≤ 50, d ≠ 0')
      break
    case 'sigma':
      if (d.from < 1 || d.n - d.from < 5 || d.n > 40 || d.d === 0) p.push('Σ from 1…10 to ≤ 40')
      break
    case 'geom': {
      const ok = [rat(2), rat(3), rat(1, 2), rat(-2)].some((q) => R.eq(q, d.q))
      if (!ok || d.n > 12) p.push('q in {2, 3, 1/2, −2}, n ≤ 12')
      if (!R.isInteger(R.mul(rat(d.a1), R.pow(d.q, d.n - 1)))) p.push('whole terms')
      break
    }
    case 'savings':
      if (round2(geomSumF(d.a1, d.q, d.n)) === undefined) p.push('not too close to a half cent')
      break
    case 'count':
      if (d.a1 < 1 || d.d < 1 || d.n < 8 || d.n > 30) p.push('positive terms, n in 8…30')
      break
  }
  const v = Math.abs(R.toNumber(answerValue(d)))
  if (d.form !== 'count' && v >= 1e6) p.push('a sum below 10⁶')
  return p
}

function bugList(d: SeqSumData): BugDef[] {
  const correct = numberValue(answerValue(d))
  switch (d.form) {
    case 'geom': {
      const wrong = geomSum(d.a1, d.q, d.n - 1)
      return distinctBugs(correct, [{ tag: TAG.lastExponent, answer: numberValue(wrong) }])
    }
    case 'savings':
      return distinctBugs(correct, [
        { tag: TAG.lastExponent, answer: numberValue(round2Loose(geomSumF(d.a1, d.q, d.n - 1))) },
      ])
    case 'count':
      return []
    default: {
      const { first, step, count } = arith(d)
      const last = first + (count - 1) * step
      return distinctBugs(correct, [
        { tag: TAG.noHalving, answer: numberValue(count * (first + last)) },
        d.form === 'sigma' || d.form === 'list'
          ? { tag: TAG.termCount, answer: numberValue(arithSum(first, step, count - 1)) }
          : undefined,
      ])
    }
  }
}

const terms = (first: number, step: number, count: number) =>
  Array.from({ length: count }, (_, i) => rat(first + i * step))

function shownSum(d: SeqSumData, t: Toolkit): Said {
  const { first, step, count } = arith(d)
  return plusList(t, terms(first, step, 3), rat(first + (count - 1) * step), rat(first + 3 * step))
}

function geomShown(d: SeqSumData, t: Toolkit): Said {
  const shown = [0, 1, 2].map((i) => R.mul(rat(d.a1), R.pow(d.q, i)))
  return plusList(t, shown, R.mul(rat(d.a1), R.pow(d.q, d.n - 1)), R.mul(rat(d.a1), R.pow(d.q, 3)))
}

function prompt(d: SeqSumData, t: Toolkit): Said {
  switch (d.form) {
    case 'gauss':
    case 'evens':
    case 'list':
      return say(t, 'seq.sum.prompt.sum', { sum: shownSum(d, t) })
    case 'params':
      return say(t, 'seq.sum.prompt.params', {
        a1: m(t, E.eq(A(1), E.num(d.a1))),
        d: m(t, E.eq(E.v('d'), E.num(d.d))),
        s: m(t, S(d.n)),
        n: d.n,
      })
    case 'sigma':
      return say(t, 'seq.sum.prompt.sigma', { sum: sigma(t, d.from, d.n, linear(d.d, d.a1)) })
    case 'geom':
      return say(t, 'seq.sum.prompt.geom', { sum: geomShown(d, t), n: d.n })
    case 'savings':
      return say(t, 'seq.sum.prompt.savings', { r: t.money(toRappen(d.a1)), p: d.p, n: d.n })
    case 'count':
      return say(t, 'seq.sum.prompt.count', {
        sum: plusList(t, terms(d.a1, d.d, 3)),
        total: countTotal(d),
      })
  }
}

function arithSteps(d: SeqSumData, t: Toolkit): Step[] {
  const { first, step, count } = arith(d)
  const last = first + (count - 1) * step
  const steps: Step[] = []
  if (d.form === 'list' || d.form === 'evens')
    steps.push(
      say(t, 'seq.sum.step.count-list', {
        eq: m(
          t,
          E.eq(
            n,
            E.add(E.divide(E.group(E.add(E.num(last), E.neg(fx(first)))), fx(step)), E.num(1)),
          ),
        ),
        n: count,
      }),
    )
  if (d.form === 'sigma')
    steps.push(
      say(t, 'seq.sum.step.count-sigma', {
        from: d.from,
        to: d.n,
        eq: m(t, E.add(E.num(d.n), E.num(-d.from), E.num(1))),
        n: count,
      }),
    )
  if (d.form === 'sigma' || d.form === 'params')
    steps.push(
      say(t, 'seq.sum.step.first-last', {
        a1: m(t, E.eq(A(1), E.num(first))),
        an: m(t, E.eq(A(count), E.num(last))),
      }),
    )
  steps.push(
    say(t, 'seq.sum.step.pairs', { pair: first + last, n: count }),
    say(t, 'seq.sum.step.arith', {
      eq: m(
        t,
        E.eq(
          S(count),
          E.divide(E.mul(E.num(count), E.group(E.add(E.num(first), fx(last)))), E.num(2)),
        ),
      ),
      v: arithSum(first, step, count),
    }),
  )
  return steps
}

function explain(d: SeqSumData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'geom':
      return [
        say(t, 'seq.sum.step.geom-read', {
          a1: m(t, E.eq(A(1), E.num(d.a1))),
          q: m(t, E.eq(E.v('q'), nx(d.q))),
          n: d.n,
        }),
        say(t, 'seq.sum.step.geom', {
          eq: m(
            t,
            E.eq(
              S(d.n),
              E.mul(
                fx(d.a1),
                E.frac(E.add(E.pow(fx(d.q), d.n), E.num(-1)), E.add(nx(d.q), E.num(-1))),
              ),
            ),
          ),
          v: m(t, nx(answerValue(d))),
        }),
      ]
    case 'savings':
      return [
        say(t, 'seq.sum.step.savings-terms', {
          sum: m(
            t,
            E.add(
              E.num(d.a1),
              E.mul(E.num(d.a1), nx(d.q)),
              E.mul(E.num(d.a1), E.pow(nx(d.q), 2)),
              E.v('\\ldots'),
              E.mul(E.num(d.a1), E.pow(nx(d.q), d.n - 1)),
            ),
          ),
          k: d.n - 1,
        }),
        say(t, 'seq.sum.step.geom', {
          eq: m(
            t,
            E.eq(
              S(d.n),
              E.mul(
                E.num(d.a1),
                E.frac(E.add(E.pow(nx(d.q), d.n), E.num(-1)), E.add(nx(d.q), E.num(-1))),
              ),
            ),
          ),
          v: m(t, nx(answerValue(d))),
        }),
      ]
    case 'count': {
      const an = E.add(E.num(d.a1), E.mul(E.group(E.add(n, E.num(-1))), E.num(d.d)))
      return [
        say(t, 'seq.sum.step.count-an', { eq: m(t, E.eq(A('n'), an)) }),
        say(t, 'seq.sum.step.count-eq', {
          eq: m(
            t,
            E.eq(
              E.divide(
                E.mul(
                  n,
                  E.group(
                    E.add(
                      E.num(d.a1),
                      E.num(d.a1),
                      E.mul(E.group(E.add(n, E.num(-1))), E.num(d.d)),
                    ),
                  ),
                ),
                E.num(2),
              ),
              E.num(countTotal(d)),
            ),
          ),
        }),
        say(t, 'seq.sum.step.count-n', { n: d.n }),
        say(t, 'seq.sum.step.count-check', {
          eq: m(t, E.eq(S(d.n), E.num(countTotal(d)))),
        }),
      ]
    }
    default:
      return arithSteps(d, t)
  }
}

function hints(d: SeqSumData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'geom':
      return [
        say(t, 'seq.sum.hint.geom-read'),
        say(t, 'seq.sum.hint.geom', {
          eq: m(
            t,
            E.eq(
              S('n'),
              E.mul(A(1), E.frac(E.add(E.pow(E.v('q'), n), E.num(-1)), E.add(E.v('q'), E.num(-1)))),
            ),
          ),
          n: d.n,
        }),
      ]
    case 'savings':
      return [
        say(t, 'seq.sum.hint.savings', { n: d.n }),
        say(t, 'seq.sum.hint.savings-q', { q: m(t, nx(d.q)) }),
      ]
    case 'count':
      return [say(t, 'seq.sum.hint.count-formula'), say(t, 'seq.sum.hint.count-try')]
    default: {
      const { first, step, count } = arith(d)
      const last = first + (count - 1) * step
      return [
        d.form === 'sigma'
          ? say(t, 'seq.sum.hint.sigma', {
              from: d.from,
              to: d.n,
              first,
              second: first + step,
              last,
            })
          : say(t, 'seq.sum.hint.count', { n: count }),
        say(t, 'seq.sum.hint.gauss', { n: count, pair: first + last }),
      ]
    }
  }
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], SeqSumData>> = {
  1: { a1: 1, d: 1, q: { n: 1, d: 1 }, n: 98, from: 1, p: 0, form: 'gauss' },
  2: { a1: -15, d: -9, q: { n: 1, d: 1 }, n: 14, from: 1, p: 0, form: 'list' },
  3: { a1: -4, d: -4, q: { n: 1, d: 1 }, n: 39, from: 3, p: 0, form: 'sigma' },
  4: { a1: 128, d: 1, q: { n: 1, d: 2 }, n: 7, from: 1, p: 0, form: 'geom' },
  5: { a1: 1, d: 6, q: { n: 1, d: 1 }, n: 16, from: 1, p: 0, form: 'count' },
}

export const seqSumGenerator = defineGenerator({
  id: 'seq.sum.basic',
  skill: 'seq.sum',
  levels: LEVELS,
  candidate: (level, rng): SeqSumData => candidate(level.stage, rng),
  fallback: (level) => FALLBACK[level.stage],
  attempts: 300,
  check: (d: SeqSumData, level) => fits(d, level),
  answer: (d): AnswerSpec =>
    d.form === 'savings'
      ? { kind: 'number', value: answerValue(d), tolerance: rat(1, 100) }
      : { kind: 'number', value: answerValue(d) },
  bugs: bugList,
  render(d, t): Prompt {
    if (d.form === 'savings')
      return {
        ...prompt(d, t),
        input: moneyInput(t),
      }
    if (d.form === 'count')
      return { ...prompt(d, t), input: { kind: 'number', before: `${t.math(n)} =` } }
    return { ...prompt(d, t), input: { kind: 'number', keypad: 'signed' } }
  },
  explain,
  hints,
  feedback(tag, d, t) {
    switch (tag) {
      case TAG.noHalving:
        return say(t, 'seq.sum.feedback.no-halving')
      case TAG.termCount: {
        const { count } = arith(d)
        return d.form === 'sigma'
          ? say(t, 'seq.sum.feedback.term-count-sigma', { from: d.from, to: d.n, n: count })
          : say(t, 'seq.sum.feedback.term-count', { n: count })
      }
      case TAG.lastExponent:
        return say(t, 'seq.sum.feedback.geom-last-exponent', { n: d.n })
      default:
        return undefined
    }
  },
})
