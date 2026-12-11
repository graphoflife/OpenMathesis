/**
 * Order to 1000 (num.order1000, theory.md sections 1, 3, 5–8 C): neighbours
 * and neighbouring tens and hundreds, the number line in zoom steps, rows in
 * steps of 1, 2, 10 and 100, comparing and ordering. Four levels, stages 5–8
 * of section 3.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import { relation } from '../num-numbers-20/common.ts'
import { digitsOf, table, zoomLine } from './shared.ts'

export type OrderData =
  /** The number before or after n. */
  | { readonly form: 'neighbour'; readonly n: number; readonly ask: 'before' | 'after' }
  /** The neighbouring ten or hundred of n below or above it. */
  | {
      readonly form: 'between'
      readonly n: number
      readonly unit: 10 | 100
      readonly side: 'below' | 'above'
    }
  /** Read the "?" mark on a line of ten ticks from `min`. */
  | { readonly form: 'line'; readonly min: number; readonly tick: number; readonly n: number }
  /** Which of the marks A–D (at `marks`, left to right) shows n? */
  | {
      readonly form: 'mark'
      readonly min: number
      readonly tick: number
      readonly n: number
      readonly marks: readonly number[]
    }
  /** Four terms of a row with step `step`; the fifth asked. */
  | { readonly form: 'row'; readonly start: number; readonly step: number }
  /** a □ b with <, >, =. */
  | { readonly form: 'sign'; readonly a: number; readonly b: number }
  /** The largest or smallest of four numbers. */
  | {
      readonly form: 'extreme'
      readonly numbers: readonly number[]
      readonly want: 'largest' | 'smallest'
    }

type OrderStage = 'neighbours' | 'line' | 'rows' | 'compare'

interface OrderLevel extends LevelDef {
  readonly stage: OrderStage
}

const ORDER_LEVELS: readonly OrderLevel[] = [
  {
    b: -0.6,
    stage: 'neighbours',
    names: localized(
      'Nachbarzahlen, Nachbarzehner, Nachbarhunderter',
      'Nombres voisins, dizaines et centaines voisines',
      'Numeri vicini, decine e centinaia vicine',
      'Neighbours, neighbouring tens and hundreds',
      'Dumbers vischins, dieschers e tschientaners vischins',
    ),
  },
  {
    b: 0,
    stage: 'line',
    names: localized(
      'Am Zahlenstrahl ablesen',
      'Lire sur la droite numérique',
      'Leggere sulla retta dei numeri',
      'Reading the number line',
      'Leger sin la lingia da dumbers',
    ),
  },
  {
    b: 0.5,
    stage: 'rows',
    names: localized(
      'Zählen in Schritten über den Hunderter',
      'Compter par pas en passant la centaine',
      'Contare a passi oltre il centinaio',
      'Counting in steps across a hundred',
      'Dumbrar en pass sur il tschientaner',
    ),
  },
  {
    b: 1,
    stage: 'compare',
    names: localized(
      'Vergleichen und ordnen',
      'Comparer et ranger',
      'Confrontare e ordinare',
      'Comparing and ordering',
      'Cumparegliar ed ordinar',
    ),
  },
]

// Generating ----------------------------------------------------------------------------

/** The three zoom steps: 0–1000 by 100, a hundred by 10, a ten by 1. */
function zoomOf(rng: Rng): { min: number; tick: number } {
  switch (rng.int(0, 2)) {
    case 0:
      return { min: 0, tick: 100 }
    case 1:
      return { min: 100 * rng.int(0, 9), tick: 10 }
    default:
      return { min: 10 * rng.int(10, 98), tick: 1 }
  }
}

/** Tick positions that carry no label (labels at 0, 5 and 10). */
const FREE_TICKS = [1, 2, 3, 4, 6, 7, 8, 9]

