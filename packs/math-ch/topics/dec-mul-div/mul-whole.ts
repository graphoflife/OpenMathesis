/**
 * Decimal times whole number (theory.md sections 3–6): count in the last
 * place (2.35 = 235 hundredths, Fr. 2.35 = 235 Rp.), multiply as whole
 * numbers, change back; an estimate first. Tenths, then hundredths and money,
 * then tens and two-digit factors, then word problems.
 */
import { E, R, rat, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type NumberLineScene,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  decimalDigitsOf,
  decSaid,
  decValue,
  money,
  placeName,
  ten,
  wholeOf,
  type Dec,
} from '../dec-add-sub/numbers.ts'
import {
  estimate,
  hasTrailingZero,
  isDec,
  moneyInput,
  moneyPlaces,
  n,
  numberInput,
  numOf,
  qty,
  rough,
  significant,
  times,
  wholeProduct,
  type Unit,
} from './shared.ts'

/** 'bare': 2.35 · 4. 'money': n pieces at a price. 'story': a word problem with a unit. */
export type MulWholeForm = 'bare' | 'money' | 'story'

/** Word problems of theory.md sections 7 and 11. */
export type MulStory = 'pastry' | 'cable' | 'bottles' | 'cartons'

export const STORY_UNIT: Readonly<Record<MulStory, Unit | 'chf'>> = {
  pastry: 'chf',
  cable: 'm',
  bottles: 'l',
  cartons: 'kg',
}

export interface MulWholeData {
  readonly form: MulWholeForm
  /** The decimal factor as written (money keeps two places: 2.50). */
  readonly a: Dec
  /** The whole factor. */
  readonly n: number
  /** 'story': the situation; otherwise null. */
  readonly story: MulStory | null
}

type MulWholeStage = 'tenths' | 'hundredths' | 'tens' | 'story'

interface MulWholeLevel extends LevelDef {
  readonly stage: MulWholeStage
}

const LEVELS: readonly MulWholeLevel[] = [
  {
    b: -1.1,
    stage: 'tenths',
    names: localized(
      'Zehntel mal einstellige Zahl: 0.3 · 4',
      'Dixièmes fois un nombre à un chiffre : 0,3 · 4',
      'Decimi per un numero di una cifra: 0,3 · 4',
      'Tenths times a one-digit number: 0.3 × 4',
      'Dieschavels giadas in dumber d’ina cifra: 0.3 · 4',
    ),
  },
  {
    b: -0.4,
    stage: 'hundredths',
    names: localized(
      'Hundertstel und Geld: Fr. 2.35 · 4',
      'Centièmes et argent : 2,35 francs · 4',
      'Centesimi e denaro: fr. 2,35 · 4',
      'Hundredths and money: CHF 2.35 × 4',
      'Tschientavels e daners: fr. 2.35 · 4',
    ),
  },
  {
    b: 0.3,
    stage: 'tens',
    names: localized(
      'Mal Zehner und zweistellige Zahlen: 0.75 · 20, 2.4 · 12',
      'Fois des dizaines et des nombres à deux chiffres : 0,75 · 20, 2,4 · 12',
      'Per decine e numeri di due cifre: 0,75 · 20, 2,4 · 12',
      'Times tens and two-digit numbers: 0.75 × 20, 2.4 × 12',
      'Giadas dieschers e dumbers da duas cifras: 0.75 · 20, 2.4 · 12',
    ),
  },
  {
    b: 0.9,
    stage: 'story',
    names: localized(
      'Sachaufgaben mit Überschlag',
      'Problèmes avec estimation',
      'Problemi con stima',
      'Word problems with an estimate',
      'Problems cun stima',
    ),
  },
]

// Numbers ------------------------------------------------------------------------------

export const mulWholeResult = (d: MulWholeData): Rational => R.mul(decValue(d.a), rat(d.n))
const isMoney = (d: MulWholeData) => d.form === 'money' || d.story === 'pastry'

