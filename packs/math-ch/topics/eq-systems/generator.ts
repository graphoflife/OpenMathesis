/**
 * Systems of two linear equations (theory.md, skill eq.system, year 9): six
 * levels from checking a pair to word problems. There is no answer kind for
 * an ordered pair (decision log, phase 4): an item asks for one variable
 * ("x =" or "y =") or offers pairs to choose from. Built from the solution
 * (s | t); every explanation follows the method that suits the form
 * (section 5): substitution, equating or addition.
 */
import { E, R, rat, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  atPair,
  coef,
  det,
  eliminated,
  lineEq,
  num,
  oneVarEq,
  other,
  pairSaid,
  planOf,
  samePair,
  scaled,
  setSaid,
  stdEq,
  stdOf,
  sumOf,
  systemSaid,
  terminating,
  varExpr,
  type Line,
  type Plan,
  type Q,
  type Std,
  type Var,
} from './system.ts'
import {
  WORD_CONTEXTS,
  generateWord,
  wordAfter,
  wordAnswer,
  wordFacts,
  wordHint,
  wordPrompt,
  wordSwapped,
  wordUnknowns,
  type WordCtx,
} from './word.ts'

export type SystemForm =
  | 'check'
  | 'tables'
  | 'substitute'
  | 'equate'
  | 'add'
  | 'sub'
  | 'multiply'
  | 'both'
  | 'bracket'
  | 'moved'
  | 'word'

/** What the item asks for: one variable, the pair (choice), or whether a pair solves it. */
export type SystemAsk = Var | 'pair' | 'check'

export type Pair = readonly [Q, Q]

export interface SystemData {
  readonly form: SystemForm
  readonly one: Line
  readonly two: Line
  readonly ask: SystemAsk
  /** The pair to check (form check). */
  readonly candidate?: Pair
  /** The pairs to choose from (ask pair). */
  readonly options?: readonly Pair[]
  /** The context of a word problem. */
  readonly ctx?: WordCtx
}

type Stage = 1 | 2 | 3 | 4 | 5 | 6

interface SystemLevel extends LevelDef {
  readonly stage: Stage
}

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const SYSTEM_LEVELS: readonly SystemLevel[] = [
  {
    b: -1.1,
    stage: 1,
    names: names(
      'Ein Paar für beide Gleichungen',
      'Un couple pour les deux équations',
      'Una coppia per entrambe le equazioni',
      'One pair for both equations',
      'In pèr per omaduas equaziuns',
    ),
  },
  {
    b: -0.5,
    stage: 2,
    names: names(
      'Einsetzen und Gleichsetzen',
      'Substituer et comparer',
      'Sostituire e confrontare',
      'Substituting and equating',
      'Substituir e cumparegliar',
    ),
  },
  {
    b: 0,
    stage: 3,
    names: names(
      'Addieren oder subtrahieren',
      'Additionner ou soustraire',
      'Sommare o sottrarre',
      'Adding or subtracting',
      'Addar u subtrahar',
    ),
  },
  {
    b: 0.5,
    stage: 4,
    names: names(
      'Zuerst eine Gleichung multiplizieren',
      'D’abord multiplier une équation',
      'Prima moltiplicare un’equazione',
      'First multiply one equation',
      'L’emprim multiplitgar ina equaziun',
    ),
  },
  {
    b: 0.9,
    stage: 5,
    names: names(
      'Freie Wahl des Verfahrens',
      'Choix libre de la méthode',
      'Scelta libera del metodo',
      'Free choice of method',
      'Libra tscherna da la metoda',
    ),
  },
  {
    b: 1.2,
    stage: 6,
    names: names('Sachaufgaben', 'Problèmes', 'Problemi', 'Word problems', 'Problems'),
  },
]

export const SYSTEM_TAG = {
  subtractionSign: 'eq.system.subtraction-sign',
  bracketMissing: 'eq.system.substitution-bracket-missing',
  rightSide: 'eq.system.right-side-not-multiplied',
  pairSwapped: 'eq.system.pair-swapped',
} as const

// The mathematics ------------------------------------------------------------------

export const stds = (d: SystemData): [Std, Std] => [stdOf(d.one), stdOf(d.two)]

/** The solution (s | t). */
export function solutionOf(d: SystemData): Pair {
  const [p, q] = stds(d)
  const D = det(p, q)
  if (D === 0) return [rat(0), rat(0)]
  return [rat(p.c * q.b - q.c * p.b, D), rat(p.a * q.c - q.a * p.c, D)]
}

/** Solve with rational right sides (for bug pairs). */
function solveRational(p: Std, cp: Q, q: Std, cq: Q): Pair | undefined {
  const D = det(p, q)
  if (D === 0) return undefined
  const x = R.div(R.sub(R.mul(cp, rat(q.b)), R.mul(cq, rat(p.b))), rat(D))
  const y = R.div(R.sub(R.mul(cq, rat(p.a)), R.mul(cp, rat(q.a))), rat(D))
  return [x, y]
}

