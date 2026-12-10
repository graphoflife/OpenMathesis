/**
 * seq.arith.basic (theory.md section 4): arithmetic sequences.
 *
 * L1 the next term of a list (or a table n ↦ a_n); L2 a_n from a₁ and d, n up to 100; L3 the explicit
 * formula a_n = dn + c from a list (expression in n); L4 d or a₁ from two terms a_k and a_m, or a₁ from
 * a recursive rule and one term; L5 the place n of a value v, and word problems (seats per row,
 * savings per month).
 */
import { E, R, rat, type AnswerSpec, type Rng } from '@openmathesis/core'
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
  type TableScene,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { A, fx, linear, list, m, n, say } from './shared.ts'

type Form =
  'next' | 'term' | 'formula' | 'diff' | 'first' | 'recursive' | 'index' | 'seats' | 'savings'

export interface SeqArithData {
  readonly form: Form
  readonly a1: number
  readonly d: number
  /** next, term, formula, index, seats, savings: the asked place (index: the answer). */
  readonly n: number
  /** diff, first, recursive: the given places k < m (recursive: only k). */
  readonly k: number
  readonly m: number
  /** next: shown as a table n ↦ a_n. */
  readonly table: boolean
}

interface ArithLevel extends LevelDef {
  readonly stage: 1 | 2 | 3 | 4 | 5
}

const LEVELS: readonly ArithLevel[] = [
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
      'd und a₁ aus zwei Gliedern',
      'd et a₁ à partir de deux termes',
      'd e a₁ da due termini',
      'd and a₁ from two terms',
      'd ed a₁ ord dus elements',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Die Stelle n, Sachaufgaben',
      'Le rang n, problèmes',
      'Il posto n, problemi',
      'The place n, word problems',
      'La posiziun n, problems pratics',
    ),
  },
]

const TAG = {
  offByOne: 'seq.arith.off-by-one',
  noStart: 'seq.arith.no-start',
  gap: 'seq.arith.gap-as-terms',
  index: 'seq.arith.index-forgot-one',
} as const

const nonZero = (rng: Rng, lo: number, hi: number) => {
  const v = rng.int(lo, hi - 1)
  return v >= 0 ? v + 1 : v
}

const at = (d: SeqArithData, k: number) => d.a1 + (k - 1) * d.d

const base = { n: 0, k: 0, m: 0, table: false }

function candidate(stage: ArithLevel['stage'], rng: Rng): SeqArithData {
  const a1 = rng.int(-20, 50)
  const d = nonZero(rng, -9, 9)
  switch (stage) {
    case 1:
      return { ...base, form: 'next', a1, d, n: 6, table: rng.chance(0.35) }
    case 2:
      return { ...base, form: 'term', a1, d, n: rng.int(10, 100) }
    case 3:
      return { ...base, form: 'formula', a1, d }
    case 4: {
      const form = rng.pick(['diff', 'diff', 'first', 'recursive'] as const)
      const k = rng.int(form === 'recursive' ? 5 : 2, 15)
      const mm = form === 'recursive' ? 0 : rng.int(k + 2, 30)
      return { ...base, form, a1, d, k, m: mm }
    }
    case 5: {
      const form = rng.pick(['index', 'index', 'seats', 'savings'] as const)
      if (form === 'seats')
        return { ...base, form, a1: rng.int(12, 30), d: rng.int(1, 4), n: rng.int(10, 40) }
      if (form === 'savings')
        return { ...base, form, a1: 5 * rng.int(4, 40), d: 5 * rng.int(2, 10), n: rng.int(6, 24) }
      return {
        ...base,
        form,
        a1: rng.int(-20, 50),
        d: rng.int(2, 9) * (rng.chance(0.8) ? 1 : -1),
        n: rng.int(20, 100),
      }
    }
  }
}

const FORMS: Record<ArithLevel['stage'], readonly Form[]> = {
  1: ['next'],
  2: ['term'],
  3: ['formula'],
  4: ['diff', 'first', 'recursive'],
  5: ['index', 'seats', 'savings'],
}

function answerValue(d: SeqArithData): number {
  switch (d.form) {
    case 'next':
    case 'term':
    case 'seats':
    case 'savings':
      return at(d, d.n)
    case 'diff':
      return d.d
    case 'first':
    case 'recursive':
    case 'formula':
      return d.a1
    case 'index':
      return d.n
  }
}

