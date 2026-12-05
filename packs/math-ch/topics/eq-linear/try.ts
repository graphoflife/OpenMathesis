/**
 * Solving equations by trying or undoing (theory.md, skill eq.try, year 6).
 * Natural numbers only; the dot is always written (4·x), because the
 * convention 4x comes with terms in year 7. One-occurrence equations are
 * explained by undoing backwards, the others by trying with a system:
 * start at 10, then move by halves (section 5).
 */
import { E, rat, type Equation, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type NumberLineScene,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import { balance, nPart, sideExpr, solutionOf, valueAt, x, xPart, type Sides } from './equation.ts'
import { ONESTEP_TAG } from './generators.ts'

/**
 * - `one`: x + a = b, x − a = b or a·x = b (stage 1); `div`: x : a = b.
 * - `two`: a·x + b = c, a·x − b = c, b + a·x = c or b − a·x = c (stage 2).
 * - `choose`: pick the solution among `options` (stage 3).
 * - `twice`: x occurs twice, x + x + b = c or a·x + b = c·x + d (stage 4).
 * - `square`: x·x = c or x·(x + 1) = c (stage 5).
 */
export type TryData =
  | { readonly form: 'one' | 'two' | 'twice'; readonly eq: Sides }
  | { readonly form: 'div'; readonly a: number; readonly b: number }
  | { readonly form: 'choose'; readonly eq: Sides; readonly options: readonly number[] }
  | { readonly form: 'square'; readonly shift: 0 | 1; readonly c: number }

type Stage = 1 | 2 | 3 | 4 | 5

interface TryLevel extends LevelDef {
  readonly stage: Stage
}

const TRY_LEVELS: readonly TryLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Eine Rechenoperation',
      'Une seule opération',
      'Una sola operazione',
      'One operation',
      'Ina operaziun',
    ),
  },
  {
    b: -0.5,
    stage: 2,
    names: localized(
      'Zwei Rechenoperationen',
      'Deux opérations',
      'Due operazioni',
      'Two operations',
      'Duas operaziuns',
    ),
  },
  {
    b: 0,
    stage: 3,
    names: localized(
      'Die Lösung auswählen und prüfen',
      'Choisir la solution et vérifier',
      'Scegliere la soluzione e verificare',
      'Choose the solution and check',
      'Tscherner la soluziun e verifitgar',
    ),
  },
  {
    b: 0.5,
    stage: 4,
    names: localized(
      'x kommt zweimal vor',
      'x apparaît deux fois',
      'x compare due volte',
      'x appears twice',
      'x cumpara duas giadas',
    ),
  },
  {
    b: 1.1,
    stage: 5,
    names: localized(
      'Nur Probieren hilft',
      'Seuls les essais aident',
      'Solo i tentativi aiutano',
      'Only trying helps',
      'Mo empruvar gida',
    ),
  },
]

const TAG = {
  lastStepOnly: 'eq.try.last-step-only',
  undoWrongOrder: 'eq.try.undo-wrong-order',
  leftToRight: 'eq.try.left-to-right',
} as const

// Writing --------------------------------------------------------------------------------