/** The elimination plan, for the forms solved by adding or subtracting. */
function planFor(d: SystemData): Plan | undefined {
  if (d.form === 'check' || d.form === 'tables') return undefined
  if (d.form === 'substitute' || d.form === 'equate' || d.form === 'bracket') return undefined
  const [p, q] = stds(d)
  return planOf(p, q)
}

/** The line solved for a variable, for substitution (the other line in standard form). */
function substitution(d: SystemData): { solved: Line & { t: 'solved' }; into: Std; from: 1 | 2 } {
  if (d.one.t === 'solved') return { solved: d.one, into: stdOf(d.two), from: 1 }
  return { solved: d.two as Line & { t: 'solved' }, into: stdOf(d.one), from: 2 }
}

// Bugs -------------------------------------------------------------------------------

function ordered(v: Var, value: Q, otherValue: Q): Pair {
  return v === 'x' ? [value, otherValue] : [otherValue, value]
}

/** The bug pairs of section 6, by tag. */
function bugPairs(d: SystemData): [string, Pair][] {
  const out: [string, Pair][] = []
  const sol = solutionOf(d)
  const plan = planFor(d)
  const [p, q] = stds(d)
  if (plan && plan.op === 'sub' && plan.k1 === 1 && plan.k2 === 1) {
    const keep = other(plan.v)
    const k2 = coef(q, keep)
    if (k2 < 0 || q.c < 0) {
      const denom = coef(p, keep) - Math.abs(k2)
      if (denom !== 0) {
        const w = rat(p.c - Math.abs(q.c), denom)
        const cv = coef(p, plan.v)
        const value = R.div(R.sub(rat(p.c), R.mul(rat(coef(p, keep)), w)), rat(cv))
        out.push([SYSTEM_TAG.subtractionSign, ordered(keep, w, value)])
      }
    }
  }
  if (d.form === 'substitute' || d.form === 'bracket') {
    const { solved, into } = substitution(d)
    const v = solved.v
    const o = other(v)
    const bv = coef(into, v)
    const ao = coef(into, o)
    const denom = ao + bv * solved.m
    if (bv !== 1 && solved.q !== 0 && denom !== 0) {
      const ov = rat(into.c - solved.q, denom)
      const vv = R.add(R.mul(rat(solved.m), ov), rat(solved.q))
      out.push([SYSTEM_TAG.bracketMissing, ordered(o, ov, vv)])
    }
  }
  if (plan) {
    const which = Math.abs(plan.k1) !== 1 ? 1 : Math.abs(plan.k2) !== 1 ? 2 : 0
    if (which !== 0) {
      const k = which === 1 ? plan.k1 : plan.k2
      const wrong =
        which === 1
          ? solveRational(p, rat(p.c, k), q, rat(q.c))
          : solveRational(p, rat(p.c), q, rat(q.c, k))
      if (wrong) out.push([SYSTEM_TAG.rightSide, wrong])
    }
  }
  if (!R.eq(sol[0], sol[1])) out.push([SYSTEM_TAG.pairSwapped, [sol[1], sol[0]]])
  return out.filter(([, pair]) => terminating(pair[0]) && terminating(pair[1]))
}

// Generating -------------------------------------------------------------------------

const sign = (rng: Rng) => (rng.chance(0.5) ? -1 : 1)
const nz = (rng: Rng, lo: number, hi: number) => rng.int(lo, hi) * sign(rng)

/** A standard-form line through (s | t). */
const through = (a: number, b: number, s: number, t: number): Line => ({
  t: 'std',
  a,
  b,
  c: a * s + b * t,
})

/** Two different natural values. */
function naturalPair(rng: Rng, max = 12): [number, number] {
  const s = rng.int(1, max)
  let t = rng.int(1, max)
  if (t === s) t = s === max ? s - 1 : s + 1
  return [s, t]
}

/** Values for levels 4–5: about one item in four has a negative value or 0. */
function signedPair(rng: Rng): [number, number] {
  if (rng.chance(0.65)) return naturalPair(rng, 10)
  const s = rng.int(-10, 10)
  let t = rng.int(-10, 10)
  if (t === s) t = s === 10 ? 9 : s + 1
  return [s, t]
}

const swapLines = (rng: Rng, one: Line, two: Line): [Line, Line] =>
  rng.chance(0.5) ? [one, two] : [two, one]

/** A natural pair on the line other than (s | t), if there is one. */
function otherPointOn(rng: Rng, l: Std, s: number, t: number): Pair | undefined {
  const xs = rng.shuffle([...Array.from({ length: 13 }, (_, i) => i)])
  for (const u of xs) {
    if (u === s) continue
    const rest = l.c - l.a * u
    if (rest % l.b !== 0) continue
    const w = rest / l.b
    if (w >= 0 && w <= 15 && w !== t) return [rat(u), rat(w)]
  }
  return undefined
}