function neighbourItem(rng: Rng): OrderData {
  const hundred = 100 * rng.int(1, 9)
  if (rng.chance(0.5)) {
    const ask = rng.chance(0.5) ? 'before' : 'after'
    // Half of them across a ten or a hundred.
    const across = rng.weighted<'none' | 'ten' | 'hundred'>([
      ['none', 2],
      ['ten', 1],
      ['hundred', 1],
    ])
    const x =
      across === 'none'
        ? hundred + 10 * rng.int(0, 9) + rng.int(2, 8)
        : across === 'ten'
          ? hundred + 10 * rng.int(1, 8) + (ask === 'after' ? 9 : 0)
          : ask === 'after'
            ? hundred - 1
            : hundred
    return { form: 'neighbour', n: x, ask }
  }
  const unit = rng.chance(0.6) ? 10 : 100
  const side = rng.chance(0.5) ? 'below' : 'above'
  const x =
    unit === 10 && side === 'above' && rng.chance(0.4)
      ? hundred - 10 + rng.int(1, 9)
      : hundred + 10 * rng.int(0, 9) + rng.int(1, 9)
  return { form: 'between', n: x, unit, side }
}

function lineItem(rng: Rng): OrderData {
  const { min, tick } = zoomOf(rng)
  const at = (k: number) => min + k * tick
  const k = rng.pick(FREE_TICKS)
  if (rng.chance(0.7)) return { form: 'line', min, tick, n: at(k) }
  const others = rng.sample(
    FREE_TICKS.filter((j) => j !== k),
    3,
  )
  const marks = [k, ...others].sort((x, y) => x - y).map(at)
  return { form: 'mark', min, tick, n: at(k), marks }
}

function rowItem(rng: Rng): OrderData {
  const size = rng.weighted<number>([
    [1, 2],
    [2, 2],
    [10, 3],
    [100, 2],
  ])
  const back = rng.chance(0.4)
  const step = back ? -size : size
  if (size === 100) {
    const rest = 10 * rng.int(0, 9) + (rng.chance(0.5) ? rng.int(1, 9) : 0)
    const k = rng.int(1, 5)
    return { form: 'row', start: back ? 100 * (k + 4) + rest : 100 * k + rest, step }
  }
  // A hundred crossed by one of the four steps (most often the asked one).
  const hundred = 100 * rng.int(1, 9)
  const crossing = rng.chance(0.6) ? 4 : rng.int(1, 3)
  const offset = rng.int(0, size - 1)
  // Forward: term `crossing` is the first at or above the hundred; backward: the first below it.
  const at = back ? hundred - 1 - offset : hundred + offset
  return { form: 'row', start: at - crossing * step, step }
}

/** A pair for < > =, by kind. */
function signItem(rng: Rng): OrderData {
  const kind = rng.weighted<'hundreds' | 'tens' | 'swap' | 'length' | 'equal'>([
    ['hundreds', 3],
    ['tens', 2],
    ['swap', 2],
    ['length', 2],
    ['equal', 1],
  ])
  const three = () => rng.int(101, 999)
  switch (kind) {
    case 'hundreds':
      return { form: 'sign', a: three(), b: three() }
    case 'tens': {
      const h = rng.int(1, 9)
      return {
        form: 'sign',
        a: 100 * h + rng.int(10, 99),
        b: 100 * h + rng.int(10, 99),
      }
    }
    case 'swap': {
      const [h, t, u] = [rng.int(1, 9), ...rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2)] as [
        number,
        number,
        number,
      ]
      const pair = [100 * h + 10 * t + u, 100 * h + 10 * u + t]
      return rng.chance(0.5)
        ? { form: 'sign', a: pair[0]!, b: pair[1]! }
        : { form: 'sign', a: pair[1]!, b: pair[0]! }
    }
    case 'length': {
      const small = rng.int(21, 99)
      const big = 100 * rng.int(1, 4) + rng.int(0, 99)
      return rng.chance(0.5)
        ? { form: 'sign', a: small, b: big }
        : { form: 'sign', a: big, b: small }
    }
    case 'equal': {
      const x = three()
      return { form: 'sign', a: x, b: x }
    }
  }
}

