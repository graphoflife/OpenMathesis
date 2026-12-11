/**
 * Long multiplication (num.mul.written, theory.md sections 1, 3, 5–7): one
 * row per digit of the second factor, from its highest digit, each row done
 * digit by digit with carries and shifted under its digit; the rows are added
 * in columns. Forms: bare, the layout with the result asked, and "find the
 * mistake" (which mistake gave the shown result).
 */
import { E, rat, type AnswerSpec, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  pickPerson,
  type BugDef,
  type LevelDef,
  type Person,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  NBSP,
} from '@openmathesis/pack-sdk'
import { approxSaid, mathPart, roundTo } from '../num-round-estimate/shared.ts'
import { factStep } from '../num-times-tables/generators.ts'
import { ADD_GENERATOR } from '../num-written-add-sub/add.ts'
import {
  digitAt,
  digitProducts,
  lengthOf,
  mulRows,
  mulScene,
  placeName,
  rowCarries,
  rowSoFar,
  type DigitProduct,
  type ShiftedRow,
} from './long.ts'

export type MulForm = 'bare' | 'column' | 'mistake'
export type MulMistake = 'shift' | 'carry' | 'zero'

export interface MulData {
  readonly form: MulForm
  /** First factor (the one written out in each row). */
  readonly a: number
  /** Second factor (one row per digit). */
  readonly b: number
  /** Find the mistake: which mistake gave the shown result, and who made it. */
  readonly mistake?: MulMistake
  readonly person?: Person
}

export const MUL_GENERATOR = 'num.mul.written.basic'
const product = (x: MulData) => x.a * x.b
const expr = (x: MulData) => E.mul(E.num(x.a), E.num(x.b))

const MISTAKES: readonly MulMistake[] = ['shift', 'carry', 'zero']
const TAG: Record<MulMistake, string> = {
  shift: 'num.mul.written.no-shift',
  carry: 'num.mul.written.carry-dropped',
  zero: 'num.mul.written.zero-row-skipped',
}

// Wrong results (section 6) -----------------------------------------------------------

/** a · m keeping only the ones digit of each digit product; the leftmost one in full. */
export function rowWithoutCarries(a: number, m: number): number {
  const len = lengthOf(a)
  let v = 0
  for (let i = 0; i < len; i++) {
    const p = digitAt(a, i) * m
    v += (i === len - 1 ? p : p % 10) * 10 ** i
  }
  return v
}

const digitSum = (v: number) => [...String(v)].reduce((s, c) => s + Number(c), 0)

/** b with a 0 between non-zero digits (206), else undefined. */
const innerZero = (b: number) => {
  const s = String(b)
  return s.length >= 3 && s.slice(1, -1).includes('0') && !s.endsWith('0')
}

/** The rows of the wrong layout and its result. */
function wrongLayout(x: MulData, m: MulMistake): { rows: ShiftedRow[]; value: number } | undefined {
  switch (m) {
    case 'shift': {
      if (x.b < 10) return undefined
      const rows = mulRows(x.a, x.b).map((r) => ({ text: String(r.value), shift: 0 }))
      return { rows, value: x.a * digitSum(x.b) }
    }
    case 'carry': {
      const rows = mulRows(x.a, x.b).map((r) => ({
        text: String(rowWithoutCarries(x.a, r.digit)),
        shift: r.place,
      }))
      const value = mulRows(x.a, x.b).reduce(
        (s, r) => s + rowWithoutCarries(x.a, r.digit) * 10 ** r.place,
        0,
      )
      return { rows, value }
    }
    case 'zero': {
      if (!innerZero(x.b)) return undefined
      const short = Number(String(x.b).replace(/0/g, ''))
      const rows = mulRows(x.a, short).map((r) => ({ text: String(r.value), shift: r.place }))
      return { rows, value: x.a * short }
    }
  }
}

const wrongValue = (x: MulData, m: MulMistake) => wrongLayout(x, m)?.value

// Levels ------------------------------------------------------------------------------

