/**
 * alg.log.def (theory.md sections 3 and 7): five levels.
 * 1. log_b(b^k) with k ≥ 1 (log₂ 32 = 5, log 1000 = 3).
 * 2. k ≤ 0 (log 0.01 = −2, log₃(1/9) = −2, log₇ 1 = 0).
 * 3. Translate b^k = a into log_b a = k and back (choice of four).
 * 4. Fractional results through a common base (log₉ 3 = 1/2, log₄ 8 = 3/2).
 * 5. The unknown as base or Numerus (log_x 64 = 3, log₂ x = −3).
 */
import {
  E,
  R,
  rat,
  type AnswerSpec,
  type AnswerValue,
  type Expr,
  type Rational,
  type Rng,
} from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { enterable, ipow, mathList, numExpr } from './shared.ts'

export type LogDefData =
  /** log_(c^i)(c^j) = j/i. */
  | { readonly form: 'value'; readonly c: number; readonly i: number; readonly j: number }
  /** b^k = a ⇄ log_b a = k; the options rotated by `rot`. */
  | {
      readonly form: 'translate'
      readonly b: number
      readonly k: number
      readonly dir: 'to-log' | 'to-exp'
      readonly rot: number
    }
  /** log_x(b^k) = k: x = b. */
  | { readonly form: 'unknown-base'; readonly b: number; readonly k: number }
  /** log_b x = k: x = b^k. */
  | { readonly form: 'unknown-arg'; readonly b: number; readonly k: number }

type Stage = 'positive' | 'non-positive' | 'translate' | 'fractional' | 'unknown'

interface LogDefLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly LogDefLevel[] = [
  {
    b: -1.2,
    stage: 'positive',
    names: localized(
      'Potenzen der Basis',
      'Puissances de la base',
      'Potenze della base',
      'Powers of the base',
      'Potenzas da la basa',
    ),
  },
  {
    b: -0.6,
    stage: 'non-positive',
    names: localized(
      'Hochzahl null und negativ',
      'Exposant nul et négatif',
      'Esponente zero e negativo',
      'Zero and negative exponents',
      'Exponent nulla e negativ',
    ),
  },
  {
    b: 0,
    stage: 'translate',
    names: localized(
      'Potenz und Logarithmus übersetzen',
      'Traduire puissance et logarithme',
      'Tradurre potenza e logaritmo',
      'Translating powers and logarithms',
      'Translatar potenza e logaritmus',
    ),
  },
  {
    b: 0.7,
    stage: 'fractional',
    names: localized(
      'Brüche als Ergebnis',
      'Fractions comme résultat',
      'Frazioni come risultato',
      'Fractions as results',
      'Fracziuns sco resultat',
    ),
  },
  {
    b: 1.3,
    stage: 'unknown',
    names: localized(
      'Basis oder Numerus gesucht',
      'Trouver la base ou l’argument',
      'Trovare la base o l’argomento',
      'Finding the base or the argument',
      'Tschertgar la basa u il numerus',
    ),
  },
]

const BASES = [2, 3, 5, 10] as const
/** Bases of the value levels 1 and 2: also 4 and 7 for a larger pool. */
const VALUE_BASES = [2, 3, 4, 5, 6, 7, 8, 10] as const
/** Bases c^i for fractional results: 4, 8, 9, 16, 25, 27. */
const POWER_BASES: readonly (readonly [number, number])[] = [
  [2, 2],
  [2, 3],
  [3, 2],
  [2, 4],
  [5, 2],
  [3, 3],
  [3, 4],
  [2, 5],
]

const TAG = {
  quotient: 'alg.log.def.quotient',
  swapped: 'alg.log.def.base-arg-swapped',
  sign: 'alg.log.def.sign-lost',
  one: 'alg.log.def.log-one',
  form: 'alg.log.def.form-swapped',
} as const

// Values --------------------------------------------------------------------------------

type ValueData = Extract<LogDefData, { form: 'value' }>
type TranslateData = Extract<LogDefData, { form: 'translate' }>

const argOf = (d: ValueData): Rational => ipow(d.c, d.j)
const resultOf = (d: ValueData): Rational => rat(d.j, d.i)

/** The answer of an unknown-arg item: b^k. */
const unknownArg = (d: { b: number; k: number }): Rational => ipow(d.b, d.k)

