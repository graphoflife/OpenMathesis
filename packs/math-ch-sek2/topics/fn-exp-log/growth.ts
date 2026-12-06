/**
 * fn.exp.growth (theory.md sections 3 and 7): five levels.
 * 1. Percent to factor and back (3 % growth → 1.03; factor 0.85 → −15 %).
 * 2. Value after n steps: money, a town's population, a drug in the blood.
 * 3. The term a·bˣ from a start value and a rate, or from two values.
 * 4. Other time units (a yearly rate over months) and base e.
 * 5. Linear or exponential? from a table of four values (choice).
 */
import {
  E,
  EULER,
  R,
  rat,
  type AnswerSpec,
  type Equation,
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
  APPROX,
  fAt,
  fx,
  numberBugs,
  rotate,
  rounded,
  shownIndex,
  signedBugs,
  x,
} from './notation.ts'

export type Dir = 'up' | 'down'
export type GrowthContext = 'money' | 'town' | 'drug'

export type GrowthData =
  /** p % per step → the factor; p = p10/10. */
  | { readonly form: 'to-factor'; readonly dir: Dir; readonly p10: number }
  /** The factor → the change in percent (signed). */
  | { readonly form: 'to-rate'; readonly dir: Dir; readonly p10: number }
  /** a·bⁿ in a context. */
  | {
      readonly form: 'after'
      readonly ctx: GrowthContext
      readonly dir: Dir
      readonly a: number
      readonly p10: number
      readonly n: number
    }
  /** f(0) = a and p % per year → f(x) = a·bˣ. */
  | { readonly form: 'term-rate'; readonly dir: Dir; readonly a: number; readonly p10: number }
  /** f(x₁) and f(x₂) → f(x) = a·bˣ with b = bn/bd. */
  | {
      readonly form: 'term-two'
      readonly a: number
      readonly bn: number
      readonly bd: number
      readonly x1: number
      readonly dx: number
    }
  /** a CHF at p % per year, after m months. */
  | { readonly form: 'months'; readonly a: number; readonly p10: number; readonly m: number }
  /** f(t) = a·e^(kt) at t = at; k = k100/100. */
  | { readonly form: 'euler'; readonly a: number; readonly k100: number; readonly at: number }
  /** Four values at x = 0…3; options linear, exponential, neither, rotated by rot. */
  | {
      readonly form: 'table'
      readonly kind: 'lin' | 'exp' | 'neither'
      readonly ys: readonly number[]
      readonly rot: number
    }

type Stage = 'factor' | 'after' | 'term' | 'units' | 'table'

interface GrowthLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly GrowthLevel[] = [
  {
    b: -1.2,
    stage: 'factor',
    names: localized(
      'Prozent und Wachstumsfaktor',
      'Pourcentage et facteur de croissance',
      'Percentuale e fattore di crescita',
      'Percent and growth factor',
      'Procent e factur da creschientscha',
    ),
  },
  {
    b: -0.5,
    stage: 'after',
    names: localized(
      'Wert nach n Schritten',
      'Valeur après n étapes',
      'Valore dopo n passi',
      'Value after n steps',
      'Valur suenter n pass',
    ),
  },
  {
    b: 0.1,
    stage: 'term',
    names: localized(
      'Den Term aufstellen',
      'Établir l’expression',
      'Impostare l’espressione',
      'Setting up the term',
      'Far il term',
    ),
  },
  {
    b: 0.7,
    stage: 'units',
    names: localized(
      'Andere Zeiteinheiten und Basis e',
      'Autres unités de temps et base e',
      'Altre unità di tempo e base e',
      'Other time units and base e',
      'Autras unitads da temp e basa e',
    ),
  },
  {
    b: 1.2,
    stage: 'table',
    names: localized(
      'Linear oder exponentiell?',
      'Linéaire ou exponentielle ?',
      'Lineare o esponenziale?',
      'Linear or exponential?',
      'Linear u exponenzial?',
    ),
  },
]

