/**
 * seq.geom.basic (theory.md section 4): geometric sequences.
 *
 * L1 the next term of a list, q in {2, 3, 5, 10, −2, 1/2}; L2 a_n from a₁ and q, n ≤ 10; L3 the
 * explicit formula a_n = a₁ · q^(n − 1) from a list (expression in n; q positive, see theory.md
 * section 10); L4 q from a_k and a_m (gap 2 or 3, "q > 0" for an even gap), or "arithmetic, geometric
 * or neither?"; L5 growth by p % (rounded to 2 decimals), and the first term above a bound
 * (logarithms).
 */
import { E, R, rat, type AnswerSpec, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { A, fx, geomTerm, gt, list, m, n, nx, round2, round2Loose, say } from './shared.ts'

type Form = 'next' | 'term' | 'formula' | 'ratio' | 'classify' | 'percent' | 'index'
export type SeqKind = 'arith' | 'geom' | 'neither'

export interface SeqGeomData {
  readonly form: Form
  readonly a1: number
  readonly q: Rational
  /** term, formula, percent: the asked place; index: the answer. */
  readonly n: number
  /** ratio: the given places k < m. */
  readonly k: number
  readonly m: number
  /** classify: the shown terms and what they are. */
  readonly terms: readonly number[]
  readonly kind: SeqKind
  /** percent: the growth in percent; index: the bound. */
  readonly p: number
}

interface GeomLevel extends LevelDef {
  readonly stage: 1 | 2 | 3 | 4 | 5
}

const LEVELS: readonly GeomLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Das nächste Glied',
      'Le terme suivant',
      'Il termine seguente',
      'The next term',
      'Il proxim element',
    ),
  },
  {
    b: -0.6,
    stage: 2,
    names: localized(
      'Ein Glied weit vorne',
      'Un terme loin devant',
      'Un termine molto più avanti',
      'A term far ahead',
      'In element lunsch davant',
    ),
  },
  {
    b: 0.1,
    stage: 3,
    names: localized(
      'Die explizite Formel',
      'La formule explicite',
      'La formula esplicita',
      'The explicit formula',
      'La furmla explicita',
    ),
  },
  {
    b: 0.7,
    stage: 4,
    names: localized(
      'q bestimmen, Folgen erkennen',
      'Trouver q, reconnaître les suites',
      'Trovare q, riconoscere le successioni',
      'Finding q, telling sequences apart',
      'Determinar q, renconuscher successiuns',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Prozente und Logarithmen',
      'Pourcentages et logarithmes',
      'Percentuali e logaritmi',
      'Percent and logarithms',
      'Procents e logaritmus',
    ),
  },
]

const TAG = {
  offByOne: 'seq.geom.off-by-one',
  factor: 'seq.geom.exponent-as-factor',
  divided: 'seq.geom.ratio-divided',
} as const

const KINDS: readonly SeqKind[] = ['arith', 'geom', 'neither']

const at = (a1: number, q: Rational, k: number): Rational => R.mul(rat(a1), R.pow(q, k - 1))
/** a_k in floating point (growth over many steps overflows exact rationals). */
const atN = (a1: number, q: Rational, k: number) => a1 * R.toNumber(q) ** (k - 1)

const base = { n: 0, k: 0, m: 0, terms: [] as readonly number[], kind: 'geom' as SeqKind, p: 0 }

const sign = (rng: Rng) => (rng.chance(0.75) ? 1 : -1)

function classifyTerms(kind: SeqKind, rng: Rng): number[] {
  switch (kind) {
    case 'arith': {
      const a1 = rng.int(-10, 30)
      const d = rng.pick([-9, -7, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9])
      return [0, 1, 2, 3, 4].map((i) => a1 + i * d)
    }
    case 'geom': {
      const q = rng.pick([2, 3, -2, -3])
      const a1 = rng.int(1, 9) * sign(rng)
      return [0, 1, 2, 3, 4].map((i) => a1 * q ** i)
    }
    case 'neither': {
      if (rng.chance(0.5)) {
        const s = rng.int(1, 8)
        return [0, 1, 2, 3, 4].map((i) => (s + i) ** 2)
      }
      const start = rng.int(1, 20)
      const c = rng.int(1, 5)
      const terms = [start]
      for (let i = 0; i < 4; i++) terms.push(terms[i]! + c + i)
      return terms
    }
  }
}

