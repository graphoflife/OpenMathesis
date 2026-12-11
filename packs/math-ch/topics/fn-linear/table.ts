/**
 * fn.table.basic (theory.md section 3, fn.table): a Wertetabelle with one asked cell.
 *
 * L1 rule y = mx + q (sometimes in words), m from 2 to 5, q from 1 to 5, x from 0 to 4; L2 x values with gaps
 * (0, 2, 5, 10); L3 negative x or negative m; L4 find x for a given y; L5 continue a table without
 * its rule (the step per column, then the gap to the asked x).
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type BugDef,
  type LevelDef,
  type Step,
  type TableScene,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { anyNegative, factor, insertTerm, label, lineEq, lineTerm, x } from './shared.ts'

type Form = 'rule' | 'find-x' | 'continue'

export interface FnTableData {
  readonly form: Form
  readonly m: number
  readonly q: number
  /** x values in increasing order. */
  readonly xs: readonly number[]
  /** Index of the asked column. */
  readonly ask: number
  /** The rule in words ("multiply by 2, then add 1") instead of an equation. */
  readonly words: boolean
}

interface TableLevel extends LevelDef {
  readonly stage: 1 | 2 | 3 | 4 | 5
}

const LEVELS: readonly TableLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Regel mit kleinen Zahlen',
      'Règle avec de petits nombres',
      'Regola con numeri piccoli',
      'Rule with small numbers',
      'Regla cun pitschens dumbers',
    ),
  },
  {
    b: -0.5,
    stage: 2,
    names: localized(
      'x-Werte mit Lücken',
      'Valeurs de x avec des sauts',
      'Valori di x con salti',
      'x values with gaps',
      'Valurs x cun largias',
    ),
  },
  {
    b: 0.1,
    stage: 3,
    names: localized(
      'Mit negativen Zahlen',
      'Avec des nombres négatifs',
      'Con numeri negativi',
      'With negative numbers',
      'Cun dumbers negativs',
    ),
  },
  {
    b: 0.7,
    stage: 4,
    names: localized(
      'x zu einem y-Wert finden',
      'Trouver x pour une valeur de y',
      'Trovare x per un valore di y',
      'Find x for a value of y',
      'Chattar x per ina valur y',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Tabelle ohne Regel fortsetzen',
      'Continuer un tableau sans règle',
      'Continuare una tabella senza regola',
      'Continue a table without its rule',
      'Cuntinuar ina tabella senza regla',
    ),
  },
]

const yOf = (d: FnTableData, x0: number) => d.m * x0 + d.q
const asked = (d: FnTableData) => d.xs[d.ask]!
const answerOf = (d: FnTableData) => (d.form === 'find-x' ? asked(d) : yOf(d, asked(d)))

function candidate(stage: TableLevel['stage'], rng: Rng): FnTableData {
  switch (stage) {
    case 1:
      return {
        form: 'rule',
        m: rng.int(2, 5),
        q: rng.int(1, 5),
        xs: [0, 1, 2, 3, 4],
        ask: rng.int(2, 4),
        words: rng.chance(0.5),
      }
    case 2: {
      const rest = rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3).sort((a, b) => a - b)
      const xs = [0, ...rest]
      const gaps = [1, 2, 3].filter((i) => xs[i]! - xs[i - 1]! !== 1)
      return {
        form: 'rule',
        m: rng.int(2, 5),
        q: rng.int(0, 9),
        xs,
        ask: gaps.length ? rng.pick(gaps) : 3,
        words: false,
      }
    }
    case 3: {
      const xs = rng.sample([-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6], 4).sort((a, b) => a - b)
      const negatives = [1, 2, 3].filter((i) => xs[i]! < 0)
      const ask = negatives.length && rng.chance(0.75) ? rng.pick(negatives) : rng.int(1, 3)
      return {
        form: 'rule',
        m: (rng.chance(0.4) ? -1 : 1) * rng.int(2, 5),
        q: rng.pick([-1, 1]) * rng.int(1, 10),
        xs,
        ask,
        words: false,
      }
    }
    case 4: {
      const xs = rng
        .sample([-6, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 10], 4)
        .sort((a, b) => a - b)
      return {
        form: 'find-x',
        m: rng.pick([-1, 1]) * rng.int(2, 5),
        q: rng.pick([-1, 1]) * rng.int(1, 10),
        xs,
        ask: rng.int(1, 3),
        words: false,
      }
    }
    case 5: {
      const x1 = rng.int(-2, 3)
      const gap = rng.int(2, 5)
      return {
        form: 'continue',
        m: rng.pick([-1, 1]) * rng.int(1, 5),
        q: rng.pick([-1, 1]) * rng.int(1, 10),
        xs: [x1, x1 + 1, x1 + 2, x1 + 2 + gap],
        ask: 3,
        words: false,
      }
    }
  }
}