export const GROWTH_TAG = {
  linear: 'fn.exp.growth.linear',
  rateAsFactor: 'fn.exp.growth.decay-factor-is-rate',
  startTimesFactor: 'fn.exp.growth.start-times-factor',
  factorAsPercent: 'fn.exp.growth.factor-as-percent',
  rootSkipped: 'fn.exp.growth.root-skipped',
} as const

const K = 'fn.exp.growth'
const CENT = rat(1, 100)

/** The factor 1 ± p/100 as a rational. */
export const factorOf = (dir: Dir, p10: number): Rational =>
  rat(1000 + (dir === 'up' ? p10 : -p10), 1000)
const pOf = (p10: number): Rational => rat(p10, 10)
const num = (v: Rational | number): Expr => E.num(typeof v === 'number' ? rat(v) : v)
const toN = (v: Rational): number => v.n / v.d

/** Options of a table item before rotation. */
const TABLE_KINDS = ['lin', 'exp', 'neither'] as const

// Values ---------------------------------------------------------------------------------

function afterValue(d: Extract<GrowthData, { form: 'after' }>): number {
  return d.a * toN(factorOf(d.dir, d.p10)) ** d.n
}

/** The rounding of an 'after' item: whole people, else hundredths. */
const afterPlaces = (ctx: GrowthContext): number => (ctx === 'town' ? 0 : 2)

const monthsValue = (d: Extract<GrowthData, { form: 'months' }>): number =>
  d.a * toN(factorOf('up', d.p10)) ** (d.m / 12)

const eulerValue = (d: Extract<GrowthData, { form: 'euler' }>): number =>
  d.a * Math.exp((d.k100 / 100) * d.at)

/** b of a term-two item. */
const twoBase = (d: Extract<GrowthData, { form: 'term-two' }>): Rational => rat(d.bn, d.bd)
/** f(xᵢ) of a term-two item. */
const twoValue = (d: Extract<GrowthData, { form: 'term-two' }>, at: number): Rational =>
  R.mul(rat(d.a), R.pow(twoBase(d), at))

/** a·bˣ as an expression. */
const termExpr = (a: Rational | number, b: Rational): Expr => E.mul(num(a), E.pow(num(b), x))

function answerOf(d: GrowthData): AnswerSpec {
  switch (d.form) {
    case 'to-factor':
      return { kind: 'number', value: factorOf(d.dir, d.p10) }
    case 'to-rate':
      return { kind: 'number', value: d.dir === 'up' ? pOf(d.p10) : R.neg(pOf(d.p10)) }
    case 'after':
      return d.ctx === 'town'
        ? { kind: 'number', value: rounded(afterValue(d), 0), tolerance: rat(1) }
        : d.ctx === 'money'
          ? { kind: 'number', value: rounded(afterValue(d)), places: 2, tolerance: CENT }
          : { kind: 'number', value: rounded(afterValue(d)), tolerance: CENT }
    case 'term-rate':
      return { kind: 'expression', value: termExpr(d.a, factorOf(d.dir, d.p10)) }
    case 'term-two':
      return { kind: 'expression', value: termExpr(d.a, twoBase(d)) }
    case 'months':
      return { kind: 'number', value: rounded(monthsValue(d)), places: 2, tolerance: CENT }
    case 'euler':
      return { kind: 'number', value: rounded(eulerValue(d)), tolerance: CENT }
    case 'table':
      return {
        kind: 'choice',
        count: 3,
        correct: shownIndex(TABLE_KINDS.indexOf(d.kind), d.rot, 3),
      }
  }
}

// Bugs (theory.md section 6) -------------------------------------------------------------

