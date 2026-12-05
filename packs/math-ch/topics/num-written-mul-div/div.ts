/**
 * Written division (num.div.written by 3–9, num.div2 by two-digit numbers;
 * theory.md sections 1, 3, 5–7): one quotient digit per step, from the first
 * part of the dividend that is at least the divisor; what is left goes down
 * with the next digit. Two-digit divisors: each digit is estimated with the
 * divisor rounded to tens, then checked. Answers are quotient and remainder.
 */
import { E, type AnswerSpec, type AnswerValue, type Equation, type Rng } from '@openmathesis/core'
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
import { MUL1_GENERATOR } from '../num-mul-semi/one-digit.ts'
import { roundTo } from '../num-round-estimate/shared.ts'
import { factStep } from '../num-times-tables/generators.ts'
import { same } from '../num-times-tables/helpers.ts'
import {
  divScene,
  divSteps,
  hasInnerZero,
  lengthOf,
  placeName,
  qr,
  withoutZeros,
  type DivStep,
} from './long.ts'

export interface DivData {
  readonly form: 'bare' | 'column'
  /** Dividend. */
  readonly a: number
  /** Divisor: 3–9 for num.div.written, 12–99 (or full tens) for num.div2. */
  readonly d: number
}

export const DIV_GENERATOR = 'num.div.written.basic'
export const DIV2_GENERATOR = 'num.div2.basic'

const n = (v: number) => E.num(v)
const expr = (x: DivData) => E.divide(n(x.a), n(x.d))

const qrValue = (quotient: number, remainder: number): AnswerValue => ({
  kind: 'quotientRemainder',
  quotient,
  remainder,
})

/** "14 : 6 = 2 R 2", or "12 : 6 = 2" without a remainder. */
export function withRest(t: Toolkit, a: number, d: number): Said | Equation {
  const { q, r } = qr(a, d)
  const eq = E.eq(E.divide(n(a), n(d)), n(q))
  return r === 0 ? eq : t.say('num.div1.remainder.notation', { eq, r })
}

// Wrong results (section 6) -----------------------------------------------------------

/**
 * Every digit after the first part divided on its own, what is left dropped
 * (9648 : 4 → 2, 1, 1, 2); the remainder is what the last digit leaves.
 */
export function leftDropped(a: number, d: number): { q: number; r: number } {
  const steps = divSteps(a, d)
  const first = steps[0]!
  const rest = [...String(a)].slice(first.end).map(Number)
  const digits = [Math.floor(first.part / d), ...rest.map((v) => Math.floor(v / d))]
  const last = rest.length > 0 ? rest[rest.length - 1]! % d : first.part % d
  return { q: Number(digits.join('')), r: last }
}

// Levels ------------------------------------------------------------------------------

type DivStage = 'first' | 'smaller' | 'zeros' | 'remainder'
type Div2Stage = 'tens' | 'easy' | 'correct' | 'mixed'

interface DivLevel extends LevelDef {
  readonly stage: DivStage
}
interface Div2Level extends LevelDef {
  readonly stage: Div2Stage
}

const DIV_LEVELS: readonly DivLevel[] = [
  {
    b: -0.6,
    stage: 'first',
    names: same(
      'Die erste Ziffer reicht: 738 : 6',
      `Le premier chiffre suffit${NBSP}: 738 : 6`,
      'Basta la prima cifra: 738 : 6',
      'The first digit is enough: 738 ÷ 6',
      'L’emprima cifra basta: 738 : 6',
    ),
  },
  {
    b: -0.1,
    stage: 'smaller',
    names: same(
      'Mit den ersten zwei Ziffern beginnen: 1476 : 6',
      `Commencer avec les deux premiers chiffres${NBSP}: 1476 : 6`,
      'Cominciare con le prime due cifre: 1476 : 6',
      'Starting with the first two digits: 1476 ÷ 6',
      'Cumenzar cun las emprimas duas cifras: 1476 : 6',
    ),
  },
  {
    b: 0.4,
    stage: 'zeros',
    names: same(
      'Nullen im Resultat: 6318 : 6',
      `Des zéros dans le résultat${NBSP}: 6318 : 6`,
      'Zeri nel risultato: 6318 : 6',
      'Zeros in the result: 6318 ÷ 6',
      'Nullas en il resultat: 6318 : 6',
    ),
  },
  {
    b: 0.9,
    stage: 'remainder',
    names: same(
      'Mit Rest, bis fünfstellig: 7453 : 6',
      `Avec reste, jusqu’à cinq chiffres${NBSP}: 7453 : 6`,
      'Con resto, fino a cinque cifre: 7453 : 6',
      'With a remainder, up to five digits: 7453 ÷ 6',
      'Cun rest, fin a tschintg cifras: 7453 : 6',
    ),
  },
]

