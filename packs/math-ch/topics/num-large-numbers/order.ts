/**
 * Ordering numbers to a million (theory.md sections 1, 5 and 7, skill
 * num.order1e6): steps across boundaries (34'999 + 1), neighbouring full
 * thousands, zoomed number lines, < > = and the largest of four numbers.
 */
import { E, rat, type AnswerSpec, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type NumberLineScene,
  type PlaceValueTableScene,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import {
  boxedPair,
  digitAt,
  digitCount,
  numSaid,
  placesFrom,
  relationSaid,
  relOf,
  SIGN_OPTIONS,
  SIGNS,
  tableDigits,
  type Rel,
} from './shared.ts'

export const ORDER_GENERATOR = 'num.order1e6.basic'

export type OrderData =
  /** start + delta, delta = ±10^p, across one or more boundaries. */
  | { readonly form: 'step'; readonly start: number; readonly delta: number }
  /** The next (previous) multiple of 10^place. */
  | {
      readonly form: 'neighbour'
      readonly n: number
      readonly place: number
      readonly dir: 'next' | 'prev'
    }
  /** A number line from min with 10 ticks of `tick`; the mark at `at` is asked. */
  | {
      readonly form: 'line'
      readonly min: number
      readonly tick: number
      readonly labelEvery: number
      readonly at: number
    }
  /** < > = between a and b. */
  | { readonly form: 'compare'; readonly a: number; readonly b: number }
  /** The largest or smallest of four numbers. */
  | {
      readonly form: 'extreme'
      readonly numbers: readonly number[]
      readonly want: 'largest' | 'smallest'
    }

type OrderStage = 'steps' | 'neighbours' | 'line' | 'compare'

interface OrderLevel extends LevelDef {
  readonly stage: OrderStage
}

const ORDER_LEVELS: readonly OrderLevel[] = [
  {
    b: -1.1,
    stage: 'steps',
    names: localized(
      'Schritte über die Grenze: 34’999 + 1',
      'Des pas qui franchissent un passage : 34 999 + 1',
      'Passi oltre il limite: 34’999 + 1',
      'Steps across a boundary: 34 999 + 1',
      'Pass sur il cunfin: 34’999 + 1',
    ),
  },
  {
    b: -0.4,
    stage: 'neighbours',
    names: localized(
      'Nachbartausender und -zehntausender',
      'Milliers et dizaines de mille voisins',
      'Migliaia e decine di migliaia vicine',
      'Neighbouring thousands and ten thousands',
      'Millers e dieschmillers vischins',
    ),
  },
  {
    b: 0.4,
    stage: 'line',
    names: localized(
      'Zahlenstrahl mit Zoom',
      'Droite numérique avec zoom',
      'Retta dei numeri con zoom',
      'Zoomed number lines',
      'Lingia da dumbers cun zoom',
    ),
  },
  {
    b: 1.1,
    stage: 'compare',
    names: localized(
      'Vergleichen und ordnen',
      'Comparer et ordonner',
      'Confrontare e ordinare',
      'Comparing and ordering',
      'Cumparegliar ed ordinar',
    ),
  },
]

const result = (d: { start: number; delta: number }) => d.start + d.delta

/** The highest place whose digit differs between a and b. */
function topChange(a: number, b: number): number {
  for (let p = Math.max(digitCount(a), digitCount(b)) - 1; p >= 0; p--) {
    if (digitAt(a, p) !== digitAt(b, p)) return p
  }
  return 0
}

const stepPlace = (delta: number) => Math.round(Math.log10(Math.abs(delta)))

function neighbourOf(v: number, place: number, dir: 'next' | 'prev'): number {
  const u = 10 ** place
  return dir === 'next' ? (Math.floor(v / u) + 1) * u : Math.floor(v / u) * u
}

const lineMax = (d: { min: number; tick: number }) => d.min + 10 * d.tick

/** The largest label below `at` on the line. */
const labelBelow = (d: { min: number; tick: number; labelEvery: number; at: number }) =>
  d.min + Math.floor((d.at - d.min) / (d.tick * d.labelEvery)) * d.tick * d.labelEvery

/** Compares like words in a dictionary: digit by digit from the left (theory.md section 6). */
const firstDigitRel = (a: number, b: number): Rel => {
  const [x, y] = [String(a), String(b)]
  return x < y ? 'lt' : x > y ? 'gt' : 'eq'
}

const extremeOf = (numbers: readonly number[], want: 'largest' | 'smallest') =>
  want === 'largest' ? Math.max(...numbers) : Math.min(...numbers)

const extremeByFirstDigits = (numbers: readonly number[], want: 'largest' | 'smallest') => {
  const sorted = [...numbers].sort((a, b) => (String(a) < String(b) ? -1 : 1))
  return want === 'largest' ? sorted.at(-1)! : sorted[0]!
}

/** A step that rolls over (theory.md section 7, level 1): 34'999 + 1, 59'990 + 10, 100'000 − 1. */
function makeStep(rng: Rng): OrderData {
  for (let i = 0; i < 100; i++) {
    const p = rng.int(0, 4)
    const k = rng.int(1, Math.min(3, 5 - p))
    const unit = 10 ** (p + k)
    const target = rng.chance(0.15)
      ? 100_000
      : unit * rng.int(Math.ceil(10_000 / unit), Math.floor(990_000 / unit))
    const delta = 10 ** p
    const forward = rng.chance(0.55)
    const start = forward ? target - delta : target
    if (start < 10_000 || target % unit !== 0) continue
    return { form: 'step', start, delta: forward ? delta : -delta }
  }
  return { form: 'step', start: 34_999, delta: 1 }
}

/** Numbers that differ in length with a larger first digit in the shorter one, or share leading digits. */
function comparePair(rng: Rng): [number, number] {
  if (rng.chance(0.5)) {
    const short = rng.int(5, 9) * 10_000 + rng.int(0, 99) * 100
    const long = rng.int(10, 4 * Math.floor(short / 10_000)) * 10_000 + rng.int(0, 99) * 100
    return [short, long]
  }
  const head = rng.int(1, 9)
  const [x, y] = rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2)
  const tail = rng.int(0, 9) * 100
  const length = rng.chance(0.6) ? 6 : 5
  const scale = length === 6 ? 10_000 : 1000
  const a = ((head * 100 + x! * 10 + y!) * scale) / 10 + tail
  const b = ((head * 100 + y! * 10 + x!) * scale) / 10 + tail
  return [a, b]
}

