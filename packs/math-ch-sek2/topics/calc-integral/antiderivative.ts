/**
 * calc.int.antiderivative (theory.md sections 3 and 7): six levels.
 * 1. Which F is an antiderivative of c·xⁿ (or c/x)? A choice among the typical mistakes.
 * 2. Powers and sums: 3x² + 2x → x³ + x².
 * 3. sin, cos, eˣ and 1/x, sometimes with a power.
 * 4. Negative and fractional powers after rewriting: 1/x², √x, 1/√x.
 * 5. A linear inner function: cos(3x), e^(2x), (2x + 1)³, 1/(2x − 1).
 * 6. A point condition fixes C: F(1) = 4.
 * Answers on levels 2–5 are antiderivative terms (any F with F' = f, with or without + C).
 */
import {
  E,
  R,
  derivative,
  type AnswerSpec,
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
import {
  FExpr,
  FX,
  aOf,
  antiParts,
  antiTerm,
  antiWith,
  ex,
  fExpr,
  fX,
  fnT,
  indefiniteM,
  innerExpr,
  nOf,
  num,
  plain,
  powT,
  q,
  result,
  rich,
  rotate,
  said,
  shownIndex,
  sum,
  termExpr,
  x,
  type Kind,
  type Term,
} from './notation.ts'

export type AntiData =
  /** Which of the options is an antiderivative of f (one term)? */
  | { readonly form: 'check'; readonly f: Term; readonly rot: number }
  /** An antiderivative of the sum of terms. */
  | { readonly form: 'find'; readonly terms: readonly Term[] }
  /** The antiderivative with F(x0) = y0. */
  | {
      readonly form: 'point'
      readonly terms: readonly Term[]
      readonly x0: number
      readonly y0: Rational
    }

type Stage = 'check' | 'powers' | 'functions' | 'rewrite' | 'inner' | 'point'

interface AntiLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly AntiLevel[] = [
  {
    b: -1.2,
    stage: 'check',
    names: localized(
      'Stammfunktion prüfen',
      'Vérifier une primitive',
      'Verificare una primitiva',
      'Checking an antiderivative',
      'Verifitgar ina funcziun primitiva',
    ),
  },
  {
    b: -0.7,
    stage: 'powers',
    names: localized(
      'Potenzen und Summen',
      'Puissances et sommes',
      'Potenze e somme',
      'Powers and sums',
      'Potenzas e summas',
    ),
  },
  {
    b: -0.2,
    stage: 'functions',
    names: localized(
      'sin, cos, eˣ und 1/x',
      'sin, cos, eˣ et 1/x',
      'sin, cos, eˣ e 1/x',
      'sin, cos, eˣ and 1/x',
      'sin, cos, eˣ e 1/x',
    ),
  },
  {
    b: 0.3,
    stage: 'rewrite',
    names: localized(
      'Wurzeln und Brüche als Potenz',
      'Racines et fractions en puissances',
      'Radici e frazioni come potenze',
      'Roots and fractions as powers',
      'Ragischs e fracziuns sco potenzas',
    ),
  },
  {
    b: 0.8,
    stage: 'inner',
    names: localized(
      'Lineare innere Funktion',
      'Fonction intérieure linéaire',
      'Funzione interna lineare',
      'Linear inner function',
      'Funcziun interna lineara',
    ),
  },
  {
    b: 1.3,
    stage: 'point',
    names: localized(
      'Stammfunktion durch einen Punkt',
      'Primitive passant par un point',
      'Primitiva per un punto',
      'Antiderivative through a point',
      'Funcziun primitiva tras in punct',
    ),
  },
]

export const ANTI_TAG = {
  deriveInstead: 'calc.int.antiderivative.derive-instead',
  noDivision: 'calc.int.antiderivative.no-division',
  divideByOld: 'calc.int.antiderivative.divide-by-old',
  sinSign: 'calc.int.antiderivative.sin-sign',
  cosSign: 'calc.int.antiderivative.cos-sign',
  constantDropped: 'calc.int.antiderivative.constant-dropped',
  innerForgotten: 'calc.int.antiderivative.inner-forgotten',
  innerMultiplied: 'calc.int.antiderivative.inner-multiplied',
  powerOfMinusOne: 'calc.int.antiderivative.power-of-minus-one',
} as const

const K = 'calc.int.antiderivative'

// Mistakes as terms ------------------------------------------------------------------------

type Mistake =
  | 'derive'
  | 'noDivision'
  | 'divideByOld'
  | 'sinSign'
  | 'cosSign'
  | 'constant'
  | 'innerForgotten'
  | 'innerMultiplied'

const isPow = (s: Term): boolean => s.k === 'pow'
const isConst = (s: Term): boolean => s.k === 'pow' && R.eq(nOf(s), R.ZERO)

/** The term as a student with this mistake integrates it (undefined: the mistake does not touch it). */
function wrongTerm(s: Term, m: Mistake): Expr | undefined {
  const { k } = antiParts(s)
  const a = aOf(s)
  const n = nOf(s)
  switch (m) {
    case 'derive':
      return undefined
    case 'noDivision':
      return isPow(s) && plain(s) && !isConst(s) ? antiWith(s, s.c) : undefined
    case 'divideByOld':
      return isPow(s) && plain(s) && !isConst(s) && !R.eq(n, R.ONE)
        ? antiWith(s, R.div(s.c, n))
        : undefined
    case 'sinSign':
      return s.k === 'sin' ? antiWith(s, R.neg(k)) : undefined
    case 'cosSign':
      return s.k === 'cos' ? antiWith(s, R.neg(k)) : undefined
    case 'constant':
      return isConst(s) ? num(s.c) : undefined
    case 'innerForgotten':
      return R.eq(R.abs(a), R.ONE) ? undefined : antiWith(s, R.mul(k, a))
    case 'innerMultiplied':
      return R.eq(R.abs(a), R.ONE) ? undefined : antiWith(s, R.mul(k, R.mul(a, a)))
  }
}

/** F with the mistake in every term it touches; undefined if it touches none. */
function wrongF(terms: readonly Term[], m: Mistake): Expr | undefined {
  if (m === 'derive') return derivative(fExpr(terms), 'x')
  const parts = terms.map((s) => wrongTerm(s, m))
  if (parts.every((p) => p === undefined)) return undefined
  return sum(parts.map((p, i) => p ?? antiTerm(terms[i]!)))
}

const TAG_OF: Readonly<Record<Mistake, string>> = {
  derive: ANTI_TAG.deriveInstead,
  noDivision: ANTI_TAG.noDivision,
  divideByOld: ANTI_TAG.divideByOld,
  sinSign: ANTI_TAG.sinSign,
  cosSign: ANTI_TAG.cosSign,
  constant: ANTI_TAG.constantDropped,
  innerForgotten: ANTI_TAG.innerForgotten,
  innerMultiplied: ANTI_TAG.innerMultiplied,
}

/** In this order: the first mistake wins when two give the same F. */
const MISTAKES: readonly Mistake[] = [
  'noDivision',
  'divideByOld',
  'constant',
  'sinSign',
  'cosSign',
  'innerForgotten',
  'innerMultiplied',
  'derive',
]

// Choice options (level 1) -----------------------------------------------------------------

/** Options of a check item before rotation: the correct F first, then the mistakes. */
function checkOptions(
  f: Term,
): { readonly tag?: string; readonly e?: Expr; readonly tex?: string }[] {
  if (f.k === 'inv') {
    const c = f.c
    const zero = `\\frac{${R.eq(c, R.ONE) ? '' : `${c.n}`}x^{0}}{0}`
    return [
      { e: antiTerm(f) },
      { tag: ANTI_TAG.powerOfMinusOne, tex: zero },
      { tag: ANTI_TAG.deriveInstead, e: derivative(termExpr(f), 'x') },
    ]
  }
  return [
    { e: antiTerm(f) },
    { tag: ANTI_TAG.deriveInstead, e: derivative(termExpr(f), 'x') },
    { tag: ANTI_TAG.noDivision, e: antiWith(f, f.c) },
    { tag: ANTI_TAG.divideByOld, e: antiWith(f, R.div(f.c, nOf(f))) },
  ]
}

// Answer and bugs --------------------------------------------------------------------------

/** F with the constant of the point condition. */
function pointF(d: Extract<AntiData, { form: 'point' }>): Expr {
  return sum([...d.terms.map(antiTerm), ...(C(d).n === 0 ? [] : [num(C(d))])])
}

/** C from F(x0) = y0. */
function C(d: Extract<AntiData, { form: 'point' }>): Rational {
  return R.sub(d.y0, Gat(d.terms, d.x0))
}

/** The antiderivative (C = 0) at a whole number. */
function Gat(terms: readonly Term[], at: number): Rational {
  let out = R.ZERO
  for (const s of terms) {
    const { k, m } = antiParts(s)
    if (s.k === 'pow') out = R.add(out, R.mul(k, R.pow(q(at), m!.n)))
    else if (s.k === 'exp' || s.k === 'sin') out = R.add(out, at === 0 ? k : R.ZERO)
  }
  return out
}

function answerOf(d: AntiData): AnswerSpec {
  switch (d.form) {
    case 'check':
      return {
        kind: 'choice',
        count: checkOptions(d.f).length,
        correct: shownIndex(0, d.rot, checkOptions(d.f).length),
      }
    case 'find':
      return { kind: 'expression', value: FExpr(d.terms), antiderivative: 'x' }
    case 'point':
      return { kind: 'expression', value: pointF(d) }
  }
}

/** The family of a find item, for hints. */
function familyOf(terms: readonly Term[]): Exclude<Stage, 'check' | 'point'> {
  if (terms.some((s) => !plain(s))) return 'inner'
  if (terms.some((s) => rewritten(s) !== undefined)) return 'rewrite'
  if (terms.some((s) => s.k !== 'pow')) return 'functions'
  return 'powers'
}

const intExp = (s: Term, lo: number, hi: number): boolean =>
  s.k === 'pow' && nOf(s).d === 1 && nOf(s).n >= lo && nOf(s).n <= hi

/** True if the terms fit the level's family (theory.md section 7). */
function fits(terms: readonly Term[], stage: Stage): boolean {
  switch (stage) {
    case 'powers':
      return terms.length >= 2 && terms.every((s) => plain(s) && intExp(s, 0, 5))
    case 'functions':
      return (
        terms.every((s) => plain(s) && (s.k !== 'pow' || intExp(s, 1, 3))) &&
        terms.some((s) => s.k !== 'pow')
      )
    case 'rewrite':
      return (
        terms.every(
          (s) =>
            plain(s) &&
            (s.k === 'inv' ||
              intExp(s, 1, 3) ||
              REWRITE_N.some((n) => s.k === 'pow' && R.eq(n, nOf(s)))),
        ) && terms.some((s) => s.k === 'inv' || rewritten(s) !== undefined)
      )
    case 'inner':
      return terms.length === 1 && !plain(terms[0]!)
    default:
      return false
  }
}

function bugsOf(d: AntiData): BugDef[] {
  switch (d.form) {
    case 'check': {
      const n = checkOptions(d.f).length
      return checkOptions(d.f).flatMap((o, j) =>
        o.tag
          ? [{ tag: o.tag, answer: { kind: 'choice' as const, index: shownIndex(j, d.rot, n) } }]
          : [],
      )
    }
    case 'find': {
      const correct = { kind: 'expression' as const, value: FExpr(d.terms) }
      return distinctBugs(
        correct,
        MISTAKES.map((m) => {
          const e = wrongF(d.terms, m)
          return e
            ? { tag: TAG_OF[m], answer: { kind: 'expression' as const, value: e } }
            : undefined
        }),
      )
    }
    case 'point':
      return []
  }
}

// Generation -------------------------------------------------------------------------------

const nz = (rng: Rng, max: number): number => rng.int(1, max) * (rng.chance(0.5) ? 1 : -1)

function powers(rng: Rng): Term[] {
  const count = rng.weighted([
    [2, 1],
    [3, 0.8],
  ] as const)
  const ns = rng
    .shuffle([0, 1, 2, 3, 4, 5])
    .slice(0, count)
    .sort((a, b) => b - a)
  return ns.map((n) => powT(nz(rng, 9), n))
}

const FN_KINDS = ['sin', 'cos', 'exp', 'inv'] as const

function functions(rng: Rng): Term[] {
  const kinds = rng.shuffle([...FN_KINDS]).slice(0, rng.chance(0.5) ? 1 : 2)
  const terms: Term[] = kinds.map((k) => fnT(k, nz(rng, 6)))
  if (rng.chance(0.4)) terms.unshift(powT(nz(rng, 6), rng.int(1, 3)))
  return terms
}

const REWRITE_N: readonly Rational[] = [q(-2), q(-3), q(1, 2), q(-1, 2)]

function rewrite(rng: Rng): Term[] {
  const main = rng.chance(0.8) ? powT(nz(rng, 6), rng.pick(REWRITE_N)) : fnT('inv', nz(rng, 6))
  if (!rng.chance(0.5)) return [main]
  const other =
    main.k === 'inv' || rng.chance(0.5)
      ? powT(nz(rng, 6), rng.int(1, 3))
      : rng.chance(0.5)
        ? fnT('inv', nz(rng, 6))
        : powT(nz(rng, 6), rng.pick(REWRITE_N.filter((n) => !R.eq(n, nOf(main)))))
  return [main, other]
}

const INNER_A: readonly Rational[] = [q(2), q(3), q(4), q(-2), q(-3), q(1, 2)]

function inner(rng: Rng): Term[] {
  const k: Kind = rng.pick(['pow', 'exp', 'sin', 'cos', 'inv'] as const)
  const a = rng.pick(k === 'sin' || k === 'cos' ? INNER_A.filter((v) => v.n > 0) : INNER_A)
  const b = k === 'sin' || k === 'cos' ? (rng.chance(0.6) ? 0 : nz(rng, 3)) : rng.int(-5, 5)
  const c = rng.weighted([
    [1, 2],
    [2, 1],
    [3, 1],
    [-1, 0.7],
    [4, 0.5],
    [6, 0.5],
  ] as const)
  const base: Term =
    k === 'pow' ? { ...powT(c, rng.int(2, 4)), a, b: q(b) } : { ...fnT(k, c), a, b: q(b) }
  return [base]
}

function point(rng: Rng): Extract<AntiData, { form: 'point' }> {
  if (rng.chance(0.3)) {
    const terms = [rng.chance(0.5) ? fnT('exp', nz(rng, 4)) : fnT('cos', nz(rng, 4))]
    return { form: 'point', terms, x0: 0, y0: q(rng.int(-9, 9)) }
  }
  // f = 3a·x² + 2b·x + c, so F = a·x³ + b·x² + c·x has whole coefficients.
  const deg2 = rng.chance(0.6)
  const terms = deg2
    ? [
        powT(3 * nz(rng, 3), 2),
        ...(rng.chance(0.5) ? [powT(2 * nz(rng, 4), 1)] : []),
        powT(nz(rng, 9), 0),
      ]
    : [powT(2 * nz(rng, 4), 1), powT(nz(rng, 9), 0)]
  const x0 = rng.pick([0, 1, 1, 2, -1])
  const Cv = nz(rng, 9)
  return { form: 'point', terms, x0, y0: R.add(Gat(terms, x0), q(Cv)) }
}

function candidate(level: AntiLevel, rng: Rng): AntiData {
  switch (level.stage) {
    case 'check': {
      if (rng.chance(0.25))
        return { form: 'check', f: fnT('inv', rng.int(1, 5)), rot: rng.int(0, 2) }
      return { form: 'check', f: powT(rng.int(1, 6), rng.int(2, 5)), rot: rng.int(0, 3) }
    }
    case 'powers':
      return { form: 'find', terms: powers(rng) }
    case 'functions':
      return { form: 'find', terms: functions(rng) }
    case 'rewrite':
      return { form: 'find', terms: rewrite(rng) }
    case 'inner':
      return { form: 'find', terms: inner(rng) }
    case 'point':
      return point(rng)
  }
}

function problems(d: AntiData, level: AntiLevel): string[] {
  const out: string[] = []
  const formOf: Readonly<Record<Stage, AntiData['form']>> = {
    check: 'check',
    powers: 'find',
    functions: 'find',
    rewrite: 'find',
    inner: 'find',
    point: 'point',
  }
  if (formOf[level.stage] !== d.form) out.push(`form ${d.form} not at this level`)
  const terms = d.form === 'check' ? [d.f] : d.terms
  for (const s of terms) {
    if (s.c.n === 0) out.push('a zero coefficient')
    if (s.k === 'pow' && R.eq(nOf(s), q(-1))) out.push('x⁻¹ is the 1/x term')
  }
  if (d.form === 'find' && !fits(d.terms, level.stage)) out.push('terms do not fit the level')
  if (d.form === 'find') {
    const keys = d.terms.map((s) => `${s.k}:${s.k === 'pow' ? `${nOf(s).n}/${nOf(s).d}` : ''}`)
    if (new Set(keys).size !== keys.length) out.push('like terms')
  }
  if (d.form === 'check') {
    const n = checkOptions(d.f).length
    if (!Number.isInteger(d.rot) || d.rot < 0 || d.rot >= n) out.push('rotation')
    if (d.f.k === 'pow' && (nOf(d.f).d !== 1 || nOf(d.f).n < 2)) out.push('exponent 2–5')
  }
  if (d.form === 'point' && Math.abs(R.toNumber(C(d))) > 9) out.push('C within −9…9')
  return out
}

const FALLBACK: Readonly<Record<Stage, AntiData>> = {
  check: { form: 'check', f: powT(1, 3), rot: 1 },
  powers: { form: 'find', terms: [powT(3, 2), powT(2, 1)] },
  functions: { form: 'find', terms: [fnT('cos', 2), fnT('exp', -3)] },
  rewrite: { form: 'find', terms: [powT(1, -2)] },
  inner: { form: 'find', terms: [{ ...fnT('cos', 1), a: q(3) }] },
  point: { form: 'point', terms: [powT(2, 1), powT(1, 0)], x0: 1, y0: q(4) },
}

// Texts ------------------------------------------------------------------------------------

const fEq = (t: Toolkit, terms: readonly Term[]): Said => said(ex(t, E.eq(fX, fExpr(terms))))

/** The rewritten form of a level-4 term: 1/x² = x⁻², √x = x^(1/2). */
function rewritten(s: Term): Expr | undefined {
  if (s.k !== 'pow' || !plain(s)) return undefined
  const n = nOf(s)
  if (n.d === 1 && n.n >= 0) return undefined
  const exp = n.d === 1 ? E.num(n.n) : E.frac(E.num(n.n), E.num(n.d))
  const body = E.pow(x, exp)
  return R.eq(s.c, R.ONE) ? body : R.eq(s.c, q(-1)) ? E.neg(body) : E.mul(num(s.c), body)
}

function render(d: AntiData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'check': {
      const options = checkOptions(d.f).map((o) =>
        o.e ? t.math(E.eq(FX, o.e)) : rich(`${t.latex(FX)} = ${o.tex!}`),
      )
      return {
        ...t.say(`${K}.prompt.check`, { f: fEq(t, [d.f]) }),
        input: { kind: 'choice', options: rotate(options, d.rot) },
      }
    }
    case 'find':
      return {
        ...t.say(`${K}.prompt.find`, { int: said(indefiniteM(t, fExpr(d.terms))) }),
        details: t.say(`${K}.details.find`),
        input: { kind: 'expression', variables: ['x'], before: `${t.math(FX)} =` },
      }
    case 'point':
      return {
        ...t.say(`${K}.prompt.point`, {
          f: fEq(t, d.terms),
          cond: said(ex(t, E.eq(E.v(`F(${t.latex(E.num(d.x0))})`), num(d.y0)))),
        }),
        input: { kind: 'expression', variables: ['x'], before: `${t.math(FX)} =` },
      }
  }
}