/** b = 10 and a power below one: written as a decimal (0.01). */
const decimal = (b: number, v: Rational): boolean => b === 10 && v.n === 1 && v.d > 1

/** A number as written in the item. */
const numOf = (v: Rational, b: number): Expr => numExpr(v, decimal(b, v))

function answerOf(d: LogDefData): AnswerSpec {
  switch (d.form) {
    case 'value':
      return d.i === 1
        ? { kind: 'number', value: resultOf(d) }
        : { kind: 'fraction', value: resultOf(d) }
    case 'translate':
      return { kind: 'choice', count: 4, correct: (4 - d.rot) % 4 }
    case 'unknown-base':
      return { kind: 'number', value: rat(d.b) }
    case 'unknown-arg': {
      const v = unknownArg(d)
      return v.d === 1 || d.b === 10
        ? { kind: 'number', value: v }
        : { kind: 'fraction', value: v, reduced: true }
    }
  }
}

function asValue(spec: AnswerSpec, value: Rational): AnswerValue {
  return spec.kind === 'fraction' ? { kind: 'fraction', value } : { kind: 'number', value }
}

// Bugs (theory.md section 6) ------------------------------------------------------------

/** The four options of a translate item before rotation: correct, form swapped, base and Numerus swapped, other. */
const OPTION_TAGS = [undefined, TAG.form, TAG.swapped, undefined] as const

function bugsOf(d: LogDefData): BugDef[] {
  const spec = answerOf(d)
  if (d.form === 'translate') {
    const out: BugDef[] = []
    OPTION_TAGS.forEach((tag, i) => {
      if (tag) out.push({ tag, answer: { kind: 'choice', index: (i + 4 - d.rot) % 4 } })
    })
    return out
  }
  const correct = asValue(spec, (spec as { value: Rational }).value)
  const bug = (tag: string, value: Rational): BugDef => ({ tag, answer: asValue(spec, value) })
  const out: BugDef[] = []
  switch (d.form) {
    case 'value': {
      const v = resultOf(d)
      const a = argOf(d)
      out.push(bug(TAG.quotient, R.div(a, ipow(d.c, d.i))))
      if (d.j !== 0 && Math.abs(d.j) !== d.i) out.push(bug(TAG.swapped, R.inv(v)))
      if (d.j < 0) out.push(bug(TAG.sign, R.neg(v)))
      if (d.j === 0) out.push(bug(TAG.one, rat(1)))
      if (d.j === d.i) out.push(bug(TAG.one, rat(0)))
      break
    }
    case 'unknown-arg':
      out.push(bug(TAG.quotient, rat(d.b * d.k)))
      if (d.k < 0) out.push(bug(TAG.sign, ipow(d.b, -d.k)))
      if (d.k > 0 && d.k ** d.b <= 1e6) out.push(bug(TAG.form, rat(d.k ** d.b)))
      break
    case 'unknown-base':
      out.push(bug(TAG.quotient, rat(d.b ** d.k, d.k)))
      break
  }
  return distinctBugs(
    correct,
    out.filter((b) => enterable(b.answer.kind, (b.answer as { value: Rational }).value)),
  )
}

// Generation ----------------------------------------------------------------------------