function orderProblems(d: OrderData, level: OrderLevel): string[] {
  const forms: Record<OrderStage, readonly OrderData['form'][]> = {
    steps: ['step'],
    neighbours: ['neighbour'],
    line: ['line'],
    compare: ['compare', 'extreme'],
  }
  const problems: string[] = []
  if (!forms[level.stage].includes(d.form)) problems.push(`form ${d.form} is not in the level`)
  switch (d.form) {
    case 'step':
      if (d.start < 10_000 || result(d) > 1_000_000)
        problems.push('numbers from 10’000 to a million')
      if (topChange(d.start, result(d)) <= stepPlace(d.delta))
        problems.push('the step crosses a boundary')
      break
    case 'neighbour':
      if (d.n % 10 ** d.place === 0) problems.push('not a full unit')
      if (neighbourOf(d.n, d.place, 'next') > 1_000_000) problems.push('up to a million')
      break
    case 'line': {
      const k = (d.at - d.min) / d.tick
      if (!Number.isInteger(k) || k <= 0 || k >= 10 || k % d.labelEvery === 0)
        problems.push('the mark is on a tick without a label')
      if (lineMax(d) > 1_000_000) problems.push('up to a million')
      break
    }
    case 'compare':
      if (d.a === d.b) problems.push('two different numbers')
      if (Math.max(d.a, d.b) >= 1_000_000 || Math.min(d.a, d.b) < 10_000)
        problems.push('five or six digits')
      if (digitCount(d.a) !== digitCount(d.b) && firstDigitRel(d.a, d.b) === relOf(d.a, d.b))
        problems.push('the first digit misleads')
      break
    case 'extreme':
      if (new Set(d.numbers).size !== 4) problems.push('four different numbers')
      break
  }
  return problems
}