function fits(d: FnTableData, level: TableLevel): string[] {
  const problems: string[] = []
  const x0 = asked(d)
  const ys = d.xs.map((v) => yOf(d, v))
  if (ys.some((v) => Math.abs(v) > 60)) problems.push('y from −60 to 60')
  if (d.m === 0) problems.push('m ≠ 0')
  if (d.xs.some((v, i) => i > 0 && v <= d.xs[i - 1]!)) problems.push('x increasing')
  const gap = d.ask > 0 ? x0 - d.xs[d.ask - 1]! : 1
  switch (level.stage) {
    case 1:
      if (d.m < 2 || d.m > 5 || d.q < 1 || d.q > 5) problems.push('m from 2 to 5, q from 1 to 5')
      if (d.form !== 'rule' || d.ask < 2) problems.push('rule, a filled cell before the asked one')
      break
    case 2:
      if (d.form !== 'rule' || d.m < 1 || d.q < 0 || d.xs[0] !== 0) problems.push('positive rule')
      if (gap === 1) problems.push('a gap before the asked x')
      break
    case 3:
      if (d.form !== 'rule') problems.push('rule')
      if (x0 >= 0 && d.m > 0) problems.push('negative x or m')
      if (d.q === 0) problems.push('q ≠ 0')
      if (d.ask < 1) problems.push('a filled cell before the asked one')
      break
    case 4:
      if (d.form !== 'find-x' || Math.abs(d.m) < 2) problems.push('find x, |m| ≥ 2')
      if (ys[d.ask] === d.q || x0 === 0) problems.push('x = 0 is too easy')
      break
    case 5:
      if (d.form !== 'continue' || d.ask !== 3) problems.push('continue the table')
      if (d.xs[1]! - d.xs[0]! !== 1 || d.xs[2]! - d.xs[1]! !== 1 || gap < 2)
        problems.push('three columns in steps of 1, then a gap')
      break
  }
  return problems
}

const FALLBACK: Record<TableLevel['stage'], FnTableData> = {
  1: { form: 'rule', m: 2, q: 1, xs: [0, 1, 2, 3, 4], ask: 3, words: false },
  2: { form: 'rule', m: 3, q: 2, xs: [0, 2, 5, 10], ask: 2, words: false },
  3: { form: 'rule', m: 3, q: 2, xs: [-4, -2, 0, 3], ask: 1, words: false },
  4: { form: 'find-x', m: 3, q: -2, xs: [-1, 0, 4, 6], ask: 2, words: false },
  5: { form: 'continue', m: 3, q: 1, xs: [0, 1, 2, 5], ask: 3, words: false },
}

/** The table scene: cells before the asked one filled, the asked cell "?". */
function tableScene(d: FnTableData, solved = false): TableScene {
  const xRow: (string | number | null)[] = ['x']
  const yRow: (string | number | null)[] = ['y']
  d.xs.forEach((v, i) => {
    const yv = yOf(d, v)
    if (i === d.ask && !solved) {
      xRow.push(d.form === 'find-x' ? '?' : v)
      yRow.push(d.form === 'find-x' ? yv : '?')
    } else {
      xRow.push(v)
      yRow.push(d.form === 'find-x' || solved || i < d.ask ? yv : null)
    }
  })
  return { type: 'table', rows: [xRow, yRow], firstColumnHeader: true }
}

const TAG = {
  negativeX: 'fn.table.negative-x-sign',
  addedFirst: 'fn.table.added-first',
  stepPerCell: 'fn.table.step-per-cell',
} as const

function bugList(d: FnTableData): (BugDef | undefined)[] {
  if (d.form === 'find-x') return []
  const x0 = asked(d)
  const prev = d.ask > 0 ? d.xs[d.ask - 1]! : undefined
  const stepPerCell =
    prev !== undefined && x0 - prev !== 1
      ? { tag: TAG.stepPerCell, answer: numberValue(yOf(d, prev) + d.m) }
      : undefined
  if (d.form === 'continue') return [stepPerCell]
  return [
    x0 < 0 ? { tag: TAG.negativeX, answer: numberValue(d.m * -x0 + d.q) } : undefined,
    d.q !== 0 ? { tag: TAG.addedFirst, answer: numberValue(d.m * (x0 + d.q)) } : undefined,
    stepPerCell,
  ]
}

function prompt(d: FnTableData, t: Toolkit) {
  const eq = lineEq(rat(d.m), rat(d.q))
  if (d.form === 'continue') return t.say('fn.table.prompt.continue')
  if (d.form === 'find-x') return t.say('fn.table.prompt.find-x', { eq })
  if (d.words) return t.say('fn.table.prompt.words', { m: d.m, q: d.q })
  return t.say('fn.table.prompt', { eq })
}

