/**
 * Rounding whole numbers (theory.md sections 1, 3, 6–8): num.round (tens and
 * hundreds, numbers to 1000) and num.round.large (thousands to millions). The
 * worked solution follows the number line (8 A): the two neighbours, the
 * middle, which side the number is on. Forms: bare, with the number line
 * (level 1), choose the rounded number, and the inverse question (smallest
 * or largest number that rounds to m).
 */
import { rat, type AnswerSpec, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, NBSP } from '../../src/lib.ts'
import { same } from '../num-times-tables/helpers.ts'
import {
  approxSaid,
  mathPart,
  n,
  neighboursLine,
  nextDigit,
  placeKey,
  roundTo,
  sortedOptions,
  truncTo,
} from './shared.ts'

export type RoundForm = 'round' | 'choice' | 'smallest' | 'largest'

/** Round n to the place 10^k; or find the smallest / largest number that rounds to n. */
export interface RoundData {
  readonly form: RoundForm
  /** The number to round; for 'smallest' and 'largest' the rounded number m. */
  readonly n: number
  /** Rounding place 10^k: 1 tens … 6 millions. */
  readonly k: number
  /** The prompt shows the number line between the neighbours (first level). */
  readonly line: boolean
}

export const ROUND_GENERATOR = 'num.round.basic'
export const ROUND_LARGE_GENERATOR = 'num.round.large.basic'

const placeOf = (x: RoundData) => 10 ** x.k

/** The correct answer. */
function answerOf(x: RoundData): number {
  const p = placeOf(x)
  if (x.form === 'smallest') return x.n - p / 2
  if (x.form === 'largest') return x.n + p / 2 - 1
  return roundTo(x.n, p)
}

/** Wrong numbers of section 6 for a rounding item, in the order of the table, without zeros. */
function bugValues(x: RoundData, large: boolean): [string, number][] {
  const p = placeOf(x)
  const d = nextDigit(x.n, p)
  const low = truncTo(x.n, p)
  const out: [string, number][] = []
  if (d === 5) out.push(['num.round.down-at-5', low])
  if (d >= 6) out.push(['num.round.truncate', low])
  if (!large) {
    if (x.k === 2) out.push(['num.round.chain', roundTo(roundTo(x.n, 10), 100)])
    if (x.n >= 100) out.push(['num.round.wrong-place', roundTo(x.n, x.k === 1 ? 100 : 10)])
  } else {
    out.push(['num.round.large.place-misread', roundTo(x.n, p / 10)])
    out.push(['num.round.large.place-misread', roundTo(x.n, p * 10)])
    out.push(['num.round.large.zero-lost', roundTo(x.n, p) / 10])
  }
  return out.filter(([, v]) => v > 0)
}

/** The options of a choice item: the answer, the wrong numbers, then the neighbours; at most 4. */
function optionsOf(x: RoundData, large: boolean): number[] {
  const p = placeOf(x)
  const low = truncTo(x.n, p)
  const pool = [answerOf(x), ...bugValues(x, large).map(([, v]) => v), low, low + p]
  return sortedOptions([...new Set(pool)].slice(0, 4))
}

function roundAnswer(x: RoundData, large: boolean): AnswerSpec {
  if (x.form === 'choice') {
    const options = optionsOf(x, large)
    return { kind: 'choice', count: options.length, correct: options.indexOf(answerOf(x)) }
  }
  return { kind: 'number', value: rat(answerOf(x)) }
}

function roundBugs(x: RoundData, large: boolean): BugDef[] {
  const p = placeOf(x)
  if (x.form === 'smallest' || x.form === 'largest') {
    const wrong = x.form === 'smallest' ? x.n - p / 2 + 1 : x.n + p / 2
    return [{ tag: 'num.round.down-at-5', answer: { kind: 'number', value: rat(wrong) } }]
  }
  const values = bugValues(x, large)
  if (x.form === 'choice') {
    const options = optionsOf(x, large)
    return distinctBugs(
      { kind: 'choice', index: options.indexOf(answerOf(x)) },
      values
        .filter(([, v]) => options.includes(v))
        .map(([tag, v]) => ({ tag, answer: { kind: 'choice', index: options.indexOf(v) } })),
    )
  }
  return distinctBugs(
    { kind: 'number', value: rat(answerOf(x)) },
    values.map(([tag, v]) => ({ tag, answer: { kind: 'number', value: rat(v) } })),
  )
}