function stage1(rng: Rng): Omit<SystemData, 'ask'> {
  const [s, t] = naturalPair(rng)
  const one = through(rng.int(1, 3), rng.int(1, 3), s, t)
  const b2 = rng.pick([-1, 1, 1, 2, 3] as const)
  const two = through(rng.int(1, 3), b2, s, t)
  const p = stdOf(one)
  const q = stdOf(two)
  const sol: Pair = [rat(s), rat(t)]
  const onI = otherPointOn(rng, p, s, t)
  const onII = otherPointOn(rng, q, s, t)
  const swapped: Pair = [rat(t), rat(s)]
  if (rng.chance(0.5)) {
    const options = [sol, swapped, onI, onII].filter((o): o is Pair => o !== undefined)
    return { form: 'tables', one, two, options: rng.shuffle(options) }
  }
  const neither: Pair = [rat(s + 1), rat(t + 1)]
  const candidate =
    rng.weighted([
      [sol, 0.3],
      [swapped, 0.15],
      [onI ?? sol, 0.2],
      [onII ?? sol, 0.2],
      [neither, 0.15],
    ] as const) ?? sol
  return { form: 'check', one, two, candidate }
}

function stage2(rng: Rng): Omit<SystemData, 'ask'> {
  const [s, t] = naturalPair(rng)
  if (rng.chance(0.35)) {
    // Both solved for y: y = m1·x + q1 and y = m2·x + q2.
    const m1 = nz(rng, 1, 3)
    let m2 = nz(rng, 1, 3)
    if (m2 === m1) m2 = -m1
    const one: Line = { t: 'solved', v: 'y', m: m1, q: t - m1 * s }
    const two: Line = { t: 'solved', v: 'y', m: m2, q: t - m2 * s }
    return { form: 'equate', one, two }
  }
  const v: Var = rng.chance(0.75) ? 'y' : 'x'
  const m = rng.weighted([
    [1, 0.4],
    [2, 0.35],
    [3, 0.25],
  ] as const)
  const vv = v === 'y' ? t : s
  const ov = v === 'y' ? s : t
  const solved: Line = { t: 'solved', v, m, q: vv - m * ov }
  const b = rng.chance(0.5) ? 1 : rng.int(2, 4)
  const a = rng.int(1, 4)
  const std = v === 'y' ? through(a, b, s, t) : through(b, a, s, t)
  const [one, two] = swapLines(rng, std, solved)
  return { form: 'substitute', one, two }
}

function stage3(rng: Rng): Omit<SystemData, 'ask'> {
  const [s, t] = naturalPair(rng)
  const v: Var = rng.chance(0.5) ? 'x' : 'y'
  const add = rng.chance(0.5)
  const c = rng.int(1, 4)
  const e1 = rng.int(1, 5)
  const e2 = add ? rng.int(1, 5) : rng.chance(0.5) ? -rng.int(1, 3) : rng.int(1, 5)
  const build = (cv: number, ce: number) =>
    v === 'x' ? through(cv, ce, s, t) : through(ce, cv, s, t)
  const one = build(c, e1)
  const two = build(add ? -c : c, e2)
  return { form: add ? 'add' : 'sub', one, two }
}

function stage4(rng: Rng): Omit<SystemData, 'ask'> {
  const [s, t] = signedPair(rng)
  const v: Var = rng.chance(0.5) ? 'x' : 'y'
  const c = nz(rng, 1, 3)
  const k = nz(rng, 2, 4)
  const e1 = nz(rng, 1, 6)
  const e2 = nz(rng, 1, 6)
  const build = (cv: number, ce: number) =>
    v === 'x' ? through(cv, ce, s, t) : through(ce, cv, s, t)
  const [one, two] = swapLines(rng, build(c, e1), build(c * k, e2))
  return { form: 'multiply', one, two }
}

function stage5(rng: Rng): Omit<SystemData, 'ask'> {
  const [s, t] = signedPair(rng)
  const kind = rng.weighted([
    ['both', 0.4],
    ['bracket', 0.35],
    ['moved', 0.25],
  ] as const)
  if (kind === 'both') {
    const pick = () => rng.pick([2, 3, 4, 5, 6, 7] as const) * sign(rng)
    return { form: 'both', one: through(pick(), pick(), s, t), two: through(pick(), pick(), s, t) }
  }
  if (kind === 'bracket') {
    const v: Var = rng.chance(0.75) ? 'y' : 'x'
    const m = nz(rng, 1, 3)
    const vv = v === 'y' ? t : s
    const ov = v === 'y' ? s : t
    const solved: Line = { t: 'solved', v, m, q: vv - m * ov }
    const b = rng.chance(0.5) ? -rng.int(1, 4) : rng.int(2, 5)
    const a = nz(rng, 1, 5)
    const std = v === 'y' ? through(a, b, s, t) : through(b, a, s, t)
    const [one, two] = swapLines(rng, std, solved)
    return { form: 'bracket', one, two }
  }
  // a·x = b·y + c next to a standard-form line.
  const a = rng.int(1, 5)
  const b = nz(rng, 1, 5)
  const moved: Line = { t: 'moved', a, b, c: a * s - b * t }
  const std = through(rng.int(1, 3), nz(rng, 1, 3), s, t)
  const [one, two] = swapLines(rng, moved, std)
  return { form: 'moved', one, two }
}