function extremeItem(rng: Rng): OrderData {
  const want = rng.chance(0.5) ? 'largest' : 'smallest'
  if (rng.chance(0.55)) {
    const [a, b, c] = rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3) as [number, number, number]
    const numbers = rng.shuffle([
      100 * a + 10 * b + c,
      100 * a + 10 * c + b,
      100 * b + 10 * a + c,
      100 * b + 10 * c + a,
    ])
    return { form: 'extreme', numbers, want }
  }
  const numbers = rng.shuffle([
    rng.int(60, 99),
    rng.int(21, 59),
    100 * rng.int(1, 3) + rng.int(0, 99),
    100 * rng.int(4, 9) + rng.int(0, 99),
  ])
  return { form: 'extreme', numbers, want }
}

function generateOrder(level: OrderLevel, rng: Rng): OrderData {
  switch (level.stage) {
    case 'neighbours':
      return neighbourItem(rng)
    case 'line':
      return lineItem(rng)
    case 'rows':
      return rowItem(rng)
    case 'compare':
      return rng.chance(0.6) ? signItem(rng) : extremeItem(rng)
  }
}

const rowTerms = (d: { start: number; step: number }) =>
  [0, 1, 2, 3, 4].map((i) => d.start + i * d.step)

const answerNumber = (d: OrderData): number => {
  switch (d.form) {
    case 'neighbour':
      return d.ask === 'after' ? d.n + 1 : d.n - 1
    case 'between':
      return d.side === 'below'
        ? Math.floor(d.n / d.unit) * d.unit
        : Math.ceil(d.n / d.unit) * d.unit
    case 'line':
      return d.n
    case 'row':
      return rowTerms(d)[4]!
    default:
      return 0
  }
}

/** Crossing from a to b: 'hundred', 'ten' or 'none'. */
function crossing(a: number, b: number): 'hundred' | 'ten' | 'none' {
  if (Math.floor(a / 100) !== Math.floor(b / 100)) return 'hundred'
  if (Math.floor(a / 10) !== Math.floor(b / 10)) return 'ten'
  return 'none'
}

function orderProblems(d: OrderData, level: OrderLevel): string[] {
  const problems: string[] = []
  const forms: Readonly<Record<OrderStage, readonly OrderData['form'][]>> = {
    neighbours: ['neighbour', 'between'],
    line: ['line', 'mark'],
    rows: ['row'],
    compare: ['sign', 'extreme'],
  }
  if (!forms[level.stage].includes(d.form)) problems.push(`form ${d.form} not in the level`)
  switch (d.form) {
    case 'neighbour':
    case 'between': {
      if (d.n < 101 || d.n > 999) problems.push('n from 101 to 999')
      if (d.form === 'between' && d.n % d.unit === 0) problems.push('n between two neighbours')
      if (answerNumber(d) > 1000) problems.push('answer at most 1000')
      break
    }
    case 'line':
    case 'mark': {
      const k = (d.n - d.min) / d.tick
      if (![1, 10, 100].includes(d.tick) || d.min < 0 || d.min + 10 * d.tick > 1000)
        problems.push('ten ticks of 1, 10 or 100 within 0–1000')
      if (!FREE_TICKS.includes(k)) problems.push('the mark sits on an unlabelled tick')
      if (d.form === 'mark') {
        const ks = d.marks.map((m) => (m - d.min) / d.tick)
        if (
          d.marks.length !== 4 ||
          new Set(ks).size !== 4 ||
          ks.some((j) => !FREE_TICKS.includes(j)) ||
          !d.marks.includes(d.n) ||
          ks.some((j, i) => i > 0 && j <= ks[i - 1]!)
        )
          problems.push('four marks A–D on unlabelled ticks, left to right')
      }
      break
    }
    case 'row': {
      const terms = rowTerms(d)
      if (![1, 2, 10, 100].includes(Math.abs(d.step))) problems.push('steps of 1, 2, 10, 100')
      if (terms.some((x) => x < 1 || x > 1000)) problems.push('terms 1–1000')
      if (
        Math.abs(d.step) < 100 &&
        !terms.slice(1).some((x, i) => crossing(terms[i]!, x) === 'hundred')
      )
        problems.push('the row crosses a hundred')
      break
    }
    case 'sign':
      if ([d.a, d.b].some((x) => x < 10 || x > 999)) problems.push('numbers 10–999')
      break
    case 'extreme':
      if (d.numbers.length !== 4 || new Set(d.numbers).size !== 4)
        problems.push('four different numbers')
      if (d.numbers.some((x) => x < 10 || x > 999)) problems.push('numbers 10–999')
      break
  }
  return problems
}