function bugsOf(d: GrowthData): BugDef[] {
  const spec = answerOf(d)
  switch (d.form) {
    case 'to-factor':
      return numberBugs(factorOf(d.dir, d.p10), undefined, [
        { tag: GROWTH_TAG.rateAsFactor, value: d.dir === 'down' ? rat(d.p10, 1000) : undefined },
      ])
    case 'to-rate': {
      const correct = d.dir === 'up' ? pOf(d.p10) : R.neg(pOf(d.p10))
      return signedBugs(correct, [
        { tag: GROWTH_TAG.factorAsPercent, value: R.mul(rat(100), factorOf(d.dir, d.p10)) },
      ])
    }
    case 'after': {
      if (spec.kind !== 'number') return []
      const places = afterPlaces(d.ctx)
      const p = d.p10 / 1000
      const linear = d.a * (1 + (d.dir === 'up' ? 1 : -1) * d.n * p)
      const prod = (d.a * toN(factorOf(d.dir, d.p10))) ** d.n
      return numberBugs(spec.value, spec.tolerance, [
        { tag: GROWTH_TAG.linear, value: linear > 0 ? rounded(linear, places) : undefined },
        {
          tag: GROWTH_TAG.rateAsFactor,
          value: d.dir === 'down' ? rounded(d.a * p ** d.n, places) : undefined,
        },
        { tag: GROWTH_TAG.startTimesFactor, value: prod < 1e9 ? rounded(prod, places) : undefined },
      ])
    }
    case 'term-rate': {
      const correct = { kind: 'expression' as const, value: termExpr(d.a, factorOf(d.dir, d.p10)) }
      const p = rat(d.p10, 1000)
      const step = E.mul(num(p), x)
      const linear = E.mul(
        num(d.a),
        E.group(d.dir === 'up' ? E.add(E.num(1), step) : E.sub(E.num(1), step)),
      )
      return distinctBugs(correct, [
        { tag: GROWTH_TAG.linear, answer: { kind: 'expression', value: linear } },
        d.dir === 'down'
          ? {
              tag: GROWTH_TAG.rateAsFactor,
              answer: { kind: 'expression', value: termExpr(d.a, p) },
            }
          : undefined,
      ])
    }
    case 'term-two': {
      if (d.dx < 2) return []
      const big = R.pow(twoBase(d), d.dx)
      const start = R.div(twoValue(d, d.x1), R.pow(big, d.x1))
      return distinctBugs({ kind: 'expression', value: termExpr(d.a, twoBase(d)) }, [
        {
          tag: GROWTH_TAG.rootSkipped,
          answer: { kind: 'expression', value: termExpr(start, big) },
        },
      ])
    }
    case 'months': {
      const linear = d.a * (1 + ((d.p10 / 1000) * d.m) / 12)
      return numberBugs(rounded(monthsValue(d)), CENT, [
        { tag: GROWTH_TAG.linear, value: rounded(linear) },
      ])
    }
    case 'euler': {
      const prod = (d.a * Math.E) ** ((d.k100 / 100) * d.at)
      return numberBugs(rounded(eulerValue(d)), CENT, [
        { tag: GROWTH_TAG.startTimesFactor, value: prod < 1e9 ? rounded(prod) : undefined },
      ])
    }
    case 'table':
      return d.kind === 'exp'
        ? [{ tag: GROWTH_TAG.linear, answer: { kind: 'choice', index: shownIndex(0, d.rot, 3) } }]
        : []
  }
}

// Generation -----------------------------------------------------------------------------

/** p (in tenths) of percent items: mostly whole, sometimes x.5. */
function pickP10(rng: Rng, max: number): number {
  return rng.chance(0.7) ? 10 * rng.int(1, max) : 10 * rng.int(0, Math.min(9, max - 1)) + 5
}

const TWO_BASES: readonly (readonly [number, number])[] = [
  [3, 2],
  [6, 5],
  [4, 5],
  [2, 1],
  [1, 2],
  [5, 4],
  [3, 4],
  [3, 1],
]

const TABLE_BASES: readonly (readonly [number, number])[] = [
  [2, 1],
  [3, 1],
  [1, 2],
  [3, 2],
  [5, 4],
  [4, 5],
]