const body = (stage: Stage, rng: Rng): Omit<SystemData, 'ask'> => {
  switch (stage) {
    case 1:
      return stage1(rng)
    case 2:
      return stage2(rng)
    case 3:
      return stage3(rng)
    case 4:
      return stage4(rng)
    case 5:
      return stage5(rng)
    case 6:
      return generateWord(rng)
  }
}

/** Extra wrong pairs for the choice: a point of one line only, a near pair. */
function extraPairs(d: SystemData): Pair[] {
  const [s, t] = solutionOf(d)
  const [p] = stds(d)
  const out: Pair[] = []
  // On line I with x one more.
  if (p.b !== 0) {
    const x = R.add(s, rat(1))
    const y = R.div(R.sub(rat(p.c), R.mul(rat(p.a), x)), rat(p.b))
    out.push([x, y])
  }
  out.push([R.neg(s), t], [s, R.neg(t)], [R.add(s, rat(1)), R.sub(t, rat(1))])
  // Whole numbers only, unless the solution itself has decimals (kiosk prices).
  const whole = s.d === 1 && t.d === 1
  return out.filter((o) =>
    whole ? o[0].d === 1 && o[1].d === 1 : terminating(o[0]) && terminating(o[1]),
  )
}

function withAsk(rng: Rng, b: Omit<SystemData, 'ask'>): SystemData {
  if (b.form === 'check') return { ...b, ask: 'check' }
  if (b.form === 'tables') return { ...b, ask: 'pair' }
  if (b.form === 'word') return { ...b, ask: rng.chance(0.5) ? 'x' : 'y' }
  const ask = rng.weighted([
    ['x', 0.35],
    ['y', 0.35],
    ['pair', 0.3],
  ] as const)
  const d: SystemData = { ...b, ask }
  if (ask !== 'pair') return d
  const sol = solutionOf(d)
  const options: Pair[] = [sol]
  const add = (o: Pair) => {
    if (options.length < 4 && !options.some((x) => samePair(x, o))) options.push(o)
  }
  // A bug pair with two or more decimals would give itself away as wrong.
  const shown = (v: Q) => R.mul(v, rat(10)).d === 1 && Math.abs(R.toNumber(v)) <= 60
  for (const [, pair] of bugPairs(d)) if (shown(pair[0]) && shown(pair[1])) add(pair)
  for (const pair of extraPairs(d)) add(pair)
  return { ...d, options: rng.shuffle(options) }
}

const FORMS: Record<Stage, readonly SystemForm[]> = {
  1: ['check', 'tables'],
  2: ['substitute', 'equate'],
  3: ['add', 'sub'],
  4: ['multiply'],
  5: ['both', 'bracket', 'moved'],
  6: ['word'],
}

const allNumbers = (s: Std) => [s.a, s.b, s.c]

function systemFits(d: SystemData, level: SystemLevel): string[] {
  const problems: string[] = []
  const stage = level.stage
  if (!FORMS[stage].includes(d.form)) problems.push(`a form of stage ${stage}`)
  const [p, q] = stds(d)
  if (det(p, q) === 0) problems.push('exactly one solution')
  const [s, t] = solutionOf(d)
  if (R.eq(s, t)) problems.push('s ≠ t')
  const natural = (v: Q) => v.d === 1 && v.n >= 1
  if (stage <= 3 && !(natural(s) && natural(t))) problems.push('natural solutions')
  if (stage <= 5 && (s.d !== 1 || t.d !== 1)) problems.push('whole solutions')
  if (stage <= 5 && (Math.abs(R.toNumber(s)) > 12 || Math.abs(R.toNumber(t)) > 12))
    problems.push('values up to 12')
  if (stage <= 3 && [...allNumbers(p), ...allNumbers(q)].some((n) => Math.abs(n) > 60))
    problems.push('numbers up to 60')
  const plan = planFor(d)
  if (plan) {
    const big = [...allNumbers(scaled(p, plan.k1)), ...allNumbers(scaled(q, plan.k2))]
    if (stage <= 5 && big.some((n) => Math.abs(n) > 200)) problems.push('numbers up to 200')
    const e = eliminated(p, q, plan)
    if (e.k === 0) problems.push('one variable left')
    const multiplied = [plan.k1, plan.k2].filter((k) => Math.abs(k) !== 1).length
    if ((d.form === 'add' || d.form === 'sub') && (multiplied > 0 || plan.op !== d.form))
      problems.push(`ready to ${d.form}`)
    if (d.form === 'multiply' && multiplied !== 1) problems.push('one equation multiplied')
    if (d.form === 'both' && multiplied !== 2) problems.push('both equations multiplied')
    if (d.form === 'moved' && multiplied === 0) problems.push('a multiplication after moving')
  }
  if (
    (stage === 4 || stage === 5) &&
    [p, q].every((l) => Math.abs(l.a) === 1 && Math.abs(l.b) === 1)
  )
    problems.push('not all coefficients 1')
  if (d.form === 'substitute' || d.form === 'bracket') {
    const { solved, into } = substitution(d)
    if (into.a === 0 || into.b === 0) problems.push('two variables in the other line')
    if (d.form === 'bracket' && coef(into, solved.v) === 1)
      problems.push('a factor before the bracket')
    if (Math.abs(solved.q) > 12 || Math.abs(into.c) > 60) problems.push('small numbers')
  }
  if (d.form === 'equate') {
    const [o, w] = [d.one, d.two]
    if (o.t !== 'solved' || w.t !== 'solved' || Math.abs(o.q) > 15 || Math.abs(w.q) > 15)
      problems.push('two lines y = m·x + q')
  }
  if (d.form === 'moved' && ![d.one, d.two].some((l) => l.t === 'moved' && l.c !== 0))
    problems.push('a moved line')
  if (d.ask === 'pair') {
    const options = d.options ?? []
    if (options.length < 3 || options.findIndex((o) => samePair(o, [s, t])) < 0)
      problems.push('3–4 pairs with the solution')
    for (let i = 0; i < options.length; i++)
      for (let j = i + 1; j < options.length; j++)
        if (samePair(options[i]!, options[j]!)) problems.push('different pairs')
  }
  if (d.form === 'check' && !d.candidate) problems.push('a pair to check')
  if (d.form === 'word' && (!d.ctx || !WORD_CONTEXTS.includes(d.ctx))) problems.push('a context')
  return problems
}