// Bugs ----------------------------------------------------------------------------------

const SIGN_INDEX = { lt: 0, gt: 1, eq: 2 } as const
const relOf = (a: number, b: number) => (a < b ? 'lt' : a > b ? 'gt' : 'eq')

/** Compare as digit strings from the left (first-digit-only), for numbers of different length. */
const asWords = (x: number) => String(x)
const wordRel = (a: number, b: number) =>
  asWords(a) < asWords(b) ? 'lt' : asWords(a) > asWords(b) ? 'gt' : 'eq'

/** 100·h + 10·u + t: the ones read before the tens. */
const onesFirst = (x: number) => {
  const [h, t, u] = digitsOf(x)
  return 100 * h + 10 * u + t
}

/**
 * The bug of a step from a to b (the correct answer b): the hundred left as it
 * was when a step of 1, 2 or 10 crosses it; the ten left as it was when a step
 * of 1 or 2 crosses only a ten.
 */
function stepBug(a: number, b: number): BugDef | undefined {
  const size = Math.abs(b - a)
  const dir = b > a ? -1 : 1
  const c = crossing(a, b)
  if (c === 'hundred' && size <= 10)
    return { tag: 'num.order1000.hundred-not-changed', answer: numberValue(b + dir * 100) }
  if (c === 'ten' && size < 10)
    return { tag: 'num.order100.ten-not-changed', answer: numberValue(b + dir * 10) }
  return undefined
}

// Explaining ----------------------------------------------------------------------------

/** A zoomed line around n: the ten from T to T + 10, or the hundred. */
function lineAround(x: number, unit: 10 | 100, marks: readonly number[]) {
  const min = Math.floor(Math.min(...marks) / unit) * unit
  return zoomLine(min, unit / 10, {
    marks: marks.map((at, i) => ({ at, tone: i === 0 ? ('a' as const) : ('b' as const) })),
  })
}

/** "Across the hundred (ten)": only where stepBug would apply, not for steps of the place itself. */
function rollSaid(t: Toolkit, a: number, b: number): Said | undefined {
  if (!stepBug(a, b)) return undefined
  return t.say('num.order1000.step.roll', { place: crossing(a, b), dir: b > a ? 'up' : 'down' })
}

function lineSteps(d: OrderData & { form: 'line' | 'mark' }, t: Toolkit): Step[] {
  const k = (d.n - d.min) / d.tick
  const label = k < 5 ? d.min : d.min + 5 * d.tick
  const jumps = k < 5 ? k : k - 5
  const scene = zoomLine(d.min, d.tick, {
    marks: [{ at: d.n, tone: 'a' }],
    jumps: [{ from: label, to: d.n }],
  })
  return [
    t.say('num.order1000.step.tick', { from: d.min, to: d.min + 5 * d.tick, tick: d.tick }),
    {
      ...t.say('num.order1000.step.count', {
        from: label,
        k: jumps,
        tick: d.tick,
        eq: E.eq(E.add(E.num(label), E.num(jumps * d.tick)), E.num(d.n)),
      }),
      scene,
    },
  ]
}