function roundRender(x: RoundData, t: Toolkit, large: boolean): Prompt {
  const place = placeKey(x.k)
  const p = placeOf(x)
  switch (x.form) {
    case 'smallest':
    case 'largest':
      return {
        ...t.say(`num.round.prompt.${x.form}`, { m: x.n, place }),
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'choice':
      return {
        ...t.say('num.round.prompt.choice', { n: x.n, place }),
        input: { kind: 'choice', options: optionsOf(x, large).map((v) => t.math(n(v))) },
      }
    case 'round': {
      const low = truncTo(x.n, p)
      return {
        ...t.say('num.round.prompt.round', { n: x.n, place }),
        ...(x.line ? { scenes: [neighboursLine(low, p, [{ at: x.n }])] } : {}),
        input: { kind: 'number', keypad: 'digits' },
      }
    }
  }
}

/** The steps of rounding n to 10^k: neighbours and middle, which side, the result. */
export function roundingSteps(t: Toolkit, value: number, k: number): Step[] {
  const p = 10 ** k
  const place = placeKey(k)
  const c = roundTo(value, p)
  const result = t.say('num.round.step.result', {
    approx: approxSaid(t, mathPart(t, n(value)), mathPart(t, n(c))),
  })
  if (value % p === 0) return [t.say('num.round.step.already', { n: value, place }), result]
  const low = truncTo(value, p)
  const mid = low + p / 2
  const side = value === mid ? 'middle' : value > mid ? 'above' : 'below'
  return [
    {
      ...t.say('num.round.step.neighbours', { n: value, low, high: low + p, mid, place }),
      scene: neighboursLine(
        low,
        p,
        value === mid ? [{ at: value, tone: 'b' }] : [{ at: value }, { at: mid, tone: 'b' }],
      ),
    },
    t.say(`num.round.step.${side}`, { n: value, low, high: low + p, mid }),
    result,
  ]
}

function roundExplain(x: RoundData, t: Toolkit): Step[] {
  const p = placeOf(x)
  const place = placeKey(x.k)
  if (x.form === 'smallest' || x.form === 'largest') {
    const m = x.n
    const mid = x.form === 'smallest' ? m - p / 2 : m + p / 2
    return [
      {
        ...t.say('num.round.step.inverse', { m, place, low: m - p, high: m + p }),
        scene: neighboursLine(
          m - p,
          p,
          [{ at: m - p / 2 }, { at: m, tone: 'b' }, { at: m + p / 2, tone: 'c' }],
          2,
        ),
      },
      x.form === 'smallest'
        ? t.say('num.round.step.smallest', { m, mid, low: m - p })
        : t.say('num.round.step.largest', { m, mid, high: m + p, last: mid - 1 }),
    ]
  }
  return roundingSteps(t, x.n, x.k)
}

function roundHints(x: RoundData, t: Toolkit): Said[] {
  const p = placeOf(x)
  const place = placeKey(x.k)
  if (x.form === 'smallest' || x.form === 'largest') {
    const mid = x.form === 'smallest' ? x.n - p / 2 : x.n + p / 2
    return [
      t.say('num.round.hint.inverse', { m: x.n, place }),
      t.say('num.round.hint.inverse-middle', { mid }),
    ]
  }
  const low = truncTo(x.n, p)
  const args = { n: x.n, low, high: low + p, mid: low + p / 2 }
  return [
    t.say('num.round.hint.neighbours', { n: x.n, place }),
    x.n % p === 0
      ? t.say('num.round.hint.already', { n: x.n })
      : t.say(x.n === args.mid ? 'num.round.hint.exact-middle' : 'num.round.hint.middle', args),
  ]
}

function roundFeedback(tag: string, x: RoundData, t: Toolkit): Said | undefined {
  const p = placeOf(x)
  const place = placeKey(x.k)
  const low = truncTo(x.n, p)
  switch (tag) {
    case 'num.round.down-at-5':
      if (x.form === 'smallest' || x.form === 'largest') {
        const mid = x.form === 'smallest' ? x.n - p / 2 : x.n + p / 2
        return t.say(`num.round.feedback.middle-${x.form}`, { mid, m: x.n, high: x.n + p })
      }
      return t.say('num.round.feedback.down-at-5', { n: x.n, low, high: low + p })
    case 'num.round.truncate':
      return t.say('num.round.feedback.truncate', { n: x.n, low, high: low + p })
    case 'num.round.chain':
      return t.say('num.round.feedback.chain', { n: x.n, d: nextDigit(x.n, p) })
    case 'num.round.wrong-place':
      return t.say('num.round.feedback.wrong-place', { place })
    case 'num.round.large.place-misread':
      return t.say('num.round.large.feedback.place-misread', { place })
    case 'num.round.large.zero-lost':
      return t.say('num.round.large.feedback.zero-lost', { n: x.n })
    default:
      return undefined
  }
}

/** Shared problems of every rounding item. */
function commonProblems(x: RoundData, large: boolean): string[] {
  const problems: string[] = []
  if (!Number.isInteger(x.n) || x.n <= 0) problems.push('n must be a positive whole number')
  const p = placeOf(x)
  if (x.form === 'smallest' || x.form === 'largest') {
    if (x.n % p !== 0 || x.n - p < p)
      problems.push('m must be a multiple of the place, at least 2p')
  }
  if (x.form === 'choice' && optionsOf(x, large).length < 3) problems.push('needs 3–4 options')
  if (x.line && x.form !== 'round') problems.push('the number line goes with bare rounding')
  return problems
}

// num.round ----------------------------------------------------------------------------

type RoundStage = 'two' | 'tens' | 'hundreds' | 'mixed'

interface RoundLevel extends LevelDef {
  readonly stage: RoundStage
}

const ROUND_LEVELS: readonly RoundLevel[] = [
  {
    b: -1.2,
    stage: 'two',
    names: same(
      'Zweistellige Zahlen auf Zehner, mit Zahlenstrahl',
      'Nombres à deux chiffres à la dizaine, avec la droite numérique',
      'Numeri di due cifre alle decine, con la retta dei numeri',
      'Two-digit numbers to tens, with the number line',
      'Dumbers da duas cifras a dieschers, cun la lingia da dumbers',
    ),
  },
  {
    b: -0.5,
    stage: 'tens',
    names: same(
      'Dreistellige Zahlen auf Zehner',
      'Nombres à trois chiffres à la dizaine',
      'Numeri di tre cifre alle decine',
      'Three-digit numbers to tens',
      'Dumbers da trais cifras a dieschers',
    ),
  },
  {
    b: 0.2,
    stage: 'hundreds',
    names: same(
      'Dreistellige Zahlen auf Hunderter',
      'Nombres à trois chiffres à la centaine',
      'Numeri di tre cifre alle centinaia',
      'Three-digit numbers to hundreds',
      'Dumbers da trais cifras a tschientaners',
    ),
  },
  {
    b: 0.9,
    stage: 'mixed',
    names: same(
      'Gemischt: genau in der Mitte, Überträge, kleinste und grösste Zahl',
      `Mélangé${NBSP}: pile au milieu, retenues, plus petit et plus grand nombre`,
      'Misto: proprio a metà, riporti, numero più piccolo e più grande',
      'Mixed: exactly in the middle, carrying, smallest and largest number',
      'Maschadà: exact en il mez, transports, il pli pitschen ed il pli grond dumber',
    ),
  },
]

type MixedKind = 'carry' | 'chain' | 'five' | 'already' | 'smallest' | 'largest'

function pickRound(stage: RoundStage, rng: Rng): RoundData {
  const h = rng.int(1, 9)
  const asChoice = (x: RoundData): RoundData =>
    rng.chance(0.25) && optionsOf({ ...x, form: 'choice' }, false).length >= 3
      ? { ...x, form: 'choice' }
      : x
  switch (stage) {
    case 'two':
      return { form: 'round', n: 10 * rng.int(1, 9) + rng.int(1, 9), k: 1, line: true }
    case 'tens': {
      const ones = rng.chance(0.2) ? 5 : rng.pick([1, 2, 3, 4, 6, 7, 8, 9])
      return asChoice({ form: 'round', n: 100 * h + 10 * rng.int(0, 9) + ones, k: 1, line: false })
    }
    case 'hundreds': {
      const tens = rng.chance(0.2) ? 5 : rng.pick([0, 1, 2, 3, 4, 6, 7, 8, 9])
      const ones = tens === 0 ? rng.int(1, 9) : rng.int(0, 9)
      return asChoice({ form: 'round', n: 100 * h + 10 * tens + ones, k: 2, line: false })
    }
    case 'mixed': {
      const kind = rng.weighted<MixedKind>([
        ['carry', 3],
        ['chain', 2],
        ['five', 2],
        ['already', 1],
        ['smallest', 1.5],
        ['largest', 1.5],
      ])
      const k = rng.chance(0.5) ? 1 : 2
      switch (kind) {
        case 'carry':
          // 396 → 400 (tens), 961 → 1000 (hundreds), 995 → 1000 (tens).
          return asChoice(
            k === 1
              ? { form: 'round', n: 100 * h + 90 + rng.int(5, 9), k: 1, line: false }
              : { form: 'round', n: 900 + rng.int(51, 99), k: 2, line: false },
          )
        case 'chain':
          // 345–349 to hundreds: rounding twice would give the upper hundred.
          return asChoice({ form: 'round', n: 100 * h + 40 + rng.int(5, 9), k: 2, line: false })
        case 'five':
          return asChoice(
            k === 1
              ? { form: 'round', n: 100 * h + 10 * rng.int(0, 9) + 5, k: 1, line: false }
              : { form: 'round', n: 100 * h + 50 + rng.int(0, 9), k: 2, line: false },
          )
        case 'already':
          return { form: 'round', n: 100 * h + 10 * rng.int(1, 9), k: 1, line: false }
        default:
          return {
            form: kind,
            n: k === 2 ? 100 * rng.int(2, 9) : 10 * rng.int(11, 99),
            k,
            line: false,
          }
      }
    }
  }
}

function roundProblems(x: RoundData, level: RoundLevel): string[] {
  const problems = commonProblems(x, false)
  const inverse = x.form === 'smallest' || x.form === 'largest'
  switch (level.stage) {
    case 'two':
      if (x.form !== 'round' || x.k !== 1 || !x.line) problems.push('bare, to tens, with the line')
      if (x.n < 11 || x.n > 99 || x.n % 10 === 0) problems.push('two digits, not a full ten')
      break
    case 'tens':
    case 'hundreds': {
      const k = level.stage === 'tens' ? 1 : 2
      if (inverse || x.line || x.k !== k) problems.push('bare or choice, no line')
      if (x.n < 101 || x.n > 999 || x.n % 10 ** k === 0)
        problems.push('three digits, not already round')
      break
    }
    case 'mixed':
      if (x.line || (x.k !== 1 && x.k !== 2)) problems.push('tens or hundreds, no line')
      if (inverse && (x.n < 110 || x.n > 990)) problems.push('m from 110 to 990')
      if (!inverse && (x.n < 101 || x.n > 999)) problems.push('three digits')
      break
  }
  return problems
}

export const roundGenerator = defineGenerator({
  id: ROUND_GENERATOR,
  skill: 'num.round',
  levels: ROUND_LEVELS,
  generate: (level, rng): RoundData => pickRound(level.stage, rng),
  check: roundProblems,
  answer: (x) => roundAnswer(x, false),
  bugs: (x) => roundBugs(x, false),
  render: (x, t) => roundRender(x, t, false),
  explain: roundExplain,
  hints: roundHints,
  feedback: roundFeedback,
})

// num.round.large ----------------------------------------------------------------------

type LargeStage = 'thousands' | 'six' | 'mixed' | 'millions'

interface LargeLevel extends LevelDef {
  readonly stage: LargeStage
}

const LARGE_LEVELS: readonly LargeLevel[] = [
  {
    b: -1,
    stage: 'thousands',
    names: same(
      'Vier- und fünfstellige Zahlen auf Tausender',
      'Nombres à quatre et cinq chiffres au millier',
      'Numeri di quattro e cinque cifre alle migliaia',
      'Four- and five-digit numbers to thousands',
      'Dumbers da quatter e tschintg cifras a millers',
    ),
  },
  {
    b: -0.3,
    stage: 'six',
    names: same(
      'Sechsstellige Zahlen auf Zehn- und Hunderttausender',
      'Nombres à six chiffres à la dizaine et à la centaine de mille',
      'Numeri di sei cifre alle decine e centinaia di migliaia',
      'Six-digit numbers to ten and hundred thousands',
      'Dumbers da sis cifras a dieschmillers e tschientmillers',
    ),
  },
  {
    b: 0.5,
    stage: 'mixed',
    names: same(
      'Überträge, die richtige Stelle, kleinste und grösste Zahl',
      'Retenues, le bon rang, plus petit et plus grand nombre',
      'Riporti, la posizione giusta, numero più piccolo e più grande',
      'Carrying, the right place, smallest and largest number',
      'Transports, la dretga posiziun, il pli pitschen ed il pli grond dumber',
    ),
  },
  {
    b: 1.2,
    extended: true,
    stage: 'millions',
    names: same(
      'Zahlen über einer Million',
      'Nombres au-delà d’un million',
      'Numeri oltre un milione',
      'Numbers above one million',
      'Dumbers sur in milliun',
    ),
  },
]

/** A number of `digits` digits whose digit right of the place 10^k is 5 about one time in five. */
function largeNumber(rng: Rng, digits: number, k: number): number {
  const low = 10 ** (digits - 1)
  let v = rng.int(low, 10 * low - 1)
  if (rng.chance(0.2)) {
    const p = 10 ** k
    v = truncTo(v, p) + (5 * p) / 10 + rng.int(0, p / 10 - 1)
  }
  return v % 10 ** k === 0 ? v + 10 ** (k - 1) : v
}

function pickLarge(stage: LargeStage, rng: Rng): RoundData {
  const asChoice = (x: RoundData, chance: number): RoundData =>
    rng.chance(chance) && optionsOf({ ...x, form: 'choice' }, true).length >= 3
      ? { ...x, form: 'choice' }
      : x
  switch (stage) {
    case 'thousands':
      return asChoice(
        { form: 'round', n: largeNumber(rng, rng.int(4, 5), 3), k: 3, line: false },
        0.2,
      )
    case 'six': {
      const k = rng.int(4, 5)
      return asChoice({ form: 'round', n: largeNumber(rng, 6, k), k, line: false }, 0.3)
    }
    case 'mixed': {
      const kind = rng.weighted<'carry' | 'place' | 'smallest' | 'largest'>([
        ['carry', 3],
        ['place', 3],
        ['smallest', 1.5],
        ['largest', 1.5],
      ])
      const k = rng.int(3, 5)
      const p = 10 ** k
      if (kind === 'carry') {
        // A 9 at the rounding place that turns over: 349'800 → 350'000, 999'600 → 1'000'000.
        const maxB = Math.floor((1_000_000 / p - 9) / 10)
        const b = rng.chance(0.4) ? maxB : rng.int(0, maxB)
        const v = (10 * b + 9) * p + rng.int(p / 2, p - 1)
        return asChoice({ form: 'round', n: v, k, line: false }, 0.2)
      }
      if (kind === 'place') {
        // One number, three places asked as a choice (347'812 → 348'000, 350'000, 300'000).
        const x: RoundData = { form: 'choice', n: largeNumber(rng, 6, k), k, line: false }
        return optionsOf(x, true).length >= 3 ? x : { ...x, form: 'round' }
      }
      const m = p * rng.int(k === 5 ? 2 : 12, k === 5 ? 9 : 98)
      return { form: kind, n: m, k, line: false }
    }
    case 'millions': {
      const k = rng.chance(0.7) ? 6 : 5
      return asChoice({ form: 'round', n: largeNumber(rng, rng.int(7, 8), k), k, line: false }, 0.2)
    }
  }
}

function largeProblems(x: RoundData, level: LargeLevel): string[] {
  const problems = commonProblems(x, true)
  const inverse = x.form === 'smallest' || x.form === 'largest'
  if (x.line) problems.push('no number line in the prompt')
  switch (level.stage) {
    case 'thousands':
      if (inverse || x.k !== 3 || x.n < 1000 || x.n > 99_999) problems.push('1000–99 999 to T')
      break
    case 'six':
      if (inverse || (x.k !== 4 && x.k !== 5) || x.n < 100_000 || x.n > 999_999)
        problems.push('six digits to ZT or HT')
      break
    case 'mixed':
      if (x.k < 3 || x.k > 5 || x.n < 1000 || x.n > 999_999) problems.push('to T, ZT or HT, < 1e6')
      break
    case 'millions':
      if (inverse || x.k < 5 || x.n <= 1_000_000 || x.n > 99_999_999)
        problems.push('above one million, to HT or M')
      break
  }
  if (!inverse && x.n % 10 ** x.k === 0) problems.push('already round')
  return problems
}

export const roundLargeGenerator = defineGenerator({
  id: ROUND_LARGE_GENERATOR,
  skill: 'num.round.large',
  levels: LARGE_LEVELS,
  generate: (level, rng): RoundData => pickLarge(level.stage, rng),
  check: largeProblems,
  answer: (x) => roundAnswer(x, true),
  bugs: (x) => roundBugs(x, true),
  render: (x, t) => roundRender(x, t, true),
  explain: roundExplain,
  hints: roundHints,
  feedback: roundFeedback,
})