const FALLBACK: Record<Stage, SystemData> = {
  1: {
    form: 'check',
    one: { t: 'std', a: 2, b: 3, c: 11 },
    two: { t: 'std', a: 1, b: 1, c: 6 },
    ask: 'check',
    candidate: [rat(4), rat(1)],
  },
  2: {
    form: 'substitute',
    one: { t: 'solved', v: 'y', m: 1, q: 3 },
    two: { t: 'std', a: 2, b: 1, c: 18 },
    ask: 'x',
  },
  3: {
    form: 'add',
    one: { t: 'std', a: 1, b: 1, c: 12 },
    two: { t: 'std', a: 1, b: -1, c: 4 },
    ask: 'y',
  },
  4: {
    form: 'multiply',
    one: { t: 'std', a: 2, b: 3, c: 19 },
    two: { t: 'std', a: 1, b: -1, c: 2 },
    ask: 'x',
  },
  5: {
    form: 'both',
    one: { t: 'std', a: 3, b: 4, c: 10 },
    two: { t: 'std', a: 2, b: -3, c: 18 },
    ask: 'y',
  },
  6: {
    form: 'word',
    ctx: 'tickets',
    one: { t: 'std', a: 1, b: 1, c: 45 },
    two: { t: 'std', a: 18, b: 8, c: 560 },
    ask: 'x',
  },
}

function generateSystem(level: SystemLevel, rng: Rng): SystemData {
  for (let attempt = 0; attempt < 300; attempt++) {
    const d = withAsk(rng, body(level.stage, rng))
    if (systemFits(d, level).length === 0) return d
  }
  return FALLBACK[level.stage]
}

// Answers ----------------------------------------------------------------------------

/** For a check item: which equations the candidate fulfils. */
export type CheckResult = 'both' | 'only-one' | 'only-two' | 'neither'
export const CHECK_RESULTS: readonly CheckResult[] = ['both', 'only-one', 'only-two', 'neither']

const holds = (s: Std, p: Pair) =>
  R.eq(R.add(R.mul(rat(s.a), p[0]), R.mul(rat(s.b), p[1])), rat(s.c))

function checkResult(d: SystemData): CheckResult {
  const [p, q] = stds(d)
  const c = d.candidate ?? solutionOf(d)
  const a = holds(p, c)
  const b = holds(q, c)
  return a && b ? 'both' : a ? 'only-one' : b ? 'only-two' : 'neither'
}

const valueOfVar = (sol: Pair, v: Var) => (v === 'x' ? sol[0] : sol[1])

function systemBugs(d: SystemData): BugDef[] {
  if (d.ask === 'check') return []
  const sol = solutionOf(d)
  const bugs = bugPairs(d)
  if (d.ask === 'pair') {
    const options = d.options ?? []
    const index = (p: Pair) => options.findIndex((o) => samePair(o, p))
    return distinctBugs(
      { kind: 'choice', index: index(sol) },
      bugs.map(([tag, pair]) => {
        const i = index(pair)
        return i >= 0 ? { tag, answer: { kind: 'choice', index: i } } : undefined
      }),
    )
  }
  const v = d.ask
  return distinctBugs(
    numberValue(valueOfVar(sol, v)),
    bugs.map(([tag, pair]): BugDef => ({ tag, answer: numberValue(valueOfVar(pair, v)) })),
  )
}

// Explaining -------------------------------------------------------------------------

const LABEL = { 1: 'I', 2: 'II' } as const

/** "I" shown, "1" read aloud. */
const lineSaid = (n: 1 | 2): Said => ({ text: LABEL[n], spoken: String(n) })

/** The multiplication sign for "II · 3". */
const timesTex = (t: Toolkit) => (t.notation.times === '×' ? '\\times' : '\\cdot')

/** Two lines with labels, e.g. "I · 3" and "II". */
function labelled(t: Toolkit, rows: readonly (readonly [string, Std])[]): string {
  const row = ([label, s]: readonly [string, Std]) => {
    const e = stdEq(s)
    return `${label}\\quad & ${t.latex(e.left)} = ${t.latex(e.right)}`
  }
  return `\\begin{array}{ll}${rows.map(row).join('\\\\')}\\end{array}`
}