function candidate(level: GrowthLevel, rng: Rng): GrowthData {
  switch (level.stage) {
    case 'factor': {
      const dir: Dir = rng.chance(0.5) ? 'up' : 'down'
      return {
        form: rng.chance(0.5) ? 'to-factor' : 'to-rate',
        dir,
        p10: pickP10(rng, dir === 'up' ? 50 : 49),
      }
    }
    case 'after': {
      const ctx = rng.pick(['money', 'town', 'drug'] as const)
      if (ctx === 'money')
        return {
          form: 'after',
          ctx,
          dir: 'up',
          a: 500 * rng.int(2, 100),
          p10: 5 * rng.int(1, 10),
          n: rng.int(2, 30),
        }
      if (ctx === 'town')
        return {
          form: 'after',
          ctx,
          dir: rng.chance(0.6) ? 'up' : 'down',
          a: 100 * rng.int(10, 400),
          p10: 5 * rng.int(1, 8),
          n: rng.int(2, 20),
        }
      return {
        form: 'after',
        ctx,
        dir: 'down',
        a: 50 * rng.int(2, 16),
        p10: 10 * rng.int(5, 30),
        n: rng.int(2, 12),
      }
    }
    case 'term': {
      if (rng.chance(0.4)) {
        const dir: Dir = rng.chance(0.6) ? 'up' : 'down'
        return {
          form: 'term-rate',
          dir,
          a: rng.pick([20, 50, 80, 100, 120, 150, 200, 250, 300, 400, 500, 800, 1000, 1200, 2000]),
          p10: pickP10(rng, dir === 'up' ? 30 : 40),
        }
      }
      const [bn, bd] = rng.pick(TWO_BASES)
      const dx = rng.weighted([
        [1, 0.6],
        [2, 1],
        [3, 0.7],
      ] as const)
      const x1 = rng.chance(0.65) ? 0 : 1
      const m = rng.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 40, 50, 100])
      return { form: 'term-two', a: m * bd ** (x1 + dx), bn, bd, x1, dx }
    }
    case 'units': {
      if (rng.chance(0.5)) {
        let m = rng.int(3, 47)
        if (m % 12 === 0) m += rng.int(1, 5)
        return { form: 'months', a: 500 * rng.int(2, 40), p10: 5 * rng.int(1, 10), m }
      }
      return {
        form: 'euler',
        a: rng.pick([10, 20, 25, 40, 50, 80, 100, 120, 150, 200, 250, 500]),
        k100: 5 * rng.int(1, 10) * (rng.chance(0.6) ? 1 : -1),
        at: rng.int(1, 10),
      }
    }
    case 'table': {
      const kind = rng.pick(TABLE_KINDS)
      const rot = rng.int(0, 2)
      if (kind === 'exp') {
        const [bn, bd] = rng.pick(TABLE_BASES)
        const a = bd ** 3 * rng.int(1, bd === 1 ? 30 : 6)
        return {
          form: 'table',
          kind,
          rot,
          ys: [0, 1, 2, 3].map((i) => toN(R.mul(rat(a), R.pow(rat(bn, bd), i)))),
        }
      }
      if (kind === 'lin') {
        const d = rng.chance(0.6) ? rng.int(2, 25) : -rng.int(2, 12)
        const y0 = d > 0 ? rng.int(2, 60) : rng.int(-3 * d + 2, -3 * d + 60)
        return { form: 'table', kind, rot, ys: [0, 1, 2, 3].map((i) => y0 + d * i) }
      }
      const c = rng.chance(0.7) ? rng.int(1, 8) : -rng.int(1, 3)
      const y0 = c > 0 ? rng.int(1, 40) : rng.int(-9 * c + 2, -9 * c + 40)
      return { form: 'table', kind, rot, ys: [0, 1, 2, 3].map((i) => y0 + c * i * i) }
    }
  }
}