function problems(d: MulWholeData, level: MulWholeLevel): string[] {
  const out: string[] = []
  if (!isDec(d.a, 2) || d.a.p < 1) return ['the factor is not a decimal with one or two places']
  if (!Number.isInteger(d.n) || d.n < 2 || d.n > 99) out.push('the whole factor must be 2–99')
  if (hasTrailingZero(d.a) && !isMoney(d)) out.push('a trailing zero outside money')
  if (isMoney(d) && (d.a.p !== 2 || d.a.m % 5 !== 0)) out.push('prices in 5 Rp. with two places')
  if (significant(d.a.m * d.n) > 5) out.push('more than five significant digits')
  if ((d.form === 'story') !== (d.story !== null)) out.push('stories have a situation')
  switch (level.stage) {
    case 'tenths':
      if (d.form !== 'bare' || d.a.p !== 1 || d.n > 9 || wholeOf(d.a) > 9)
        out.push('tenths below 10 times one digit')
      break
    case 'hundredths':
      if (d.form === 'story' || d.a.p !== 2 || d.n > 9 || wholeOf(d.a) > 9)
        out.push('hundredths below 10 times one digit')
      break
    case 'tens':
      if (d.form !== 'bare' || d.n < 11) out.push('times tens or two digits')
      if (d.n % 10 !== 0 && d.n > 25) out.push('two-digit factors up to 25')
      break
    case 'story':
      if (d.form !== 'story') out.push('word problems only')
      break
  }
  return out
}

/** A decimal with p places, the last one not 0, whole part from `lo` to `hi`. */
function randomDec(rng: Rng, p: number, lo: number, hi: number): Dec {
  const w = rng.int(lo, hi)
  let digits = 0
  for (let i = 0; i < p; i++) digits = 10 * digits + (i === p - 1 ? rng.int(1, 9) : rng.int(0, 9))
  return { m: w * ten(p) + digits, p }
}

/** A price from `lo` to `hi` francs in steps of 5 Rp., not whole francs. */
function randomPrice(rng: Rng, lo: number, hi: number): Dec {
  let m = 5 * rng.int((lo * 100) / 5, (hi * 100) / 5)
  if (m % 100 === 0) m += 5 * rng.int(1, 19)
  return { m, p: 2 }
}

/** The tenths times n carry across the point (0.8 · 3 = 2.4), as theory.md section 7 wants. */
const carries = (a: Dec, k: number) => decimalDigitsOf(a) * k >= ten(a.p)

function candidate(level: MulWholeLevel, rng: Rng): MulWholeData {
  const none = { story: null }
  switch (level.stage) {
    case 'tenths': {
      const n = rng.int(2, 9)
      let a = randomDec(rng, 1, rng.chance(0.4) ? 0 : 1, 9)
      if (rng.chance(0.7))
        for (let i = 0; i < 20 && !carries(a, n); i++) a = randomDec(rng, 1, wholeOf(a), wholeOf(a))
      return { form: 'bare', a, n, ...none }
    }
    case 'hundredths':
      return rng.chance(0.5)
        ? { form: 'money', a: randomPrice(rng, 0, 9), n: rng.int(2, 9), ...none }
        : {
            form: 'bare',
            a: randomDec(rng, 2, rng.chance(0.3) ? 0 : 1, 9),
            n: rng.int(2, 9),
            ...none,
          }
    case 'tens': {
      const n = rng.chance(0.5) ? 10 * rng.int(2, 9) : rng.int(11, 25)
      // Larger decimals only with full tens, so the estimate stays easy (15.6 · 20, 8.4 · 13).
      const p = rng.int(1, 2)
      const hi = p === 1 && n % 10 === 0 ? 30 : 9
      return { form: 'bare', a: randomDec(rng, p, 0, hi), n, ...none }
    }
    case 'story': {
      const story = rng.pick(['pastry', 'cable', 'bottles', 'cartons'] as const)
      switch (story) {
        case 'pastry':
          return { form: 'story', a: randomPrice(rng, 1, 3), n: rng.int(3, 12), story }
        case 'cable':
          return { form: 'story', a: randomDec(rng, 1, 1, 6), n: rng.int(6, 24), story }
        case 'bottles': {
          const a = rng.pick([
            { m: 25, p: 2 },
            { m: 33, p: 2 },
            { m: 5, p: 1 },
            { m: 75, p: 2 },
            { m: 15, p: 1 },
            { m: 125, p: 2 },
          ])
          return { form: 'story', a, n: rng.int(4, 24), story }
        }
        case 'cartons':
          return { form: 'story', a: randomDec(rng, 1, 2, 15), n: rng.int(12, 48), story }
      }
    }
  }
}