const DIV2_LEVELS: readonly Div2Level[] = [
  {
    b: -0.5,
    stage: 'tens',
    names: same(
      'Durch Zehnerzahlen: 840 : 40',
      `Par des dizaines${NBSP}: 840 : 40`,
      'Per le decine: 840 : 40',
      'By whole tens: 840 ÷ 40',
      'Tras dieschers: 840 : 40',
    ),
  },
  {
    b: 0,
    stage: 'easy',
    names: same(
      'Die Schätzung stimmt sofort: 966 : 42',
      `L’estimation est juste tout de suite${NBSP}: 966 : 42`,
      'La stima è subito giusta: 966 : 42',
      'The estimate is right at once: 966 ÷ 42',
      'La stima è dalunga endretg: 966 : 42',
    ),
  },
  {
    b: 0.6,
    stage: 'correct',
    names: same(
      'Die Schätzung korrigieren: 1653 : 29',
      `Corriger l’estimation${NBSP}: 1653 : 29`,
      'Correggere la stima: 1653 : 29',
      'Correcting the estimate: 1653 ÷ 29',
      'Curreger la stima: 1653 : 29',
    ),
  },
  {
    b: 1.1,
    stage: 'mixed',
    names: same(
      'Nullen und Reste: 4715 : 23, 1000 : 24',
      `Zéros et restes${NBSP}: 4715 : 23, 1000 : 24`,
      'Zeri e resti: 4715 : 23, 1000 : 24',
      'Zeros and remainders: 4715 ÷ 23, 1000 ÷ 24',
      'Nullas e rests: 4715 : 23, 1000 : 24',
    ),
  },
]

/** All digits equal (8888): the steps teach nothing. */
const boring = (v: number) => v >= 11 && new Set(String(v)).size === 1

/** Some step leaves something to carry down (theory.md section 7, "avoid"). */
const leavesSomething = (steps: readonly DivStep[]) => steps.slice(0, -1).some((s) => s.left > 0)

function pickDiv(stage: DivStage, rng: Rng): DivData {
  const d = rng.int(3, 9)
  const form = rng.chance(0.5) ? 'bare' : 'column'
  switch (stage) {
    case 'first':
      return { form, a: rng.int(100, 1999) * d, d }
    case 'smaller':
      return { form, a: rng.int(100, 999) * d, d }
    case 'zeros': {
      const len = rng.chance(0.5) ? 3 : 4
      const q = [rng.int(1, 9), ...Array.from({ length: len - 1 }, () => rng.int(1, 9))]
      q[rng.int(1, len - 1)] = 0
      return { form, a: Number(q.join('')) * d, d }
    }
    case 'remainder':
      return { form, a: rng.int(150, 9999) * d + rng.int(1, d - 1), d }
  }
}

function divProblems(x: DivData, level: DivLevel): string[] {
  const problems: string[] = []
  const { a, d } = x
  if (!Number.isInteger(a) || !Number.isInteger(d) || d < 3 || d > 9 || a < 100)
    return ['a from 100, d from 3 to 9']
  if (boring(a)) problems.push('a dividend with equal digits')
  const { q, r } = qr(a, d)
  const steps = divSteps(a, d)
  const firstOk = Math.floor(a / 10 ** (lengthOf(a) - 1)) >= d
  switch (level.stage) {
    case 'first':
      if (!firstOk || lengthOf(q) < 3 || lengthOf(q) > 4 || hasInnerZero(q) || r !== 0)
        problems.push('first digit at least d, quotient of 3–4 digits without zeros, no remainder')
      break
    case 'smaller':
      if (firstOk || lengthOf(q) !== 3 || hasInnerZero(q) || r !== 0)
        problems.push('first digit smaller than d, quotient of 3 digits without zeros')
      break
    case 'zeros':
      if (!hasInnerZero(q) || lengthOf(a) > 4 || r !== 0)
        problems.push('a zero in the quotient, up to four digits, no remainder')
      break
    case 'remainder':
      if (r === 0 || lengthOf(a) < 4 || lengthOf(a) > 5) problems.push('a remainder, 4–5 digits')
      break
  }
  if (!leavesSomething(steps)) problems.push('some step must leave something')
  return problems
}

/** Two-digit divisors without full tens, 11 and the divisor 10 (theory.md section 7). */
const ones = (d: number) => d % 10