function fits(d: SeqArithData, level: ArithLevel): string[] {
  const p: string[] = []
  if (!FORMS[level.stage].includes(d.form)) p.push(`form ${d.form} not in the level`)
  if (d.d === 0 || Math.abs(d.d) > 9) p.push('d in −9…9 without 0')
  if (d.a1 < -20 || d.a1 > 200) p.push('a₁ in −20…50 (word problems to 200)')
  if (d.form === 'term' && (d.n < 10 || d.n > 100)) p.push('n in 10…100')
  if (d.form === 'index' && (d.n < 20 || d.n > 100 || d.a1 === 0)) p.push('n in 20…100, a₁ ≠ 0')
  if ((d.form === 'diff' || d.form === 'first') && !(d.k >= 1 && d.k + 2 <= d.m && d.m <= 30))
    p.push('k < m ≤ 30, at least two steps apart')
  if (d.form === 'recursive' && !(d.k >= 5 && d.k <= 15)) p.push('k in 5…15')
  if ((d.form === 'seats' || d.form === 'savings') && (d.d <= 0 || d.a1 <= 0))
    p.push('word problems grow')
  const top = Math.max(Math.abs(at(d, Math.max(d.n, d.m, d.k, 6))), Math.abs(d.a1))
  if (top >= 10000) p.push('values below 10 000')
  return p
}

function bugList(d: SeqArithData): BugDef[] {
  const correct = numberValue(answerValue(d))
  switch (d.form) {
    case 'term':
    case 'seats':
    case 'savings':
      return distinctBugs(correct, [
        { tag: TAG.offByOne, answer: numberValue(d.a1 + d.n * d.d) },
        d.a1 !== d.d ? { tag: TAG.noStart, answer: numberValue(d.n * d.d) } : undefined,
      ])
    case 'diff': {
      const gap = rat(at(d, d.m) - at(d, d.k), d.m - d.k + 1)
      return distinctBugs(correct, [
        R.decimalPlaces(gap) !== undefined ? { tag: TAG.gap, answer: numberValue(gap) } : undefined,
      ])
    }
    case 'first':
    case 'recursive':
      return distinctBugs(correct, [
        { tag: TAG.offByOne, answer: numberValue(at(d, d.k) - d.k * d.d) },
      ])
    case 'index':
      return distinctBugs(correct, [{ tag: TAG.index, answer: numberValue(d.n - 1) }])
    case 'formula':
      return distinctBugs({ kind: 'expression', value: linear(d.d, d.a1 - d.d, 'n') }, [
        { tag: TAG.offByOne, answer: { kind: 'expression', value: linear(d.d, d.a1, 'n') } },
        { tag: TAG.noStart, answer: { kind: 'expression', value: linear(d.d, 0, 'n') } },
      ])
    case 'next':
      return []
  }
}

const eqA = (k: number | string, value: number) => E.eq(A(k), E.num(value))

/** a₁ + (n − 1) · d with the numbers. */
const formulaWith = (a1: number, steps: number, d: number) =>
  E.add(E.num(a1), E.mul(E.num(steps), fx(d)))

function termSteps(t: Toolkit, d: SeqArithData): Step[] {
  return [
    say(t, 'seq.arith.step.steps', { a: m(t, A(d.n)), steps: d.n - 1 }),
    say(t, 'seq.arith.step.formula', {
      eq: m(t, E.eq(A(d.n), E.add(A(1), E.mul(E.num(d.n - 1), E.v('d'))))),
    }),
    say(t, 'seq.arith.step.result', {
      eq: m(t, E.eq(A(d.n), formulaWith(d.a1, d.n - 1, d.d))),
      v: at(d, d.n),
    }),
  ]
}