type MulStage = 'one' | 'two' | 'zeros' | 'three'

interface MulLevel extends LevelDef {
  readonly stage: MulStage
}

const MUL_LEVELS: readonly MulLevel[] = [
  {
    b: -0.6,
    stage: 'one',
    names: localized(
      'Mal eine einstellige Zahl: 347 · 6',
      `Fois un nombre à un chiffre${NBSP}: 347 · 6`,
      'Per un numero di una cifra: 347 · 6',
      'Times a one-digit number: 347 × 6',
      'Giada in dumber cun ina cifra: 347 · 6',
    ),
  },
  {
    b: 0,
    stage: 'two',
    names: localized(
      'Mal eine zweistellige Zahl: 347 · 26',
      `Fois un nombre à deux chiffres${NBSP}: 347 · 26`,
      'Per un numero di due cifre: 347 · 26',
      'Times a two-digit number: 347 × 26',
      'Giada in dumber cun duas cifras: 347 · 26',
    ),
  },
  {
    b: 0.5,
    stage: 'zeros',
    names: localized(
      'Mit Nullen: 305 · 48, 347 · 206',
      `Avec des zéros${NBSP}: 305 · 48, 347 · 206`,
      'Con gli zeri: 305 · 48, 347 · 206',
      'With zeros: 305 × 48, 347 × 206',
      'Cun nullas: 305 · 48, 347 · 206',
    ),
  },
  {
    b: 1,
    stage: 'three',
    names: localized(
      'Dreistellig mal dreistellig: 468 · 357',
      `Trois chiffres fois trois chiffres${NBSP}: 468 · 357`,
      'Tre cifre per tre cifre: 468 · 357',
      'Three digits times three digits: 468 × 357',
      'Trais cifras giada trais cifras: 468 · 357',
    ),
  },
]

/** A number with `len` digits from 1 to 9 (no zeros). */
const noZeros = (rng: Rng, len: number) =>
  Number(Array.from({ length: len }, () => rng.int(1, 9)).join(''))

/** All digits equal (444): too easy to read off. */
const boring = (v: number) => v >= 11 && new Set(String(v)).size === 1

/** Every factor rounded to its leading place. */
const lead = (v: number) => roundTo(v, 10 ** (lengthOf(v) - 1))

function pickPair(stage: MulStage, rng: Rng): [number, number] {
  switch (stage) {
    case 'one':
      return [noZeros(rng, rng.chance(0.6) ? 3 : 4), rng.int(3, 9)]
    case 'two':
      return [noZeros(rng, rng.chance(0.6) ? 3 : 2), noZeros(rng, 2)]
    case 'zeros': {
      if (rng.chance(0.5)) return [noZeros(rng, 3), rng.int(1, 9) * 100 + rng.int(1, 9)]
      const a = [rng.int(1, 9), rng.int(0, 9), rng.int(0, 9)]
      a[rng.int(1, 2)] = 0
      return [Number(a.join('')), noZeros(rng, 2)]
    }
    case 'three':
      return [noZeros(rng, 3), noZeros(rng, 3)]
  }
}

const FORMS: Record<MulStage, readonly (readonly [MulForm, number])[]> = {
  one: [
    ['bare', 1],
    ['column', 1],
  ],
  two: [
    ['bare', 3.5],
    ['column', 3],
    ['mistake', 2.5],
  ],
  zeros: [
    ['bare', 3.5],
    ['column', 3],
    ['mistake', 2.5],
  ],
  three: [
    ['bare', 1],
    ['column', 1],
  ],
}

function withForm(a: number, b: number, form: MulForm, rng: Rng): MulData {
  if (form === 'mistake') {
    const right = a * b
    const fitting = MISTAKES.filter((m) => {
      const v = wrongValue({ form, a, b }, m)
      return v !== undefined && v !== right
    })
    if (fitting.length > 0)
      return { form, a, b, mistake: rng.pick(fitting), person: pickPerson(rng) }
    return { form: 'bare', a, b }
  }
  return { form, a, b }
}