function generateOrder(rng: Rng, stage: OrderStage): OrderData {
  switch (stage) {
    case 'steps':
      return makeStep(rng)
    case 'neighbours': {
      const place = rng.weighted([
        [3, 2],
        [4, 2],
        [5, 1],
      ])
      const v = rng.int(Math.max(10_001, 10 ** place + 1), 989_999)
      const fixed = v % 10 ** place === 0 ? v + rng.int(1, 9) * 10 ** (place - 1) : v
      return { form: 'neighbour', n: fixed, place, dir: rng.chance(0.6) ? 'next' : 'prev' }
    }
    case 'line': {
      const zoom = rng.int(0, 2)
      const tick = [100_000, 10_000, 1000][zoom]!
      const min = zoom === 0 ? 0 : zoom === 1 ? rng.int(0, 9) * 100_000 : rng.int(1, 99) * 10_000
      const labelEvery = rng.chance(0.5) ? 5 : 10
      const k = rng.pick([1, 2, 3, 4, 6, 7, 8, 9])
      return { form: 'line', min, tick, labelEvery, at: min + k * tick }
    }
    case 'compare': {
      if (rng.chance(0.6)) {
        const [a, b] = comparePair(rng)
        return rng.chance(0.5) ? { form: 'compare', a, b } : { form: 'compare', a: b, b: a }
      }
      const [a, b] = comparePair(rng)
      const [c, e] = comparePair(rng)
      const numbers = [...new Set([a, b, c, e])]
      while (numbers.length < 4) numbers.push(numbers.at(-1)! + 1000)
      return {
        form: 'extreme',
        numbers: rng.shuffle(numbers),
        want: rng.chance(0.5) ? 'largest' : 'smallest',
      }
    }
  }
}

function answerOf(d: OrderData): number {
  switch (d.form) {
    case 'step':
      return result(d)
    case 'neighbour':
      return neighbourOf(d.n, d.place, d.dir)
    case 'line':
      return d.at
    case 'compare':
      return SIGNS.indexOf(relOf(d.a, d.b))
    case 'extreme':
      return d.numbers.indexOf(extremeOf(d.numbers, d.want))
  }
}

/** Start, step and result in a place-value table. */
function stepTable(d: { start: number; delta: number }): PlaceValueTableScene {
  const places = placesFrom(Math.max(digitCount(d.start), digitCount(result(d))) - 1)
  return {
    type: 'place-value-table',
    places,
    rows: [
      { digits: tableDigits(d.start, places) },
      { digits: tableDigits(Math.abs(d.delta), places), op: d.delta > 0 ? '+' : '−' },
      { digits: tableDigits(result(d), places), op: '=' },
    ],
  }
}

const lineScene = (
  d: { min: number; tick: number; labelEvery: number; at: number },
  asked: boolean,
): NumberLineScene => ({
  type: 'number-line',
  min: d.min,
  max: lineMax(d),
  tick: d.tick,
  labelEvery: d.labelEvery,
  marks: [asked ? { at: d.at, tone: 'a', label: '?' } : { at: d.at, tone: 'a' }],
})

/** "45'600 < 98'500 < 102'000 < 354'600", read as the list. */
function sortedChain(t: Toolkit, numbers: readonly number[]): Said {
  const sorted = [...numbers].sort((a, b) => a - b)
  return {
    text: `$${sorted.map((x) => t.latex(E.num(x))).join(' < ')}$`,
    spoken: sorted.map((x) => t.speak(x)).join(', '),
  }
}