const FORMS: Readonly<Record<Stage, readonly GrowthData['form'][]>> = {
  factor: ['to-factor', 'to-rate'],
  after: ['after'],
  term: ['term-rate', 'term-two'],
  units: ['months', 'euler'],
  table: ['table'],
}

function problems(d: GrowthData, level: GrowthLevel): string[] {
  const out: string[] = []
  if (!FORMS[level.stage].includes(d.form)) out.push(`form ${d.form} not at this level`)
  const inRange = (v: number, lo: number, hi: number, what: string) => {
    if (!Number.isInteger(v) || v < lo || v > hi) out.push(`${what} outside ${lo}–${hi}`)
  }
  switch (d.form) {
    case 'to-factor':
    case 'to-rate':
      inRange(d.p10, 5, 500, 'p (tenths)')
      if (d.p10 % 5 !== 0) out.push('p with one decimal, 0 or 5')
      if (d.dir === 'down' && d.p10 >= 500) out.push('decay below 50 %')
      break
    case 'after':
      inRange(d.n, 2, 30, 'n')
      if (d.a < 100 || d.a > 50_000) out.push('a outside 100–50 000')
      inRange(d.p10, 5, 300, 'p (tenths)')
      if (d.ctx === 'money' && d.dir !== 'up') out.push('money grows')
      break
    case 'term-rate':
      inRange(d.p10, 5, 400, 'p (tenths)')
      break
    case 'term-two': {
      inRange(d.dx, 1, 3, 'Δx')
      if (!TWO_BASES.some(([n, m]) => n === d.bn && m === d.bd)) out.push('base not in the list')
      const y1 = twoValue(d, d.x1)
      const y2 = twoValue(d, d.x1 + d.dx)
      if (y1.d !== 1 || y2.d !== 1) out.push('whole values')
      if (toN(y1) > 1e6 || toN(y2) > 1e6) out.push('values up to a million')
      break
    }
    case 'months':
      inRange(d.m, 3, 47, 'months')
      if (d.m % 12 === 0) out.push('months not a whole number of years')
      break
    case 'euler':
      inRange(Math.abs(d.k100), 5, 50, 'k (hundredths)')
      inRange(d.at, 1, 10, 't')
      break
    case 'table': {
      const [y0, y1, y2, y3] = d.ys as [number, number, number, number]
      if (d.ys.some((y) => !Number.isInteger(y) || y <= 0)) out.push('positive whole values')
      const lin = y1 - y0 === y2 - y1 && y2 - y1 === y3 - y2
      const exp = y1 * y1 === y0 * y2 && y2 * y2 === y1 * y3
      const kind = lin ? 'lin' : exp ? 'exp' : 'neither'
      if (kind !== d.kind) out.push('table does not match its kind')
      if (y0 === y1) out.push('constant table')
      inRange(d.rot, 0, 2, 'rotation')
      break
    }
  }
  return out
}

const FALLBACK: Readonly<Record<Stage, GrowthData>> = {
  factor: { form: 'to-factor', dir: 'up', p10: 30 },
  after: { form: 'after', ctx: 'money', dir: 'up', a: 5000, p10: 15, n: 10 },
  term: { form: 'term-two', a: 200, bn: 3, bd: 2, x1: 0, dx: 2 },
  units: { form: 'euler', a: 50, k100: 30, at: 4 },
  table: { form: 'table', kind: 'exp', ys: [8, 12, 18, 27], rot: 1 },
}

// Texts ----------------------------------------------------------------------------------

/** "f(x) = a·bˣ". */
const fEq = (body: Expr) => E.eq(fx, body)
const tVar = E.v('t')

function tableRows(d: Extract<GrowthData, { form: 'table' }>): (string | number)[][] {
  return [
    ['x', 0, 1, 2, 3],
    ['y', ...d.ys],
  ]
}