function explain(d: SeqArithData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'next':
      return [
        say(t, 'seq.arith.step.diff', {
          eq: m(t, E.eq(E.v('d'), E.add(E.num(at(d, 2)), E.neg(fx(d.a1))))),
          d: d.d,
        }),
        say(t, 'seq.arith.step.next', {
          eq: m(t, E.eq(A(6), E.add(E.num(at(d, 5)), fx(d.d)))),
          v: at(d, 6),
        }),
      ]
    case 'term':
      return termSteps(t, d)
    case 'seats':
    case 'savings':
      return [
        say(t, 'seq.arith.step.word', {
          a1: m(t, eqA(1, d.a1)),
          d: m(t, E.eq(E.v('d'), E.num(d.d))),
          a: m(t, A(d.n)),
        }),
        ...termSteps(t, d),
      ]
    case 'formula':
      return [
        say(t, 'seq.arith.step.read', {
          a1: m(t, eqA(1, d.a1)),
          d: m(t, E.eq(E.v('d'), E.num(d.d))),
        }),
        say(t, 'seq.arith.step.insert', {
          eq: m(t, E.eq(A('n'), E.add(E.num(d.a1), E.mul(E.group(E.add(n, E.num(-1))), fx(d.d))))),
        }),
        say(t, 'seq.arith.step.simplify', {
          eq: m(t, E.eq(A('n'), linear(d.d, d.a1 - d.d, 'n'))),
        }),
      ]
    case 'diff':
    case 'first': {
      const diff = at(d, d.m) - at(d, d.k)
      const steps: Step[] = [
        say(t, 'seq.arith.step.gap', { ak: m(t, A(d.k)), am: m(t, A(d.m)), steps: d.m - d.k }),
        say(t, 'seq.arith.step.gap-eq', {
          eq: m(
            t,
            E.eq(
              E.mul(E.num(d.m - d.k), E.v('d')),
              E.add(E.num(at(d, d.m)), E.neg(fx(at(d, d.k)))),
            ),
          ),
          diff,
        }),
        say(t, 'seq.arith.step.d', { eq: m(t, E.eq(E.v('d'), E.num(d.d))) }),
      ]
      if (d.form === 'first') steps.push(...firstSteps(t, d))
      return steps
    }
    case 'recursive':
      return [say(t, 'seq.arith.step.recursive', { d: d.d }), ...firstSteps(t, d)]
    case 'index':
      return [
        say(t, 'seq.arith.step.index-eq', {
          eq: m(
            t,
            E.eq(
              E.add(E.num(d.a1), E.mul(E.group(E.add(n, E.num(-1))), fx(d.d))),
              E.num(at(d, d.n)),
            ),
          ),
        }),
        say(t, 'seq.arith.step.index-solve', {
          eq1: m(t, E.eq(E.mul(E.group(E.add(n, E.num(-1))), fx(d.d)), E.num(at(d, d.n) - d.a1))),
          eq2: m(t, E.eq(E.add(n, E.num(-1)), E.num(d.n - 1))),
        }),
        say(t, 'seq.arith.step.index-n', { eq: m(t, E.eq(n, E.num(d.n))) }),
      ]
  }
}

function firstSteps(t: Toolkit, d: SeqArithData): Step[] {
  const ak = at(d, d.k)
  return [
    say(t, 'seq.arith.step.back', { a: m(t, A(d.k)), steps: d.k - 1 }),
    say(t, 'seq.arith.step.result', {
      eq: m(t, E.eq(A(1), E.add(E.num(ak), E.neg(E.mul(E.num(d.k - 1), fx(d.d)))))),
      v: d.a1,
    }),
  ]
}

function prompt(d: SeqArithData, t: Toolkit): Said {
  switch (d.form) {
    case 'next':
      return d.table
        ? say(t, 'seq.arith.prompt.table', { a: m(t, A(6)) })
        : say(t, 'seq.arith.prompt.next', {
            list: list(
              t,
              [1, 2, 3, 4, 5].map((k) => at(d, k)),
            ),
          })
    case 'term':
      return say(t, 'seq.arith.prompt.term', {
        a1: m(t, eqA(1, d.a1)),
        d: m(t, E.eq(E.v('d'), E.num(d.d))),
        a: m(t, A(d.n)),
      })
    case 'formula':
      return say(t, 'seq.arith.prompt.formula', {
        list: list(
          t,
          [1, 2, 3, 4].map((k) => at(d, k)),
        ),
        a: m(t, A('n')),
      })
    case 'diff':
      return say(t, 'seq.arith.prompt.diff', {
        ak: m(t, eqA(d.k, at(d, d.k))),
        am: m(t, eqA(d.m, at(d, d.m))),
      })
    case 'first':
      return say(t, 'seq.arith.prompt.first', {
        ak: m(t, eqA(d.k, at(d, d.k))),
        am: m(t, eqA(d.m, at(d, d.m))),
        a1: m(t, A(1)),
      })
    case 'recursive':
      return say(t, 'seq.arith.prompt.recursive', {
        rule: m(t, E.eq(A('n+1'), E.add(A('n'), E.num(d.d)))),
        ak: m(t, eqA(d.k, at(d, d.k))),
        a1: m(t, A(1)),
      })
    case 'index':
      return say(t, 'seq.arith.prompt.index', {
        a1: m(t, eqA(1, d.a1)),
        d: m(t, E.eq(E.v('d'), E.num(d.d))),
        v: at(d, d.n),
      })
    case 'seats':
      return say(t, 'seq.arith.prompt.seats', { a1: d.a1, d: d.d, n: d.n })
    case 'savings':
      return say(t, 'seq.arith.prompt.savings', { a1: d.a1, d: d.d, n: d.n })
  }
}