function pickDiv2(stage: Div2Stage, rng: Rng): DivData {
  const form = rng.chance(0.5) ? 'bare' : 'column'
  const tens = rng.int(1, 9)
  switch (stage) {
    case 'tens': {
      const d = rng.int(2, 9) * 10
      return { form, a: rng.int(12, 249) * d, d }
    }
    case 'easy': {
      const d = tens * 10 + rng.int(1, 4)
      return { form, a: rng.int(12, 499) * d, d }
    }
    case 'correct': {
      const d = tens * 10 + rng.int(6, 9)
      return { form, a: rng.int(12, 499) * d, d }
    }
    case 'mixed': {
      const d = tens * 10 + rng.int(1, 9)
      const q = rng.chance(0.5)
        ? rng.pick([1, 2, 3, 4, 5, 6, 7, 8, 9]) * 100 + rng.int(1, 9)
        : rng.int(12, 999)
      return { form, a: q * d + (rng.chance(0.7) ? rng.int(1, d - 1) : 0), d }
    }
  }
}

/** The quotient digit as first estimated with the rounded divisor (at most 9). */
export const roundedDivisor = (d: number) => roundTo(d, 10)
const guess = (part: number, d: number) =>
  Math.max(1, Math.min(9, Math.floor(part / roundedDivisor(d))))

/** Steps whose first estimate was wrong. */
const corrections = (a: number, d: number) =>
  divSteps(a, d).filter((s) => s.digit > 0 && guess(s.part, d) !== s.digit).length

function div2Problems(x: DivData, level: Div2Level): string[] {
  const problems: string[] = []
  const { a, d } = x
  if (!Number.isInteger(a) || !Number.isInteger(d) || d < 12 || d > 99 || a < 100)
    return ['a from 100, d from 12 to 99']
  if (boring(a) || boring(d)) problems.push('a number with equal digits')
  const { q, r } = qr(a, d)
  const steps = divSteps(a, d)
  if (lengthOf(q) < 2 || lengthOf(q) > 3 || lengthOf(a) > 5)
    problems.push('a quotient of 2–3 digits, at most five digits')
  switch (level.stage) {
    case 'tens':
      if (ones(d) !== 0 || r !== 0 || hasInnerZero(q) || lengthOf(a) > 4)
        problems.push('full tens, no remainder, no zero in the quotient')
      break
    case 'easy':
      if (ones(d) < 1 || ones(d) > 4 || r !== 0 || hasInnerZero(q) || corrections(a, d) > 0)
        problems.push('ones 1–4, every estimate right at once')
      break
    case 'correct':
      if (ones(d) < 6 || r !== 0 || hasInnerZero(q) || corrections(a, d) === 0)
        problems.push('ones 6–9, an estimate to correct')
      break
    case 'mixed':
      if (ones(d) === 0 || !(hasInnerZero(q) || r !== 0))
        problems.push('a zero in the quotient or a remainder')
      break
  }
  if (level.stage !== 'mixed' && !leavesSomething(steps))
    problems.push('some step must leave something')
  return problems
}

// Answer, bugs, prompt --------------------------------------------------------------------

function divAnswer(x: DivData): AnswerSpec {
  const { q, r } = qr(x.a, x.d)
  return { kind: 'quotientRemainder', divisor: x.d, quotient: q, remainder: r }
}

function zeroDroppedBug(tag: string, x: DivData): BugDef | undefined {
  const { q, r } = qr(x.a, x.d)
  return hasInnerZero(q) ? { tag, answer: qrValue(withoutZeros(q), r) } : undefined
}

function divBugs(x: DivData): BugDef[] {
  const { q, r } = qr(x.a, x.d)
  const dropped = leftDropped(x.a, x.d)
  return distinctBugs(qrValue(q, r), [
    zeroDroppedBug('num.div.written.zero-dropped', x),
    { tag: 'num.div.written.step-remainder-dropped', answer: qrValue(dropped.q, dropped.r) },
  ])
}

/** 840 : 24 → 840 : 20 + 840 : 4, only when both are whole. */
function divisorSplit(x: DivData): number | undefined {
  const t = x.d - ones(x.d)
  const u = ones(x.d)
  if (u === 0 || x.a % t !== 0 || x.a % u !== 0) return undefined
  return x.a / t + x.a / u
}

function div2Bugs(x: DivData): BugDef[] {
  const { q, r } = qr(x.a, x.d)
  const split = divisorSplit(x)
  return distinctBugs(qrValue(q, r), [
    zeroDroppedBug('num.div2.zero-dropped', x),
    { tag: 'num.div2.digit-too-small', answer: qrValue(q - 1, r + x.d) },
    split === undefined ? undefined : { tag: 'num.div2.divisor-split', answer: qrValue(split, 0) },
  ])
}