function problems(d: LogDefData, level: LogDefLevel): string[] {
  const out: string[] = []
  const range = (k: number, lo: number, hi: number, what: string) => {
    if (!Number.isInteger(k) || k < lo || k > hi) out.push(`${what} outside ${lo}–${hi}`)
  }
  const forms: Readonly<Record<Stage, readonly LogDefData['form'][]>> = {
    positive: ['value'],
    'non-positive': ['value'],
    translate: ['translate'],
    fractional: ['value'],
    unknown: ['unknown-base', 'unknown-arg'],
  }
  if (!forms[level.stage].includes(d.form)) out.push(`form ${d.form} not at this level`)
  switch (d.form) {
    case 'value':
      if (level.stage === 'fractional') {
        if (!POWER_BASES.some(([c, i]) => c === d.c && i === d.i)) out.push('base not in the list')
        range(d.j, 1, 6, 'exponent of the Numerus')
        if (d.j === 0 || d.j % d.i === 0) out.push('result not a fraction')
        if (d.c ** Math.abs(d.j) > 1000) out.push('Numerus above 1000')
      } else {
        if (!(VALUE_BASES as readonly number[]).includes(d.c) || d.i !== 1)
          out.push('base not in the list')
        if (level.stage === 'positive') range(d.j, 1, 6, 'exponent')
        else range(d.j, -4, 0, 'exponent')
        if (d.c === 2 && d.j === 2) out.push('log₂ 4: the quotient bug is also 2')
        if (d.c ** Math.abs(d.j) > (d.j < 0 ? 1000 : 1_000_000)) out.push('Numerus too large')
      }
      break
    case 'translate':
      if (!(BASES as readonly number[]).includes(d.b)) out.push('base not in the list')
      range(d.k, 2, 5, 'exponent')
      range(d.rot, 0, 3, 'rotation')
      if (d.k === d.b) out.push('base equals exponent')
      if (d.b ** d.k > 100_000) out.push('power too large')
      break
    case 'unknown-base':
      if (![2, 3, 4, 5, 6, 7, 10].includes(d.b)) out.push('base not in the list')
      range(d.k, 2, 4, 'exponent')
      if (d.b ** d.k > 1000) out.push('Numerus above 1000')
      break
    case 'unknown-arg':
      if (!(BASES as readonly number[]).includes(d.b)) out.push('base not in the list')
      range(d.k, -3, 5, 'exponent')
      if (d.k === 0 || d.k === 1) out.push('trivial exponent')
      if (d.b ** Math.abs(d.k) > 1000) out.push('Numerus above 1000')
      break
  }
  return out
}

function candidate(level: LogDefLevel, rng: Rng): LogDefData {
  switch (level.stage) {
    case 'positive': {
      const c = rng.pick(VALUE_BASES)
      const j = rng.weighted([
        [1, 0.4],
        [2, 1],
        [3, 1.2],
        [4, 1.2],
        [5, 1],
        [6, 0.8],
      ] as const)
      return { form: 'value', c, i: 1, j }
    }
    case 'non-positive':
      return {
        form: 'value',
        c: rng.pick(VALUE_BASES),
        i: 1,
        j: rng.weighted([
          [0, 0.5],
          [-1, 1],
          [-2, 1],
          [-3, 1],
          [-4, 1],
        ] as const),
      }
    case 'translate':
      return {
        form: 'translate',
        b: rng.pick(BASES),
        k: rng.int(2, 5),
        dir: rng.chance(0.5) ? 'to-log' : 'to-exp',
        rot: rng.int(0, 3),
      }
    case 'fractional': {
      const [c, i] = rng.pick(POWER_BASES)
      const j = rng.int(1, 6)
      return { form: 'value', c, i, j }
    }
    case 'unknown':
      return rng.chance(0.45)
        ? { form: 'unknown-base', b: rng.pick([2, 3, 4, 5, 6, 7, 10] as const), k: rng.int(2, 4) }
        : {
            form: 'unknown-arg',
            b: rng.pick(BASES),
            k: rng.weighted([
              [-3, 0.6],
              [-2, 1],
              [-1, 0.6],
              [2, 1],
              [3, 1],
              [4, 0.8],
              [5, 0.5],
            ] as const),
          }
  }
}

const FALLBACK: Readonly<Record<Stage, LogDefData>> = {
  positive: { form: 'value', c: 2, i: 1, j: 5 },
  'non-positive': { form: 'value', c: 3, i: 1, j: -2 },
  translate: { form: 'translate', b: 2, k: 5, dir: 'to-log', rot: 1 },
  fractional: { form: 'value', c: 2, i: 2, j: 3 },
  unknown: { form: 'unknown-base', b: 4, k: 3 },
}

// Texts ---------------------------------------------------------------------------------

const X = E.v('x')
const n = (v: number | Rational): Expr => numExpr(v)

/** log_B a of a value item. */
const givenValue = (d: ValueData): Expr => E.log(d.c ** d.i, numOf(argOf(d), d.c ** d.i))

/** b^k = a. */
const powerEq = (b: Expr, k: Expr, a: Expr): Expr => E.chain('=', E.pow(b, k), a)
/** log_b a = k. */
const logEq = (b: number | Expr, a: Expr, k: Expr): Expr => E.chain('=', E.log(b, a), k)