function hints(d: SeqArithData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'next':
      return [say(t, 'seq.arith.hint.diff'), say(t, 'seq.arith.hint.add', { d: d.d })]
    case 'term':
    case 'seats':
    case 'savings':
      return [
        say(t, 'seq.arith.hint.fence', { a: m(t, A(d.n)), steps: d.n - 1 }),
        say(t, 'seq.arith.hint.formula', {
          eq: m(t, E.eq(A(d.n), formulaWith(d.a1, d.n - 1, d.d))),
        }),
      ]
    case 'formula':
      return [
        say(t, 'seq.arith.hint.general', {
          eq: m(t, E.eq(A('n'), E.add(A(1), E.mul(E.group(E.add(n, E.num(-1))), E.v('d'))))),
        }),
        say(t, 'seq.arith.hint.read', { a1: d.a1, d: d.d }),
      ]
    case 'diff':
    case 'first':
      return [
        say(t, 'seq.arith.hint.gap', { ak: m(t, A(d.k)), am: m(t, A(d.m)), steps: d.m - d.k }),
        d.form === 'diff'
          ? say(t, 'seq.arith.hint.divide', { diff: at(d, d.m) - at(d, d.k), steps: d.m - d.k })
          : say(t, 'seq.arith.hint.back', { a: m(t, A(d.k)), steps: d.k - 1 }),
      ]
    case 'recursive':
      return [
        say(t, 'seq.arith.hint.recursive', { d: d.d }),
        say(t, 'seq.arith.hint.back', { a: m(t, A(d.k)), steps: d.k - 1 }),
      ]
    case 'index':
      return [
        say(t, 'seq.arith.hint.index', {
          eq: m(
            t,
            E.eq(
              E.add(E.num(d.a1), E.mul(E.group(E.add(n, E.num(-1))), fx(d.d))),
              E.num(at(d, d.n)),
            ),
          ),
        }),
        say(t, 'seq.arith.hint.index-steps', { diff: at(d, d.n) - d.a1, d: d.d }),
      ]
  }
}

const SCENE_COLUMNS = [1, 2, 3, 4, 5, 6]

export const seqArithGenerator = defineGenerator({
  id: 'seq.arith.basic',
  skill: 'seq.arith',
  levels: LEVELS,
  generate(level, rng): SeqArithData {
    for (let attempt = 0; attempt < 300; attempt++) {
      const d = candidate(level.stage, rng)
      if (fits(d, level).length === 0) return d
    }
    return { ...base, form: FORMS[level.stage][0]!, a1: 7, d: 4, n: 20, k: 3, m: 8 }
  },
  check: (d: SeqArithData, level) => fits(d, level),
  answer: (d): AnswerSpec =>
    d.form === 'formula'
      ? { kind: 'expression', value: linear(d.d, d.a1 - d.d, 'n') }
      : { kind: 'number', value: rat(answerValue(d)) },
  bugs: bugList,
  render(d, t): Prompt {
    if (d.form === 'formula') {
      return {
        ...prompt(d, t),
        input: { kind: 'expression', variables: ['n'], before: `${t.math(A('n'))} =` },
      }
    }
    const scene: TableScene | undefined =
      d.form === 'next' && d.table
        ? {
            type: 'table',
            firstColumnHeader: true,
            rows: [
              ['n', ...SCENE_COLUMNS],
              ['aₙ', ...SCENE_COLUMNS.map((k) => (k === 6 ? '?' : at(d, k)))],
            ],
          }
        : undefined
    const before =
      d.form === 'index'
        ? `${t.math(n)} =`
        : d.form === 'next'
          ? `${t.math(A(6))} =`
          : d.form === 'diff'
            ? `${t.math(E.v('d'))} =`
            : d.form === 'first' || d.form === 'recursive'
              ? `${t.math(A(1))} =`
              : d.form === 'term'
                ? `${t.math(A(d.n))} =`
                : undefined
    return {
      ...prompt(d, t),
      ...(scene ? { scenes: [scene] } : {}),
      input: {
        kind: 'number',
        keypad: 'signed',
        ...(before ? { before } : {}),
        ...(d.form === 'savings' ? { unit: { text: t.unit('fr').text, before: true } } : {}),
      },
    }
  },
  explain,
  hints,
  feedback(tag, d, t) {
    switch (tag) {
      case TAG.offByOne:
        return d.form === 'formula'
          ? say(t, 'seq.arith.feedback.off-by-one-formula', { a1: d.a1 })
          : d.form === 'first' || d.form === 'recursive'
            ? say(t, 'seq.arith.feedback.off-by-one-back', { a: m(t, A(d.k)), steps: d.k - 1 })
            : say(t, 'seq.arith.feedback.off-by-one', { a: m(t, A(d.n)), steps: d.n - 1, n: d.n })
      case TAG.noStart:
        return say(t, 'seq.arith.feedback.no-start', { a1: d.a1 })
      case TAG.gap:
        return say(t, 'seq.arith.feedback.gap', {
          ak: m(t, A(d.k)),
          am: m(t, A(d.m)),
          steps: d.m - d.k,
          terms: d.m - d.k + 1,
        })
      case TAG.index:
        return say(t, 'seq.arith.feedback.index', { eq: m(t, E.eq(n, E.num(d.n))), steps: d.n - 1 })
      default:
        return undefined
    }
  },
})