function explainSteps(d: FnTableData, t: Toolkit): Step[] {
  const x0 = asked(d)
  const y0 = yOf(d, x0)
  const solved = tableScene(d, true)
  if (d.form === 'rule') {
    return [
      t.say('fn.table.step.insert', { x0, eq: E.eq(insertTerm(rat(d.m), d.q, x0), E.num(y0)) }),
      { ...t.say('fn.table.step.result', { x0, y0 }), scene: solved },
    ]
  }
  if (d.form === 'find-x') {
    const mx = E.mul(E.num(d.m), x)
    return [
      t.say('fn.table.step.equation', { eq: E.eq(lineTerm(rat(d.m), rat(d.q)), E.num(y0)) }),
      t.say('fn.table.step.minus-q', { eq: E.eq(mx, E.num(y0 - d.q)) }),
      t.say('fn.table.step.divide', { m: d.m, eq: E.eq(x, E.num(x0)) }),
      {
        ...t.say('fn.table.step.check', { eq: E.eq(insertTerm(rat(d.m), d.q, x0), E.num(y0)) }),
        scene: solved,
      },
    ]
  }
  const prev = d.xs[d.ask - 1]!
  const gap = x0 - prev
  return [
    t.say('fn.table.step.per-column', { dir: d.m < 0 ? 'down' : 'up', step: Math.abs(d.m) }),
    t.say('fn.table.step.gap', {
      from: prev,
      to: x0,
      gap,
      eq: E.eq(E.mul(E.num(gap), factor(d.m)), E.num(gap * d.m)),
    }),
    {
      ...t.say('fn.table.step.add', {
        eq: E.eq(E.add(E.num(yOf(d, prev)), E.num(gap * d.m)), E.num(y0)),
      }),
      scene: solved,
    },
  ]
}

export const fnTableGenerator = defineGenerator({
  id: 'fn.table.basic',
  skill: 'fn.table',
  levels: LEVELS,
  generate(level, rng): FnTableData {
    for (let attempt = 0; attempt < 200; attempt++) {
      const d = candidate(level.stage, rng)
      if (fits(d, level).length === 0) return d
    }
    return FALLBACK[level.stage]
  },
  check: (d: FnTableData, level) => fits(d, level),
  answer: (d) => ({ kind: 'number', value: rat(answerOf(d)) }),
  bugs: (d) => distinctBugs(numberValue(answerOf(d)), bugList(d)),
  render(d, t) {
    const ys = d.xs.map((v) => yOf(d, v))
    return {
      ...prompt(d, t),
      scenes: [tableScene(d)],
      input: {
        kind: 'number',
        keypad: anyNegative(d.m, d.q, ...d.xs, ...ys) ? 'signed' : 'digits',
        before: label(t, d.form === 'find-x' ? 'x' : 'y'),
      },
    }
  },
  explain: explainSteps,
  hints(d, t) {
    const x0 = asked(d)
    if (d.form === 'find-x') {
      return [
        t.say('fn.table.hint.find-x', { y0: yOf(d, x0) }),
        t.say('fn.table.hint.equation', {
          eq: E.eq(lineTerm(rat(d.m), rat(d.q)), E.num(yOf(d, x0))),
        }),
      ]
    }
    if (d.form === 'continue') {
      const prev = d.xs[d.ask - 1]!
      return [
        t.say('fn.table.hint.step'),
        t.say('fn.table.hint.gap', { from: prev, to: x0, gap: x0 - prev }),
      ]
    }
    return [
      t.say('fn.table.hint.insert', { x0 }),
      t.say('fn.table.hint.calc', { expr: insertTerm(rat(d.m), d.q, x0) }),
    ]
  },
  feedback(tag, d, t) {
    const x0 = asked(d)
    switch (tag) {
      case TAG.negativeX:
        return t.say('fn.table.feedback.negative-x-sign', {
          product: E.eq(E.mul(E.num(d.m), factor(x0)), E.num(d.m * x0)),
        })
      case TAG.addedFirst:
        return t.say('fn.table.feedback.added-first', {
          product: E.eq(E.mul(E.num(d.m), factor(x0)), E.num(d.m * x0)),
          q: d.q,
        })
      case TAG.stepPerCell: {
        const prev = d.xs[d.ask - 1]!
        return t.say('fn.table.feedback.step-per-cell', {
          from: prev,
          to: x0,
          gap: x0 - prev,
          total: E.eq(E.mul(E.num(x0 - prev), factor(d.m)), E.num((x0 - prev) * d.m)),
        })
      }
      default:
        return undefined
    }
  },
})