const labelTex = (n: 1 | 2, k: number, t: Toolkit) =>
  k === 1 ? `\\text{${LABEL[n]}}` : `\\text{${LABEL[n]}} ${timesTex(t)} ${k < 0 ? `(${k})` : k}`

/** Solve k·v = r: a step only if k ≠ 1. */
function solveStep(t: Toolkit, k: number, v: Var, r: number): Step[] {
  if (k === 1) return []
  return [t.say('eq.system.step.solve', { eq: E.eq(varExpr(v), num(rat(r, k))) })]
}

/** Put the found value back into a line and read off the other variable. */
function backStep(t: Toolkit, d: SystemData, n: 1 | 2, known: Var, sol: Pair): Step {
  const line = n === 1 ? d.one : d.two
  const value = valueOfVar(sol, known)
  const o = other(known)
  return t.say('eq.system.step.back', {
    known: E.eq(varExpr(known), num(value)),
    line: lineSaid(n),
    eq: lineEq(line, { [known]: value }),
    sol: E.eq(varExpr(o), num(valueOfVar(sol, o))),
  })
}

/** The simpler of the two original lines (solved lines first). */
function simpler(d: SystemData): 1 | 2 {
  const size = (l: Line) => {
    if (l.t === 'solved') return -1
    const s = stdOf(l)
    return Math.abs(s.a) + Math.abs(s.b)
  }
  return size(d.two) < size(d.one) ? 2 : 1
}

function eliminationSteps(d: SystemData, t: Toolkit, plan: Plan, sol: Pair): Step[] {
  const steps: Step[] = []
  const [p, q] = stds(d)
  for (const [n, l] of [
    [1, d.one],
    [2, d.two],
  ] as const) {
    if (l.t === 'moved') {
      steps.push(t.say('eq.system.step.standard', { line: lineSaid(n), eq: stdEq(stdOf(l)) }))
    }
  }
  const P = scaled(p, plan.k1)
  const Qs = scaled(q, plan.k2)
  const math = labelled(t, [
    [labelTex(1, plan.k1, t), P],
    [labelTex(2, plan.k2, t), Qs],
  ])
  if (plan.k1 !== 1 && plan.k2 !== 1) {
    steps.push({ ...t.say('eq.system.step.multiply-both', { k1: plan.k1, k2: plan.k2 }), math })
  } else if (plan.k1 !== 1 || plan.k2 !== 1) {
    const n = plan.k1 !== 1 ? 1 : 2
    const k = n === 1 ? plan.k1 : plan.k2
    steps.push({
      ...t.say('eq.system.step.multiply', { line: lineSaid(n), k, eq: stdEq(n === 1 ? P : Qs) }),
      math,
    })
  }
  const keep = other(plan.v)
  const e = eliminated(p, q, plan)
  const result = oneVarEq(e.k, keep, 0, e.r)
  steps.push(
    t.say(plan.op === 'add' ? 'eq.system.step.add' : 'eq.system.step.subtract', {
      v: varExpr(plan.v),
      eq: result,
    }),
  )
  steps.push(...solveStep(t, e.k, keep, e.r))
  steps.push(backStep(t, d, simpler(d), keep, sol))
  return steps
}

/** a·x + b·(m·x + q) = c with the term in brackets. */
function substituted(solved: Line & { t: 'solved' }, into: Std): Expr {
  const v = solved.v
  const o = other(v)
  const inner = sumOf([
    [solved.m, o],
    [solved.q, undefined],
  ])
  const bv = coef(into, v)
  const ao = coef(into, o)
  const bracket = Math.abs(bv) === 1 ? E.group(inner) : E.mul(E.num(Math.abs(bv)), E.group(inner))
  const oTerm = sumOf([[ao, o]])
  const vFirst = v === 'x'
  const signed = (e: Expr) => (bv < 0 ? E.neg(e) : e)
  return vFirst ? E.add(signed(bracket), oTerm) : E.add(oTerm, signed(bracket))
}

function substitutionSteps(d: SystemData, t: Toolkit, sol: Pair): Step[] {
  const { solved, into, from } = substitution(d)
  const v = solved.v
  const o = other(v)
  const bv = coef(into, v)
  const K = coef(into, o) + bv * solved.m
  const n = bv * solved.q
  const steps: Step[] = [
    t.say('eq.system.step.substitute', {
      from: lineSaid(from),
      into: lineSaid(from === 1 ? 2 : 1),
      v: varExpr(v),
      eq: E.eq(substituted(solved, into), E.num(into.c)),
    }),
    {
      ...t.say('eq.system.step.expand', { eq: oneVarEq(K, o, n, into.c) }),
      uses: 'term.expand',
    },
  ]
  if (n !== 0) steps.push(t.say('eq.system.step.isolate', { eq: oneVarEq(K, o, 0, into.c - n) }))
  steps.push(...solveStep(t, K, o, into.c - n))
  steps.push(backStep(t, d, from, o, sol))
  return steps
}