function mulProblems(x: MulData, level: MulLevel): string[] {
  const problems: string[] = []
  const { a, b } = x
  if (!Number.isInteger(a) || !Number.isInteger(b) || a < 10 || b < 2)
    return ['whole numbers, a from 10, b from 2']
  if (boring(a) || boring(b)) problems.push('a factor with equal digits')
  const la = lengthOf(a)
  const lb = lengthOf(b)
  const zeroA = String(a).includes('0')
  const zeroB = String(b).includes('0')
  const p = product(x)
  switch (level.stage) {
    case 'one':
      if (la < 3 || la > 4 || b < 3 || b > 9 || zeroA || p > 99_999)
        problems.push('3–4 digits without zeros times 3–9, product to 99999')
      if (!digitProducts(a, b).some((d) => d.carryOut > 0)) problems.push('a carry in the row')
      break
    case 'two':
      if (la < 2 || la > 3 || lb !== 2 || b < 12 || zeroA || zeroB || p > 99_999)
        problems.push('2–3 digits times 12–99, no zeros, product to 99999')
      break
    case 'zeros': {
      const zeroInA = la === 3 && zeroA && lb === 2 && !zeroB
      const zeroInB = la === 3 && !zeroA && lb === 3 && innerZero(b)
      if (!(zeroInA || zeroInB) || p >= 1_000_000)
        problems.push('a zero in a three-digit factor, or b like 206')
      break
    }
    case 'three':
      if (la !== 3 || lb !== 3 || zeroA || zeroB || p >= 1_000_000)
        problems.push('three digits times three digits, no zeros')
      break
  }
  // The final step says the result fits the estimate, so keep it close (theory.md section 5).
  const ratio = p / (lead(a) * lead(b))
  if (ratio < 2 / 3 || ratio > 3 / 2) problems.push('the estimate is too rough')
  if (x.form === 'mistake') {
    const v = x.mistake ? wrongValue(x, x.mistake) : undefined
    if (v === undefined || v === p || !x.person) problems.push('the shown mistake must fit')
    if (level.stage === 'one' || level.stage === 'three') problems.push('mistakes at levels 2–3')
  } else if (x.mistake || x.person) problems.push('a mistake only in mistake items')
  return problems
}

// Answer, bugs, prompt --------------------------------------------------------------------

function mulAnswer(x: MulData): AnswerSpec {
  if (x.form === 'mistake')
    return { kind: 'choice', count: MISTAKES.length, correct: MISTAKES.indexOf(x.mistake!) }
  return { kind: 'number', value: rat(product(x)) }
}

function mulBugs(x: MulData): BugDef[] {
  if (x.form === 'mistake') return []
  return distinctBugs(
    { kind: 'number', value: rat(product(x)) },
    MISTAKES.map((m) => {
      const v = wrongValue(x, m)
      return v === undefined
        ? undefined
        : { tag: TAG[m], answer: { kind: 'number', value: rat(v) } }
    }),
  )
}

const asked = (x: MulData) => '?'.repeat(lengthOf(product(x)))

