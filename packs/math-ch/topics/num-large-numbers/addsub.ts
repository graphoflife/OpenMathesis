/**
 * Mental addition and subtraction with round numbers (theory.md sections 1,
 * 5 and 7, skill num.addsub.large): name a unit in which both numbers are
 * whole, calculate as in the range to 1000, name the unit again.
 * 34'000 + 5'600 = 340 H + 56 H = 396 H = 39'600.
 */
import { E, rat, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import { digitsOf, trailingZeros } from './shared.ts'

export const ADDSUB_GENERATOR = 'num.addsub.large.basic'

export type AddSubStory = 'none' | 'km' | 'visitors' | 'savings'

/**
 * a + b or a − b. `missing`: the second number is the box (a + □ = c);
 * `story`: a short word problem with the same calculation.
 */
export interface AddSubData {
  readonly form: 'calc' | 'missing' | 'story'
  readonly a: number
  readonly b: number
  readonly op: '+' | '−'
  readonly story: AddSubStory
}

type AddSubStage = 'same-unit' | 'two-units' | 'crossing' | 'four-digits'

interface AddSubLevel extends LevelDef {
  readonly stage: AddSubStage
}

const ADDSUB_LEVELS: readonly AddSubLevel[] = [
  {
    b: -1.2,
    stage: 'same-unit',
    names: localized(
      'Gleiche Einheit: 34’000 + 5’000',
      'Même unité : 34 000 + 5 000',
      'Stessa unità: 34’000 + 5’000',
      'Same unit: 34 000 + 5 000',
      'Medema unitad: 34’000 + 5’000',
    ),
  },
  {
    b: -0.4,
    stage: 'two-units',
    names: localized(
      'Zwei Einheiten ohne Übergang: 34’000 + 5’600',
      'Deux unités sans passage : 34 000 + 5 600',
      'Due unità senza passaggio: 34’000 + 5’600',
      'Two units, no crossing: 34 000 + 5 600',
      'Duas unitads senza passadi: 34’000 + 5’600',
    ),
  },
  {
    b: 0.5,
    stage: 'crossing',
    names: localized(
      'Mit Übergang und Ergänzen: 70’000 − 2’500',
      'Avec passage et compléments : 70 000 − 2 500',
      'Con passaggio e completamento: 70’000 − 2’500',
      'Crossing and filling up: 70 000 − 2 500',
      'Cun passadi e cumplettar: 70’000 − 2’500',
    ),
  },
  {
    b: 1.3,
    stage: 'four-digits',
    names: localized(
      'Mehrere Stellen, Lücken und Geschichten',
      'Plusieurs chiffres, nombres manquants et histoires',
      'Più cifre, numeri mancanti e storie',
      'More digits, missing numbers and stories',
      'Pliras cifras, dumbers che mancan ed istorgias',
    ),
  },
]

/** The calculation the student does: a op b = c, or for a box the subtraction that finds it. */
const valueOf = (d: AddSubData) => (d.op === '+' ? d.a + d.b : d.a - d.b)

/** The worked calculation: a op b for calc and story, c − a (or a − c) for a box. */
function worked(d: AddSubData): { x: number; y: number; op: '+' | '−'; r: number } {
  if (d.form !== 'missing') return { x: d.a, y: d.b, op: d.op, r: valueOf(d) }
  const c = valueOf(d)
  return d.op === '+' ? { x: c, y: d.a, op: '−', r: d.b } : { x: d.a, y: c, op: '−', r: d.b }
}

/** The unit 10^p in which both numbers are whole (at most hundred thousands). */
const unitPlace = (x: number, y: number) => Math.min(trailingZeros(x), trailingZeros(y), 5)

const expr = (x: number, op: '+' | '−', y: number): Expr =>
  op === '+' ? E.add(E.num(x), E.num(y)) : E.sub(E.num(x), E.num(y))

/** Does x op y carry or borrow at some digit? */
function crosses(x: number, op: '+' | '−', y: number): boolean {
  const dx = digitsOf(x).reverse()
  const dy = digitsOf(y).reverse()
  return dy.some((digit, i) => (op === '+' ? (dx[i] ?? 0) + digit > 9 : (dx[i] ?? 0) < digit))
}

/** Two numbers x · u and y · u for the stage, built in the unit u and checked against the level. */
function pickPair(stage: AddSubStage, rng: Rng): AddSubData {
  const op = rng.chance(0.5) ? '+' : '−'
  const form = 'calc' as const
  for (let i = 0; i < 200; i++) {
    let x: number
    let y: number
    let u: number
    if (stage === 'same-unit') {
      u = rng.pick([1000, 10_000, 100_000])
      x = u === 100_000 || (u === 10_000 && rng.chance(0.5)) ? rng.int(2, 9) : rng.int(10, 99)
      y = rng.int(2, 9)
    } else if (stage === 'two-units') {
      u = rng.pick([100, 1000])
      x = rng.chance(0.5) ? rng.int(10, 99) * 10 : rng.int(100, 999)
      y = rng.int(11, 99)
    } else if (stage === 'crossing') {
      u = rng.pick([100, 1000])
      x = rng.chance(0.4) ? rng.int(2, 9) * 100 : rng.int(100, 999)
      y = rng.int(11, 99)
    } else {
      u = rng.pick([100, 1000])
      x = rng.int(200, 999)
      y = rng.int(110, Math.min(x, 899))
    }
    const [a, b] = op === '−' && y > x ? [y * u, x * u] : [x * u, y * u]
    const data: AddSubData = { form, a, b, op, story: 'none' }
    if (fitsStage(data, stage)) return data
  }
  return { form, a: 34_000, b: 5_600, op: '+', story: 'none' }
}

/** a + □ = 10^k: filling up to a round number (theory.md section 7, level 3). */
function fillUp(rng: Rng): AddSubData {
  const twoDigits = rng.chance(0.6)
  const a1 = twoDigits
    ? 10 * rng.int(1, 9) + rng.int(1, 9)
    : 100 * rng.int(1, 9) + 10 * rng.int(1, 9) + rng.int(1, 9)
  const z = twoDigits ? rng.int(3, 4) : 3
  const a = a1 * 10 ** z
  const target = 10 ** (z + (twoDigits ? 2 : 3))
  return { form: 'missing', a, b: target - a, op: '+', story: 'none' }
}

function fitsStage(d: AddSubData, stage: AddSubStage): boolean {
  const c = valueOf(d)
  if (c <= 0 || c > 1_000_000 || d.a < 1000 || d.b < 100) return false
  if (Math.max(d.a, d.b, c) < 10_000) return false
  const w = worked(d)
  const p = unitPlace(w.x, w.y)
  const [x, y, r] = [w.x, w.y, w.r].map((v) => v / 10 ** p) as [number, number, number]
  if (x > 1000 || y > 999 || r > 1000) return false
  const crossing = crosses(x, w.op, y)
  switch (stage) {
    case 'same-unit':
      return trailingZeros(d.a) === trailingZeros(d.b) && !crossing && y <= 9
    case 'two-units':
      return y >= 11 && !crossing
    case 'crossing':
      return crossing
    case 'four-digits':
      return crossing && Math.min(x, y) >= 100
  }
}

const STORY_OPS: Readonly<Record<Exclude<AddSubStory, 'none'>, '+' | '−'>> = {
  km: '−',
  visitors: '+',
  savings: '−',
}

/** Realistic sizes: a car's service below 300'000 km, a playground between 20'000 and 300'000 Fr. */
function storyFits(d: AddSubData): boolean {
  if (d.story === 'km') return d.a <= 300_000
  if (d.story === 'savings') return d.a >= 20_000 && d.a <= 300_000
  return true
}

function addsubProblems(d: AddSubData, level: AddSubLevel): string[] {
  const problems: string[] = []
  if (d.form === 'missing' && level.stage === 'same-unit')
    problems.push('no box at the first level')
  if (d.form === 'missing' && level.stage === 'two-units') problems.push('no box at this level')
  if (d.form === 'story' && level.stage !== 'four-digits') problems.push('stories at the top level')
  if (d.form === 'story' && (d.story === 'none' || STORY_OPS[d.story] !== d.op))
    problems.push('the story fits the operation')
  if (!storyFits(d)) problems.push('realistic sizes in the story')
  if (d.form !== 'story' && d.story !== 'none') problems.push('no story')
  const c = valueOf(d)
  if (c <= 0 || c > 1_000_000) problems.push('result at most a million')
  if (d.form === 'calc' && !fitsStage(d, level.stage)) problems.push('does not fit the level')
  return problems
}

/** The places of the unit as a select value: p2 = hundreds … p5 = hundred thousands. */
const placeKey = (p: number) => `p${p}`

function unitSteps(t: Toolkit, x: number, op: '+' | '−', y: number): Step[] {
  const p = unitPlace(x, y)
  const u = 10 ** p
  const r = op === '+' ? x + y : x - y
  const [xs, ys, rs] = [x / u, y / u, r / u]
  return [
    t.say('num.addsub.large.step.unit', { place: placeKey(p), x, y, xs, ys }),
    {
      ...t.say('num.addsub.large.step.small', { eq: E.eq(expr(xs, op, ys), E.num(rs)) }),
      uses: 'num.addsub1000.mental',
    },
    t.say('num.addsub.large.step.back', { place: placeKey(p), rs, r }),
  ]
}

/** The parts of a and b above and below 10^(z_b + 1) (theory.md section 6). */
function split(a: number, b: number) {
  const s = 10 ** (trailingZeros(b) + 1)
  return {
    aHigh: Math.floor(a / s) * s,
    aLow: a % s,
    bHigh: Math.floor(b / s) * s,
    bLow: b % s,
  }
}

/** Each digit d of a' made 10 − d (theory.md section 6), times 10^z_a. */
function complementEachDigit(a: number): number | undefined {
  const z = trailingZeros(a)
  const digits = digitsOf(a / 10 ** z)
  if (digits.length < 2 || digits.includes(0)) return undefined
  return Number(digits.map((d) => 10 - d).join('')) * 10 ** z
}

const isPowerOfTen = (v: number) => /^10*$/.test(String(v))

export const addsubGenerator = defineGenerator({
  id: ADDSUB_GENERATOR,
  skill: 'num.addsub.large',
  levels: ADDSUB_LEVELS,
  generate(level, rng): AddSubData {
    if (level.stage === 'crossing' && rng.chance(0.3)) return fillUp(rng)
    if (level.stage === 'four-digits') {
      const roll = rng.int(0, 9)
      if (roll < 2) {
        const pair = pickPair('four-digits', rng)
        const op = pair.op
        return { ...pair, form: 'missing', op }
      }
      if (roll < 5) {
        const story = rng.pick<Exclude<AddSubStory, 'none'>>(['km', 'visitors', 'savings'])
        const op = STORY_OPS[story]
        for (let i = 0; i < 100; i++) {
          const pair = pickPair(rng.chance(0.5) ? 'crossing' : 'four-digits', rng)
          const data: AddSubData = { ...pair, form: 'story', story }
          if (pair.op === op && storyFits(data)) return data
        }
        return { form: 'story', a: 150_000, b: 135_600, op: '−', story: 'km' }
      }
    }
    return pickPair(level.stage, rng)
  },
  check: addsubProblems,
  answer: (d) => ({ kind: 'number', value: rat(d.form === 'missing' ? d.b : valueOf(d)) }),
  bugs(d): BugDef[] {
    const correct = d.form === 'missing' ? d.b : valueOf(d)
    if (d.form === 'missing') {
      const wrong = d.op === '+' && isPowerOfTen(valueOf(d)) ? complementEachDigit(d.a) : undefined
      return distinctBugs(numberValue(correct), [
        wrong !== undefined
          ? { tag: 'num.addsub.large.complement-each-digit', answer: numberValue(wrong) }
          : undefined,
      ])
    }
    const za = trailingZeros(d.a)
    const zb = trailingZeros(d.b)
    const [a1, b1] = [d.a / 10 ** za, d.b / 10 ** zb]
    const misaligned = (d.op === '+' ? a1 + b1 : a1 - b1) * 10 ** Math.max(za, zb)
    const s = split(d.a, d.b)
    return distinctBugs(numberValue(correct), [
      za !== zb && misaligned > 0
        ? { tag: 'num.addsub.large.places-misaligned', answer: numberValue(misaligned) }
        : undefined,
      d.op === '−' && s.aLow < s.bLow && s.aHigh >= s.bHigh
        ? {
            tag: 'num.addsub.large.smaller-from-larger',
            answer: numberValue(s.aHigh - s.bHigh + Math.abs(s.aLow - s.bLow)),
          }
        : undefined,
    ])
  },
  render(d, t): Prompt {
    const input = { kind: 'number' as const }
    if (d.form === 'missing') {
      const latex = (v: number | null) => (v === null ? '\\square' : t.latex(E.num(v)))
      const sign = d.op === '+' ? '+' : '-'
      const task: Said = {
        text: `$${latex(d.a)} ${sign} ${latex(null)} = ${latex(valueOf(d))}$`,
        spoken: t.say('num.addsub.large.read-missing', {
          a: d.a,
          op: d.op === '+' ? 'plus' : 'minus',
          c: valueOf(d),
        }).spoken,
      }
      return { ...t.say('num.addsub.large.prompt.missing', { task }), input }
    }
    if (d.form === 'story') {
      const v = (n: number) => (d.story === 'km' || d.story === 'visitors' ? n : t.money(n * 100))
      return { ...t.say('num.addsub.large.story', { story: d.story, a: v(d.a), b: v(d.b) }), input }
    }
    return { ...t.say('common.calculate', { expr: expr(d.a, d.op, d.b) }), input }
  },
  explain(d, t): Step[] {
    const w = worked(d)
    const steps: Step[] = []
    if (d.form === 'missing') {
      steps.push(t.say('num.addsub.large.step.reverse', { expr: expr(w.x, '−', w.y) }))
    }
    steps.push(...unitSteps(t, w.x, w.op, w.y))
    if (d.form === 'story') {
      steps.push(
        t.say('num.addsub.large.step.story', {
          story: d.story,
          eq: E.eq(expr(d.a, d.op, d.b), E.num(valueOf(d))),
          r: d.story === 'km' || d.story === 'visitors' ? valueOf(d) : t.money(valueOf(d) * 100),
        }),
      )
    } else {
      steps.push(
        t.say('num.addsub.large.step.result', {
          eq: E.eq(expr(d.a, d.op, d.b), E.num(valueOf(d))),
        }),
      )
    }
    return steps
  },
  hints(d, t): Said[] {
    const w = worked(d)
    const p = unitPlace(w.x, w.y)
    const u = 10 ** p
    const first =
      d.form === 'missing'
        ? t.say('num.addsub.large.hint.reverse', { expr: expr(w.x, '−', w.y) })
        : t.say('num.addsub.large.hint.unit', { place: placeKey(p), x: w.x, xs: w.x / u })
    return [
      first,
      t.say('num.addsub.large.hint.small', {
        place: placeKey(p),
        expr: expr(w.x / u, w.op, w.y / u),
      }),
    ]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.addsub.large.places-misaligned': {
        const p = unitPlace(d.a, d.b)
        const u = 10 ** p
        return t.say('num.addsub.large.feedback.misaligned', {
          place: placeKey(p),
          a: d.a,
          b: d.b,
          as: d.a / u,
          bs: d.b / u,
        })
      }
      case 'num.addsub.large.smaller-from-larger': {
        const s = split(d.a, d.b)
        return t.say('num.addsub.large.feedback.smaller-from-larger', {
          b: d.b,
          less: d.a - s.bHigh,
          steps: E.sub(E.sub(E.num(d.a), E.num(s.bHigh)), E.num(s.bLow)),
        })
      }
      case 'num.addsub.large.complement-each-digit': {
        const wrong = complementEachDigit(d.a)
        if (wrong === undefined) return undefined
        return t.say('num.addsub.large.feedback.complement', {
          check: E.eq(E.add(E.num(d.a), E.num(wrong)), E.num(d.a + wrong)),
          c: valueOf(d),
        })
      }
      default:
        return undefined
    }
  },
})