function equateSteps(d: SystemData, t: Toolkit, sol: Pair): Step[] {
  const one = d.one as Line & { t: 'solved' }
  const two = d.two as Line & { t: 'solved' }
  const side = (l: Line & { t: 'solved' }) =>
    sumOf([
      [l.m, 'x'],
      [l.q, undefined],
    ])
  const K = one.m - two.m
  const r = two.q - one.q
  return [
    t.say('eq.system.step.equate', { v: varExpr('y'), eq: E.eq(side(one), side(two)) }),
    t.say('eq.system.step.isolate', { eq: oneVarEq(K, 'x', 0, r) }),
    ...solveStep(t, K, 'x', r),
    backStep(t, d, 1, 'x', sol),
  ]
}

function checkSteps(d: SystemData, t: Toolkit): Step[] {
  const c = d.candidate ?? solutionOf(d)
  const steps: Step[] = []
  for (const [n, l] of [
    [1, d.one],
    [2, d.two],
  ] as const) {
    const s = stdOf(l)
    const e = lineEq(l, atPair(c))
    if (holds(s, c)) steps.push(t.say('eq.system.step.check-yes', { line: lineSaid(n), eq: e }))
    else {
      const value = R.add(R.mul(rat(s.a), c[0]), R.mul(rat(s.b), c[1]))
      steps.push(
        t.say('eq.system.step.check-no', {
          line: lineSaid(n),
          eq: E.eq(e.left, num(value)),
          c: s.c,
        }),
      )
    }
  }
  steps.push(t.say('eq.system.step.check-result', { result: checkResult(d) }))
  return steps
}

function explainSystem(d: SystemData, t: Toolkit): Step[] {
  if (d.form === 'check') return checkSteps(d, t)
  const sol = solutionOf(d)
  const steps: Step[] = []
  if (d.form === 'word' && d.ctx) {
    steps.push(wordUnknowns(t, d.ctx))
    steps.push(wordFacts(t, d.ctx, systemSaid(t, d.one, d.two)))
  }
  if (d.form === 'tables') {
    steps.push(t.say('eq.system.step.tables'))
  } else if (d.form === 'substitute' || d.form === 'bracket') {
    steps.push(...substitutionSteps(d, t, sol))
  } else if (d.form === 'equate') {
    steps.push(...equateSteps(d, t, sol))
  } else {
    const plan = planFor(d)
    if (plan) steps.push(...eliminationSteps(d, t, plan, sol))
  }
  steps.push(
    t.say('eq.system.step.check', {
      a: lineEq(d.one, atPair(sol)),
      b: lineEq(d.two, atPair(sol)),
    }),
  )
  if (d.form === 'word' && d.ctx) {
    steps.push(wordAnswer(t, d.ctx, sol))
    return steps
  }
  steps.push(t.say('eq.system.step.set', { set: setSaid(t, sol) }))
  if (d.ask === 'x' || d.ask === 'y')
    steps.push(
      t.say('eq.system.step.asked', { eq: E.eq(varExpr(d.ask), num(valueOfVar(sol, d.ask))) }),
    )
  return steps
}

// Hints and feedback ------------------------------------------------------------------

function systemHints(d: SystemData, t: Toolkit): Said[] {
  const sol = solutionOf(d)
  switch (d.form) {
    case 'check': {
      const c = d.candidate ?? sol
      return [
        t.say('eq.system.hint.both'),
        t.say('eq.system.hint.put-in', {
          x: E.eq(varExpr('x'), num(c[0])),
          y: E.eq(varExpr('y'), num(c[1])),
        }),
      ]
    }
    case 'tables':
      return [t.say('eq.system.hint.both'), t.say('eq.system.hint.try-pairs')]
    case 'substitute':
    case 'bracket': {
      const { solved, into, from } = substitution(d)
      return [
        t.say('eq.system.hint.substitute', {
          line: lineSaid(from),
          v: varExpr(solved.v),
          term: lineEq(solved).right,
        }),
        t.say('eq.system.hint.result', { eq: E.eq(substituted(solved, into), E.num(into.c)) }),
      ]
    }
    case 'equate': {
      const one = d.one as Line & { t: 'solved' }
      const two = d.two as Line & { t: 'solved' }
      return [
        t.say('eq.system.hint.equate', { v: varExpr('y') }),
        t.say('eq.system.hint.result', { eq: E.eq(lineEq(one).right, lineEq(two).right) }),
      ]
    }
    default: {
      const plan = planFor(d)
      if (!plan) return []
      const [p, q] = stds(d)
      const e = eliminated(p, q, plan)
      const result = t.say('eq.system.hint.result', { eq: oneVarEq(e.k, other(plan.v), 0, e.r) })
      const first: Said[] = []
      if (d.form === 'word' && d.ctx) first.push(wordHint(t, d.ctx))
      const moved = [d.one, d.two].findIndex((l) => l.t === 'moved')
      if (moved >= 0)
        first.push(t.say('eq.system.hint.standard', { line: lineSaid(moved === 0 ? 1 : 2) }))
      if (plan.k1 === 1 && plan.k2 === 1) {
        const key = plan.op === 'add' ? 'eq.system.hint.add' : 'eq.system.hint.subtract'
        return [...first, t.say(key, { v: varExpr(plan.v) }), result]
      }
      const how =
        plan.k1 !== 1 && plan.k2 !== 1
          ? t.say('eq.system.hint.multiply-both', { v: varExpr(plan.v), k1: plan.k1, k2: plan.k2 })
          : t.say('eq.system.hint.multiply-one', {
              v: varExpr(plan.v),
              line: lineSaid(plan.k1 !== 1 ? 1 : 2),
              k: plan.k1 !== 1 ? plan.k1 : plan.k2,
            })
      return [...first, how, result]
    }
  }
}