/** The four options before rotation (see OPTION_TAGS). */
function optionsOf(d: TranslateData, t: Toolkit): string[] {
  const a = d.b ** d.k
  const [b, k, am] = [n(d.b), n(d.k), n(a)]
  const list: Expr[] =
    d.dir === 'to-log'
      ? [logEq(d.b, am, k), logEq(d.k, am, b), logEq(a, b, k), logEq(d.b, k, am)]
      : [powerEq(b, k, am), powerEq(k, b, am), powerEq(am, k, b), powerEq(b, am, k)]
  return list.map((e) => t.math(e))
}

function render(d: LogDefData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'value': {
      return {
        ...t.say('alg.log.def.prompt.value', { expr: givenValue(d) }),
        input:
          d.i === 1
            ? { kind: 'number', keypad: d.j <= 0 ? 'signed' : 'digits' }
            : { kind: 'fraction' },
      }
    }
    case 'translate': {
      const a = d.b ** d.k
      const given = d.dir === 'to-log' ? powerEq(n(d.b), n(d.k), n(a)) : logEq(d.b, n(a), n(d.k))
      const options = optionsOf(d, t)
      const rotated = options.map((_, i) => options[(i + d.rot) % 4]!)
      return {
        ...t.say(d.dir === 'to-log' ? 'alg.log.def.prompt.to-log' : 'alg.log.def.prompt.to-exp', {
          eq: given,
        }),
        input: { kind: 'choice', options: rotated },
      }
    }
    case 'unknown-base':
      return {
        ...t.say('alg.log.def.prompt.unknown', { eq: logEq(X, n(d.b ** d.k), n(d.k)) }),
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'unknown-arg':
      return {
        ...t.say('alg.log.def.prompt.unknown', { eq: logEq(d.b, X, n(d.k)) }),
        input:
          answerOf(d).kind === 'fraction'
            ? { kind: 'fraction' }
            : { kind: 'number', keypad: 'decimal' },
      }
  }
}

const result = (t: Toolkit, e: Expr): Step => t.say('common.result', { result: e })

/** c¹, c², …: the powers counted up to c^j (j ≥ 1). */
const counted = (t: Toolkit, c: number, j: number): Said =>
  mathList(
    t,
    Array.from({ length: j }, (_, i) => n(c ** (i + 1))),
  )

function explainValue(d: ValueData, t: Toolkit): Step[] {
  const base = d.c ** d.i
  const a = argOf(d)
  const v = resultOf(d)
  const given = givenValue(d)
  const steps: Step[] = [t.say('alg.log.def.step.question', { b: base, a: numOf(a, base) })]
  if (d.i === 1) {
    if (d.j >= 1 && d.j <= 6)
      steps.push(t.say('alg.log.def.step.count', { list: counted(t, d.c, d.j), k: d.j }))
    else if (d.j === 0)
      steps.push(t.say('alg.log.def.step.zero', { eq: powerEq(n(d.c), n(0), n(1)) }))
    if (d.j < 0)
      steps.push(
        t.say('alg.log.def.step.reciprocal', {
          eq: E.chain(
            '=',
            numOf(a, base),
            E.frac(E.num(1), E.pow(E.num(d.c), -d.j)),
            E.pow(n(d.c), n(d.j)),
          ),
        }),
      )
    else if (d.j > 0)
      steps.push(t.say('alg.log.def.step.power', { eq: powerEq(n(d.c), n(d.j), n(a)) }))
  } else {
    const c = n(d.c)
    const ix = E.mul(n(d.i), X)
    steps.push(
      t.say('alg.log.def.step.common-base', {
        c: d.c,
        eq1: E.chain('=', n(base), E.pow(c, n(d.i))),
        eq2: E.chain('=', numOf(a, base), E.pow(c, n(d.j))),
      }),
    )
    steps.push(
      t.say('alg.log.def.step.solve', {
        eq: E.chain('=', E.pow(n(base), X), E.pow(c, ix)),
        lin: E.chain('=', ix, n(d.j)),
        x: E.chain('=', X, n(v)),
      }),
    )
  }
  steps.push(result(t, E.chain('=', given, n(v))))
  return steps
}

