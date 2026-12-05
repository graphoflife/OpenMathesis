/**
 * Mental steps with hundreds, tens and ones to 1000 (num.addsub1000.mental,
 * theory.md sections 1, 3, 5–8 E). Without crossing, `explain` calculates
 * with the hundreds or tens like with ones (3 + 2 = 5, so 340 + 200 = 540);
 * across a hundred it goes through the full hundred (450 + 50 + 20), and
 * across a ten through the full ten. Numbers with ones and tens across a
 * hundred leave the ones out first and expand into this generator's own
 * third level. Four levels K1–K4.
 */
import { E, rat, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type PlaceValueTableScene,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import { countUpJumps, rechenstrich, type Jump } from '../num-add-sub-100/generators.ts'
import { boxed, type BondData } from '../num-add-sub-20/generators.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const n = (value: number) => E.num(value)

/** a + b or a − b; with `missing` 'b' the item is a + □ = a + b (completing). */
export interface Mental1000Data {
  readonly a: number
  readonly op: 'add' | 'sub'
  readonly b: number
  readonly missing: 'result' | 'b'
}

type MentalStage = 'hundreds' | 'tens' | 'cross' | 'mixed'

interface MentalLevel extends LevelDef {
  readonly stage: MentalStage
}

const MENTAL_LEVELS: readonly MentalLevel[] = [
  {
    b: -1,
    stage: 'hundreds',
    names: same(
      'Hunderter dazu und weg',
      'Ajouter et enlever des centaines',
      'Aggiungere e togliere centinaia',
      'Adding and taking away hundreds',
      'Agiuntar e prender davent tschientainas',
    ),
  },
  {
    b: -0.4,
    stage: 'tens',
    names: same(
      'Zehner im gleichen Hunderter',
      'Des dizaines dans la même centaine',
      'Decine nello stesso centinaio',
      'Tens within a hundred',
      'Dieschinas en la medema tschientaina',
    ),
  },
  {
    b: 0.3,
    stage: 'cross',
    names: same(
      'Zehner über den Hunderter',
      'Des dizaines en passant la centaine',
      'Decine con passaggio del centinaio',
      'Tens across a hundred',
      'Dieschinas sur la tschientaina',
    ),
  },
  {
    b: 0.9,
    stage: 'mixed',
    names: same(
      'Mit Einern, ergänzen, von 1000 weg',
      'Avec des unités, compléter, depuis 1000',
      'Con unità, completare, da 1000',
      'With ones, completing, from 1000',
      'Cun unitads, cumplettar, da 1000',
    ),
  },
]

// Forms -----------------------------------------------------------------------------------

/** What kind of step an item is (theory.md section 3, K1–K4). */
type Form =
  /** A multiple of ten ± whole hundreds (K1). */
  | 'hundreds'
  /** A multiple of ten ± whole tens within one hundred (K2). */
  | 'tens'
  /** A multiple of ten ± whole tens across a hundred (K3). */
  | 'cross'
  /** A number with ones ± whole hundreds (K4). */
  | 'hundreds-ones'
  /** A number with ones ± whole tens across a hundred (K4). */
  | 'cross-ones'
  /** A number with ones ± a one-digit number across a ten (K4). */
  | 'ones'
  /** 370 + □ = 400, 650 + □ = 1000 (K4). */
  | 'complete'
  /** 1000 − 350 (K4). */
  | 'thousand'

const resultOf = (d: Mental1000Data) => (d.op === 'add' ? d.a + d.b : d.a - d.b)
const answerOf = (d: Mental1000Data) => (d.missing === 'b' ? d.b : resultOf(d))
const hundredOf = (x: number) => Math.floor(x / 100) * 100
const tensDigit = (x: number) => Math.floor(x / 10) % 10

/** The tens (and ones) go over or under a full hundred. */
function crossesHundred(d: Mental1000Data): boolean {
  const low = d.a % 100
  const step = d.b % 100
  return d.op === 'add' ? low + step >= 100 : low < step
}

function formOf(d: Mental1000Data): Form {
  if (d.missing === 'b') return 'complete'
  if (d.a === 1000) return 'thousand'
  const ones = d.a % 10 !== 0
  if (d.b % 100 === 0) return ones ? 'hundreds-ones' : 'hundreds'
  if (d.b < 10) return 'ones'
  if (ones) return 'cross-ones'
  return crossesHundred(d) ? 'cross' : 'tens'
}

const STAGE_FORMS: Readonly<Record<MentalStage, readonly Form[]>> = {
  hundreds: ['hundreds'],
  tens: ['tens'],
  cross: ['cross'],
  mixed: ['hundreds-ones', 'cross-ones', 'ones', 'complete', 'thousand'],
}

function mentalProblems(d: Mental1000Data, level: MentalLevel): string[] {
  const problems: string[] = []
  const form = formOf(d)
  const result = d.a + (d.op === 'add' ? d.b : -d.b)
  if (!STAGE_FORMS[level.stage].includes(form)) problems.push(`form ${form} not in the level`)
  if (![d.a, d.b].every(Number.isInteger) || d.b < 1 || d.a < 110 || d.a > 1000)
    problems.push('first number 110–1000, second at least 1')
  if (result < 100 || result > 1000) problems.push('result 100–1000')
  if (d.missing === 'b' && d.op !== 'add') problems.push('completing is an addition')
  switch (form) {
    case 'tens':
    case 'cross':
    case 'cross-ones':
      if (d.b > 90 || d.b % 10 !== 0) problems.push('whole tens 10–90')
      if (form === 'tens' && (result % 100 === 0 || d.a % 100 === 0))
        problems.push('no whole hundred as first number or result')
      if (form !== 'tens') {
        // Across the hundred, and not just up to it: 450 + 70, 568 + 70, 530 − 60.
        const ta = tensDigit(d.a)
        const tb = d.b / 10
        if (d.op === 'add' ? ta + tb <= 10 : ta >= tb) problems.push('the tens cross a hundred')
      }
      break
    case 'hundreds':
    case 'hundreds-ones':
      if (d.b > 900) problems.push('whole hundreds 100–900')
      break
    case 'ones': {
      const u = d.a % 10
      if (d.b < 2 || (d.op === 'add' ? u + d.b <= 10 : d.b <= u))
        problems.push('the ones cross a ten, not just reach it')
      if (d.op === 'add' ? tensDigit(d.a) === 9 : tensDigit(d.a) === 0)
        problems.push('stay within the hundred')
      break
    }
    case 'complete':
      if (d.a % 10 !== 0 || d.a % 100 === 0 || (result !== hundredOf(d.a) + 100 && result !== 1000))
        problems.push('complete a multiple of ten to the next hundred or to 1000')
      break
    case 'thousand':
      if (d.op !== 'sub' || d.b % 10 !== 0 || d.b % 100 === 0) problems.push('1000 minus tens')
      break
  }
  return problems
}

// Data ------------------------------------------------------------------------------------

/** A multiple of ten from 110 to 990; `whole` allows whole hundreds. */
function tensNumber(rng: Rng, whole: boolean): number {
  for (;;) {
    const x = 10 * rng.int(11, 99)
    if (whole || x % 100 !== 0) return x
  }
}

/** A number with ones 1–9 from 101 to 999. */
const onesNumber = (rng: Rng) => 100 * rng.int(1, 9) + 10 * rng.int(0, 9) + rng.int(1, 9)

function mixedItem(rng: Rng): Mental1000Data {
  const op = rng.chance(0.5) ? ('add' as const) : ('sub' as const)
  switch (
    rng.weighted<Form>([
      ['hundreds-ones', 2],
      ['cross-ones', 2],
      ['ones', 2],
      ['complete', 2],
      ['thousand', 1],
    ])
  ) {
    case 'hundreds-ones':
      return { a: onesNumber(rng), op, b: 100 * rng.int(1, 8), missing: 'result' }
    case 'cross-ones':
      return { a: onesNumber(rng), op, b: 10 * rng.int(2, 9), missing: 'result' }
    case 'ones':
      return { a: onesNumber(rng), op, b: rng.int(2, 9), missing: 'result' }
    case 'complete': {
      const a = tensNumber(rng, false)
      const target = rng.chance(0.6) ? hundredOf(a) + 100 : 1000
      return { a, op: 'add', b: target - a, missing: 'b' }
    }
    default:
      return { a: 1000, op: 'sub', b: tensNumber(rng, false), missing: 'result' }
  }
}

function generateMental(level: MentalLevel, rng: Rng): Mental1000Data | undefined {
  for (let i = 0; i < 200; i++) {
    const op = rng.chance(0.5) ? ('add' as const) : ('sub' as const)
    let d: Mental1000Data
    switch (level.stage) {
      case 'hundreds':
        d = { a: tensNumber(rng, rng.chance(0.3)), op, b: 100 * rng.int(1, 9), missing: 'result' }
        break
      case 'tens':
      case 'cross':
        // A whole hundred only to take tens away from (500 − 30); 500 + 30 would be "0 + 3".
        d = {
          a: tensNumber(rng, level.stage === 'cross' && op === 'sub' && rng.chance(0.2)),
          op,
          b: 10 * rng.int(1, 9),
          missing: 'result',
        }
        break
      case 'mixed':
        d = mixedItem(rng)
        break
    }
    if (mentalProblems(d, level).length === 0) return d
  }
  return undefined
}

const MENTAL_FALLBACK: readonly Mental1000Data[] = [
  { a: 340, op: 'add', b: 200, missing: 'result' },
  { a: 760, op: 'sub', b: 30, missing: 'result' },
  { a: 450, op: 'add', b: 70, missing: 'result' },
  { a: 370, op: 'add', b: 30, missing: 'b' },
]

// Explanations ----------------------------------------------------------------------------

const opExpr = (a: number, op: 'add' | 'sub', b: number): Expr =>
  op === 'add' ? E.add(n(a), n(b)) : E.sub(n(a), n(b))
const stepEq = (a: number, op: 'add' | 'sub', b: number) =>
  E.eq(opExpr(a, op, b), n(op === 'add' ? a + b : a - b))

/** Place-value table with the first number, the second (+ or −) and the result. */
export function sumTable(d: Mental1000Data): PlaceValueTableScene {
  const result = resultOf(d)
  const places = result === 1000 || d.a === 1000 ? [3, 2, 1, 0] : [2, 1, 0]
  const row = (x: number, op?: '+' | '−' | '=') => {
    const digits = places.map((p) => Math.floor(x / 10 ** p) % 10)
    const first = digits.findIndex((digit) => digit !== 0)
    return {
      digits: digits.map((digit, i) => (i < first ? null : digit)),
      ...(op ? { op } : {}),
    }
  }
  return {
    type: 'place-value-table',
    places,
    rows: [row(d.a), row(d.b, d.op === 'add' ? '+' : '−'), row(result, '=')],
  }
}

const bondSub = (part: number): Pick<Step, 'uses' | 'sub'> => {
  const data: BondData = { whole: 10, part }
  return {
    uses: 'num.bonds10',
    sub: { skill: 'num.bonds10', generator: 'num.bonds10.basic', data },
  }
}

/** Hundreds or tens like ones: 3 + 2 = 5, so 340 + 200 = 540. */
function likeSteps(d: Mental1000Data, t: Toolkit): Step[] {
  const place = d.b >= 100 ? 'hundreds' : 'tens'
  const unit = place === 'hundreds' ? 100 : 10
  const x = Math.floor(d.a / unit) % 10
  const k = d.b / unit
  return [
    t.say('num.addsub1000.mental.step.like', { place, fact: stepEq(x, d.op, k) }),
    {
      ...t.say('num.addsub1000.mental.step.keep', { place, eq: stepEq(d.a, d.op, d.b) }),
      scene: sumTable(d),
    },
  ]
}

/** Through the full hundred (unit 100) or ten (unit 10): 450 + 50 = 500, 500 + 20 = 520. */
function throughSteps(d: Mental1000Data, unit: 100 | 10, t: Toolkit): Step[] {
  const result = resultOf(d)
  const stop = d.op === 'add' ? Math.ceil(d.a / unit) * unit : Math.floor(d.a / unit) * unit
  const first = Math.abs(stop - d.a)
  const rest = d.b - first
  const place = unit === 100 ? 'hundred' : 'ten'
  const steps: Step[] = []
  const jumps: Jump[] = []
  if (first > 0) {
    const firstStep = t.say('num.addsub1000.mental.step.to-full', {
      place,
      dir: d.op === 'add' ? 'up' : 'down',
      eq: stepEq(d.a, d.op, first),
    })
    // Up to the full hundred: 5 tens and 5 tens make ten tens (450 + 50 = 500).
    const part = unit === 100 ? tensDigit(d.a) : d.a % 10
    steps.push(d.op === 'add' ? { ...firstStep, ...bondSub(part) } : firstStep)
    jumps.push([d.a, stop])
  }
  // From a full hundred (500 − 30) there is no first jump.
  const restStep =
    first > 0
      ? t.say('num.addsub1000.mental.step.rest', {
          rest,
          dir: d.op === 'add' ? 'up' : 'down',
          eq: stepEq(stop, d.op, rest),
        })
      : t.say('num.addsub1000.mental.step.from-full', {
          a: d.a,
          place,
          eq: stepEq(stop, d.op, rest),
        })
  jumps.push([stop, result])
  // Down from the full hundred: 500 − 30 is ten tens minus 3 tens.
  const restPart = unit === 100 ? rest / 10 : rest
  steps.push({
    ...(d.op === 'sub' && restPart < 10 ? { ...restStep, ...bondSub(restPart) } : restStep),
    scene: rechenstrich(jumps),
  })
  steps.push(t.say('common.result', { result: stepEq(d.a, d.op, d.b) }))
  return steps
}

/** 568 + 70: 560 + 70 first (the item of level K3), then the ones. */
function onesLaterSteps(d: Mental1000Data, t: Toolkit): Step[] {
  const u = d.a % 10
  const a0 = d.a - u
  const r0 = d.op === 'add' ? a0 + d.b : a0 - d.b
  const sub: Mental1000Data = { a: a0, op: d.op, b: d.b, missing: 'result' }
  return [
    {
      ...t.say('num.addsub1000.mental.step.ones-later', { u, eq: stepEq(a0, d.op, d.b) }),
      uses: 'num.addsub1000.mental',
      sub: { skill: 'num.addsub1000.mental', generator: 'num.addsub1000.mental.basic', data: sub },
    },
    t.say('num.addsub1000.mental.step.ones-back', { u, eq: stepEq(r0, 'add', u) }),
  ]
}

/** 650 + □ = 1000: to the next hundred, then whole hundreds. */
function completeSteps(d: Mental1000Data, t: Toolkit): Step[] {
  const sum = resultOf(d)
  const jumps = countUpJumps(d.a, sum, 100)
  const steps: Step[] = [
    {
      ...t.say('num.addsub1000.mental.step.count-up', { a: d.a, sum }),
      scene: rechenstrich(jumps),
    },
    ...jumps.map(([from, to], i) => {
      const step = t.say('num.addsub1000.mental.step.jump', {
        from,
        to,
        eq: stepEq(from, 'add', to - from),
      })
      return i === 0 && from % 100 !== 0 ? { ...step, ...bondSub(tensDigit(from)) } : step
    }),
  ]
  if (jumps.length > 1) {
    steps.push(
      t.say('num.addsub1000.mental.step.together', {
        eq: E.eq(E.add(...jumps.map(([from, to]) => n(to - from))), n(d.b)),
      }),
    )
  }
  steps.push(t.say('num.addsub1000.mental.step.missing', { b: d.b, eq: stepEq(d.a, 'add', d.b) }))
  return steps
}

/** 1000 − 350: the hundreds first, then the tens. */
function thousandSteps(d: Mental1000Data, t: Toolkit): Step[] {
  const hundreds = hundredOf(d.b)
  const tens = d.b - hundreds
  const x = d.a - hundreds
  const result = resultOf(d)
  return [
    t.say('num.addsub1000.mental.step.hundreds-first', { eq: stepEq(d.a, 'sub', hundreds) }),
    {
      ...t.say('num.addsub1000.mental.step.rest', {
        rest: tens,
        dir: 'down',
        eq: stepEq(x, 'sub', tens),
      }),
      ...bondSub(tens / 10),
      scene: rechenstrich([
        [d.a, x],
        [x, result],
      ]),
    },
    t.say('common.result', { result: stepEq(d.a, 'sub', d.b) }),
  ]
}

function explainMental(d: Mental1000Data, t: Toolkit): Step[] {
  switch (formOf(d)) {
    case 'hundreds':
    case 'tens':
    case 'hundreds-ones':
      return likeSteps(d, t)
    case 'cross':
      return throughSteps(d, 100, t)
    case 'cross-ones':
      return onesLaterSteps(d, t)
    case 'ones':
      return throughSteps(d, 10, t)
    case 'complete':
      return completeSteps(d, t)
    case 'thousand':
      return thousandSteps(d, t)
  }
}

// Generator -------------------------------------------------------------------------------

export const mental1000Generator = defineGenerator({
  id: 'num.addsub1000.mental.basic',
  skill: 'num.addsub1000.mental',
  levels: MENTAL_LEVELS,
  generate(level, rng): Mental1000Data {
    return (
      generateMental(level, rng) ??
      MENTAL_FALLBACK[MENTAL_LEVELS.indexOf(level)] ??
      MENTAL_FALLBACK[0]!
    )
  },
  check: mentalProblems,
  answer: (d) => ({ kind: 'number', value: rat(answerOf(d)) }),
  bugs(d) {
    const form = formOf(d)
    if (form === 'ones' || form === 'complete') return []
    const result = resultOf(d)
    const shifted = d.op === 'add' ? d.a + d.b / 10 : d.a - d.b / 10
    const cross = crossesHundred(d) && d.b % 100 !== 0
    return distinctBugs(numberValue(result), [
      { tag: 'num.addsub1000.mental.place-shifted', answer: numberValue(shifted) },
      cross && d.op === 'add'
        ? { tag: 'num.addsub1000.mental.hundred-dropped', answer: numberValue(result - 100) }
        : undefined,
      cross && d.op === 'sub'
        ? { tag: 'num.addsub1000.mental.hundred-not-reduced', answer: numberValue(result + 100) }
        : undefined,
    ])
  },
  render(d, t) {
    if (d.missing === 'b') {
      const sum = resultOf(d)
      return {
        ...t.say('num.addsub1000.mental.prompt.complete', {
          eq: boxed(t, [d.a, '+', null, '=', sum]),
          a: d.a,
          sum,
        }),
        input: { kind: 'number' },
      }
    }
    return {
      ...t.say('common.calculate', { expr: opExpr(d.a, d.op, d.b) }),
      input: { kind: 'number' },
    }
  },
  explain: explainMental,
  hints(d, t) {
    const dir = d.op === 'add' ? 'up' : 'down'
    switch (formOf(d)) {
      case 'hundreds':
      case 'tens':
      case 'hundreds-ones': {
        const place = d.b >= 100 ? 'hundreds' : 'tens'
        const unit = place === 'hundreds' ? 100 : 10
        return [
          t.say('num.addsub1000.mental.hint.like', { place }),
          t.say('num.addsub1000.mental.hint.fact', {
            expr: opExpr(Math.floor(d.a / unit) % 10, d.op, d.b / unit),
          }),
        ]
      }
      case 'cross':
      case 'ones': {
        const unit = formOf(d) === 'cross' ? 100 : 10
        const stop = d.op === 'add' ? Math.ceil(d.a / unit) * unit : Math.floor(d.a / unit) * unit
        const first = Math.abs(stop - d.a)
        const full = t.say('num.addsub1000.mental.hint.full', {
          place: unit === 100 ? 'hundred' : 'ten',
          dir,
        })
        return first === 0
          ? [full]
          : [full, t.say('num.addsub1000.mental.hint.split', { b: d.b, first, rest: d.b - first })]
      }
      case 'cross-ones':
        return [
          t.say('num.addsub1000.mental.hint.ones-later', { u: d.a % 10 }),
          t.say('num.addsub1000.mental.hint.full', { place: 'hundred', dir }),
        ]
      case 'complete':
        return [t.say('num.addsub1000.mental.hint.count-up', { a: d.a, sum: resultOf(d) })]
      case 'thousand':
        return [t.say('num.addsub1000.mental.hint.thousand')]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.addsub1000.mental.place-shifted': {
        const place = d.b % 100 === 0 ? 'hundreds' : 'tens'
        return t.say('num.addsub1000.mental.feedback.place-shifted', {
          b: d.b,
          place,
          k: d.b / (place === 'hundreds' ? 100 : 10),
        })
      }
      case 'num.addsub1000.mental.hundred-dropped':
        return t.say('num.addsub1000.mental.feedback.hundred-dropped', {
          hundred: hundredOf(d.a) + 100,
        })
      case 'num.addsub1000.mental.hundred-not-reduced':
        // The hundred the tens go under: 530 − 60 → 500, 1000 − 350 → 700.
        return t.say('num.addsub1000.mental.feedback.hundred-not-reduced', {
          hundred: hundredOf(d.a - hundredOf(d.b)),
        })
      default:
        return undefined
    }
  },
})