function systemFeedback(tag: string, d: SystemData, t: Toolkit): Said | undefined {
  const [p, q] = stds(d)
  const plan = planFor(d)
  switch (tag) {
    case SYSTEM_TAG.subtractionSign: {
      if (!plan) return undefined
      const keep = other(plan.v)
      const e = eliminated(p, q, plan)
      const c1 = coef(p, keep)
      const c2 = coef(q, keep)
      const sub =
        c2 < 0
          ? E.eq(E.sub(sumOf([[c1, keep]]), E.group(sumOf([[c2, keep]]))), sumOf([[c1 - c2, keep]]))
          : E.eq(E.sub(E.num(p.c), E.group(E.num(q.c))), E.num(p.c - q.c))
      return t.say('eq.system.feedback.subtraction-sign', { sub, eq: oneVarEq(e.k, keep, 0, e.r) })
    }
    case SYSTEM_TAG.bracketMissing: {
      const { solved, into } = substitution(d)
      return t.say('eq.system.feedback.bracket-missing', {
        eq: E.eq(substituted(solved, into), E.num(into.c)),
        k: coef(into, solved.v),
      })
    }
    case SYSTEM_TAG.rightSide: {
      if (!plan) return undefined
      const first = Math.abs(plan.k1) !== 1
      const k = first ? plan.k1 : plan.k2
      return t.say('eq.system.feedback.right-side', {
        line: lineSaid(first ? 1 : 2),
        k,
        eq: stdEq(scaled(first ? p : q, k)),
      })
    }
    case SYSTEM_TAG.pairSwapped: {
      if (d.form === 'word' && d.ctx && (d.ask === 'x' || d.ask === 'y'))
        return wordSwapped(t, d.ctx, d.ask)
      if (d.ask === 'x' || d.ask === 'y')
        return t.say('eq.system.feedback.value-swapped', {
          asked: varExpr(d.ask),
          other: varExpr(other(d.ask)),
        })
      return t.say('eq.system.feedback.pair-swapped', { pair: pairSaid(t, solutionOf(d)) })
    }
    default:
      return undefined
  }
}

// Generator --------------------------------------------------------------------------

export const systemGenerator = defineGenerator({
  id: 'eq.system.basic',
  skill: 'eq.system',
  levels: SYSTEM_LEVELS,
  generate: (level, rng): SystemData => generateSystem(level, rng),
  check: (d, level) => systemFits(d, level),
  answer: (d) => {
    if (d.ask === 'check')
      return {
        kind: 'choice',
        count: CHECK_RESULTS.length,
        correct: CHECK_RESULTS.indexOf(checkResult(d)),
      }
    const sol = solutionOf(d)
    if (d.ask === 'pair') {
      const options = d.options ?? []
      return {
        kind: 'choice',
        count: options.length,
        correct: options.findIndex((o) => samePair(o, sol)),
      }
    }
    return { kind: 'number', value: valueOfVar(sol, d.ask) }
  },
  bugs: systemBugs,
  render(d, t) {
    const sys = systemSaid(t, d.one, d.two)
    if (d.form === 'word' && d.ctx && (d.ask === 'x' || d.ask === 'y')) {
      const after = wordAfter(t, d.ctx, d.ask)
      return {
        ...wordPrompt(t, d, d.ctx, d.ask),
        input: {
          kind: 'number',
          keypad: d.ctx === 'kiosk' ? 'decimal' : 'digits',
          ...(after === undefined ? {} : { after }),
        },
      }
    }
    if (d.ask === 'check') {
      const c = d.candidate ?? solutionOf(d)
      return {
        ...t.say('eq.system.prompt.check', { sys, pair: pairSaid(t, c) }),
        input: {
          kind: 'choice',
          options: CHECK_RESULTS.map((r) => t.msg(`eq.system.check.${r}`)),
        },
      }
    }
    if (d.ask === 'pair') {
      return {
        ...t.say(d.form === 'tables' ? 'eq.system.prompt.tables' : 'eq.system.prompt.pair', {
          sys,
        }),
        input: { kind: 'choice', options: (d.options ?? []).map((o) => pairSaid(t, o).text) },
      }
    }
    return {
      ...t.say('eq.system.prompt.value', { sys, v: varExpr(d.ask) }),
      input: { kind: 'number', keypad: 'signed', before: `${t.math(varExpr(d.ask))} =` },
    }
  },
  explain: explainSystem,
  hints: systemHints,
  feedback: systemFeedback,
})