function explain(d: LogDefData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'value':
      return explainValue(d, t)
    case 'translate': {
      const a = n(d.b ** d.k)
      const [b, k] = [n(d.b), n(d.k)]
      return [
        t.say('alg.log.def.step.roles', { b: d.b, k: d.k, a: d.b ** d.k }),
        t.say('alg.log.def.step.translate', { eq1: powerEq(b, k, a), eq2: logEq(d.b, a, k) }),
      ]
    }
    case 'unknown-base': {
      const a = n(d.b ** d.k)
      return [
        t.say('alg.log.def.step.means', { eq1: logEq(X, a, n(d.k)), eq2: powerEq(X, n(d.k), a) }),
        t.say('alg.log.def.step.find-base', {
          k: d.k,
          a: d.b ** d.k,
          eq: powerEq(n(d.b), n(d.k), a),
        }),
        result(t, E.chain('=', X, n(d.b))),
      ]
    }
    case 'unknown-arg': {
      const v = unknownArg(d)
      const steps: Step[] = [
        t.say('alg.log.def.step.means', {
          eq1: logEq(d.b, X, n(d.k)),
          eq2: powerEq(n(d.b), n(d.k), X),
        }),
      ]
      if (d.k < 0)
        steps.push(
          t.say('alg.log.def.step.then', {
            eq: E.chain(
              '=',
              E.pow(n(d.b), n(d.k)),
              E.frac(E.num(1), E.pow(E.num(d.b), -d.k)),
              numOf(v, d.b),
            ),
          }),
        )
      else
        steps.push(t.say('alg.log.def.step.then', { eq: powerEq(n(d.b), n(d.k), numOf(v, d.b)) }))
      steps.push(result(t, E.chain('=', X, numOf(v, d.b))))
      return steps
    }
  }
}

function hints(d: LogDefData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'value': {
      const base = d.c ** d.i
      const first = t.say('alg.log.def.hint.question', { b: base, a: numOf(argOf(d), base) })
      if (d.i > 1) return [first, t.say('alg.log.def.hint.common-base', { c: d.c })]
      if (d.j === 0) return [first, t.say('alg.log.def.hint.zero')]
      if (d.j < 0) return [first, t.say('alg.log.def.hint.negative')]
      return [first, t.say('alg.log.def.hint.count', { b: base })]
    }
    case 'translate':
      return [t.say('alg.log.def.hint.roles'), t.say('alg.log.def.hint.exponent')]
    case 'unknown-base':
    case 'unknown-arg':
      return [t.say('alg.log.def.hint.means'), t.say('alg.log.def.hint.exponent')]
  }
}

function feedback(tag: string, d: LogDefData, t: Toolkit): Said | undefined {
  switch (tag) {
    case TAG.quotient:
      if (d.form === 'value')
        return t.say('alg.log.def.feedback.quotient', {
          expr: givenValue(d),
          b: d.c ** d.i,
          a: numOf(argOf(d), d.c ** d.i),
        })
      if (d.form === 'unknown-arg' || d.form === 'unknown-base')
        return t.say('alg.log.def.feedback.quotient-unknown')
      return undefined
    case TAG.swapped:
      if (d.form === 'value')
        return t.say('alg.log.def.feedback.base-arg-swapped', {
          b: d.c ** d.i,
          a: numOf(argOf(d), d.c ** d.i),
        })
      if (d.form === 'translate') return t.say('alg.log.def.feedback.base-arg-swapped-choice')
      return undefined
    case TAG.sign:
      if (d.form === 'value')
        return t.say('alg.log.def.feedback.sign-lost', {
          eq: powerEq(n(d.c), n(-d.j), n(ipow(d.c, -d.j))),
          a: numOf(argOf(d), d.c),
        })
      if (d.form === 'unknown-arg') return t.say('alg.log.def.feedback.sign-lost-unknown')
      return undefined
    case TAG.one:
      if (d.form !== 'value') return undefined
      return d.j === 0
        ? t.say('alg.log.def.feedback.log-one', { eq: powerEq(n(d.c), n(0), n(1)) })
        : t.say('alg.log.def.feedback.log-base', { eq: powerEq(n(d.c), n(1), n(d.c)) })
    case TAG.form:
      return t.say('alg.log.def.feedback.form-swapped')
    default:
      return undefined
  }
}

export const algLogDefGenerator = defineGenerator({
  id: 'alg.log.def.basic',
  skill: 'alg.log.def',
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

/** Classic examples for lessons and the summary. */
export const LOG2_32: LogDefData = { form: 'value', c: 2, i: 1, j: 5 }
export const LOG4_8: LogDefData = { form: 'value', c: 2, i: 2, j: 3 }
export const LOG3_NINTH: LogDefData = { form: 'value', c: 3, i: 1, j: -2 }