/** Which rule each term uses. */
function ruleKey(s: Term): string {
  if (!plain(s)) return 'inner'
  if (s.k === 'pow') return R.eq(nOf(s), R.ZERO) ? 'constant' : 'power'
  return s.k
}

function ruleSteps(terms: readonly Term[], t: Toolkit): Step[] {
  const steps: Step[] = []
  const rw = terms.map(rewritten)
  if (rw.some((e) => e !== undefined)) {
    const shown = sum(terms.map((s, i) => rw[i] ?? termExpr(s)))
    steps.push({
      ...t.say(`${K}.step.rewrite`),
      math: `${t.latex(fX)} = ${t.latex(fExpr(terms))} = ${t.latex(shown)}`,
    })
  }
  const keys = [...new Set(terms.map(ruleKey))]
  for (const key of keys) {
    const mine = terms.filter((s) => ruleKey(s) === key)
    const math = mine
      .map((s) => `${indefiniteM(t, termExpr(s)).tex} = ${t.latex(antiTerm(s))} + C`)
      .join(', \\quad ')
    const s = mine[0]!
    steps.push(
      key === 'inner'
        ? { ...t.say(`${K}.step.rule.inner`, { u: E.eq(E.v('u'), innerExpr(s)), a: aOf(s) }), math }
        : { ...t.say(`${K}.step.rule.${key}`), math },
    )
  }
  return steps
}