const FALLBACK: Readonly<Record<MulWholeStage, MulWholeData>> = {
  tenths: { form: 'bare', a: { m: 8, p: 1 }, n: 3, story: null },
  hundredths: { form: 'money', a: { m: 235, p: 2 }, n: 4, story: null },
  tens: { form: 'bare', a: { m: 75, p: 2 }, n: 20, story: null },
  story: { form: 'story', a: { m: 135, p: 2 }, n: 4, story: 'pastry' },
}

// Mistakes ---------------------------------------------------------------------------------

/** Francs and Rappen (or the parts before and after the point) as two numbers: Fr. 2.35 · 4 = 8.140. */
export function separateParts(a: Dec, k: number): Rational {
  const m = decimalDigitsOf(a) * k
  return R.add(rat(wholeOf(a) * k), rat(m, ten(String(m).length)))
}

function bugsOf(d: MulWholeData): BugDef[] {
  return distinctBugs(numberValue(mulWholeResult(d)), [
    { tag: 'dec.mul.whole.separate-parts', answer: numberValue(separateParts(d.a, d.n)) },
    { tag: 'dec.mul.whole.point-dropped', answer: numberValue(d.a.m * d.n) },
  ])
}

// Texts ----------------------------------------------------------------------------------------

/** The amount of the item in its unit: "Fr. 9.40", "42 m". */
function amountSaid(t: Toolkit, d: MulWholeData, v: Rational): Said {
  if (isMoney(d)) return money(t, v)
  const u = d.story ? STORY_UNIT[d.story] : undefined
  return u && u !== 'chf' ? qty(t, v, u) : { text: t.math(E.num(v)), spoken: t.speak(v) }
}

/** "235 Hundertstel" (or "235 Rappen" for money). */
const unitsSaid = (t: Toolkit, d: MulWholeData, count: number): Said =>
  isMoney(d)
    ? t.say('dec.mulw.rappen', { n: count })
    : t.say('dec.place.amount', { n: count, unit: placeName(-d.a.p) })

/** n jumps of a from 0 on a number line in tenths (0.3 · 4: 0 → 0.3 → … → 1.2). */
function jumpLine(d: MulWholeData): NumberLineScene | undefined {
  const a = R.toNumber(decValue(d.a))
  const end = R.toNumber(mulWholeResult(d))
  if (d.a.p !== 1 || end > 3 || d.n > 6) return undefined
  return {
    type: 'number-line',
    min: 0,
    max: Math.ceil(end),
    tick: 0.1,
    labelEvery: 10,
    marks: [{ at: end, tone: 'a' }],
    jumps: Array.from({ length: d.n }, (_, i) => ({
      from: Number((i * a).toFixed(1)),
      to: Number(((i + 1) * a).toFixed(1)),
    })),
  }
}

const productExpr = (d: MulWholeData) => times(numOf(d.a), n(d.n))

function estimateStep(t: Toolkit, d: MulWholeData): Said | undefined {
  const r = rough(decValue(d.a))
  if (R.eq(r, decValue(d.a))) return undefined
  return t.say('dec.muldiv.step.estimate', {
    est: estimate(t, productExpr(d), times(E.num(r), n(d.n)), R.mul(r, rat(d.n))),
  })
}