function mulRender(x: MulData, t: Toolkit): Prompt {
  switch (x.form) {
    case 'bare':
      return {
        ...t.say('num.mul.written.prompt.bare', { expr: expr(x) }),
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'column':
      return {
        ...t.say('num.mul.written.prompt.column', { expr: expr(x) }),
        scenes: [mulScene(x.a, x.b, [], asked(x))],
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'mistake': {
      const wrong = wrongLayout(x, x.mistake!)!
      const rows = wrong.rows.length > 1 ? wrong.rows : []
      return {
        ...t.say('num.mul.written.prompt.mistake', {
          name: x.person!.name,
          expr: expr(x),
          wrong: wrong.value,
        }),
        scenes: [mulScene(x.a, x.b, rows, String(wrong.value))],
        input: {
          kind: 'choice',
          options: MISTAKES.map((m) => t.say(`num.mul.written.option.${m}`).text),
        },
      }
    }
  }
}

// Worked solution -----------------------------------------------------------------------

/** "347 · 26 ≈ 300 · 30 = 9000": every factor rounded to its leading place. */
export function mulEstimate(t: Toolkit, a: number, b: number): Said {
  return approxSaid(
    t,
    mathPart(t, E.mul(E.num(a), E.num(b))),
    mathPart(t, E.eq(E.mul(E.num(lead(a)), E.num(lead(b))), E.num(lead(a) * lead(b)))),
  )
}

/** The step of one digit product of a · m, with the fact as a sub-step. */
function digitStep(t: Toolkit, m: number, p: DigitProduct, scene: Step['scene']): Step {
  const mul = E.mul(E.num(p.digit), E.num(m))
  const args = {
    place: placeName(p.place),
    eq: E.eq(p.carryIn > 0 ? E.add(mul, E.num(p.carryIn)) : mul, E.num(p.sum)),
    d: p.write,
    c: p.carryOut,
    sum: p.sum,
  }
  const key =
    p.carryOut > 0
      ? 'num.mul.written.step.digit-carry'
      : p.last && p.sum >= 10
        ? 'num.mul.written.step.digit-last'
        : 'num.mul.written.step.digit'
  const said = t.say(key, args)
  const step = p.digit >= 2 && m >= 2 ? factStep(said, { a: p.digit, b: m, missing: 'none' }) : said
  return { ...step, scene }
}

/** a · m digit by digit (one-digit m): the carries small, the row as the result. */
function oneRowSteps(x: MulData, t: Toolkit): Step[] {
  const products = digitProducts(x.a, x.b)
  return products.map((p, i) =>
    digitStep(t, x.b, p, mulScene(x.a, x.b, [], rowSoFar(products, i), rowCarries(products, i))),
  )
}

/** One step per digit of b from the highest (a 0 gives no row), then the rows added. */
function rowSteps(x: MulData, t: Toolkit): Step[] {
  const rows = mulRows(x.a, x.b)
  const steps: Step[] = []
  const done: ShiftedRow[] = []
  for (let place = lengthOf(x.b) - 1; place >= 0; place--) {
    const digit = digitAt(x.b, place)
    if (digit === 0) {
      steps.push(t.say('num.mul.written.step.zero-row', { place: placeName(place) }))
      continue
    }
    const value = x.a * digit
    done.push({ text: String(value), shift: place })
    const said = t.say('num.mul.written.step.row', {
      place: placeName(place),
      digit,
      eq: E.eq(E.mul(E.num(x.a), E.num(digit)), E.num(value)),
      row: value,
      shift: place,
    })
    steps.push({
      ...said,
      scene: mulScene(x.a, x.b, [...done], undefined),
      ...(digit >= 2
        ? {
            sub: {
              skill: 'num.mul.written',
              generator: MUL_GENERATOR,
              data: { form: 'bare', a: x.a, b: digit } satisfies MulData,
            },
          }
        : {}),
    })
  }
  const parts = rows.map((r) => r.value * 10 ** r.place)
  steps.push({
    ...t.say('num.mul.written.step.add', {
      eq: E.eq(E.add(...parts.map((v) => E.num(v))), E.num(product(x))),
    }),
    scene: mulScene(x.a, x.b, done, String(product(x))),
    sub: {
      skill: 'num.add.written',
      generator: ADD_GENERATOR,
      data: { form: 'bare', nums: parts },
    },
  })
  return steps
}

function mulExplain(x: MulData, t: Toolkit): Step[] {
  const steps: Step[] = [
    {
      ...t.say('num.mul.written.step.estimate', { est: mulEstimate(t, x.a, x.b) }),
      scene: mulScene(x.a, x.b, [], undefined),
    },
    ...(x.b < 10 ? oneRowSteps(x, t) : rowSteps(x, t)),
    t.say('num.mul.written.step.result', {
      eq: E.eq(expr(x), E.num(product(x))),
      est: lead(x.a) * lead(x.b),
    }),
  ]
  if (x.form !== 'mistake') return steps
  return [
    ...steps,
    t.say('num.mul.written.step.mistake', {
      name: x.person!.name,
      wrong: wrongValue(x, x.mistake!)!,
      right: product(x),
      mistake: x.mistake!,
    }),
  ]
}

function mulHints(x: MulData, t: Toolkit): Said[] {
  if (x.form === 'mistake') {
    return [
      t.say('num.mul.written.hint.compare', { name: x.person!.name }),
      t.say(`num.mul.written.hint.mistake-${x.mistake!}`, { name: x.person!.name }),
    ]
  }
  const estimate = t.say('num.mul.written.hint.estimate', { est: mulEstimate(t, x.a, x.b) })
  if (x.b < 10) {
    const ones = digitProducts(x.a, x.b)[0]!
    return [
      estimate,
      ones.carryOut > 0
        ? t.say('num.mul.written.hint.ones-carry', {
            eq: E.eq(E.mul(E.num(ones.digit), E.num(x.b)), E.num(ones.sum)),
            d: ones.write,
            c: ones.carryOut,
          })
        : t.say('num.mul.written.hint.ones', {
            eq: E.eq(E.mul(E.num(ones.digit), E.num(x.b)), E.num(ones.sum)),
          }),
    ]
  }
  const first = mulRows(x.a, x.b)[0]!
  return [
    estimate,
    t.say('num.mul.written.hint.rows', {
      eq: E.mul(E.num(x.a), E.num(first.digit)),
      digit: first.digit,
    }),
    t.say('num.mul.written.hint.shift'),
  ]
}

function mulFeedback(tag: string, x: MulData, t: Toolkit): Said | undefined {
  switch (tag) {
    case TAG.shift: {
      const tens = mulRows(x.a, x.b).find((r) => r.place >= 1)!
      return t.say('num.mul.written.feedback.shift', {
        eq: E.eq(E.mul(E.num(x.a), E.num(tens.digit)), E.num(tens.value)),
        row: tens.value,
        digit: tens.digit,
        place: placeName(tens.place),
      })
    }
    case TAG.carry: {
      const rows = x.b < 10 ? [{ digit: x.b }] : mulRows(x.a, x.b)
      for (const r of rows) {
        const p = digitProducts(x.a, r.digit).find((d) => d.carryOut > 0)
        if (p) {
          return t.say('num.mul.written.feedback.carry', {
            eq: E.eq(E.mul(E.num(p.digit), E.num(r.digit)), E.num(p.digit * r.digit)),
            d: (p.digit * r.digit) % 10,
            c: Math.floor((p.digit * r.digit) / 10),
          })
        }
      }
      return undefined
    }
    case TAG.zero:
      return t.say('num.mul.written.feedback.zero', { b: x.b, digit: digitAt(x.b, 2) })
    default:
      return undefined
  }
}

const FALLBACK: Readonly<Record<MulStage, MulData>> = {
  one: { form: 'bare', a: 347, b: 6 },
  two: { form: 'bare', a: 347, b: 26 },
  zeros: { form: 'bare', a: 347, b: 206 },
  three: { form: 'bare', a: 468, b: 357 },
}

export const mulGenerator = defineGenerator({
  id: MUL_GENERATOR,
  skill: 'num.mul.written',
  levels: MUL_LEVELS,
  generate(level, rng): MulData {
    for (let i = 0; i < 200; i++) {
      const [a, b] = pickPair(level.stage, rng)
      const x = withForm(a, b, rng.weighted(FORMS[level.stage]), rng)
      if (mulProblems(x, level).length === 0) return x
    }
    return FALLBACK[level.stage]
  },
  check: mulProblems,
  answer: mulAnswer,
  bugs: mulBugs,
  render: mulRender,
  explain: mulExplain,
  hints: mulHints,
  feedback: mulFeedback,
})