function compareSaid(t: Toolkit, a: number, b: number): Said {
  const [da, db] = [String(a).length, String(b).length]
  if (da !== db) {
    return t.say('num.order1000.step.length', { big: Math.max(a, b), small: Math.min(a, b) })
  }
  const [ha, ta] = digitsOf(a)
  const [hb, tb] = digitsOf(b)
  if (a === b) return t.say('num.order1000.step.same')
  if (ha !== hb) return t.say('num.order1000.step.place', { place: 'hundreds', x: ha, y: hb })
  if (ta !== tb) return t.say('num.order1000.step.place', { place: 'tens', x: ta, y: tb })
  return t.say('num.order1000.step.place', { place: 'ones', x: a % 10, y: b % 10 })
}

// The generator -------------------------------------------------------------------------

/** A problem of each stage that passes the checks, if sampling finds none. */
const ORDER_FALLBACK: Readonly<Record<OrderStage, OrderData>> = {
  neighbours: { form: 'neighbour', n: 438, ask: 'after' },
  line: { form: 'mark', min: 460, tick: 1, n: 467, marks: [461, 463, 467, 469] },
  rows: { form: 'row', start: 403, step: -2 },
  compare: { form: 'extreme', numbers: [813, 71, 110, 55], want: 'largest' },
}