export function storyArgs(t: Toolkit, d: MulWholeData) {
  return { n: d.n, x: amountSaid(t, d, decValue(d.a)), story: d.story ?? 'pastry' }
}

export const mulWholeGenerator = defineGenerator({
  id: 'dec.mul.whole.basic',
  skill: 'dec.mul.whole',
  levels: LEVELS,
  generate(level, rng): MulWholeData {
    for (let i = 0; i < 200; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length === 0) return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer(d) {
    const value = mulWholeResult(d)
    return { kind: 'number', value, ...(isMoney(d) ? moneyPlaces(value) : {}) }
  },
  bugs: bugsOf,
  render(d, t) {
    switch (d.form) {
      case 'bare':
        return { ...t.say('common.calculate', { expr: productExpr(d) }), input: numberInput() }
      case 'money':
        return {
          ...t.say('dec.mulw.prompt.money', { n: d.n, price: money(t, decValue(d.a)) }),
          input: moneyInput(t),
        }
      case 'story': {
        const u = STORY_UNIT[d.story ?? 'pastry']
        return {
          ...t.say('dec.mulw.prompt.story', storyArgs(t, d)),
          input: u === 'chf' ? moneyInput(t) : numberInput(u),
        }
      }
    }
  },
  explain(d, t) {
    const steps: Step[] = []
    const total = mulWholeResult(d)
    const est = estimateStep(t, d)
    if (est) steps.push(est)
    const line = jumpLine(d)
    steps.push({
      ...t.say('dec.mulw.step.units', {
        x: isMoney(d) ? money(t, decValue(d.a)) : decSaid(t, d.a),
        amount: unitsSaid(t, d, d.a.m),
      }),
      ...(line ? { scene: line } : {}),
    })
    steps.push(
      wholeProduct(
        t.say('dec.mulw.step.whole', {
          eq: E.eq(times(n(d.a.m), n(d.n)), n(d.a.m * d.n)),
          amount: unitsSaid(t, d, d.a.m * d.n),
        }),
        d.a.m,
        d.n,
      ),
    )
    steps.push(
      t.say('dec.mulw.step.back', {
        amount: unitsSaid(t, d, d.a.m * d.n),
        x: isMoney(d) ? money(t, total) : E.num(total),
      }),
    )
    if (d.form === 'bare') {
      steps.push(t.say('common.result', { result: E.eq(productExpr(d), E.num(total)) }))
    } else {
      steps.push(
        t.say('dec.mulw.step.story-result', {
          story: d.form === 'money' ? 'money' : (d.story ?? 'pastry'),
          total: amountSaid(t, d, total),
        }),
      )
    }
    return steps
  },
  hints(d, t) {
    const first =
      d.form === 'story' ? t.say('dec.mulw.hint.story') : t.say('dec.mulw.hint.estimate')
    const second = isMoney(d)
      ? t.say('dec.mulw.hint.rappen', {
          x: money(t, decValue(d.a)),
          amount: unitsSaid(t, d, d.a.m),
        })
      : t.say('dec.mulw.hint.units', { x: decSaid(t, d.a), amount: unitsSaid(t, d, d.a.m) })
    return [first, second]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'dec.mul.whole.separate-parts':
        return isMoney(d)
          ? t.say('dec.mulw.feedback.separate-money', {
              x: money(t, decValue(d.a)),
              amount: unitsSaid(t, d, d.a.m),
            })
          : t.say('dec.mulw.feedback.separate-parts', {
              x: decSaid(t, d.a),
              amount: unitsSaid(t, d, d.a.m),
            })
      case 'dec.mul.whole.point-dropped': {
        const up = wholeOf(d.a) + 1
        return t.say('dec.mulw.feedback.point-dropped', {
          x: numOf(d.a),
          up,
          bound: E.eq(times(n(up), n(d.n)), n(up * d.n)),
        })
      }
      default:
        return undefined
    }
  },
})