function divRender(x: DivData, t: Toolkit): Prompt {
  return {
    ...t.say(`num.div.written.prompt.${x.form}`, { expr: expr(x) }),
    ...(x.form === 'column' ? { scenes: [divScene(x.a, x.d, 0)] } : {}),
    input: { kind: 'quotientRemainder' },
  }
}

// Worked solution -----------------------------------------------------------------------

/** How many digits: the first part decides where the quotient starts. */
function startStep(x: DivData, t: Toolkit): Step {
  const steps = divSteps(x.a, x.d)
  const first = steps[0]!
  const args = {
    div: E.divide(n(first.part), n(x.d)),
    no: E.divide(n(Math.floor(first.part / 10)), n(x.d)),
    place: placeName(lengthOf(x.a) - first.end),
    count: steps.length,
  }
  const key = first.end === 1 ? 'num.div.written.step.start' : 'num.div.written.step.start-more'
  return { ...t.say(key, args), scene: divScene(x.a, x.d, 0) }
}

/** The work of one step with a one-digit divisor: the fact, the product and what is left. */
function workOne(x: DivData, s: DivStep, t: Toolkit): Step {
  if (s.digit === 0) return t.say('num.div.written.step.zero', { part: s.part, d: x.d })
  const said = t.say('num.div.written.step.digit', {
    res: withRest(t, s.part, x.d),
    fact: E.eq(E.mul(n(s.digit), n(x.d)), n(s.product)),
    sub: E.eq(E.sub(n(s.part), n(s.product)), n(s.left)),
    q: s.digit,
  })
  return s.digit >= 2 ? factStep(said, { a: s.digit, b: x.d, missing: 'none' }) : said
}

/** The work of one step with a two-digit divisor: estimate, check, correct. */
function workTwo(x: DivData, s: DivStep, t: Toolkit): Step {
  if (s.digit === 0) return t.say('num.div.written.step.zero', { part: s.part, d: x.d })
  const dr = roundedDivisor(x.d)
  const g = guess(s.part, x.d)
  const estimate =
    ones(x.d) === 0
      ? t.say('num.div2.step.guess-tens', {
          d: x.d,
          part: s.part,
          d10: x.d / 10,
          p10: Math.floor(s.part / 10),
          g,
        })
      : t.say('num.div2.step.guess', { dr, div: E.divide(n(s.part), n(dr)), g })
  const fact = E.eq(E.mul(n(s.digit), n(x.d)), n(s.product))
  const sub = E.eq(E.sub(n(s.part), n(s.product)), n(s.left))
  const check =
    g === s.digit
      ? t.say('num.div2.step.fits', { fact, sub, d: x.d, q: s.digit })
      : g < s.digit
        ? t.say('num.div2.step.up', {
            first: E.eq(E.mul(n(g), n(x.d)), n(g * x.d)),
            left: s.part - g * x.d,
            d: x.d,
            fact,
            sub,
            q: s.digit,
          })
        : t.say('num.div2.step.down', {
            first: E.eq(E.mul(n(g), n(x.d)), n(g * x.d)),
            part: s.part,
            fact,
            sub,
            q: s.digit,
          })
  const said = t.say('num.div2.step.digit', { estimate, check })
  return s.digit >= 3 && ones(x.d) !== 0
    ? {
        ...said,
        uses: 'num.mul1.semi',
        sub: {
          skill: 'num.mul1.semi',
          generator: MUL1_GENERATOR,
          data: { d: s.digit, n: x.d, way: 'split', form: 'bare' },
        },
      }
    : said
}

function divSolution(x: DivData, t: Toolkit, two: boolean): Step[] {
  const steps = divSteps(x.a, x.d)
  const { q, r } = qr(x.a, x.d)
  const work = steps.map((s, i) => {
    const w = two ? workTwo(x, s, t) : workOne(x, s, t)
    const said =
      i === 0
        ? w
        : {
            ...w,
            ...t.say('num.div.written.step.down', {
              digit: s.down!,
              part: s.part,
              work: { text: w.text, spoken: w.spoken },
            }),
          }
    return { ...said, scene: divScene(x.a, x.d, i + 1) }
  })
  const check =
    r === 0 ? E.eq(E.mul(n(q), n(x.d)), n(x.a)) : E.eq(E.add(E.mul(n(q), n(x.d)), n(r)), n(x.a))
  return [
    startStep(x, t),
    ...work,
    t.say('num.div.written.step.result', {
      res: withRest(t, x.a, x.d),
      check,
    }),
  ]
}