function render(d: GrowthData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'to-factor':
      return {
        ...t.say(`${K}.prompt.to-factor`, { dir: d.dir, p: pOf(d.p10) }),
        input: { kind: 'number', keypad: 'decimal', before: `${t.math(E.v('b'))} =` },
      }
    case 'to-rate':
      return {
        ...t.say(`${K}.prompt.to-rate`, { b: factorOf(d.dir, d.p10) }),
        details: t.say(`${K}.details.to-rate`),
        input: { kind: 'number', keypad: 'signed', unit: { text: '%' } },
      }
    case 'after': {
      const args = { a: d.a, p: pOf(d.p10), n: d.n, dir: d.dir }
      return {
        ...t.say(`${K}.prompt.after.${d.ctx}`, args),
        input:
          d.ctx === 'money'
            ? { kind: 'number', keypad: 'decimal', unit: { text: 'Fr.', before: true } }
            : d.ctx === 'drug'
              ? { kind: 'number', keypad: 'decimal', unit: { text: 'mg' } }
              : { kind: 'number', keypad: 'digits' },
      }
    }
    case 'term-rate':
      return {
        ...t.say(`${K}.prompt.term-rate`, { a: d.a, p: pOf(d.p10), dir: d.dir }),
        input: { kind: 'expression', variables: ['x'], before: `${t.math(fx)} =` },
      }
    case 'term-two':
      return {
        ...t.say(`${K}.prompt.term-two`, {
          f: fEq(E.mul(E.v('a'), E.pow(E.v('b'), x))),
          v1: E.eq(fAt(t, d.x1), num(twoValue(d, d.x1))),
          v2: E.eq(fAt(t, d.x1 + d.dx), num(twoValue(d, d.x1 + d.dx))),
        }),
        input: { kind: 'expression', variables: ['x'], before: `${t.math(fx)} =` },
      }
    case 'months':
      return {
        ...t.say(`${K}.prompt.months`, { a: d.a, p: pOf(d.p10), m: d.m }),
        input: { kind: 'number', keypad: 'decimal', unit: { text: 'Fr.', before: true } },
      }
    case 'euler':
      return {
        ...t.say(`${K}.prompt.euler`, {
          f: E.eq(E.mul(E.v('f'), E.group(tVar)), eulerTerm(d.a, d.k100, tVar)),
          at: fAt(t, d.at),
        }),
        input: { kind: 'number', keypad: 'decimal' },
      }
    case 'table': {
      const options = TABLE_KINDS.map((kind) => t.msg(`${K}.option.table`, { kind }))
      return {
        ...t.say(`${K}.prompt.table`),
        scenes: [{ type: 'table', rows: tableRows(d), firstColumnHeader: true }],
        input: { kind: 'choice', options: rotate(options, d.rot) },
      }
    }
  }
}

/** a·e^(k·t). */
const eulerTerm = (a: number, k100: number, at: Expr): Expr =>
  E.mul(E.num(a), E.pow(EULER, E.mul(E.num(rat(k100, 100)), at)))

const result = (t: Toolkit, r: Said | Expr | Equation): Step =>
  t.say('common.result', { result: r })

function factorStep(t: Toolkit, dir: Dir, p10: number): Step {
  const p = pOf(p10)
  const b = factorOf(dir, p10)
  const pct = R.mul(b, rat(100))
  return {
    ...t.say(`${K}.step.factor`, { dir, p, pct }),
    math: `b = ${t.latex(E.num(pct))}\\,\\% = ${t.latex(E.num(b))}`,
  }
}