function candidate(stage: GeomLevel['stage'], rng: Rng): SeqGeomData {
  switch (stage) {
    case 1: {
      const q = rng.pick([rat(2), rat(3), rat(5), rat(10), rat(-2), rat(1, 2)])
      const a1 = q.d === 2 ? 16 * rng.int(1, 9) : rng.int(1, 9) * sign(rng)
      return { ...base, form: 'next', a1, q, n: 5 }
    }
    case 2: {
      const q = rng.pick([rat(2), rat(3), rat(-2), rat(-3), rat(1, 2)])
      const nn = rng.int(5, 10)
      const a1 = q.d === 2 ? rng.int(1, 5) * 2 ** (nn - 1) : rng.int(1, 9) * sign(rng)
      return { ...base, form: 'term', a1, q, n: nn }
    }
    case 3: {
      const q = rng.pick([rat(2), rat(3), rat(5), rat(1, 2)])
      const a1 = q.d === 2 ? 8 * rng.int(1, 6) : rng.int(1, 9) * sign(rng)
      return { ...base, form: 'formula', a1, q }
    }
    case 4: {
      if (rng.chance(0.4)) {
        const kind = rng.pick(KINDS)
        return {
          ...base,
          form: 'classify',
          a1: 0,
          q: rat(1),
          terms: classifyTerms(kind, rng),
          kind,
        }
      }
      const gap = rng.pick([2, 3])
      const q = rat(gap === 2 ? rng.pick([2, 3, 4, 5]) : rng.pick([2, 3, 4, -2, -3]))
      const k = rng.int(1, 4)
      return { ...base, form: 'ratio', a1: rng.int(1, 9) * sign(rng), q, k, m: k + gap }
    }
    case 5: {
      if (rng.chance(0.5)) {
        const p = rng.int(1, 8)
        return {
          ...base,
          form: 'percent',
          a1: rng.pick([500, 1000, 2000, 2500, 4000, 5000]),
          q: rat(100 + p, 100),
          n: rng.int(6, 15),
          p,
        }
      }
      const q = rng.pick([rat(21, 20), rat(11, 10), rat(6, 5), rat(3, 2), rat(2), rat(3)])
      const a1 = rng.pick([100, 200, 500, 1000])
      const bound = a1 * rng.pick([5, 10, 20, 50, 100, 1000])
      return { ...base, form: 'index', a1, q, n: firstAbove(a1, q, bound), p: bound }
    }
  }
}

/** The first place n with a₁ · q^(n − 1) > bound. */
function firstAbove(a1: number, q: Rational, bound: number): number {
  for (let k = 1; k <= 200; k++) if (atN(a1, q, k) > bound) return k
  return 201
}

const FORMS: Record<GeomLevel['stage'], readonly Form[]> = {
  1: ['next'],
  2: ['term'],
  3: ['formula'],
  4: ['ratio', 'classify'],
  5: ['percent', 'index'],
}

const isArith = (s: readonly number[]) =>
  s.every((v, i) => i < 2 || v - s[i - 1]! === s[1]! - s[0]!)
const isGeom = (s: readonly number[]) =>
  s.every((v) => v !== 0) && s.every((v, i) => i < 2 || v * s[i - 2]! === s[i - 1]! * s[i - 1]!)

const kindOf = (s: readonly number[]): SeqKind =>
  isArith(s) ? 'arith' : isGeom(s) ? 'geom' : 'neither'

function percentValue(d: SeqGeomData): Rational | undefined {
  return round2(atN(d.a1, d.q, d.n))
}

function answerValue(d: SeqGeomData): Rational {
  switch (d.form) {
    case 'next':
    case 'term':
      return at(d.a1, d.q, d.n)
    case 'ratio':
      return d.q
    case 'percent':
      return percentValue(d) ?? rat(0)
    case 'index':
      return rat(d.n)
    case 'formula':
    case 'classify':
      return rat(0)
  }
}