function divHints(x: DivData, t: Toolkit, two: boolean): Said[] {
  const steps = divSteps(x.a, x.d)
  const first = steps[0]!
  const start = t.say('num.div.written.hint.start', {
    div: E.divide(n(first.part), n(x.d)),
  })
  if (two) {
    const multiples = [1, 2, 3, 4, 5].map((k) => String(k * x.d)).join(', ')
    return [
      start,
      ones(x.d) === 0
        ? t.say('num.div2.hint.tens', { d: x.d, d10: x.d / 10 })
        : t.say('num.div2.hint.guess', { d: x.d, dr: roundedDivisor(x.d) }),
      t.say('num.div2.hint.multiples', { d: x.d, list: multiples }),
    ]
  }
  return [
    start,
    t.say('num.div.written.hint.first', {
      res: withRest(t, first.part, x.d),
      fact: E.eq(E.mul(n(first.digit), n(x.d)), n(first.product)),
    }),
    t.say('num.div.written.hint.down'),
  ]
}

function divFeedback(tag: string, x: DivData, t: Toolkit): Said | undefined {
  const steps = divSteps(x.a, x.d)
  const { q, r } = qr(x.a, x.d)
  switch (tag) {
    case 'num.div.written.zero-dropped':
    case 'num.div2.zero-dropped': {
      const zero = steps.find((s) => s.digit === 0)!
      return t.say('num.div.written.feedback.zero-dropped', {
        part: zero.part,
        d: x.d,
        count: lengthOf(q),
      })
    }
    case 'num.div.written.step-remainder-dropped': {
      // A step that wrote a digit and left something; else any step that left something.
      const inner = steps.slice(0, -1)
      const s = inner.find((v) => v.left > 0 && v.digit > 0) ?? inner.find((v) => v.left > 0)
      const next = s && steps[steps.indexOf(s) + 1]
      return next
        ? t.say('num.div.written.feedback.left-dropped', {
            div: E.divide(n(s.part), n(x.d)),
            left: s.left,
            down: next.down!,
            next: next.part,
          })
        : undefined
    }
    case 'num.div2.digit-too-small':
      return t.say('num.div2.feedback.too-small', { r2: r + x.d, d: x.d })
    case 'num.div2.divisor-split': {
      const u = ones(x.d)
      return t.say('num.div2.feedback.split', {
        wrong: E.add(E.divide(n(x.a), n(x.d - u)), E.divide(n(x.a), n(u))),
        div: expr(x),
      })
    }
    default:
      return undefined
  }
}

const DIV_FALLBACK: Readonly<Record<DivStage, DivData>> = {
  first: { form: 'bare', a: 7452, d: 6 },
  smaller: { form: 'bare', a: 1476, d: 6 },
  zeros: { form: 'bare', a: 6318, d: 6 },
  remainder: { form: 'bare', a: 7453, d: 6 },
}

const DIV2_FALLBACK: Readonly<Record<Div2Stage, DivData>> = {
  tens: { form: 'bare', a: 2520, d: 30 },
  easy: { form: 'bare', a: 966, d: 42 },
  correct: { form: 'bare', a: 1653, d: 29 },
  mixed: { form: 'bare', a: 4715, d: 23 },
}

export const divGenerator = defineGenerator({
  id: DIV_GENERATOR,
  skill: 'num.div.written',
  levels: DIV_LEVELS,
  generate(level, rng): DivData {
    for (let i = 0; i < 200; i++) {
      const x = pickDiv(level.stage, rng)
      if (divProblems(x, level).length === 0) return x
    }
    return DIV_FALLBACK[level.stage]
  },
  check: divProblems,
  answer: divAnswer,
  bugs: divBugs,
  render: divRender,
  explain: (x, t) => divSolution(x, t, false),
  hints: (x, t) => divHints(x, t, false),
  feedback: divFeedback,
})

export const div2Generator = defineGenerator({
  id: DIV2_GENERATOR,
  skill: 'num.div2',
  levels: DIV2_LEVELS,
  generate(level, rng): DivData {
    for (let i = 0; i < 300; i++) {
      const x = pickDiv2(level.stage, rng)
      if (div2Problems(x, level).length === 0) return x
    }
    return DIV2_FALLBACK[level.stage]
  },
  check: div2Problems,
  answer: divAnswer,
  bugs: div2Bugs,
  render: divRender,
  explain: (x, t) => divSolution(x, t, true),
  hints: (x, t) => divHints(x, t, true),
  feedback: divFeedback,
})