function explain(d: AntiData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'check': {
      const F = antiTerm(d.f)
      return [
        t.say(`${K}.step.check-idea`),
        {
          ...t.say(`${K}.step.check-derive`),
          math: `\\left(${t.latex(F)}\\right)' = ${t.latex(termExpr(d.f))}`,
        },
        result(t, E.eq(FX, F)),
      ]
    }
    case 'find': {
      const F = FExpr(d.terms)
      return [
        ...ruleSteps(d.terms, t),
        {
          ...t.say(`${K}.step.check`),
          math: `F'(x) = ${t.latex(fExpr(d.terms))}`,
        },
        result(t, E.eq(FX, F)),
      ]
    }
    case 'point': {
      const G = FExpr(d.terms)
      const x0 = num(d.x0)
      const Cv = C(d)
      return [
        ...ruleSteps(d.terms, t),
        { ...t.say(`${K}.step.family`), math: `${t.latex(FX)} = ${t.latex(G)} + C` },
        {
          ...t.say(`${K}.step.insert`, { x0: d.x0 }),
          math: `F(${t.latex(x0)}) = ${t.latex(num(Gat(d.terms, d.x0)))} + C = ${t.latex(num(d.y0))} \\quad\\Rightarrow\\quad C = ${t.latex(num(Cv))}`,
        },
        result(t, E.eq(FX, pointF(d))),
      ]
    }
  }
}