function fits(d: SeqGeomData, level: GeomLevel): string[] {
  const p: string[] = []
  if (!FORMS[level.stage].includes(d.form)) p.push(`form ${d.form} not in the level`)
  const qs = (list: readonly Rational[]) => list.some((r) => R.eq(r, d.q))
  switch (d.form) {
    case 'next':
      if (!qs([rat(2), rat(3), rat(5), rat(10), rat(-2), rat(1, 2)])) p.push('q in the L1 list')
      if (!R.isInteger(at(d.a1, d.q, 5))) p.push('whole terms')
      break
    case 'term':
      if (d.n < 5 || d.n > 10) p.push('n in 5…10')
      if (!R.isInteger(at(d.a1, d.q, d.n))) p.push('a whole result')
      break
    case 'formula':
      if (R.sign(d.q) <= 0 || R.eq(d.q, rat(1))) p.push('q positive, not 1 (numeric check)')
      if (!R.isInteger(at(d.a1, d.q, 4))) p.push('whole terms')
      break
    case 'ratio': {
      const gap = d.m - d.k
      if (gap !== 2 && gap !== 3) p.push('a gap of 2 or 3')
      if (gap === 2 && R.sign(d.q) < 0) p.push('an even gap needs q > 0')
      if (!R.isInteger(d.q) || Math.abs(R.toNumber(d.q)) < 2) p.push('a whole q, |q| ≥ 2')
      break
    }
    case 'classify':
      if (d.terms.length !== 5 || kindOf(d.terms) !== d.kind) p.push('the terms fit the kind')
      break
    case 'percent':
      if (d.p < 1 || d.p > 8 || !R.eq(d.q, rat(100 + d.p, 100))) p.push('growth 1–8 %')
      if (percentValue(d) === undefined) p.push('not too close to a half cent')
      break
    case 'index': {
      if (d.n < 5 || d.n > 40) p.push('n in 5…40')
      const above = atN(d.a1, d.q, d.n)
      const below = atN(d.a1, d.q, d.n - 1)
      if (!(below <= d.p && above > d.p)) p.push('n is the first place above the bound')
      if (above / d.p < 1.01 || d.p / below < 1.01) p.push('the bound not too close to a term')
      break
    }
  }
  if (d.form !== 'classify' && Math.abs(atN(d.a1, d.q, Math.max(d.n, d.m, 5))) >= 1e6)
    p.push('terms below 10⁶')
  return p
}

function bugList(d: SeqGeomData): BugDef[] {
  switch (d.form) {
    case 'term': {
      const factor = R.mul(R.mul(rat(d.a1), d.q), rat(d.n - 1))
      return distinctBugs(numberValue(answerValue(d)), [
        { tag: TAG.offByOne, answer: numberValue(at(d.a1, d.q, d.n + 1)) },
        { tag: TAG.factor, answer: numberValue(factor) },
      ])
    }
    case 'formula':
      return distinctBugs({ kind: 'expression', value: geomTerm(d.a1, d.q) }, [
        { tag: TAG.offByOne, answer: { kind: 'expression', value: geomTerm(d.a1, d.q, 0) } },
      ])
    case 'ratio': {
      const ratio = R.pow(d.q, d.m - d.k)
      const divided = R.div(ratio, rat(d.m - d.k))
      return distinctBugs(numberValue(d.q), [
        R.decimalPlaces(divided) !== undefined
          ? { tag: TAG.divided, answer: numberValue(divided) }
          : undefined,
      ])
    }
    case 'percent': {
      const factor = round2Loose(d.a1 * R.toNumber(d.q) * (d.n - 1))
      return distinctBugs(numberValue(answerValue(d)), [
        { tag: TAG.offByOne, answer: numberValue(round2Loose(atN(d.a1, d.q, d.n + 1))) },
        { tag: TAG.factor, answer: numberValue(factor) },
      ])
    }
    case 'index':
      return distinctBugs(numberValue(d.n), [{ tag: TAG.offByOne, answer: numberValue(d.n - 1) }])
    case 'next':
    case 'classify':
      return []
  }
}

const eqA = (k: number | string, v: Rational | number) => E.eq(A(k), nx(v))
const qEq = (q: Rational) => E.eq(E.v('q'), nx(q))
const qPow = (q: Rational, e: number) => E.pow(fx(q), e)
const asRat = (v: number) => rat(v)