function explain(d: GrowthData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'to-factor':
      return [
        factorStep(t, d.dir, d.p10),
        t.say(`${K}.step.factor-check`, { dir: d.dir }),
        result(t, E.eq(E.v('b'), E.num(factorOf(d.dir, d.p10)))),
      ]
    case 'to-rate': {
      const b = factorOf(d.dir, d.p10)
      const pct = R.mul(b, rat(100))
      return [
        t.say(`${K}.step.rate`, { b, pct }),
        {
          ...t.say(`${K}.step.rate-diff`, { dir: d.dir, p: pOf(d.p10) }),
          math: `${t.latex(E.num(pct))}\\,\\% - 100\\,\\% = ${t.latex(E.num(d.dir === 'up' ? pOf(d.p10) : R.neg(pOf(d.p10))))}\\,\\%`,
        },
      ]
    }
    case 'after': {
      const b = factorOf(d.dir, d.p10)
      const v = rounded(afterValue(d), afterPlaces(d.ctx))
      return [
        factorStep(t, d.dir, d.p10),
        {
          ...t.say(`${K}.step.after`, { n: d.n }),
          math: `${t.latex(E.mul(E.num(d.a), E.pow(E.num(b), E.num(d.n))))}${APPROX}${t.latex(E.num(v))}`,
        },
        t.say(`${K}.step.after-result.${d.ctx}`, { v }),
      ]
    }
    case 'term-rate': {
      const b = factorOf(d.dir, d.p10)
      return [
        t.say(`${K}.step.start`, { f0: E.eq(fAt(t, 0), E.num(d.a)) }),
        factorStep(t, d.dir, d.p10),
        result(t, fEq(termExpr(d.a, b))),
      ]
    }
    case 'term-two': {
      const b = twoBase(d)
      const x2 = d.x1 + d.dx
      const y1 = twoValue(d, d.x1)
      const y2 = twoValue(d, x2)
      const big = R.pow(b, d.dx)
      const steps: Step[] = [
        {
          ...t.say(`${K}.step.divide`, { dx: d.dx }),
          math: `\\frac{${t.latex(fAt(t, x2))}}{${t.latex(fAt(t, d.x1))}} = ${t.latex(E.frac(num(y2), num(y1)))} = ${t.latex(num(big))} = b^{${d.dx}}`,
        },
      ]
      if (d.dx > 1)
        steps.push({
          ...t.say(`${K}.step.root`, { dx: d.dx }),
          math: `b = ${d.dx === 2 ? `\\sqrt{${t.latex(num(big))}}` : `\\sqrt[${d.dx}]{${t.latex(num(big))}}`} = ${t.latex(num(b))}`,
        })
      else steps.push(t.say(`${K}.step.one-step`, { b }))
      if (d.x1 === 0) steps.push(t.say(`${K}.step.start`, { f0: E.eq(fAt(t, 0), E.num(d.a)) }))
      else
        steps.push({
          ...t.say(`${K}.step.back`),
          math: `a = \\frac{${t.latex(num(y1))}}{${t.latex(num(b))}} = ${t.latex(E.num(d.a))}`,
        })
      steps.push(result(t, fEq(termExpr(d.a, b))))
      return steps
    }
    case 'months': {
      const b = factorOf('up', d.p10)
      const v = rounded(monthsValue(d))
      return [
        factorStep(t, 'up', d.p10),
        {
          ...t.say(`${K}.step.months`, { m: d.m }),
          math: `t = ${t.latex(E.frac(E.num(d.m), E.num(12)))}`,
        },
        {
          ...t.say(`${K}.step.months-value`),
          math: `${t.latex(E.mul(E.num(d.a), E.pow(E.num(b), E.frac(E.num(d.m), E.num(12)))))}${APPROX}${t.latex(E.num(v))}`,
        },
        t.say(`${K}.step.after-result.money`, { v }),
      ]
    }
    case 'euler': {
      const v = rounded(eulerValue(d))
      const kt = rat(d.k100 * d.at, 100)
      return [
        {
          ...t.say(`${K}.step.euler`, { at: d.at }),
          math: `${t.latex(fAt(t, d.at))} = ${t.latex(eulerTerm(d.a, d.k100, E.num(d.at)))} = ${t.latex(E.mul(E.num(d.a), E.pow(EULER, E.num(kt))))}${APPROX}${t.latex(E.num(v))}`,
        },
        t.say(`${K}.step.euler-key`),
        result(t, {
          text: `$${t.latex(fAt(t, d.at))}${APPROX}${t.latex(E.num(v))}$`,
          spoken: `${t.speak(fAt(t, d.at))} ${t.msg(`${K}.sp.approx`)} ${t.speak(v)}`,
        }),
      ]
    }
    case 'table': {
      const ys = d.ys
      const diffs = ys.slice(1).map((y, i) => y - ys[i]!)
      const ratios = ys.slice(1).map((y, i) => rat(y, ys[i]))
      const list = (vs: readonly (number | Rational)[]): Said => {
        const exprs = vs.map((v) => num(v))
        return {
          text: exprs.map((e) => t.math(e)).join(', '),
          spoken: exprs.map((e) => t.speak(e)).join(', '),
        }
      }
      return [
        t.say(`${K}.step.diffs`, { list: list(diffs) }),
        t.say(`${K}.step.ratios`, { list: list(ratios) }),
        t.say(`${K}.step.table-result`, {
          kind: d.kind,
          d: diffs[0]!,
          b: ratios[0]!,
        }),
      ]
    }
  }
}