export const order1000Generator = defineGenerator({
  id: 'num.order1000.basic',
  skill: 'num.order1000',
  levels: ORDER_LEVELS,
  candidate: generateOrder,
  fallback: (level) => ORDER_FALLBACK[level.stage],
  attempts: 100,
  check: orderProblems,
  answer(d) {
    switch (d.form) {
      case 'mark':
        return { kind: 'choice', count: 4, correct: d.marks.indexOf(d.n) }
      case 'sign':
        return { kind: 'choice', count: 3, correct: SIGN_INDEX[relOf(d.a, d.b)] }
      case 'extreme': {
        const x = d.want === 'largest' ? Math.max(...d.numbers) : Math.min(...d.numbers)
        return { kind: 'choice', count: 4, correct: d.numbers.indexOf(x) }
      }
      default:
        return { kind: 'number', value: rat(answerNumber(d)) }
    }
  },
  bugs(d) {
    const choice = (index: number) => ({ kind: 'choice' as const, index })
    switch (d.form) {
      case 'neighbour':
        return distinctBugs(numberValue(answerNumber(d)), [stepBug(d.n, answerNumber(d))])
      case 'between':
        return d.side === 'above' && d.unit === 10
          ? distinctBugs(numberValue(answerNumber(d)), [
              crossing(d.n, answerNumber(d)) === 'hundred'
                ? {
                    tag: 'num.order1000.hundred-not-changed',
                    answer: numberValue(answerNumber(d) - 100),
                  }
                : undefined,
            ])
          : []
      case 'line': {
        if (d.tick === 1) return []
        const k = (d.n - d.min) / d.tick
        const label = k < 5 ? d.min : d.min + 5 * d.tick
        return distinctBugs(numberValue(d.n), [
          {
            tag: 'num.order1000.tick-read-as-one',
            answer: numberValue(label + (d.n - label) / d.tick),
          },
        ])
      }
      case 'row': {
        const terms = rowTerms(d)
        return distinctBugs(numberValue(terms[4]!), [stepBug(terms[3]!, terms[4]!)])
      }
      case 'mark':
        return []
      case 'sign': {
        const correct = relOf(d.a, d.b)
        const out: BugDef[] = []
        const lengths = String(d.a).length !== String(d.b).length
        const sameHundreds = !lengths && digitsOf(d.a)[0] === digitsOf(d.b)[0]
        if (lengths && wordRel(d.a, d.b) !== correct)
          out.push({
            tag: 'num.order1000.first-digit-only',
            answer: choice(SIGN_INDEX[wordRel(d.a, d.b)]),
          })
        const swapped = relOf(onesFirst(d.a), onesFirst(d.b))
        if (sameHundreds && swapped !== correct)
          out.push({ tag: 'num.order1000.ones-before-tens', answer: choice(SIGN_INDEX[swapped]) })
        if (out.length === 0 && correct !== 'eq')
          out.push({
            tag: 'num.compare20.sign-reversed',
            answer: choice(SIGN_INDEX[correct === 'lt' ? 'gt' : 'lt']),
          })
        return out
      }
      case 'extreme': {
        const pick = (key: (x: number) => number | string) => {
          const sorted = [...d.numbers].sort((x, y) =>
            key(x) < key(y) ? -1 : key(x) > key(y) ? 1 : 0,
          )
          return d.want === 'largest' ? sorted.at(-1)! : sorted[0]!
        }
        const correct = pick((x) => x)
        const lengths = new Set(d.numbers.map((x) => String(x).length)).size > 1
        const byWords = pick(asWords)
        const swapped = pick(onesFirst)
        return distinctBugs(choice(d.numbers.indexOf(correct)), [
          lengths
            ? { tag: 'num.order1000.first-digit-only', answer: choice(d.numbers.indexOf(byWords)) }
            : undefined,
          lengths
            ? undefined
            : { tag: 'num.order1000.ones-before-tens', answer: choice(d.numbers.indexOf(swapped)) },
        ])
      }
      default:
        return []
    }
  },
  render(d, t) {
    const number = { kind: 'number' } as const
    switch (d.form) {
      case 'neighbour':
        return { ...t.say('num.order1000.prompt.neighbour', { ask: d.ask, n: d.n }), input: number }
      case 'between':
        return {
          ...t.say('num.order1000.prompt.between', { unit: String(d.unit), side: d.side, n: d.n }),
          input: number,
        }
      case 'line':
        return {
          ...t.say('num.order1000.prompt.line'),
          scenes: [
            zoomLine(d.min, d.tick, { marks: [{ at: d.n, label: '?', tone: 'a' }], conceal: true }),
          ],
          input: number,
        }
      case 'mark':
        return {
          ...t.say('num.order1000.prompt.mark', { n: d.n }),
          scenes: [
            zoomLine(d.min, d.tick, {
              marks: d.marks.map((at, i) => ({ at, label: 'ABCD'[i]!, tone: 'a' as const })),
            }),
          ],
          input: { kind: 'choice', options: ['A', 'B', 'C', 'D'] },
        }
      case 'row': {
        const terms = rowTerms(d)
        const shown = terms.slice(0, 4).map((x) => t.num(x))
        return {
          ...t.say('num.order1000.prompt.row', {
            row: { text: `${shown.join(', ')}, □`, spoken: `${shown.join(', ')}, …` },
          }),
          input: number,
        }
      }
      case 'sign':
        return {
          ...t.say('num.order1000.prompt.sign', {
            task: {
              text: `$${t.latex(E.num(d.a))} \\; \\square \\; ${t.latex(E.num(d.b))}$`,
              spoken: `${t.num(d.a)} … ${t.num(d.b)}`,
            },
          }),
          scenes: [table([d.a, d.b], false, true)],
          input: { kind: 'choice', options: ['$<$', '$>$', '$=$'] },
        }
      case 'extreme':
        return {
          ...t.say('num.order1000.prompt.extreme', { want: d.want }),
          input: { kind: 'choice', options: d.numbers.map((x) => t.math(E.num(x))) },
        }
    }
  },
  explain(d, t) {
    switch (d.form) {
      case 'neighbour': {
        const x = answerNumber(d)
        const roll = rollSaid(t, d.n, x)
        return [
          ...(roll ? [roll] : []),
          {
            ...t.say('num.order1000.step.neighbour', {
              ask: d.ask,
              eq: E.eq(
                d.ask === 'after' ? E.add(E.num(d.n), E.num(1)) : E.sub(E.num(d.n), E.num(1)),
                E.num(x),
              ),
            }),
            scene: lineAround(d.n, 10, [d.n, x]),
          },
        ]
      }
      case 'between': {
        const lo = Math.floor(d.n / d.unit) * d.unit
        return [
          {
            ...t.say('num.order1000.step.between', { n: d.n, lo, hi: lo + d.unit }),
            scene: zoomLine(lo, d.unit / 10, {
              marks: [
                { at: d.n, tone: 'a' },
                { at: answerNumber(d), tone: 'b' },
              ],
            }),
          },
          t.say('num.order1000.step.neighbour-place', {
            unit: String(d.unit),
            side: d.side,
            x: answerNumber(d),
          }),
        ]
      }
      case 'line':
      case 'mark': {
        const steps = lineSteps(d, t)
        return d.form === 'mark'
          ? [
              ...steps,
              t.say('num.order1000.step.letter', { letter: 'ABCD'[d.marks.indexOf(d.n)]! }),
            ]
          : steps
      }
      case 'row': {
        const terms = rowTerms(d)
        const roll = rollSaid(t, terms[3]!, terms[4]!)
        const jump =
          d.step < 0
            ? E.sub(E.num(terms[3]!), E.num(-d.step))
            : E.add(E.num(terms[3]!), E.num(d.step))
        return [
          t.say('num.order1000.step.jump', {
            dir: d.step < 0 ? 'down' : 'up',
            k: Math.abs(d.step),
          }),
          ...(roll ? [roll] : []),
          t.say('num.order1000.step.next', { eq: E.eq(jump, E.num(terms[4]!)) }),
        ]
      }
      case 'sign':
        return [
          { ...compareSaid(t, d.a, d.b), scene: table([d.a, d.b]) },
          t.say('num.order1000.step.relation', { rel: relation(t, d.a, d.b) }),
        ]
      case 'extreme': {
        const sorted = [...d.numbers].sort((x, y) => x - y)
        const x = d.want === 'largest' ? sorted.at(-1)! : sorted[0]!
        return [
          { ...t.say('num.order1000.step.order'), scene: table(sorted) },
          t.say('num.order1000.step.chain', {
            chain: {
              text: `$${sorted.map((v) => t.latex(E.num(v))).join(' < ')}$`,
              spoken: sorted.map((v) => t.num(v)).join(', '),
            },
          }),
          t.say('num.order1000.step.extreme', { want: d.want, x }),
        ]
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'neighbour':
        return [
          t.say('num.order1000.hint.neighbour', { ask: d.ask }),
          t.say('num.order1000.hint.full'),
        ]
      case 'between':
        return [t.say('num.order1000.hint.between', { unit: String(d.unit), n: d.n })]
      case 'line':
      case 'mark':
        return [
          t.say('num.order1000.hint.tick', { from: d.min, to: d.min + 5 * d.tick }),
          t.say('num.order1000.hint.tick-value', { tick: d.tick }),
        ]
      case 'row':
        return [
          t.say('num.order1000.hint.jump'),
          t.say('num.order1000.step.jump', {
            dir: d.step < 0 ? 'down' : 'up',
            k: Math.abs(d.step),
          }),
        ]
      case 'sign':
      case 'extreme':
        return [t.say('num.order1000.hint.digits'), t.say('num.order1000.hint.left')]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.order1000.hundred-not-changed':
      case 'num.order100.ten-not-changed': {
        const from = d.form === 'row' ? rowTerms(d)[3]! : 'n' in d ? d.n : 0
        const to = answerNumber(d)
        return t.say(
          tag === 'num.order100.ten-not-changed'
            ? 'num.order1000.feedback.ten-not-changed'
            : 'num.order1000.feedback.hundred-not-changed',
          { dir: to > from ? 'up' : 'down' },
        )
      }
      case 'num.order1000.tick-read-as-one':
        return d.form === 'line'
          ? t.say('num.order1000.feedback.tick-read-as-one', { tick: d.tick })
          : undefined
      case 'num.order1000.first-digit-only':
        return t.say('num.order1000.feedback.first-digit-only')
      case 'num.order1000.ones-before-tens':
        return t.say('num.order1000.feedback.ones-before-tens')
      case 'num.compare20.sign-reversed':
        return t.say('num.compare20.feedback.sign-reversed')
      default:
        return undefined
    }
  },
})