/** Rounded to 2 decimals for a step (logarithms). */
const approx = (v: number) => rat(Math.round(v * 100), 100)

function explain(d: SeqGeomData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'next':
      return [
        say(t, 'seq.geom.step.ratio', {
          eq: m(t, E.eq(E.v('q'), E.divide(nx(at(d.a1, d.q, 2)), fx(d.a1)))),
          q: m(t, nx(d.q)),
        }),
        say(t, 'seq.geom.step.next', {
          eq: m(t, E.eq(A(5), E.mul(nx(at(d.a1, d.q, 4)), fx(d.q)))),
          v: m(t, nx(at(d.a1, d.q, 5))),
        }),
      ]
    case 'term':
      return [
        say(t, 'seq.geom.step.steps', { a: m(t, A(d.n)), steps: d.n - 1 }),
        say(t, 'seq.geom.step.formula', {
          eq: m(t, E.eq(A(d.n), E.mul(nx(d.a1), qPow(d.q, d.n - 1)))),
        }),
        say(t, 'seq.geom.step.result', {
          eq: m(t, E.eq(A(d.n), E.mul(nx(d.a1), fx(R.pow(d.q, d.n - 1))))),
          v: m(t, nx(answerValue(d))),
        }),
      ]
    case 'formula':
      return [
        say(t, 'seq.geom.step.read', {
          a1: m(t, eqA(1, d.a1)),
          q: m(t, qEq(d.q)),
        }),
        say(t, 'seq.geom.step.insert', { eq: m(t, E.eq(A('n'), geomTerm(d.a1, d.q))) }),
      ]
    case 'ratio': {
      const gap = d.m - d.k
      const ratio = R.pow(d.q, gap)
      const steps: Step[] = [
        say(t, 'seq.geom.step.gap', { ak: m(t, A(d.k)), am: m(t, A(d.m)), steps: gap }),
        say(t, 'seq.geom.step.gap-eq', {
          eq: m(
            t,
            E.eq(E.pow(E.v('q'), gap), E.divide(nx(at(d.a1, d.q, d.m)), fx(at(d.a1, d.q, d.k)))),
          ),
          r: m(t, nx(ratio)),
        }),
      ]
      steps.push(
        gap === 2
          ? say(t, 'seq.geom.step.root-even', { r: m(t, nx(ratio)), q: m(t, qEq(d.q)) })
          : say(t, 'seq.geom.step.root-odd', { r: m(t, nx(ratio)), q: m(t, qEq(d.q)) }),
      )
      return steps
    }
    case 'classify': {
      const s = d.terms
      const diffs = s.slice(1).map((v, i) => v - s[i]!)
      const steps: Step[] = [say(t, 'seq.geom.step.diffs', { list: list(t, diffs, false) })]
      if (d.kind === 'arith') {
        steps.push(say(t, 'seq.geom.step.is-arith', { d: diffs[0]! }))
        return steps
      }
      const ratios = s.slice(1).map((v, i) => R.div(asRat(v), asRat(s[i]!)))
      steps.push(
        say(t, 'seq.geom.step.ratios', {
          list: {
            text: ratios.map((r) => t.math(nx(r))).join(', '),
            spoken: ratios.map((r) => t.speak(r)).join(', '),
          },
        }),
      )
      steps.push(
        d.kind === 'geom'
          ? say(t, 'seq.geom.step.is-geom', { q: m(t, nx(ratios[0]!)) })
          : say(t, 'seq.geom.step.is-neither'),
      )
      return steps
    }
    case 'percent':
      return [
        say(t, 'seq.geom.step.percent', { p: d.p, q: m(t, qEq(d.q)) }),
        say(t, 'seq.geom.step.formula', {
          eq: m(t, E.eq(A(d.n), E.mul(nx(d.a1), qPow(d.q, d.n - 1)))),
        }),
        say(t, 'seq.geom.step.rounded', {
          a: m(t, A(d.n)),
          v: t.num(answerValue(d), { minFractionDigits: 2 }),
        }),
      ]
    case 'index': {
      const ratio = d.p / d.a1
      const log = Math.log(ratio) / Math.log(R.toNumber(d.q))
      return [
        say(t, 'seq.geom.step.index-eq', {
          ineq: gt(t, E.mul(nx(d.a1), E.pow(fx(d.q), E.add(n, E.num(-1)))), nx(d.p)),
          eq: gt(t, E.pow(fx(d.q), E.add(n, E.num(-1))), nx(ratio)),
        }),
        say(t, 'seq.geom.step.index-log', {
          ineq: gt(t, E.add(n, E.num(-1)), E.divide(E.fn('log', nx(ratio)), E.fn('log', nx(d.q)))),
          v: approx(log),
        }),
        say(t, 'seq.geom.step.index-n', { k: d.n - 1, n: d.n }),
        say(t, 'seq.geom.step.index-check', {
          below: gt(t, A(d.n - 1), nx(approx(atN(d.a1, d.q, d.n - 1))), 'approx'),
          above: gt(t, A(d.n), nx(approx(atN(d.a1, d.q, d.n))), 'approx'),
        }),
      ]
    }
  }
}

