/**
 * Decimal divided by a whole number (theory.md sections 3–6): count in the
 * last place (9.6 = 96 tenths, Fr. 12.60 = 1260 Rp.), divide as whole numbers,
 * change back, check by multiplying. Exact quotients, then quotients below 1
 * or with a zero, then zeros to append (1.8 = 1.80), then two-digit divisors
 * and rounding (10 : 3 ≈ 3.33, a bill shared to the Rappen).
 */
import { E, R, rat, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import { decRelation } from '../dec-add-sub/lessons.ts'
import {
  decimalDigitsOf,
  decLatex,
  decSaid,
  decValue,
  digitAt,
  money,
  placeName,
  ten,
  wholeOf,
  type Dec,
} from '../dec-add-sub/numbers.ts'
import {
  decOf,
  divided,
  estimate,
  hasTrailingZero,
  isDec,
  moneyInput,
  moneyPlaces,
  n,
  numberInput,
  numOf,
  placesOf,
  roundedEq,
  terminates,
  times,
  wholeQuotient,
} from './shared.ts'

/**
 * 'bare': 9.6 : 4. 'money': a sum shared fairly. 'round': 10 : 3, rounded to
 * hundredths. 'share': a bill shared, rounded to the Rappen.
 */
export type DivWholeForm = 'bare' | 'money' | 'round' | 'share'

export interface DivWholeData {
  readonly form: DivWholeForm
  /** The dividend as written (money keeps two places: 12.60; whole francs have none). */
  readonly a: Dec
  /** The divisor, a whole number. */
  readonly n: number
}

type DivWholeStage = 'exact' | 'small' | 'append' | 'round'

interface DivWholeLevel extends LevelDef {
  readonly stage: DivWholeStage
}

const LEVELS: readonly DivWholeLevel[] = [
  {
    b: -1.1,
    stage: 'exact',
    names: localized(
      'Geht auf: 8.4 : 4, Fr. 12.60 : 3',
      'Division exacte : 8,4 : 4, 12,60 francs : 3',
      'Divisione esatta: 8,4 : 4, fr. 12,60 : 3',
      'Exact: 8.4 ÷ 4, CHF 12.60 ÷ 3',
      'Va si: 8.4 : 4, fr. 12.60 : 3',
    ),
  },
  {
    b: -0.4,
    stage: 'small',
    names: localized(
      'Ergebnis unter 1 oder mit Null: 0.24 : 6',
      'Résultat inférieur à 1 ou avec un zéro : 0,24 : 6',
      'Risultato minore di 1 o con uno zero: 0,24 : 6',
      'Result below 1 or with a zero: 0.24 ÷ 6',
      'Resultat sut 1 u cun ina nulla: 0.24 : 6',
    ),
  },
  {
    b: 0.3,
    stage: 'append',
    names: localized(
      'Nullen anhängen: 1.8 : 4 = 0.45',
      'Ajouter des zéros : 1,8 : 4 = 0,45',
      'Aggiungere zeri: 1,8 : 4 = 0,45',
      'Appending zeros: 1.8 ÷ 4 = 0.45',
      'Agiuntar nullas: 1.8 : 4 = 0.45',
    ),
  },
  {
    b: 0.9,
    stage: 'round',
    names: localized(
      'Zweistellige Divisoren und Runden: 10 : 3 ≈ 3.33',
      'Diviseurs à deux chiffres et arrondis : 10 : 3 ≈ 3,33',
      'Divisori di due cifre e arrotondare: 10 : 3 ≈ 3,33',
      'Two-digit divisors and rounding: 10 ÷ 3 ≈ 3.33',
      'Divisurs da duas cifras ed arrundar: 10 : 3 ≈ 3.33',
    ),
  },
]

// Numbers ---------------------------------------------------------------------------------

const exactOf = (d: DivWholeData): Rational => R.div(decValue(d.a), rat(d.n))
const isRounded = (d: DivWholeData) => d.form === 'round' || d.form === 'share'
const isMoney = (d: DivWholeData) => d.form === 'money' || d.form === 'share'

/** v rounded half up to two places. */
function round2(v: Rational): Rational {
  const x = R.mul(v, rat(100))
  const down = R.floor(x)
  const up = R.compare(R.sub(x, rat(down)), rat(1, 2)) >= 0
  return rat(up ? down + 1 : down, 100)
}

/** The answer: the quotient, or for rounding items the quotient rounded to hundredths. */
export const divWholeResult = (d: DivWholeData): Rational =>
  isRounded(d) ? round2(exactOf(d)) : exactOf(d)

/** The places the written division runs to: those of the quotient, three when it is rounded. */
const workPlaces = (d: DivWholeData): number =>
  isRounded(d) ? 3 : Math.max(d.a.p, placesOf(exactOf(d)))

/** The dividend written with `workPlaces` places (1.8 → 1.80). */
const padded = (d: DivWholeData): Dec => ({
  m: d.a.m * ten(workPlaces(d) - d.a.p),
  p: workPlaces(d),
})

/** The quotient as computed to the last worked place, cut off there (3.333 for 10 : 3). */
const worked = (d: DivWholeData): Dec => ({
  m: Math.floor(padded(d).m / d.n),
  p: workPlaces(d),
})

/** A zero after the point before a digit other than 0 (2.04, 1.05). */
const innerZero = (x: Dec): boolean => {
  for (let k = -1; k > -x.p; k--) if (digitAt(x, k) === 0) return true
  return false
}

function problems(d: DivWholeData, level: DivWholeLevel): string[] {
  const out: string[] = []
  if (!isDec(d.a, 2)) return ['the dividend is not a positive decimal with up to two places']
  if (!Number.isInteger(d.n) || d.n < 2 || d.n > 25) out.push('the divisor must be 2–25')
  if (hasTrailingZero(d.a) && !isMoney(d)) out.push('a trailing zero outside money')
  if (isMoney(d) && d.a.p !== 0 && (d.a.p !== 2 || d.a.m % 5 !== 0))
    out.push('money in 5 Rp. with two places')
  const exact = exactOf(d)
  if (isRounded(d)) {
    if (terminates(exact)) out.push('a rounding item whose quotient ends')
    const r = divWholeResult(d)
    if (R.isInteger(R.mul(r, rat(10)))) out.push('the rounded value ends in 0')
    if (R.compare(exact, rat(1, 10)) < 0) out.push('the quotient is below 0.1')
  } else {
    if (!terminates(exact) || placesOf(exact) > 3) out.push('the quotient does not end soon')
    if (d.form === 'money' && placesOf(exact) > 2) out.push('a share below 1 Rp.')
    if (d.form === 'money' && !R.isInteger(R.mul(exact, rat(20)))) out.push('a share not in 5 Rp.')
  }
  const q = decOf(exact)
  switch (level.stage) {
    case 'exact':
      if (isRounded(d) || d.n > 9) out.push('exact, divisor 2–9')
      if (q.p > d.a.p && !(d.form === 'money' && d.a.p === 2)) out.push('no zeros to append')
      if (R.compare(exact, rat(1)) < 0 || innerZero(q))
        out.push('quotient from 1 on, no zero inside')
      break
    case 'small':
      if (isRounded(d) || d.n > 9) out.push('exact, divisor 2–9')
      if (q.p > Math.max(d.a.p, d.form === 'money' ? 2 : 0)) out.push('no zeros to append')
      if (R.compare(exact, rat(1)) >= 0 && !innerZero(q))
        out.push('quotient below 1 or with a zero')
      break
    case 'append':
      if (d.form !== 'bare' || d.n > 9) out.push('bare, divisor 2–9')
      if (q.p <= d.a.p) out.push('zeros must be appended')
      break
    case 'round':
      if (d.form === 'money') out.push('two-digit divisors or rounding')
      if (d.form === 'bare' && (d.n < 11 || q.p > Math.max(1, d.a.p)))
        out.push('bare items have a two-digit divisor and end')
      if (isRounded(d) && d.n > 12) out.push('rounding with divisors up to 12')
      break
  }
  return out
}

/** A decimal with p places (the last not 0) from `lo` to below `hi`. */
function randomDec(rng: Rng, p: number, lo: number, hi: number): Dec {
  return decOf(rat(rng.int(lo * ten(p), hi * ten(p) - 1), ten(p)))
}

/** A money amount in 5 Rp. from `lo` to `hi` francs, written with two places. */
function randomPrice(rng: Rng, lo: number, hi: number): Dec {
  return { m: 5 * rng.int((lo * 100) / 5, (hi * 100) / 5), p: 2 }
}

/** The dividend q · n as written with p places. */
function times_(q: Dec, k: number, p: number): Dec {
  const m = q.m * k * ten(p - q.p)
  return { m, p }
}

function candidate(level: DivWholeLevel, rng: Rng): DivWholeData {
  const k = rng.int(2, 9)
  switch (level.stage) {
    case 'exact': {
      if (rng.chance(0.4)) {
        const q = randomPrice(rng, 1, 25)
        return { form: 'money', a: times_(q, k, 2), n: k }
      }
      const q = randomDec(rng, rng.int(1, 2), 1, 20)
      return { form: 'bare', a: decOf(R.mul(decValue(q), rat(k))), n: k }
    }
    case 'small': {
      if (rng.chance(0.25)) {
        const q = randomPrice(rng, 0, 1)
        return { form: 'money', a: times_(q, k, 2), n: k }
      }
      const p = rng.int(1, 2)
      const q = rng.chance(0.5)
        ? randomDec(rng, p, 0, 1)
        : decOf(rat(rng.int(1, 9) * ten(p) + rng.int(1, 9), ten(p)))
      // q.p = p with a 0 inside when built from w and one last digit (2.04).
      const value = decOf(rat(q.m, ten(q.p)))
      return { form: 'bare', a: decOf(R.mul(decValue(value), rat(k))), n: k }
    }
    case 'append': {
      const d = rng.pick([2, 4, 5, 6, 8])
      const q = randomDec(rng, rng.int(2, 3), 0, rng.pick([2, 5, 10]))
      return { form: 'bare', a: decOf(R.mul(decValue(q), rat(d))), n: d }
    }
    case 'round': {
      const pick = rng.int(1, 3)
      if (pick === 1) {
        const d = rng.int(11, 25)
        const q = randomDec(rng, 1, 1, 10)
        return { form: 'bare', a: decOf(R.mul(decValue(q), rat(d))), n: d }
      }
      const d = rng.pick([3, 6, 7, 9, 11, 12])
      if (pick === 2) {
        const a = rng.chance(0.5) ? { m: rng.int(1, 30), p: 0 } : randomDec(rng, 1, 1, 30)
        return { form: 'round', a, n: d }
      }
      const a = rng.chance(0.6) ? { m: 10 * rng.int(2, 30), p: 0 } : randomPrice(rng, 20, 200)
      return { form: 'share', a, n: d }
    }
  }
}

const FALLBACK: Readonly<Record<DivWholeStage, DivWholeData>> = {
  exact: { form: 'bare', a: { m: 84, p: 1 }, n: 4 },
  small: { form: 'bare', a: { m: 24, p: 2 }, n: 6 },
  append: { form: 'bare', a: { m: 18, p: 1 }, n: 4 },
  round: { form: 'round', a: { m: 10, p: 0 }, n: 3 },
}

// Mistakes ---------------------------------------------------------------------------------

/** The quotient with every 0 after the point deleted that stands before a digit (1.05 → 1.5). */
function zeroDropped(q: Dec): Dec {
  const digits = String(decimalDigitsOf(q))
    .padStart(q.p, '0')
    .replace(/0+(?=[1-9])/g, '')
  return { m: wholeOf(q) * ten(digits.length) + Number(digits), p: digits.length }
}

/** The quotient cut off after as many places as the dividend has (1.8 : 4 → 0.4). */
const stoppedEarly = (d: DivWholeData): Rational =>
  rat(R.floor(R.mul(exactOf(d), rat(ten(d.a.p)))), ten(d.a.p))

function bugsOf(d: DivWholeData): BugDef[] {
  const exact = exactOf(d)
  const pointDropped = rat(d.a.m, d.n)
  const q = decOf(terminates(exact) ? exact : rat(0))
  return distinctBugs(numberValue(divWholeResult(d)), [
    d.a.p >= 1 && terminates(pointDropped)
      ? { tag: 'dec.div.whole.point-dropped', answer: numberValue(pointDropped) }
      : undefined,
    !isRounded(d) && innerZero(q)
      ? { tag: 'dec.div.whole.zero-dropped', answer: numberValue(decValue(zeroDropped(q))) }
      : undefined,
    workPlaces(d) > d.a.p
      ? { tag: 'dec.div.whole.stopped-early', answer: numberValue(stoppedEarly(d)) }
      : undefined,
  ])
}

// Texts -------------------------------------------------------------------------------------

const quotientExpr = (d: DivWholeData) => divided(numOf(d.a), n(d.n))

/** "84 Zehntel", "1260 Rappen". */
function unitsSaid(t: Toolkit, d: DivWholeData, count: number): Said {
  return isMoney(d) && workPlaces(d) === 2
    ? t.say('dec.mulw.rappen', { n: count })
    : t.say('dec.place.amount', { n: count, unit: placeName(-workPlaces(d)) })
}

/** The estimate: a nearby multiple of n (9.6 : 4 ≈ 8 : 4 = 2); below 1 a comparison. */
function estimateStep(t: Toolkit, d: DivWholeData): Said | undefined {
  const a = decValue(d.a)
  if (R.compare(a, rat(d.n)) < 0) return t.say('dec.divw.step.below-one', { x: numOf(d.a), n: d.n })
  const q = Math.max(1, Math.round(R.toNumber(R.div(a, rat(d.n)))))
  if (R.eq(rat(q * d.n), a)) return undefined
  return t.say('dec.muldiv.step.estimate', {
    est: estimate(t, quotientExpr(d), divided(n(q * d.n), n(d.n)), rat(q)),
  })
}

/** "1.8 = 1.80" with the zeros kept. */
const paddedSaid = (t: Toolkit, d: DivWholeData): Said => decRelation(t, d.a, '=', padded(d))

export const divWholeGenerator = defineGenerator({
  id: 'dec.div.whole.basic',
  skill: 'dec.div.whole',
  levels: LEVELS,
  generate(level, rng): DivWholeData {
    for (let i = 0; i < 300; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length === 0) return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer(d) {
    const value = divWholeResult(d)
    if (isRounded(d)) return { kind: 'number', value, places: 2 }
    return { kind: 'number', value, ...(isMoney(d) ? moneyPlaces(value) : {}) }
  },
  bugs: bugsOf,
  render(d, t) {
    switch (d.form) {
      case 'bare':
        return { ...t.say('common.calculate', { expr: quotientExpr(d) }), input: numberInput() }
      case 'money':
        return {
          ...t.say('dec.divw.prompt.money', { n: d.n, total: money(t, decValue(d.a)) }),
          input: moneyInput(t),
        }
      case 'round':
        return {
          ...t.say('dec.divw.prompt.round', { expr: quotientExpr(d) }),
          input: numberInput(),
        }
      case 'share':
        return {
          ...t.say('dec.divw.prompt.share', { n: d.n, total: money(t, decValue(d.a)) }),
          input: moneyInput(t),
        }
    }
  },
  explain(d, t) {
    const steps: Step[] = []
    const est = estimateStep(t, d)
    if (est) steps.push(est)
    const x = padded(d)
    if (x.p > d.a.p && !(isMoney(d) && d.a.p === 0 && x.p === 2 && !isRounded(d))) {
      steps.push(t.say('dec.divw.step.append', { pad: paddedSaid(t, d) }))
    }
    steps.push(
      t.say('dec.mulw.step.units', {
        x: isMoney(d) && x.p === 2 ? money(t, decValue(d.a)) : decSaid(t, x),
        amount: unitsSaid(t, d, x.m),
      }),
    )
    const q = worked(d)
    const rest = x.m - q.m * d.n
    if (rest === 0) {
      steps.push(
        wholeQuotient(
          t.say('dec.divw.step.whole', {
            eq: E.eq(divided(n(x.m), n(d.n)), n(q.m)),
            amount: unitsSaid(t, d, q.m),
          }),
          x.m,
          d.n,
        ),
      )
    } else {
      steps.push(
        t.say('dec.divw.step.rest', {
          eq: E.eq(divided(n(x.m), n(d.n)), n(q.m)),
          r: rest,
          amount: unitsSaid(t, d, q.m),
        }),
      )
    }
    const value = decValue(q)
    steps.push(
      t.say('dec.mulw.step.back', {
        amount: unitsSaid(t, d, q.m),
        x: isMoney(d) && !isRounded(d) ? money(t, value) : decSaid(t, q),
      }),
    )
    if (isRounded(d)) {
      const r = divWholeResult(d)
      steps.push(
        t.say('dec.divw.step.round', {
          digit: q.m % 10,
          eq: {
            text: `$${decLatex(t, q)} \\approx ${t.latex(n(r))}$`,
            spoken: t.say('dec.muldiv.rounded', { a: decSaid(t, q), b: n(r) }).spoken,
          },
          dir: q.m % 10 >= 5 ? 'up' : 'down',
        }),
      )
      steps.push(
        d.form === 'share'
          ? t.say('dec.divw.step.share-result', { each: money(t, r) })
          : t.say('dec.divw.step.round-result', { eq: roundedEq(t, quotientExpr(d), r) }),
      )
      return steps
    }
    const result = divWholeResult(d)
    steps.push(
      t.say('dec.divw.step.check', {
        eq: E.eq(times(n(result), n(d.n)), numOf(d.a)),
      }),
    )
    steps.push(
      d.form === 'money'
        ? t.say('dec.divw.step.money-result', { each: money(t, result) })
        : t.say('common.result', { result: E.eq(quotientExpr(d), n(result)) }),
    )
    return steps
  },
  hints(d, t) {
    const units = isMoney(d)
      ? t.say('dec.mulw.hint.rappen', {
          x: money(t, decValue(d.a)),
          amount: t.say('dec.mulw.rappen', { n: Math.round(R.toNumber(decValue(d.a)) * 100) }),
        })
      : t.say('dec.divw.hint.units', {
          x: decSaid(t, padded(d)),
          amount: unitsSaid(t, d, padded(d).m),
        })
    if (isRounded(d)) return [t.say('dec.divw.hint.round'), units]
    if (workPlaces(d) > d.a.p && !isMoney(d))
      return [t.say('dec.divw.hint.zeros', { pad: paddedSaid(t, d) }), units]
    return [units, t.say('dec.divw.hint.check', { n: d.n, x: numOf(d.a) })]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'dec.div.whole.point-dropped': {
        const wrong = rat(d.a.m, d.n)
        return t.say('dec.divw.feedback.point-dropped', {
          check: E.eq(times(n(wrong), n(d.n)), n(d.a.m)),
          x: numOf(d.a),
        })
      }
      case 'dec.div.whole.zero-dropped': {
        const wrong = decValue(zeroDropped(decOf(exactOf(d))))
        return t.say('dec.divw.feedback.zero-dropped', {
          check: E.eq(times(n(wrong), n(d.n)), n(R.mul(wrong, rat(d.n)))),
          x: numOf(d.a),
          n: d.n,
        })
      }
      case 'dec.div.whole.stopped-early':
        return isRounded(d)
          ? t.say('dec.divw.feedback.stopped-early-round')
          : t.say('dec.divw.feedback.stopped-early', { pad: paddedSaid(t, d) })
      default:
        return undefined
    }
  },
})