export const orderGenerator = defineGenerator({
  id: ORDER_GENERATOR,
  skill: 'num.order1e6',
  levels: ORDER_LEVELS,
  generate: (level, rng): OrderData => generateOrder(rng, level.stage),
  check: orderProblems,
  answer(d): AnswerSpec {
    if (d.form === 'compare') return { kind: 'choice', count: 3, correct: answerOf(d) }
    if (d.form === 'extreme') return { kind: 'choice', count: 4, correct: answerOf(d) }
    return { kind: 'number', value: rat(answerOf(d)) }
  },
  bugs(d): BugDef[] {
    switch (d.form) {
      case 'step': {
        const r = result(d)
        const q = topChange(d.start, r)
        const bug = d.delta > 0 ? r - 10 ** q : r + 10 ** q
        return distinctBugs(numberValue(r), [
          bug > 0 && digitCount(bug) >= digitCount(Math.min(d.start, r))
            ? { tag: 'num.order1e6.carry-not-made', answer: numberValue(bug) }
            : undefined,
        ])
      }
      case 'neighbour': {
        const wrong = neighbourOf(d.n, d.place + 1, d.dir)
        return distinctBugs(numberValue(answerOf(d)), [
          wrong > 0
            ? { tag: 'num.order1e6.neighbour-wrong-place', answer: numberValue(wrong) }
            : undefined,
        ])
      }
      case 'line': {
        const below = labelBelow(d)
        return distinctBugs(numberValue(d.at), [
          {
            tag: 'num.order1e6.tick-one-place-too-small',
            answer: numberValue(below + (d.at - below) / 10),
          },
        ])
      }
      case 'compare': {
        const correct = relOf(d.a, d.b)
        const out: BugDef[] = []
        const first = firstDigitRel(d.a, d.b)
        if (digitCount(d.a) !== digitCount(d.b) && first !== correct) {
          out.push({
            tag: 'num.order1e6.first-digit-only',
            answer: { kind: 'choice', index: SIGNS.indexOf(first) },
          })
        }
        const reversed = correct === 'lt' ? 'gt' : 'lt'
        if (
          !out.some((b) => b.answer.kind === 'choice' && b.answer.index === SIGNS.indexOf(reversed))
        ) {
          out.push({
            tag: 'num.compare20.sign-reversed',
            answer: { kind: 'choice', index: SIGNS.indexOf(reversed) },
          })
        }
        return out
      }
      case 'extreme': {
        const wrong = extremeByFirstDigits(d.numbers, d.want)
        if (wrong === extremeOf(d.numbers, d.want)) return []
        return [
          {
            tag: 'num.order1e6.first-digit-only',
            answer: { kind: 'choice', index: d.numbers.indexOf(wrong) },
          },
        ]
      }
    }
  },
  render(d, t): Prompt {
    const input = { kind: 'number' as const }
    switch (d.form) {
      case 'step':
        return {
          ...t.say('common.calculate', {
            expr:
              d.delta > 0
                ? E.add(E.num(d.start), E.num(d.delta))
                : E.sub(E.num(d.start), E.num(-d.delta)),
          }),
          input,
        }
      case 'neighbour':
        return {
          ...t.say('num.order1e6.prompt.neighbour', { n: d.n, dir: d.dir, place: `p${d.place}` }),
          input,
        }
      case 'line':
        return { ...t.say('num.order1e6.prompt.line'), scenes: [lineScene(d, true)], input }
      case 'compare':
        return {
          ...t.say('num.order1e6.prompt.compare', {
            pair: boxedPair(t, numSaid(t, d.a), numSaid(t, d.b)),
          }),
          input: { kind: 'choice', options: [...SIGN_OPTIONS] },
        }
      case 'extreme':
        return {
          ...t.say('num.order1e6.prompt.extreme', { want: d.want }),
          input: { kind: 'choice', options: d.numbers.map((x) => t.math(E.num(x))) },
        }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'step': {
        const r = result(d)
        const eq =
          d.delta > 0
            ? E.eq(E.add(E.num(d.start), E.num(d.delta)), E.num(r))
            : E.eq(E.sub(E.num(d.start), E.num(-d.delta)), E.num(r))
        return [
          t.say(d.delta > 0 ? 'num.order1e6.step.up' : 'num.order1e6.step.down', {
            place: `p${stepPlace(d.delta)}`,
            top: `p${topChange(d.start, r)}`,
          }),
          { ...t.say('num.order1e6.step.result', { eq }), scene: stepTable(d) },
        ]
      }
      case 'neighbour': {
        const u = 10 ** d.place
        const prev = neighbourOf(d.n, d.place, 'prev')
        const next = prev + u
        return [
          {
            ...t.say('num.order1e6.step.between', { n: d.n, prev, next }),
            scene: {
              type: 'number-line',
              min: prev,
              max: next,
              tick: u / 10,
              labelEvery: 10,
              marks: [{ at: d.n, tone: 'a' }],
            },
          },
          t.say('num.order1e6.step.neighbour', {
            n: d.n,
            dir: d.dir,
            place: `p${d.place}`,
            v: d.dir === 'next' ? next : prev,
          }),
        ]
      }
      case 'line': {
        const max = lineMax(d)
        const k = (d.at - d.min) / d.tick
        return [
          {
            ...t.say('num.order1e6.step.tick', {
              min: d.min,
              max,
              eq: E.eq(E.divide(E.num(max - d.min), E.num(10)), E.num(d.tick)),
            }),
            scene: lineScene(d, false),
          },
          t.say('num.order1e6.step.count', {
            k,
            min: d.min,
            eq: E.eq(E.add(E.num(d.min), E.mul(E.num(k), E.num(d.tick))), E.num(d.at)),
          }),
        ]
      }
      case 'compare': {
        const rel = relOf(d.a, d.b)
        const first =
          digitCount(d.a) !== digitCount(d.b)
            ? t.say('num.order1e6.step.length', {
                a: d.a,
                b: d.b,
                la: digitCount(d.a),
                lb: digitCount(d.b),
              })
            : t.say('num.order1e6.step.same-length', {
                l: digitCount(d.a),
                place: `p${topChange(d.a, d.b)}`,
                da: digitAt(d.a, topChange(d.a, d.b)),
                db: digitAt(d.b, topChange(d.a, d.b)),
              })
        return [
          first,
          t.say('num.large.step.sign', {
            rel: relationSaid(t, numSaid(t, d.a), numSaid(t, d.b), rel),
          }),
        ]
      }
      case 'extreme':
        return [
          t.say('num.order1e6.step.extreme-rule'),
          t.say('num.order1e6.step.extreme-order', { chain: sortedChain(t, d.numbers) }),
          t.say('num.order1e6.step.extreme', {
            want: d.want,
            x: extremeOf(d.numbers, d.want),
          }),
        ]
    }
  },
  hints(d, t): Said[] {
    switch (d.form) {
      case 'step':
        return [
          t.say('num.order1e6.hint.step', { place: `p${stepPlace(d.delta)}` }),
          t.say(d.delta > 0 ? 'num.order1e6.hint.nines' : 'num.order1e6.hint.zeros'),
        ]
      case 'neighbour':
        return [
          t.say('num.order1e6.hint.neighbour', { place: `p${d.place}` }),
          t.say('num.order1e6.hint.neighbour-digit', {
            place: `p${d.place}`,
            d: digitAt(d.n, d.place),
          }),
        ]
      case 'line':
        return [
          t.say('num.order1e6.hint.line', { min: d.min, max: lineMax(d) }),
          t.say('num.order1e6.hint.tick', { tick: d.tick }),
        ]
      case 'compare':
      case 'extreme':
        return [t.say('num.order1e6.hint.count-digits'), t.say('num.order1e6.hint.from-left')]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.order1e6.carry-not-made':
        return d.form === 'step'
          ? t.say('num.order1e6.feedback.carry', { top: `p${topChange(d.start, result(d))}` })
          : undefined
      case 'num.order1e6.neighbour-wrong-place':
        return d.form === 'neighbour'
          ? t.say('num.order1e6.feedback.neighbour', { place: `p${d.place}`, dir: d.dir, n: d.n })
          : undefined
      case 'num.order1e6.tick-one-place-too-small':
        return d.form === 'line'
          ? t.say('num.order1e6.feedback.tick', {
              min: d.min,
              max: lineMax(d),
              tick: d.tick,
              wrong: d.tick / 10,
            })
          : undefined
      case 'num.order1e6.first-digit-only':
        return t.say('num.order1e6.feedback.first-digit')
      case 'num.compare20.sign-reversed':
        return t.say('num.large.feedback.sign-reversed')
      default:
        return undefined
    }
  },
})