function prompt(d: SeqGeomData, t: Toolkit): Said {
  switch (d.form) {
    case 'next':
      return say(t, 'seq.geom.prompt.next', {
        list: list(
          t,
          [1, 2, 3, 4].map((k) => atN(d.a1, d.q, k)),
        ),
      })
    case 'term':
      return say(t, 'seq.geom.prompt.term', {
        a1: m(t, eqA(1, d.a1)),
        q: m(t, qEq(d.q)),
        a: m(t, A(d.n)),
      })
    case 'formula':
      return say(t, 'seq.geom.prompt.formula', {
        list: list(
          t,
          [1, 2, 3, 4].map((k) => atN(d.a1, d.q, k)),
        ),
        a: m(t, A('n')),
      })
    case 'ratio':
      return say(t, d.m - d.k === 2 ? 'seq.geom.prompt.ratio-positive' : 'seq.geom.prompt.ratio', {
        ak: m(t, eqA(d.k, at(d.a1, d.q, d.k))),
        am: m(t, eqA(d.m, at(d.a1, d.q, d.m))),
      })
    case 'classify':
      return say(t, 'seq.geom.prompt.classify', { list: list(t, d.terms) })
    case 'percent':
      return say(t, 'seq.geom.prompt.percent', {
        a1: m(t, eqA(1, d.a1)),
        p: d.p,
        a: m(t, A(d.n)),
      })
    case 'index':
      return say(t, 'seq.geom.prompt.index', {
        a1: m(t, eqA(1, d.a1)),
        q: m(t, qEq(d.q)),
        bound: d.p,
      })
  }
}

function hints(d: SeqGeomData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'next':
      return [say(t, 'seq.geom.hint.ratio'), say(t, 'seq.geom.hint.times', { q: m(t, nx(d.q)) })]
    case 'term':
    case 'percent':
      return [
        d.form === 'percent'
          ? say(t, 'seq.geom.hint.percent', { p: d.p, q: m(t, nx(d.q)) })
          : say(t, 'seq.geom.hint.fence', { a: m(t, A(d.n)), steps: d.n - 1 }),
        say(t, 'seq.geom.hint.formula', {
          eq: m(t, E.eq(A(d.n), E.mul(nx(d.a1), qPow(d.q, d.n - 1)))),
        }),
      ]
    case 'formula':
      return [
        say(t, 'seq.geom.hint.general', {
          eq: m(t, E.eq(A('n'), E.mul(A(1), E.pow(E.v('q'), E.add(n, E.num(-1)))))),
        }),
        say(t, 'seq.geom.hint.read', { a1: d.a1, q: m(t, nx(d.q)) }),
      ]
    case 'ratio':
      return [
        say(t, 'seq.geom.hint.gap', { ak: m(t, A(d.k)), am: m(t, A(d.m)), steps: d.m - d.k }),
        say(t, 'seq.geom.hint.root', {
          eq: m(t, E.eq(E.pow(E.v('q'), d.m - d.k), nx(R.pow(d.q, d.m - d.k)))),
        }),
      ]
    case 'classify':
      return [say(t, 'seq.geom.hint.classify'), say(t, 'seq.geom.hint.classify2')]
    case 'index':
      return [
        say(t, 'seq.geom.hint.index', {
          eq: m(t, E.pow(fx(d.q), E.add(n, E.num(-1)))),
          v: d.p / d.a1,
        }),
        say(t, 'seq.geom.hint.log'),
      ]
  }
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], SeqGeomData>> = {
  1: { n: 5, k: 0, m: 0, terms: [], kind: 'geom', p: 0, form: 'next', a1: -7, q: { n: 10, d: 1 } },
  2: { n: 5, k: 0, m: 0, terms: [], kind: 'geom', p: 0, form: 'term', a1: 1, q: { n: -2, d: 1 } },
  3: {
    n: 0,
    k: 0,
    m: 0,
    terms: [],
    kind: 'geom',
    p: 0,
    form: 'formula',
    a1: 24,
    q: { n: 1, d: 2 },
  },
  4: {
    n: 0,
    k: 0,
    m: 0,
    terms: [5, 2, -1, -4, -7],
    kind: 'arith',
    p: 0,
    form: 'classify',
    a1: 0,
    q: { n: 1, d: 1 },
  },
  5: {
    n: 7,
    k: 0,
    m: 0,
    terms: [],
    kind: 'geom',
    p: 3,
    form: 'percent',
    a1: 2500,
    q: { n: 103, d: 100 },
  },
}