function hints(d: GrowthData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'to-factor':
    case 'to-rate':
      return [t.say(`${K}.hint.hundred`), t.say(`${K}.hint.factor`)]
    case 'after':
      return [t.say(`${K}.hint.factor-first`), t.say(`${K}.hint.power`, { n: d.n })]
    case 'term-rate':
      return [t.say(`${K}.hint.term`), t.say(`${K}.hint.factor-first`)]
    case 'term-two':
      return [t.say(`${K}.hint.divide`), t.say(`${K}.hint.root`, { dx: d.dx })]
    case 'months':
      return [t.say(`${K}.hint.months`), t.say(`${K}.hint.power-months`)]
    case 'euler':
      return [t.say(`${K}.hint.euler`), t.say(`${K}.hint.euler-key`)]
    case 'table':
      return [t.say(`${K}.hint.table`), t.say(`${K}.hint.table-ratio`)]
  }
}

function feedback(tag: string, d: GrowthData, t: Toolkit): Said | undefined {
  switch (tag) {
    case GROWTH_TAG.linear:
      return d.form === 'table'
        ? t.say(`${K}.feedback.linear-table`)
        : t.say(`${K}.feedback.linear`, { dir: 'dir' in d ? d.dir : 'up' })
    case GROWTH_TAG.rateAsFactor: {
      if (!('p10' in d) || !('dir' in d)) return undefined
      const b = factorOf(d.dir, d.p10)
      return t.say(`${K}.feedback.decay-factor-is-rate`, {
        p: pOf(d.p10),
        rest: R.mul(b, rat(100)),
        b,
      })
    }
    case GROWTH_TAG.startTimesFactor:
      return t.say(`${K}.feedback.start-times-factor`)
    case GROWTH_TAG.factorAsPercent: {
      if (d.form !== 'to-rate') return undefined
      const b = factorOf(d.dir, d.p10)
      return t.say(`${K}.feedback.factor-as-percent`, { b, pct: R.mul(b, rat(100)) })
    }
    case GROWTH_TAG.rootSkipped:
      return d.form === 'term-two' ? t.say(`${K}.feedback.root-skipped`, { dx: d.dx }) : undefined
    default:
      return undefined
  }
}

export const fnExpGrowthGenerator = defineGenerator({
  id: 'fn.exp.growth.basic',
  skill: 'fn.exp.growth',
  levels: LEVELS,
  generate(level, rng): GrowthData {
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

/** Classic examples for lessons and the summary. */
export const SAVINGS: GrowthData = {
  form: 'after',
  ctx: 'money',
  dir: 'up',
  a: 5000,
  p10: 15,
  n: 10,
}
export const TWO_VALUES: GrowthData = { form: 'term-two', a: 200, bn: 3, bd: 2, x1: 0, dx: 2 }
export const TABLE_EXAMPLE: GrowthData = { form: 'table', kind: 'exp', ys: [8, 12, 18, 27], rot: 0 }