/** The dot between a number and x is always written in year 6: 4·x, x·(x + 1). */
const dotLatex = (latex: string) =>
  latex.replace(/(\d)x/g, '$1 \\cdot x').replace(/x\\left\(/g, 'x \\cdot \\left(')

/** Math with the dot written, as a message argument. */
function dotted(t: Toolkit, e: Expr | Equation): Said {
  return { text: `$${dotLatex(t.latex(e))}$`, spoken: t.speak(e) }
}

function squareLeft(shift: 0 | 1, at?: number): Expr {
  const v = at === undefined ? x : E.num(at)
  return shift === 0 ? E.mul(v, v) : E.mul(v, E.group(E.add(v, E.num(1))))
}

/** The equation as written; with `at`, both sides with the value in place of x. */
function eqExpr(d: TryData, at?: number): Equation {
  switch (d.form) {
    case 'div':
      return E.eq(E.divide(at === undefined ? x : E.num(at), E.num(d.a)), E.num(d.b))
    case 'square':
      return E.eq(squareLeft(d.shift, at), E.num(d.c))
    default:
      return E.eq(sideExpr(d.eq.l, at), sideExpr(d.eq.r, at))
  }
}

/** Value of the left side minus the right side at x = v. */
function gap(d: TryData, v: number): number {
  switch (d.form) {
    case 'div':
      return v / d.a - d.b
    case 'square':
      return v * (v + d.shift) - d.c
    default:
      return valueAt(d.eq.l, v) - valueAt(d.eq.r, v)
  }
}

function solution(d: TryData): number {
  switch (d.form) {
    case 'div':
      return d.a * d.b
    case 'square':
      return Math.round((-d.shift + Math.sqrt(d.shift * d.shift + 4 * d.c)) / 2)
    default:
      return solutionOf(d.eq) ?? 0
  }
}

/** The four forms of a two-operation equation: a·x + b, a·x − b, b + a·x, b − a·x = c. */
interface TwoOp {
  readonly kind: 'mul-add' | 'mul-sub' | 'add-mul' | 'sub-mul'
  readonly a: number
  readonly b: number
  readonly c: number
}

function twoOpOf(eq: Sides): TwoOp | undefined {
  const [p0, p1] = eq.l
  const [r] = eq.r
  if (eq.l.length !== 2 || eq.r.length !== 1 || r?.t !== 'n' || !p0 || !p1) return undefined
  if (p0.t === 'x' && p1.t === 'n' && p0.c >= 2) {
    return { kind: p1.c > 0 ? 'mul-add' : 'mul-sub', a: p0.c, b: Math.abs(p1.c), c: r.c }
  }
  if (p0.t === 'n' && p1.t === 'x' && Math.abs(p1.c) >= 2) {
    return { kind: p1.c > 0 ? 'add-mul' : 'sub-mul', a: Math.abs(p1.c), b: p0.c, c: r.c }
  }
  return undefined
}

function twoOpSides(op: TwoOp): Sides {
  const r = [nPart(op.c)]
  switch (op.kind) {
    case 'mul-add':
      return { l: [xPart(op.a), nPart(op.b)], r }
    case 'mul-sub':
      return { l: [xPart(op.a), nPart(-op.b)], r }
    case 'add-mul':
      return { l: [nPart(op.b), xPart(op.a)], r }
    case 'sub-mul':
      return { l: [nPart(op.b), xPart(-op.a)], r }
  }
}

/** Value of the inner term a·x: the last operation undone. */
function innerValue(op: TwoOp): number {
  switch (op.kind) {
    case 'mul-add':
    case 'add-mul':
      return op.c - op.b
    case 'mul-sub':
      return op.c + op.b
    case 'sub-mul':
      return op.b - op.c
  }
}

// Generating -----------------------------------------------------------------------------

/** a·x ± b = c or b ± a·x = c with solution 2–20 and numbers to 100. */
function twoOpCandidate(rng: Rng): TwoOp {
  const kind = rng.weighted([
    ['mul-add', 0.35],
    ['mul-sub', 0.2],
    ['add-mul', 0.25],
    ['sub-mul', 0.2],
  ] as const)
  const s = rng.int(2, 20)
  const a = rng.int(2, 9)
  if (kind === 'sub-mul') {
    const b = a * s + rng.int(1, 30)
    return { kind, a, b, c: b - a * s }
  }
  // About half of the items starting with a number let left-to-right give a whole number.
  if (kind === 'add-mul' && rng.chance(0.5)) {
    for (let b = 1; b <= 40; b++) {
      const c = b + a * s
      if (c % (a + b) === 0 && rng.chance(0.5)) return { kind, a, b, c }
    }
  }
  const b = rng.int(1, 30)
  return kind === 'mul-sub' ? { kind, a, b, c: a * s - b } : { kind, a, b, c: a * s + b }
}

function oneCandidate(rng: Rng): TryData {
  const op = rng.weighted([
    ['add', 0.35],
    ['sub', 0.25],
    ['mul', 0.25],
    ['div', 0.15],
  ] as const)
  if (op === 'add') {
    const s = rng.int(2, 90)
    const a = rng.int(2, 99 - s)
    return { form: 'one', eq: { l: [xPart(1), nPart(a)], r: [nPart(s + a)] } }
  }
  if (op === 'sub') {
    const s = rng.int(4, 99)
    const a = rng.int(2, s - 2)
    return { form: 'one', eq: { l: [xPart(1), nPart(-a)], r: [nPart(s - a)] } }
  }
  const a = rng.int(2, 9)
  const k = rng.int(2, 10)
  return op === 'mul'
    ? { form: 'one', eq: { l: [xPart(a)], r: [nPart(a * k)] } }
    : { form: 'div', a, b: k }
}

/** Candidates for the choice: the solution, the bug values, then neighbours. */
function chooseOptions(s: number, bugValues: readonly number[], rng: Rng): number[] {
  const options = [s]
  for (const v of bugValues) {
    if (options.length < 4 && Number.isInteger(v) && v >= 1 && v <= 100 && !options.includes(v))
      options.push(v)
  }
  const offsets = rng.shuffle([-3, -2, -1, 1, 2, 3, 4])
  for (const o of offsets) {
    if (options.length >= 4) break
    if (s + o >= 1 && !options.includes(s + o)) options.push(s + o)
  }
  return options.sort((p, q) => p - q)
}

function candidate(stage: Stage, rng: Rng): TryData {
  switch (stage) {
    case 1:
      return oneCandidate(rng)
    case 2:
      return { form: 'two', eq: twoOpSides(twoOpCandidate(rng)) }
    case 3: {
      if (rng.chance(0.5)) {
        const op = twoOpCandidate(rng)
        const eq = twoOpSides(op)
        const s = solutionOf(eq) ?? 0
        const values = twoOpBugs(op).map((b) => b.value)
        return { form: 'choose', eq, options: chooseOptions(s, values, rng) }
      }
      const s = rng.int(2, 15)
      const a = rng.int(2, 7)
      const c = rng.int(1, a - 1)
      const b = rng.chance(0.4) ? -rng.int(1, Math.min(20, a * s - 1)) : rng.int(1, 20)
      const eq = { l: [xPart(a), nPart(b)], r: [xPart(c), nPart((a - c) * s + b)] }
      return { form: 'choose', eq, options: chooseOptions(s, [], rng) }
    }
    case 4: {
      const s = rng.int(2, 20)
      if (rng.chance(0.4)) {
        const b = rng.int(1, 30)
        return { form: 'twice', eq: { l: [xPart(1), xPart(1), nPart(b)], r: [nPart(2 * s + b)] } }
      }
      const a = rng.int(2, 6)
      const c = rng.int(1, a - 1)
      const b = rng.int(1, 30)
      return {
        form: 'twice',
        eq: { l: [xPart(a), nPart(b)], r: [xPart(c), nPart((a - c) * s + b)] },
      }
    }
    case 5: {
      const shift = rng.chance(0.5) ? 0 : 1
      let s = rng.int(2, shift === 0 ? 20 : 19)
      if (s === 10) s = 12
      return { form: 'square', shift, c: s * (s + shift) }
    }
  }
}

function numbersOf(d: TryData): number[] {
  switch (d.form) {
    case 'div':
      return [d.a, d.b]
    case 'square':
      return [d.c]
    default:
      return [...d.eq.l, ...d.eq.r].map((p) => (p.t === 'x' || p.t === 'n' ? Math.abs(p.c) : 0))
  }
}

function tryFits(d: TryData, level: TryLevel): string[] {
  const problems: string[] = []
  const s = solution(d)
  if (gap(d, s) !== 0 || !Number.isInteger(s)) return ['no natural solution']
  if (numbersOf(d).some((n) => n < 1 || n > 400)) problems.push('natural numbers')
  if ('eq' in d && d.eq.r.some((p) => p.t === 'n' && p.c < 1)) problems.push('natural numbers')
  const twoOp = d.form === 'two' || d.form === 'choose' ? twoOpOf(d.eq) : undefined
  switch (level.stage) {
    case 1:
      if (d.form !== 'one' && d.form !== 'div') problems.push('one operation')
      if (s < 2 || numbersOf(d).some((n) => n > 100) || s > 100) problems.push('numbers to 100')
      if (numbersOf(d).includes(s)) problems.push('the solution appears in the equation')
      break
    case 2:
      if (d.form !== 'two' || !twoOp) problems.push('two operations')
      break
    case 3:
      if (d.form !== 'choose') problems.push('a choice')
      else if (d.options.length < 3 || !d.options.includes(s)) problems.push('3–4 options')
      break
    case 4:
      if (d.form !== 'twice') problems.push('x twice')
      break
    case 5:
      if (d.form !== 'square' || s === 10) problems.push('x·x or x·(x + 1)')
      break
  }
  if (level.stage >= 2 && level.stage <= 4) {
    if (s < 2 || s > 20) problems.push('solution 2–20')
    if (numbersOf(d).some((n) => n > 100)) problems.push('numbers to 100')
  }
  return problems
}

const FALLBACK: Record<Stage, TryData> = {
  1: { form: 'one', eq: { l: [xPart(1), nPart(27)], r: [nPart(63)] } },
  2: { form: 'two', eq: { l: [xPart(4), nPart(3)], r: [nPart(31)] } },
  3: {
    form: 'choose',
    eq: { l: [xPart(5), nPart(-7)], r: [xPart(2), nPart(11)] },
    options: [4, 5, 6, 8],
  },
  4: { form: 'twice', eq: { l: [xPart(3), nPart(4)], r: [xPart(1), nPart(20)] } },
  5: { form: 'square', shift: 0, c: 144 },
}

function generateTry(level: TryLevel, rng: Rng): TryData {
  for (let attempt = 0; attempt < 200; attempt++) {
    const d = candidate(level.stage, rng)
    if (tryFits(d, level).length === 0) return d
  }
  return FALLBACK[level.stage]
}

// Bugs -----------------------------------------------------------------------------------

/** The eq.try bugs of a two-operation equation (theory.md section 6). */
function twoOpBugs(op: TwoOp): { tag: string; value: number }[] {
  const out: { tag: string; value: number }[] = [{ tag: TAG.lastStepOnly, value: innerValue(op) }]
  if ((op.kind === 'mul-add' || op.kind === 'mul-sub') && op.c % op.a === 0) {
    const value = op.kind === 'mul-add' ? op.c / op.a - op.b : op.c / op.a + op.b
    out.push({ tag: TAG.undoWrongOrder, value })
  }
  if (op.kind === 'add-mul' || op.kind === 'sub-mul') {
    const divisor = op.kind === 'add-mul' ? op.b + op.a : op.b - op.a
    if (divisor > 0 && op.c % divisor === 0)
      out.push({ tag: TAG.leftToRight, value: op.c / divisor })
  }
  return out
}

function tryBugs(d: TryData): BugDef[] {
  const s = solution(d)
  switch (d.form) {
    case 'one': {
      const [p0, p1] = d.eq.l
      const b = d.eq.r[0]?.t === 'n' ? d.eq.r[0].c : 0
      // x + a = b gives b + a; x − a = b gives b − a; a·x = b gives a·b.
      const wrong = p1?.t === 'n' ? b + p1.c : p0?.t === 'x' ? p0.c * b : b
      return distinctBugs(numberValue(s), [
        { tag: ONESTEP_TAG.sameOperation, answer: numberValue(wrong) },
      ])
    }
    case 'div':
      return distinctBugs(numberValue(s), [
        { tag: ONESTEP_TAG.sameOperation, answer: numberValue(rat(d.b, d.a)) },
      ])
    case 'two': {
      const op = twoOpOf(d.eq)
      if (!op) return []
      return distinctBugs(
        numberValue(s),
        twoOpBugs(op).map((b) => ({ tag: b.tag, answer: numberValue(b.value) })),
      )
    }
    case 'choose': {
      const op = twoOpOf(d.eq)
      if (!op) return []
      const correct = d.options.indexOf(s)
      return distinctBugs(
        { kind: 'choice', index: correct },
        twoOpBugs(op).map((b) => {
          const index = d.options.indexOf(b.value)
          return index < 0 ? undefined : { tag: b.tag, answer: { kind: 'choice', index } }
        }),
      )
    }
    default:
      return []
  }
}

// Explaining -----------------------------------------------------------------------------

/** Values tried with a system: start at 10, then halve the interval (theory.md section 5). */
function trySequence(d: TryData, max: number): number[] {
  const out: number[] = []
  let lo = 1
  let hi = max
  let v = 10
  for (let i = 0; i < 10; i++) {
    out.push(v)
    const g = gap(d, v)
    if (g === 0) return out
    if (g < 0) lo = v + 1
    else hi = v - 1
    v = Math.floor((lo + hi) / 2)
  }
  return out
}

const result = (g: number) => (g < 0 ? 'small' : g > 0 ? 'big' : 'equal')

/** One try: the value of each side at x = v and whether it fits. */
function tryStep(d: TryData, v: number, t: Toolkit): Step {
  const g = gap(d, v)
  const xv = E.eq(x, E.num(v))
  const at = eqExpr(d, v)
  const twoSided = (d.form === 'twice' || d.form === 'choose') && d.eq.r.some((p) => p.t === 'x')
  if (twoSided && (d.form === 'twice' || d.form === 'choose')) {
    return t.say('eq.try.step.try-two', {
      xv,
      left: dotted(t, E.eq(at.left, E.num(valueAt(d.eq.l, v)))),
      right: dotted(t, E.eq(at.right, E.num(valueAt(d.eq.r, v)))),
      res: result(g),
    })
  }
  const value = g + (d.form === 'square' ? d.c : d.form === 'div' ? d.b : valueAtRight(d))
  return t.say('eq.try.step.try-one', {
    xv,
    calc: dotted(t, E.eq(at.left, E.num(value))),
    res: result(g),
  })
}

/** The right side of a one-sided equation (a number). */
function valueAtRight(d: TryData): number {
  return d.form === 'div' || d.form === 'square' ? 0 : valueAt(d.eq.r, 0)
}

/** Undoing backwards, for x occurring once (stages 1 and 2). */
function undoSteps(d: TryData, t: Toolkit): Step[] {
  const s = solution(d)
  const steps: Step[] = []
  if (d.form === 'div') {
    steps.push(t.say('eq.try.step.undo', { calc: E.eq(E.mul(E.num(d.b), E.num(d.a)), E.num(s)) }))
  } else if (d.form === 'one') {
    const [p0, p1] = d.eq.l
    const b = valueAtRight(d)
    const calc =
      p1?.t === 'n'
        ? E.eq(p1.c > 0 ? E.sub(E.num(b), E.num(p1.c)) : E.add(E.num(b), E.num(-p1.c)), E.num(s))
        : E.eq(E.divide(E.num(b), E.num(p0?.t === 'x' ? p0.c : 1)), E.num(s))
    steps.push(t.say('eq.try.step.undo', { calc }))
  } else if (d.form === 'two') {
    const op = twoOpOf(d.eq)
    if (op) {
      const v = innerValue(op)
      const calc =
        op.kind === 'mul-sub'
          ? E.add(E.num(op.c), E.num(op.b))
          : op.kind === 'sub-mul'
            ? E.sub(E.num(op.b), E.num(op.c))
            : E.sub(E.num(op.c), E.num(op.b))
      steps.push(
        t.say('eq.try.step.inner', {
          inner: dotted(t, E.mul(E.num(op.a), x)),
          calc: E.eq(calc, E.num(v)),
        }),
        t.say('eq.try.step.last', { x, calc: E.eq(E.divide(E.num(v), E.num(op.a)), E.num(s)) }),
      )
    }
  }
  const at = eqExpr(d, s)
  steps.push(t.say('eq.step.check-one', { check: dotted(t, at), sol: E.eq(x, E.num(s)) }))
  return steps
}

function explainTry(d: TryData, t: Toolkit): Step[] {
  const s = solution(d)
  const sol = E.eq(x, E.num(s))
  if (d.form === 'one' || d.form === 'div' || d.form === 'two') return undoSteps(d, t)
  if (d.form === 'choose') {
    const steps: Step[] = [t.say('eq.try.step.check-each', { x })]
    for (const v of d.options) {
      steps.push(tryStep(d, v, t))
      if (v === s) break
    }
    steps.push(t.say('eq.try.step.found', { sol }))
    return steps
  }
  const tries = trySequence(d, 20)
  const scene = d.form === 'twice' ? balance(d.eq) : undefined
  return [
    { ...t.say('eq.try.step.start'), ...(scene ? { scene } : {}) },
    ...tries.map((v) => tryStep(d, v, t)),
    t.say('eq.try.step.found', { sol }),
  ]
}

// Picture --------------------------------------------------------------------------------

/** x + a = b or x − a = b as a missing jump on the number line (concealed: it asks for x). */
function jumpLine(d: TryData): NumberLineScene | undefined {
  if (d.form !== 'one') return undefined
  const [, p1] = d.eq.l
  if (p1?.t !== 'n') return undefined
  const s = solution(d)
  const b = valueAtRight(d)
  const max = Math.ceil(Math.max(s, b) / 10) * 10
  return {
    type: 'number-line',
    min: 0,
    max,
    tick: max > 100 ? 10 : 1,
    labelEvery: max > 100 ? 1 : 10,
    marks: [{ at: s, label: '?' }, { at: b }],
    jumps: [{ from: s, to: b, label: `${p1.c > 0 ? '+' : '−'}${Math.abs(p1.c)}` }],
    conceal: true,
  }
}

// Generator ------------------------------------------------------------------------------

export const tryGenerator = defineGenerator({
  id: 'eq.try.basic',
  skill: 'eq.try',
  levels: TRY_LEVELS,
  generate: (level, rng): TryData => generateTry(level, rng),
  check: (d, level) => tryFits(d, level),
  answer: (d) =>
    d.form === 'choose'
      ? { kind: 'choice', count: d.options.length, correct: d.options.indexOf(solution(d)) }
      : { kind: 'number', value: rat(solution(d)) },
  bugs: tryBugs,
  render(d, t) {
    const eq = dotted(t, eqExpr(d))
    if (d.form === 'choose') {
      return {
        ...t.say('eq.try.prompt.choose', { eq }),
        input: { kind: 'choice', options: d.options.map((v) => t.num(v)) },
      }
    }
    const scene = d.form === 'twice' ? balance(d.eq) : jumpLine(d)
    return {
      ...t.say(d.form === 'square' ? 'eq.try.prompt.natural' : 'eq.try.prompt', { x, eq }),
      ...(scene ? { scenes: [scene] } : {}),
      input: { kind: 'number', keypad: 'digits', before: `${t.math(x)} =` },
    }
  },
  explain: explainTry,
  hints(d, t) {
    if (d.form === 'one' || d.form === 'div') {
      return [
        t.say('eq.try.hint.undo'),
        t.say('eq.try.hint.which', { x, eq: dotted(t, eqExpr(d)) }),
      ]
    }
    if (d.form === 'two') {
      const op = twoOpOf(d.eq)
      return [
        t.say('eq.try.hint.undo'),
        ...(op
          ? [
              t.say('eq.try.hint.inner', {
                inner: dotted(t, E.mul(E.num(op.a), x)),
                eq: dotted(t, eqExpr(d)),
              }),
            ]
          : []),
      ]
    }
    // A first try that is not the solution, so the hint never gives the answer away.
    const s = solution(d)
    const pool = d.form === 'choose' ? d.options : [10, 5, 15]
    const v = pool.find((value) => value !== s) ?? 1
    return [t.say('eq.try.hint.try', { x }), tryStep(d, v, t)]
  },
  feedback(tag, d, t) {
    if (tag === ONESTEP_TAG.sameOperation) {
      if (d.form === 'div') return t.say('eq.try.feedback.same-operation-divide', { x, a: d.a })
      if (d.form !== 'one') return undefined
      const wrong = tryBugs(d)[0]?.answer
      if (wrong?.kind !== 'number' || wrong.value.d !== 1) return undefined
      const w = wrong.value.n
      return t.say('eq.try.feedback.same-operation', {
        wrong: w,
        check: dotted(t, E.eq(eqExpr(d, w).left, E.num(valueAt(d.eq.l, w)))),
        target: valueAtRight(d),
      })
    }
    if (d.form !== 'two' && d.form !== 'choose') return undefined
    const op = twoOpOf(d.eq)
    if (!op) return undefined
    const bug = twoOpBugs(op).find((b) => b.tag === tag)
    if (!bug) return undefined
    const check = dotted(t, E.eq(eqExpr(d, bug.value).left, E.num(valueAt(d.eq.l, bug.value))))
    switch (tag) {
      case TAG.lastStepOnly:
        return t.say('eq.try.feedback.last-step-only', {
          wrong: bug.value,
          inner: dotted(t, E.mul(E.num(op.a), x)),
          x,
        })
      case TAG.undoWrongOrder:
        return t.say('eq.try.feedback.undo-wrong-order', {
          wrong: bug.value,
          check,
          target: op.c,
        })
      case TAG.leftToRight:
        return t.say('eq.try.feedback.left-to-right', { check, target: op.c })
      default:
        return undefined
    }
  },
})