export const seqGeomGenerator = defineGenerator({
  id: 'seq.geom.basic',
  skill: 'seq.geom',
  levels: LEVELS,
  candidate: (level, rng): SeqGeomData => candidate(level.stage, rng),
  fallback: (level) => FALLBACK[level.stage],
  attempts: 300,
  check: (d: SeqGeomData, level) => fits(d, level),
  answer: (d): AnswerSpec => {
    switch (d.form) {
      case 'formula':
        return { kind: 'expression', value: geomTerm(d.a1, d.q) }
      case 'classify':
        return { kind: 'choice', count: 3, correct: KINDS.indexOf(d.kind) }
      case 'percent':
        return { kind: 'number', value: answerValue(d), tolerance: rat(1, 100) }
      default:
        return { kind: 'number', value: answerValue(d) }
    }
  },
  bugs: bugList,
  render(d, t): Prompt {
    switch (d.form) {
      case 'formula':
        return {
          ...prompt(d, t),
          input: { kind: 'expression', variables: ['n'], before: `${t.math(A('n'))} =` },
        }
      case 'classify':
        return {
          ...prompt(d, t),
          input: { kind: 'choice', options: KINDS.map((k) => t.msg(`seq.geom.option.${k}`)) },
        }
      case 'percent':
        return {
          ...prompt(d, t),
          input: { kind: 'number', keypad: 'decimal', before: `${t.math(A(d.n))} ≈` },
        }
      default: {
        const before =
          d.form === 'index' ? t.math(n) : d.form === 'ratio' ? t.math(E.v('q')) : t.math(A(d.n))
        return {
          ...prompt(d, t),
          input: { kind: 'number', keypad: 'signed', before: `${before} =` },
        }
      }
    }
  },
  explain,
  hints,
  feedback(tag, d, t) {
    switch (tag) {
      case TAG.offByOne:
        return d.form === 'index'
          ? say(t, 'seq.geom.feedback.off-by-one-index', { n: d.n })
          : d.form === 'formula'
            ? say(t, 'seq.geom.feedback.off-by-one-formula', { a1: d.a1 })
            : say(t, 'seq.geom.feedback.off-by-one', { a: m(t, A(d.n)), steps: d.n - 1 })
      case TAG.factor:
        return say(t, 'seq.geom.feedback.exponent-as-factor', {
          eq: m(t, E.mul(nx(d.a1), qPow(d.q, d.n - 1))),
        })
      case TAG.divided:
        return say(t, 'seq.geom.feedback.ratio-divided', {
          steps: d.m - d.k,
          eq: m(t, E.eq(E.pow(E.v('q'), d.m - d.k), nx(R.pow(d.q, d.m - d.k)))),
        })
      default:
        return undefined
    }
  },
})
