/**
 * qty.prop.table: complete a proportional table (one asked cell) by doubling or halving (L1), a whole
 * factor 3–10 or the unit column (L2), a factor that is not whole, through a common divisor (L3);
 * decide whether a table is proportional (L4, yes / no). Theory note sections 3, 5 and 6.
 */
import { gcd, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  moneyAnswer,
  moneyInput,
  numberValue,
  unitInput,
  type LevelDef,
  type Said,
  type TableScene,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { NNBSP } from '../../src/lib.ts'
import { labelInput, moneyValue } from './shared.ts'

export type TableCtx = 'tickets' | 'tap' | 'printer' | 'apples'
type Stage = 'double' | 'factor' | 'ratio' | 'decide'

/** Money contexts keep y in Rappen. */
const MONEY: Readonly<Record<TableCtx, boolean>> = {
  tickets: true,
  tap: false,
  printer: false,
  apples: true,
}

/** Unit values per context (Rappen for money). */
const UNIT_VALUES: Readonly<Record<TableCtx, readonly number[]>> = {
  tickets: [3, 4, 5, 6, 7, 8, 9, 10, 12, 15].map((f) => 100 * f),
  tap: [2, 3, 4, 5, 6, 8, 10, 12],
  printer: [2, 3, 4, 5, 6, 8, 10],
  apples: [150, 180, 220, 240, 250, 280, 320, 350, 360, 420, 450, 480],
}

export interface TableData {
  readonly form: 'complete' | 'decide'
  readonly ctx: TableCtx
  readonly xs: readonly number[]
  /** Bottom row (Rappen for money); complete: ys[ask] is the answer. */
  readonly ys: readonly number[]
  /** complete: the asked column and the known column the explanation starts from. */
  readonly ask: number
  readonly from: number
  /** decide: how y depends on x. */
  readonly rule: 'proportional' | 'add' | 'linear'
}

interface TableLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly TableLevel[] = [
  {
    b: -1.2,
    stage: 'double',
    names: localized(
      'Verdoppeln und halbieren',
      'Doubler et partager en deux',
      'Raddoppiare e dimezzare',
      'Doubling and halving',
      'Dublegiar e mesegiar',
    ),
  },
  {
    b: -0.4,
    stage: 'factor',
    names: localized(
      'Faktor 3 bis 10, Wert für 1',
      'Facteur 3 à 10, valeur pour 1',
      'Fattore da 3 a 10, valore per 1',
      'Factor 3 to 10, value for 1',
      'Factur 3 fin 10, valur per 1',
    ),
  },
  {
    b: 0.4,
    stage: 'ratio',
    names: localized(
      'Faktor nicht ganz (4 → 6)',
      'Facteur non entier (4 → 6)',
      'Fattore non intero (4 → 6)',
      'Factor not whole (4 → 6)',
      'Factur betg entir (4 → 6)',
    ),
  },
  {
    b: 1.2,
    stage: 'decide',
    names: localized(
      'Ist die Tabelle proportional?',
      `Le tableau est-il proportionnel${NNBSP}?`,
      'La tabella è proporzionale?',
      'Is the table proportional?',
      'È la tabella proporziunala?',
    ),
  },
]

/** Two known columns (x1 known, x2 asked), sorted by x. */
function pair(ctx: TableCtx, k: number, x1: number, x2: number): TableData {
  const xs = x1 < x2 ? [x1, x2] : [x2, x1]
  return {
    form: 'complete',
    ctx,
    xs,
    ys: xs.map((x) => k * x),
    ask: xs.indexOf(x2),
    from: xs.indexOf(x1),
    rule: 'proportional',
  }
}

/** y stays at most 100 (in francs for money). */
const small = (ctx: TableCtx, y: number) => (MONEY[ctx] ? y <= 10000 : y <= 100)

function generateComplete(stage: Stage, rng: Rng): TableData {
  for (let i = 0; i < 200; i++) {
    const ctx = rng.pick<TableCtx>(
      stage === 'ratio' ? ['tickets', 'tap', 'printer', 'apples'] : ['tickets', 'tap', 'printer'],
    )
    const k = rng.pick(UNIT_VALUES[ctx])
    let x1: number
    let x2: number
    if (stage === 'double') {
      x1 = rng.int(1, 10)
      x2 = 2 * x1
      if (rng.chance(0.5)) [x1, x2] = [x2, x1]
    } else if (stage === 'factor') {
      const m = rng.int(3, 10)
      if (rng.chance(0.5)) {
        x1 = rng.int(1, 5)
        x2 = m * x1
      } else {
        x2 = rng.int(1, 3)
        x1 = m * x2
      }
    } else {
      const [a, b] = rng.pick(RATIOS)
      const g = rng.int(1, 4)
      x1 = g * a
      x2 = g * b
    }
    if (stage !== 'ratio' && !(small(ctx, k * x1) && small(ctx, k * x2))) continue
    return pair(ctx, k, x1, x2)
  }
  return pair('tap', 3, 2, 4)
}

/** Ratios x1 : x2 = a : b that are not whole either way. */
const RATIOS: readonly (readonly [number, number])[] = [
  [2, 3],
  [3, 2],
  [2, 5],
  [5, 2],
  [3, 4],
  [4, 3],
  [3, 5],
  [5, 3],
  [4, 5],
  [5, 4],
]

function generateDecide(rng: Rng): TableData {
  const s = rng.int(1, 3)
  const d = rng.int(1, 3)
  const xs = [0, 1, 2, 3].map((i) => s + i * d)
  const rule = rng.weighted<TableData['rule']>([
    ['proportional', 2],
    ['add', 1],
    ['linear', 1],
  ])
  let ys: number[]
  if (rule === 'proportional') {
    const k = rng.int(2, 9)
    ys = xs.map((x) => k * x)
  } else if (rule === 'add') {
    const c = rng.int(1, 9)
    ys = xs.map((x) => x + c)
  } else {
    const m = rng.int(2, 5)
    const c = rng.int(1, 6)
    ys = xs.map((x) => m * x + c)
  }
  return { form: 'decide', ctx: 'tap', xs, ys, ask: -1, from: -1, rule }
}

/** Bottom-row value as a number for messages. */
function yText(t: Toolkit, d: TableData, y: number): Said | number {
  return MONEY[d.ctx] ? t.money(y) : y
}

const HEADS: Readonly<Record<TableCtx, readonly [string, string]>> = {
  tickets: ['tickets', 'price'],
  tap: ['min', 'litres'],
  printer: ['min', 'pages'],
  apples: ['kg', 'price'],
}

/** The table scene; `filled` shows the answer instead of "?". */
function tableScene(t: Toolkit, d: TableData, filled = false): TableScene {
  if (d.form === 'decide') {
    return {
      type: 'table',
      rows: [
        ['x', ...d.xs],
        ['y', ...d.ys],
      ],
      firstColumnHeader: true,
    }
  }
  const [top, bottom] = HEADS[d.ctx]
  const anyCents = d.ys.some((y) => y % 100 !== 0)
  const cell = (y: number, i: number): string | number =>
    i === d.ask && !filled
      ? '?'
      : MONEY[d.ctx]
        ? anyCents
          ? t.money(y, { bare: true }).text
          : y / 100
        : y
  return {
    type: 'table',
    rows: [
      [t.msg(`qty.prop.table.head.${top}`), ...d.xs],
      [t.msg(`qty.prop.table.head.${bottom}`), ...d.ys.map(cell)],
    ],
    firstColumnHeader: true,
  }
}

/** Value with at most two decimals (in the context's display unit), else undefined. */
function upTo2(d: TableData, num: number, den: number) {
  if (MONEY[d.ctx]) return num % den === 0 ? moneyValue(num / den) : undefined
  return (num * 100) % den === 0 ? numberValue(rat(num, den)) : undefined
}

const stageOf = (d: TableData): Stage => {
  if (d.form === 'decide') return 'decide'
  const x1 = d.xs[d.from]!
  const x2 = d.xs[d.ask]!
  const big = Math.max(x1, x2)
  const little = Math.min(x1, x2)
  if (big % little !== 0) return 'ratio'
  return big === 2 * little ? 'double' : 'factor'
}

export const tableGenerator = defineGenerator({
  id: 'qty.prop.table.basic',
  skill: 'qty.prop.table',
  levels: LEVELS,
  generate: (level, rng): TableData =>
    level.stage === 'decide' ? generateDecide(rng) : generateComplete(level.stage, rng),
  check(d, level) {
    const problems: string[] = []
    if (stageOf(d) !== level.stage) problems.push(`item is not of the stage ${level.stage}`)
    if (d.xs.some((x, i) => i > 0 && x <= d.xs[i - 1]!)) problems.push('x must increase')
    if (d.form === 'complete') {
      const k = d.ys[0]! / d.xs[0]!
      if (d.ys.some((y, i) => y !== k * d.xs[i]!)) problems.push('table must be proportional')
      if (MONEY[d.ctx] && d.ys.some((y) => y % 5 !== 0)) problems.push('money in 5 Rp.')
      if (level.stage !== 'ratio' && d.ys.some((y) => !small(d.ctx, y)))
        problems.push('values up to 100')
    } else if (d.rule === 'proportional') {
      const k = d.ys[0]! / d.xs[0]!
      if (d.ys.some((y, i) => y !== k * d.xs[i]!)) problems.push('rule must hold')
    } else if (d.ys[0]! * d.xs[1]! === d.ys[1]! * d.xs[0]!)
      problems.push('must not be proportional')
    return problems
  },
  answer(d) {
    if (d.form === 'decide')
      return { kind: 'choice', count: 2, correct: d.rule === 'proportional' ? 0 : 1 }
    const y = d.ys[d.ask]!
    return MONEY[d.ctx] ? moneyAnswer(y) : { kind: 'number', value: rat(y) }
  },
  bugs(d) {
    if (d.form === 'decide') {
      return d.rule === 'proportional'
        ? []
        : [{ tag: 'qty.prop.table.constant-difference', answer: { kind: 'choice', index: 0 } }]
    }
    const x1 = d.xs[d.from]!
    const x2 = d.xs[d.ask]!
    const y1 = d.ys[d.from]!
    const y2 = d.ys[d.ask]!
    const step = MONEY[d.ctx] ? 100 : 1
    const correct = MONEY[d.ctx] ? moneyValue(y2) : numberValue(y2)
    const added = y1 + step * (x2 - x1)
    return distinctBugs(correct, [
      {
        tag: 'qty.prop.table.additive',
        answer: MONEY[d.ctx] ? moneyValue(added) : numberValue(added),
      },
      ((v) => (v ? { tag: 'qty.prop.table.operator-inverted', answer: v } : undefined))(
        upTo2(d, y1 * x1, x2),
      ),
    ])
  },
  render(d, t) {
    if (d.form === 'decide') {
      return {
        ...t.say('qty.prop.table.prompt.decide'),
        scenes: [tableScene(t, d)],
        input: {
          kind: 'choice',
          options: [t.msg('qty.prop.table.option.yes'), t.msg('qty.prop.table.option.no')],
        },
      }
    }
    const input =
      d.ctx === 'tap'
        ? unitInput(t, 'l', 'decimal')
        : d.ctx === 'printer'
          ? labelInput(t.msg('qty.prop.unit.pages'))
          : moneyInput(t)
    return {
      ...t.say(`qty.prop.table.prompt.${d.ctx}`),
      scenes: [tableScene(t, d)],
      input,
    }
  },
  explain(d, t) {
    if (d.form === 'decide') {
      if (d.rule === 'proportional') {
        return [
          {
            ...t.say('qty.prop.table.step.quotient', { k: d.ys[0]! / d.xs[0]! }),
            scene: tableScene(t, d),
          },
          t.say('qty.prop.table.step.yes', { k: d.ys[0]! / d.xs[0]! }),
        ]
      }
      const q1 = rat(d.ys[0]!, d.xs[0])
      const q2 = rat(d.ys[1]!, d.xs[1])
      const c = interceptOf(d)
      return [
        {
          ...t.say('qty.prop.table.step.quotients', {
            x1: d.xs[0]!,
            y1: d.ys[0]!,
            q1,
            x2: d.xs[1]!,
            y2: d.ys[1]!,
            q2,
          }),
          scene: tableScene(t, d),
        },
        t.say('qty.prop.table.step.zero', { c }),
        t.say('qty.prop.table.step.no'),
      ]
    }
    const x1 = d.xs[d.from]!
    const x2 = d.xs[d.ask]!
    const y1 = d.ys[d.from]!
    const y2 = d.ys[d.ask]!
    const done = { scene: tableScene(t, d, true) }
    if (stageOf(d) === 'ratio') {
      const g = gcd(x1, x2)
      const a = x1 / g
      const b = x2 / g
      const yg = y1 / a
      return [
        t.say('qty.prop.table.step.via', { x1, x2, g, a }),
        t.say('qty.prop.table.step.down', { y1: yText(t, d, y1), a, yg: yText(t, d, yg) }),
        {
          ...t.say('qty.prop.table.step.up', {
            g,
            b,
            x2,
            yg: yText(t, d, yg),
            y2: yText(t, d, y2),
          }),
          ...done,
        },
      ]
    }
    const up = x2 > x1
    const m = up ? x2 / x1 : x1 / x2
    return [
      t.say('qty.prop.table.step.top', { dir: up ? 'up' : 'down', x1, x2, m }),
      {
        ...t.say('qty.prop.table.step.bottom', {
          dir: up ? 'up' : 'down',
          y1: yText(t, d, y1),
          y2: yText(t, d, y2),
          m,
        }),
        ...done,
      },
    ]
  },
  hints(d, t) {
    if (d.form === 'decide')
      return [t.say('qty.prop.table.hint.decide'), t.say('qty.prop.table.hint.quotient')]
    const x1 = d.xs[d.from]!
    const x2 = d.xs[d.ask]!
    if (stageOf(d) === 'ratio') {
      const g = gcd(x1, x2)
      return [
        t.say('qty.prop.table.hint.same'),
        t.say('qty.prop.table.hint.via', { x1, g, a: x1 / g }),
      ]
    }
    const up = x2 > x1
    return [
      t.say('qty.prop.table.hint.same'),
      t.say('qty.prop.table.hint.factor', {
        dir: up ? 'up' : 'down',
        x1,
        x2,
        m: up ? x2 / x1 : x1 / x2,
      }),
    ]
  },
  feedback(tag, d, t) {
    if (tag === 'qty.prop.table.additive') return t.say('qty.prop.table.feedback.additive')
    if (tag === 'qty.prop.table.operator-inverted') {
      return t.say('qty.prop.table.feedback.operator-inverted', {
        dir: d.xs[d.ask]! > d.xs[d.from]! ? 'up' : 'down',
      })
    }
    if (tag === 'qty.prop.table.constant-difference') {
      return t.say('qty.prop.table.feedback.constant-difference', { c: interceptOf(d) })
    }
    return undefined
  },
})

/** decide: the y that belongs to x = 0 (the rule is y = m · x + c). */
function interceptOf(d: TableData): number {
  const m = (d.ys[1]! - d.ys[0]!) / (d.xs[1]! - d.xs[0]!)
  return d.ys[0]! - m * d.xs[0]!
}
