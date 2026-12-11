/**
 * Operative series (schöne Päckchen, theory.md sections 1, 3, 5–8 D): a column
 * of tasks whose numbers change by a rule. Items continue the series, find an
 * operand, predict line 10 or the change from line to line, or find the odd
 * one out (Störenfried) or a wrong result (Fehler). The column is rich text:
 * one equation per line in an aligned block (section 4: no scene).
 */
import { E, rat, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type DotFieldScene,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'

export type Op = 'add' | 'sub' | 'mul' | 'div'

/** Line i (from 0) is x0 + i·dx op y0 + i·dy. */
export interface Series {
  readonly op: Op
  readonly x0: number
  readonly dx: number
  readonly y0: number
  readonly dy: number
}

export type OperativeData = Series &
  (
    | /** Lines 1 … `shown` given, the result of the next line asked. */
      { readonly form: 'next'; readonly shown: number }
      /** Lines given, the next line with its result and one operand asked. */
    | { readonly form: 'operand'; readonly shown: number; readonly which: 'x' | 'y' }
    /** Lines given, the result of line 10 asked. */
    | { readonly form: 'line10'; readonly shown: number }
    /** Lines given: how does the result change from line to line? (choice) */
    | { readonly form: 'change'; readonly shown: number }
    /** Five lines; in line `odd` one operand is off by `e`, its result still right (choice of line). */
    | { readonly form: 'odd'; readonly odd: number; readonly which: 'x' | 'y'; readonly e: number }
    /** Five lines; the result of line `wrong` is off by `e`; the right result asked. */
    | { readonly form: 'mistake'; readonly wrong: number; readonly e: number }
  )

type OperativeStage = 'plus-one' | 'constant' | 'mul-div' | 'odd' | 'predict'

interface OperativeLevel extends LevelDef {
  readonly stage: OperativeStage
}

const OPERATIVE_LEVELS: readonly OperativeLevel[] = [
  {
    b: -1.2,
    stage: 'plus-one',
    names: localized(
      'Plus: eine Zahl wird grösser',
      'Plus : un nombre augmente',
      'Più: un numero aumenta',
      'Plus: one number grows',
      'Plus: in dumber daventa pli grond',
    ),
  },
  {
    b: -0.5,
    stage: 'constant',
    names: localized(
      'Gleiche Summe, gleicher Unterschied',
      'Même somme, même différence',
      'Stessa somma, stessa differenza',
      'Same sum, same difference',
      'Medema summa, medema differenza',
    ),
  },
  {
    b: 0.2,
    stage: 'mul-div',
    names: localized(
      'Mal und geteilt',
      'Fois et divisé',
      'Per e diviso',
      'Times and divided by',
      'Giada e dividì',
    ),
  },
  {
    b: 0.8,
    stage: 'odd',
    names: localized(
      'Störenfried und Fehler finden',
      'Trouver l’intrus et l’erreur',
      'Trovare l’intruso e l’errore',
      'Finding the odd one out and the mistake',
      'Chattar il disturbader e la sbagl',
    ),
  },
  {
    b: 1.3,
    stage: 'predict',
    names: localized(
      'Vorhersagen: Zeile 10, wie es sich ändert',
      'Prévoir : ligne 10, comment cela change',
      'Prevedere: riga 10, come cambia',
      'Predicting: line 10, how it changes',
      'Predir: lingia 10, co che quai sa mida',
    ),
  },
]

// Lines ---------------------------------------------------------------------------------

const xAt = (s: Series, i: number) => s.x0 + i * s.dx
const yAt = (s: Series, i: number) => s.y0 + i * s.dy

function calc(op: Op, x: number, y: number): number {
  switch (op) {
    case 'add':
      return x + y
    case 'sub':
      return x - y
    case 'mul':
      return x * y
    case 'div':
      return x / y
  }
}

function task(op: Op, x: number, y: number): Expr {
  switch (op) {
    case 'add':
      return E.add(E.num(x), E.num(y))
    case 'sub':
      return E.sub(E.num(x), E.num(y))
    case 'mul':
      return E.mul(E.num(x), E.num(y))
    case 'div':
      return E.divide(E.num(x), E.num(y))
  }
}

const resultAt = (s: Series, i: number) => calc(s.op, xAt(s, i), yAt(s, i))

/** The change of the result from line to line (a constant for every series built here). */
const changeOf = (s: Series) => resultAt(s, 1) - resultAt(s, 0)

/** A shown line: operands (after the odd change) and the result as written. */
interface Line {
  readonly x: number
  readonly y: number
  readonly r: number
}

function linesOf(d: OperativeData): Line[] {
  const count = d.form === 'odd' || d.form === 'mistake' ? 5 : d.shown
  return Array.from({ length: count }, (_, i) => {
    let x = xAt(d, i)
    let y = yAt(d, i)
    if (d.form === 'odd' && i === d.odd) {
      if (d.which === 'x') x += d.e
      else y += d.e
    }
    const r = calc(d.op, x, y) + (d.form === 'mistake' && i === d.wrong ? d.e : 0)
    return { x, y, r }
  })
}

/** Index of the asked line (next, operand, line 10). */
const askedLine = (d: OperativeData) => (d.form === 'line10' ? 9 : 'shown' in d ? d.shown : 0)

// Generating ----------------------------------------------------------------------------

/** Every line in range: operands at least 1, results 0–100, whole quotients. */
function seriesFits(s: Series, lines: number): boolean {
  for (let i = 0; i < lines; i++) {
    const [x, y, r] = [xAt(s, i), yAt(s, i), resultAt(s, i)]
    if (x < 1 || y < 1 || r < 0 || r > 100 || !Number.isInteger(r)) return false
    if (s.op === 'mul' && (x > 10 || y > 10) && Math.min(x, y) > 1) return false
    if (s.op === 'div' && (x > 100 || y > 10 || r > 10)) return false
  }
  return true
}

function plusOne(rng: Rng): Series {
  const small = rng.chance(0.6)
  const [dx, dy] = rng.chance(0.5) ? [0, 1] : [1, 0]
  return { op: 'add', x0: small ? rng.int(2, 9) : rng.int(11, 60), dx, y0: rng.int(2, 9), dy }
}

function constantSeries(rng: Rng): Series {
  const k = rng.pick([1, 1, 2])
  switch (
    rng.weighted<'sum' | 'diff' | 'one'>([
      ['sum', 3],
      ['diff', 3],
      ['one', 2],
    ])
  ) {
    case 'sum': {
      const sign = rng.chance(0.5) ? 1 : -1
      return { op: 'add', x0: rng.int(5, 40), dx: sign * k, y0: rng.int(5, 40), dy: -sign * k }
    }
    case 'diff': {
      const step = k * (rng.chance(0.7) ? 1 : -1)
      const y0 = rng.int(3, 30)
      return { op: 'sub', x0: y0 + rng.int(3, 40), dx: step, y0, dy: step }
    }
    case 'one': {
      const y0 = rng.int(2, 20)
      return rng.chance(0.5)
        ? { op: 'sub', x0: y0 + rng.int(5, 40), dx: k, y0, dy: 0 }
        : { op: 'sub', x0: y0 + rng.int(10, 40), dx: 0, y0, dy: k }
    }
  }
}

function mulDivSeries(rng: Rng, from = 1): Series {
  const f = rng.int(2, 9)
  if (rng.chance(0.35)) return { op: 'div', x0: f * rng.int(from, 5), dx: f, y0: f, dy: 0 }
  const step = rng.chance(0.75) ? 1 : 2
  const start = rng.int(from, 5)
  return rng.chance(0.6)
    ? { op: 'mul', x0: f, dx: 0, y0: start, dy: step }
    : { op: 'mul', x0: start, dx: step, y0: f, dy: 0 }
}

function anySeries(rng: Rng): Series {
  const kind = rng.weighted<'plus' | 'constant' | 'muldiv'>([
    ['plus', 1],
    ['constant', 2],
    ['muldiv', 2],
  ])
  return kind === 'plus'
    ? plusOne(rng)
    : kind === 'constant'
      ? constantSeries(rng)
      : mulDivSeries(rng)
}

function generateOperative(level: OperativeLevel, rng: Rng): OperativeData {
  const shown = rng.int(3, 4)
  switch (level.stage) {
    case 'plus-one':
      return { ...plusOne(rng), form: 'next', shown }
    case 'constant': {
      const s = constantSeries(rng)
      if (rng.chance(0.4) && (s.op === 'add' || s.dx === s.dy)) {
        return { ...s, form: 'operand', shown, which: rng.chance(0.5) ? 'x' : 'y' }
      }
      return { ...s, form: 'next', shown }
    }
    case 'mul-div':
      return { ...mulDivSeries(rng), form: 'next', shown }
    case 'odd': {
      const s = rng.chance(0.85) ? anySeries(rng) : constantSeries(rng)
      if (rng.chance(0.6)) {
        const e = rng.pick([-2, -1, 1, 2])
        return { ...s, form: 'odd', odd: rng.int(0, 4), which: rng.chance(0.5) ? 'x' : 'y', e }
      }
      const e = s.op === 'add' || s.op === 'sub' ? rng.pick([-10, -1, 1, 10]) : rng.pick([-1, 1])
      return { ...s, form: 'mistake', wrong: rng.int(1, 4), e }
    }
    case 'predict': {
      if (rng.chance(0.55)) return { ...anySeries(rng), form: 'line10', shown: 4 }
      return { ...anySeries(rng), form: 'change', shown }
    }
  }
}

function operativeProblems(d: OperativeData, level: OperativeLevel): string[] {
  const problems: string[] = []
  const last = d.form === 'line10' ? 10 : d.form === 'odd' || d.form === 'mistake' ? 5 : d.shown + 1
  if (!seriesFits(d, last))
    problems.push('operands from 1, results 0–100, products within the tables')
  if (d.dx === 0 && d.dy === 0) problems.push('the numbers must change')
  if (Math.abs(d.dx) > 2 && d.op !== 'div') problems.push('changes from −2 to 2')
  if (Math.abs(d.dy) > 2) problems.push('changes from −2 to 2')
  if (d.op === 'mul' && d.dx !== 0 && d.dy !== 0) problems.push('only one factor changes')
  if (d.op === 'div' && (d.dy !== 0 || d.dx !== d.y0))
    problems.push('the dividend grows by the divisor')
  const forms: Readonly<Record<OperativeStage, readonly OperativeData['form'][]>> = {
    'plus-one': ['next'],
    constant: ['next', 'operand'],
    'mul-div': ['next'],
    odd: ['odd', 'mistake'],
    predict: ['line10', 'change'],
  }
  if (!forms[level.stage].includes(d.form)) problems.push(`form ${d.form} not in the level`)
  const ops: Readonly<Record<OperativeStage, readonly Op[]>> = {
    'plus-one': ['add'],
    constant: ['add', 'sub'],
    'mul-div': ['mul', 'div'],
    odd: ['add', 'sub', 'mul', 'div'],
    predict: ['add', 'sub', 'mul', 'div'],
  }
  if (!ops[level.stage].includes(d.op)) problems.push(`operation ${d.op} not in the level`)
  if (level.stage === 'plus-one' && !((d.dx === 0 && d.dy === 1) || (d.dx === 1 && d.dy === 0)))
    problems.push('one addend grows by 1')
  if (level.stage === 'constant' && d.op === 'add' && d.dx + d.dy !== 0)
    problems.push('sums keep their total at this level')
  switch (d.form) {
    case 'operand':
      if (d.op === 'add' ? d.dx + d.dy !== 0 : d.dx !== d.dy) problems.push('the result must stay')
      break
    case 'odd': {
      const lines = linesOf(d)
      if (lines.some((l) => l.x < 1 || l.y < 1 || l.r < 0 || l.r > 100 || !Number.isInteger(l.r)))
        problems.push('the odd line must stay in range')
      if (oddCandidates(d).length !== 1) problems.push('the odd one out must be unique')
      if (new Set(lines.map((l) => `${l.x} ${l.y}`)).size !== lines.length)
        problems.push('no two lines alike')
      break
    }
    case 'mistake': {
      const r = linesOf(d)[d.wrong]!.r
      if (r < 0 || r > 100) problems.push('the wrong result must stay in range')
      if (Math.abs(d.e) === 10 && d.op !== 'add' && d.op !== 'sub')
        problems.push('mistakes of 10 only in sums and differences')
      if (d.wrong < 1 || d.wrong > 4 || ![1, 10].includes(Math.abs(d.e)))
        problems.push('a wrong result after the first line, off by 1 or 10')
      break
    }
  }
  return problems
}

/** Lines whose removal leaves both operand columns with constant steps (section 7). */
function oddCandidates(d: OperativeData): number[] {
  const lines = linesOf(d)
  const linear = (pts: readonly (readonly [number, number])[]) => {
    const [[i0, v0], [i1, v1]] = pts as [[number, number], [number, number]]
    const slope = (v1 - v0) / (i1 - i0)
    return pts.every(([i, v]) => v === v0 + slope * (i - i0))
  }
  return lines
    .map((_, l) => l)
    .filter((l) => {
      const rest = lines.map((line, i) => [i, line] as const).filter(([i]) => i !== l)
      return (
        linear(rest.map(([i, line]) => [i, line.x])) && linear(rest.map(([i, line]) => [i, line.y]))
      )
    })
}

// Choice values -------------------------------------------------------------------------

/** The change a student who uses the rule of sums would expect (section 6), if it differs. */
function changeBug(s: Series): { tag: string; c: number } | undefined {
  if (s.op === 'sub' && s.dy !== 0) {
    return { tag: 'num.operative.add-rule-for-sub', c: s.dx + s.dy }
  }
  if (s.op === 'mul') return { tag: 'num.operative.additive-product', c: s.dx + s.dy }
  return undefined
}

/** Four change values: the right one, the bug, and the nearest of −2 … 3; ascending. */
function changeValues(s: Series): number[] {
  const c = changeOf(s)
  const bug = changeBug(s)?.c
  const values = new Set([c, ...(bug === undefined ? [] : [bug])])
  const fill = [0, 1, 2, 3, -1, -2, c + 1, c - 1, c + 2]
    .filter((v) => !values.has(v))
    .sort((a, b) => Math.abs(a - c) - Math.abs(b - c) || a - b)
  for (const v of fill) if (values.size < 4) values.add(v)
  return [...values].sort((a, b) => a - b)
}

const direction = (k: number) => (k > 0 ? 'up' : k < 0 ? 'down' : 'same')

// Saying the column ---------------------------------------------------------------------

/** One line in LaTeX for an aligned block: "7 + 5 &= 12". */
function lineLatex(
  t: Toolkit,
  op: Op,
  x: number | null,
  y: number | null,
  r: number | null,
): string {
  const box = '\\square'
  // The operator as the locale writes it, taken from a sample task.
  const sample = t.latex(task(op, 1, 2))
  const sign = sample.slice(sample.indexOf('1') + 1, sample.lastIndexOf('2'))
  const part = (v: number | null) => (v === null ? box : t.latex(E.num(v)))
  return `${part(x)}${sign}${part(y)} &= ${part(r)}`
}

function lineSpoken(
  t: Toolkit,
  op: Op,
  x: number | null,
  y: number | null,
  r: number | null,
): string {
  if (x !== null && y !== null && r !== null) return t.speak(E.eq(task(op, x, y), E.num(r)))
  if (r === null) return t.say('num.operative.read.asked', { task: task(op, x!, y!) }).spoken
  return t.say('num.operative.read.operand', {
    op,
    x: x === null ? 'box' : t.num(x),
    y: y === null ? 'box' : t.num(y),
    r,
  }).spoken
}

interface ShownLine {
  readonly x: number | null
  readonly y: number | null
  readonly r: number | null
}

/** The Päckchen as one aligned block, spoken line by line. */
function columnSaid(t: Toolkit, op: Op, lines: readonly ShownLine[]): Said {
  return {
    text: `$\\begin{aligned} ${lines.map((l) => lineLatex(t, op, l.x, l.y, l.r)).join(' \\\\ ')} \\end{aligned}$`,
    spoken: lines.map((l) => lineSpoken(t, op, l.x, l.y, l.r)).join('; '),
  }
}

function shownLines(d: OperativeData): ShownLine[] {
  const lines: ShownLine[] = linesOf(d)
  if (d.form === 'next') return [...lines, { x: xAt(d, d.shown), y: yAt(d, d.shown), r: null }]
  if (d.form === 'operand') {
    const i = d.shown
    return [
      ...lines,
      {
        x: d.which === 'x' ? null : xAt(d, i),
        y: d.which === 'y' ? null : yAt(d, i),
        r: resultAt(d, i),
      },
    ]
  }
  return lines
}

// Answer --------------------------------------------------------------------------------

function numberAnswer(d: OperativeData): number {
  switch (d.form) {
    case 'next':
    case 'line10':
      return resultAt(d, askedLine(d))
    case 'operand':
      return d.which === 'x' ? xAt(d, d.shown) : yAt(d, d.shown)
    case 'mistake':
      return resultAt(d, d.wrong)
    default:
      return 0
  }
}

// Explaining ----------------------------------------------------------------------------

function compareSaid(d: Series, t: Toolkit): Said {
  return t.say('num.operative.step.compare', {
    xdir: direction(d.dx),
    xk: Math.abs(d.dx),
    ydir: direction(d.dy),
    yk: Math.abs(d.dy),
  })
}

/** Dots for a product series: the fixed factor as rows, one more column per line. */
function productDots(d: Series, line: number): DotFieldScene | undefined {
  if (d.op !== 'mul') return undefined
  const [rows, cols, before] =
    d.dx === 0 ? [d.x0, yAt(d, line), yAt(d, line - 1)] : [d.y0, xAt(d, line), xAt(d, line - 1)]
  if (rows > 20 || cols > 20 || before < 1) return undefined
  return { type: 'dot-field', rows, cols, splitCol: before }
}

/** Which rule of the operation applies: the result kept, or one operand changing. */
function ruleKind(d: Series): 'keep' | 'first' | 'second' {
  if (d.op === 'add' ? d.dx + d.dy === 0 : d.dx === d.dy) return 'keep'
  return d.dy === 0 ? 'first' : 'second'
}

function ruleSteps(d: OperativeData, t: Toolkit, line: number): Step[] {
  const c = changeOf(d)
  const dots = productDots(d, line)
  return [
    compareSaid(d, t),
    {
      ...t.say(`num.operative.rule.${d.op}`, { kind: ruleKind(d) }),
      ...(dots ? { scene: dots } : {}),
    },
    t.say('num.operative.step.result-change', { rdir: direction(c), rk: Math.abs(c) }),
  ]
}

function oddSteps(d: OperativeData & { form: 'odd' }, t: Toolkit): Step[] {
  const lines = linesOf(d)
  const odd = lines[d.odd]!
  const expected = d.which === 'x' ? xAt(d, d.odd) : yAt(d, d.odd)
  const actual = d.which === 'x' ? odd.x : odd.y
  return [
    t.say('num.operative.step.columns', {
      xs: lines.map((l) => t.num(l.x)).join(', '),
      ys: lines.map((l) => t.num(l.y)).join(', '),
    }),
    t.say('num.operative.step.odd', { line: d.odd + 1, which: d.which, expected, actual }),
    t.say('num.operative.step.odd-fits', {
      eq: E.eq(task(d.op, odd.x, odd.y), E.num(odd.r)),
      line: d.odd + 1,
    }),
  ]
}

function mistakeSteps(d: OperativeData & { form: 'mistake' }, t: Toolkit): Step[] {
  const c = changeOf(d)
  const shown = linesOf(d)[d.wrong]!
  const right = resultAt(d, d.wrong)
  return [
    compareSaid(d, t),
    t.say('num.operative.step.result-change', { rdir: direction(c), rk: Math.abs(c) }),
    t.say('num.operative.step.mistake', { line: d.wrong + 1, wrong: shown.r }),
    t.say('num.operative.step.fix', {
      eq: E.eq(task(d.op, xAt(d, d.wrong), yAt(d, d.wrong)), E.num(right)),
    }),
  ]
}

// The generator -------------------------------------------------------------------------

/** A problem of each stage that passes the checks, if sampling finds none. */
const OPERATIVE_FALLBACK: Readonly<Record<OperativeStage, OperativeData>> = {
  'plus-one': { op: 'add', x0: 11, dx: 0, y0: 7, dy: 1, form: 'next', shown: 4 },
  constant: { op: 'sub', x0: 20, dx: 2, y0: 15, dy: 0, form: 'next', shown: 4 },
  'mul-div': { op: 'div', x0: 16, dx: 8, y0: 8, dy: 0, form: 'next', shown: 4 },
  odd: { op: 'add', x0: 34, dx: 1, y0: 15, dy: -1, form: 'odd', odd: 2, which: 'y', e: 2 },
  predict: { op: 'sub', x0: 40, dx: -1, y0: 27, dy: -1, form: 'line10', shown: 4 },
}

export const operativeGenerator = defineGenerator({
  id: 'num.operative.basic',
  skill: 'num.operative',
  levels: OPERATIVE_LEVELS,
  candidate: generateOperative,
  fallback: (level) => OPERATIVE_FALLBACK[level.stage],
  check: operativeProblems,
  answer(d) {
    if (d.form === 'odd') return { kind: 'choice', count: 5, correct: d.odd }
    if (d.form === 'change') {
      const values = changeValues(d)
      return { kind: 'choice', count: values.length, correct: values.indexOf(changeOf(d)) }
    }
    return { kind: 'number', value: rat(numberAnswer(d)) }
  },
  bugs(d) {
    switch (d.form) {
      case 'next':
      case 'line10': {
        const bug = changeBug(d)
        if (!bug) return []
        const k = d.shown - 1
        const wrong = resultAt(d, k) + (askedLine(d) - k) * bug.c
        if (wrong < 0) return []
        return distinctBugs(numberValue(numberAnswer(d)), [
          { tag: bug.tag, answer: numberValue(wrong) },
        ])
      }
      case 'change': {
        const bug = changeBug(d)
        if (!bug || bug.c === changeOf(d)) return []
        return [{ tag: bug.tag, answer: { kind: 'choice', index: changeValues(d).indexOf(bug.c) } }]
      }
      case 'odd':
        return [
          {
            tag: 'num.operative.next-line-blamed',
            answer: { kind: 'choice', index: d.odd === 4 ? 3 : d.odd + 1 },
          },
        ]
      default:
        return []
    }
  },
  render(d, t) {
    const column = columnSaid(t, d.op, shownLines(d))
    switch (d.form) {
      case 'next':
        return { ...t.say('num.operative.prompt.next', { column }), input: { kind: 'number' } }
      case 'operand':
        return { ...t.say('num.operative.prompt.operand', { column }), input: { kind: 'number' } }
      case 'line10':
        return { ...t.say('num.operative.prompt.line10', { column }), input: { kind: 'number' } }
      case 'change':
        return {
          ...t.say('num.operative.prompt.change', { column }),
          input: {
            kind: 'choice',
            options: changeValues(d).map((c) =>
              t.msg('num.operative.option.change', { rdir: direction(c), rk: Math.abs(c) }),
            ),
          },
        }
      case 'odd':
        return {
          ...t.say('num.operative.prompt.odd', { column }),
          input: {
            kind: 'choice',
            options: linesOf(d).map((l) => t.math(E.eq(task(d.op, l.x, l.y), E.num(l.r)))),
          },
        }
      case 'mistake':
        return { ...t.say('num.operative.prompt.mistake', { column }), input: { kind: 'number' } }
    }
  },
  explain(d, t) {
    switch (d.form) {
      case 'next':
        return [
          ...ruleSteps(d, t, d.shown),
          t.say('num.operative.step.next', {
            eq: E.eq(task(d.op, xAt(d, d.shown), yAt(d, d.shown)), E.num(resultAt(d, d.shown))),
          }),
        ]
      case 'operand': {
        const v = numberAnswer(d)
        return [
          compareSaid(d, t),
          t.say('num.operative.step.operand', {
            which: d.which,
            v,
            eq: E.eq(task(d.op, xAt(d, d.shown), yAt(d, d.shown)), E.num(resultAt(d, d.shown))),
          }),
        ]
      }
      case 'line10': {
        const from = d.shown - 1
        const results = Array.from({ length: 10 - from }, (_, i) => resultAt(d, from + i))
        return [
          ...ruleSteps(d, t, 1),
          t.say('num.operative.step.count-on', {
            line: d.shown,
            list: results.map((r) => t.num(r)).join(', '),
          }),
          t.say('num.operative.step.line10', {
            eq: E.eq(task(d.op, xAt(d, 9), yAt(d, 9)), E.num(resultAt(d, 9))),
          }),
        ]
      }
      case 'change': {
        const c = changeOf(d)
        return [
          ...ruleSteps(d, t, 1).slice(0, 2),
          t.say('num.operative.option.change', { rdir: direction(c), rk: Math.abs(c) }),
        ]
      }
      case 'odd':
        return oddSteps(d, t)
      case 'mistake':
        return mistakeSteps(d, t)
    }
  },
  hints(d, t) {
    const first = t.say('num.operative.hint.compare')
    switch (d.form) {
      case 'odd':
        return [first, t.say('num.operative.hint.odd')]
      case 'mistake':
        return [first, t.say('num.operative.hint.mistake')]
      default:
        return [first, compareSaid(d, t)]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.operative.add-rule-for-sub':
        return t.say('num.operative.feedback.add-rule-for-sub', { ydir: direction(d.dy) })
      case 'num.operative.additive-product': {
        const [f, k] = d.dx === 0 ? [d.x0, d.dy] : [d.y0, d.dx]
        return t.say('num.operative.feedback.additive-product', { f, k, c: f * k })
      }
      case 'num.operative.next-line-blamed':
        return d.form === 'odd'
          ? t.say('num.operative.feedback.next-line', { line: d.odd === 4 ? 4 : d.odd + 2 })
          : undefined
      default:
        return undefined
    }
  },
})