function hints(d: AntiData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'check':
      return [t.say(`${K}.hint.derive`), t.say(`${K}.hint.check`)]
    case 'find': {
      return [t.say(`${K}.hint.${familyOf(d.terms)}`), t.say(`${K}.hint.derive`)]
    }
    case 'point':
      return [t.say(`${K}.hint.family`), t.say(`${K}.hint.insert`, { x0: d.x0 })]
  }
}

function feedback(tag: string, d: AntiData, t: Toolkit): Said | undefined {
  const terms = d.form === 'check' ? [d.f] : d.terms
  const inner = terms.find((s) => !plain(s))
  switch (tag) {
    case ANTI_TAG.deriveInstead:
      return t.say(`${K}.feedback.derive-instead`)
    case ANTI_TAG.noDivision:
      return t.say(`${K}.feedback.no-division`)
    case ANTI_TAG.divideByOld:
      return t.say(`${K}.feedback.divide-by-old`)
    case ANTI_TAG.sinSign:
      return t.say(`${K}.feedback.sin-sign`)
    case ANTI_TAG.cosSign:
      return t.say(`${K}.feedback.cos-sign`)
    case ANTI_TAG.constantDropped:
      return t.say(`${K}.feedback.constant-dropped`)
    case ANTI_TAG.innerForgotten:
      return inner ? t.say(`${K}.feedback.inner-forgotten`, { a: aOf(inner) }) : undefined
    case ANTI_TAG.innerMultiplied:
      return inner ? t.say(`${K}.feedback.inner-multiplied`, { a: aOf(inner) }) : undefined
    case ANTI_TAG.powerOfMinusOne:
      return t.say(`${K}.feedback.power-of-minus-one`)
    default:
      return undefined
  }
}

export const calcIntAntiderivativeGenerator = defineGenerator({
  id: 'calc.int.antiderivative.basic',
  skill: 'calc.int.antiderivative',
  levels: LEVELS,
  generate(level, rng): AntiData {
    for (let i = 0; i < 200; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length === 0) return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer: answerOf,
  bugs: bugsOf,
  render,
  explain,
  hints,
  feedback,
})

/** Examples for lessons and the summary. */
export const CHECK_X3: AntiData = { form: 'check', f: powT(1, 3), rot: 0 }
export const POWERS_EXAMPLE: AntiData = { form: 'find', terms: [powT(3, 2), powT(2, 1)] }
export const FUNCTIONS_EXAMPLE: AntiData = { form: 'find', terms: [fnT('cos', 2), fnT('exp', -3)] }
export const INNER_EXAMPLE: AntiData = {
  form: 'find',
  terms: [{ ...fnT('exp', 1), a: q(2), b: q(0) }],
}
export const POINT_EXAMPLE: AntiData = {
  form: 'point',
  terms: [powT(2, 1), powT(1, 0)],
  x0: 1,
  y0: q(4),
}
