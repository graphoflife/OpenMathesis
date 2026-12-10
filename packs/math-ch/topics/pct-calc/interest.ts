/**
 * Interest (`pct.interest`): L1 interest for a year; L2 the balance after a year; L3 interest for
 * months; L4 the rate or the capital; L5 interest for days (extended).
 */
import { E, R, rat, toRappen, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  localized,
  moneyInput,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  baseSteps,
  divEq,
  eq,
  isMoney,
  n,
  type Num,
  of,
  partSteps,
  pct,
  places,
  say,
} from './common.ts'

type InterestStage = 'year' | 'balance' | 'months' | 'unknown' | 'days'

interface InterestLevel extends LevelDef {
  readonly stage: InterestStage
}

/**
 * - year: the interest for one year. balance: the balance after one year.
 * - months: interest for m months (Marchzins); `late`: default interest of 5 % on an invoice.
 * - rate: the yearly rate from K and Z. capital: K from Z and p.
 * - days: interest for d days with 360 days a year (extended).
 */
export type PctInterestData =
  | {
      readonly form: 'year' | 'balance'
      readonly K: number
      readonly p: Rational
      readonly ctx: 'savings' | 'suppose'
    }
  | {
      readonly form: 'months'
      readonly K: number
      readonly p: number
      readonly m: number
      readonly ctx: 'suppose' | 'late'
    }
  | { readonly form: 'rate' | 'capital'; readonly K: number; readonly p: Rational }
  | { readonly form: 'days'; readonly K: number; readonly p: number; readonly days: number }

const INTEREST_LEVELS: readonly InterestLevel[] = [
  {
    b: -0.8,
    stage: 'year',
    names: localized(
      'Jahreszins',
      'Intérêt annuel',
      'Interesse annuo',
      'Interest for a year',
      'Tschains annual',
    ),
  },
  {
    b: -0.2,
    stage: 'balance',
    names: localized(
      'Kontostand nach einem Jahr',
      'Solde après un an',
      'Saldo dopo un anno',
      'Balance after a year',
      'Stadi dal conto suenter in onn',
    ),
  },
  {
    b: 0.5,
    stage: 'months',
    names: localized(
      'Zins für Monate',
      'Intérêt pour des mois',
      'Interesse per mesi',
      'Interest for months',
      'Tschains per mais',
    ),
  },
  {
    b: 1.1,
    stage: 'unknown',
    names: localized(
      'Zinssatz oder Kapital gesucht',
      'Taux ou capital cherché',
      'Tasso o capitale cercato',
      'Finding the rate or the capital',
      'Tschertgar la taxa u il chapital',
    ),
  },
  {
    b: 1.6,
    stage: 'days',
    extended: true,
    names: localized(
      'Zins für Tage',
      'Intérêt pour des jours',
      'Interesse per giorni',
      'Interest for days',
      'Tschains per dis',
    ),
  },
]

/** Savings rates (theory.md section 10: about 0.1 % in 2026; youth accounts pay a little more). */
const SAVINGS_RATES = [rat(1, 10), rat(1, 5), rat(1, 4), rat(1, 2)]

const yearInterest = (K: number, p: Num) => of(K, p)
function interestOf(d: PctInterestData): Rational {
  switch (d.form) {
    case 'year':
    case 'rate':
    case 'capital':
      return yearInterest(d.K, d.p)
    case 'balance':
      return yearInterest(d.K, d.p)
    case 'months':
      return R.div(R.mul(yearInterest(d.K, d.p), rat(d.m)), rat(12))
    case 'days':
      return R.div(R.mul(yearInterest(d.K, d.p), rat(d.days)), rat(360))
  }
}

function interestAnswer(d: PctInterestData): Rational {
  switch (d.form) {
    case 'balance':
      return R.add(rat(d.K), interestOf(d))
    case 'rate':
      return d.p
    case 'capital':
      return rat(d.K)
    default:
      return interestOf(d)
  }
}

const STAGE_FORMS: Readonly<Record<InterestStage, readonly PctInterestData['form'][]>> = {
  year: ['year'],
  balance: ['balance', 'year'],
  months: ['months'],
  unknown: ['rate', 'capital'],
  days: ['days'],
}

function interestProblems(d: PctInterestData, level: InterestLevel): string[] {
  const out: string[] = []
  if (!STAGE_FORMS[level.stage].includes(d.form)) out.push(`${d.form} not at stage ${level.stage}`)
  const Z = interestOf(d)
  if (!isMoney(Z) || R.sign(Z) <= 0) out.push('interest: a money amount')
  if (!isMoney(interestAnswer(d))) out.push('answer: a money amount or rate')
  if (
    (d.form === 'year' || d.form === 'balance') &&
    d.ctx === 'savings' &&
    R.compare(d.p, rat(1)) > 0
  ) {
    out.push('savings rates at most 1 %')
  }
  if (level.stage === 'year' && !R.isInteger(Z)) out.push('year: whole interest')
  if (d.form === 'months' && (d.m < 1 || d.m > 11)) out.push('months 1 to 11')
  if (d.form === 'months' && d.ctx === 'late' && d.p !== 5) out.push('late: 5 %')
  if (d.form === 'capital' && !R.isInteger(Z)) out.push('capital: whole interest')
  return out
}

function interestCandidate(level: InterestLevel, rng: Rng): PctInterestData {
  switch (level.stage) {
    case 'year':
      // Savings at 0.1 % or 0.5 % (section 7: honest rates), larger rates only as "suppose".
      return rng.chance(0.4)
        ? { form: 'year', K: 1000 * rng.int(1, 10), p: rng.pick(SAVINGS_RATES), ctx: 'savings' }
        : { form: 'year', K: 100 * rng.int(5, 100), p: rat(rng.int(1, 5)), ctx: 'suppose' }
    case 'balance': {
      const savings = rng.chance(0.6)
      const p = savings ? rng.pick(SAVINGS_RATES) : rat(rng.int(2, 5))
      return {
        form: rng.chance(0.7) ? 'balance' : 'year',
        K: 400 * rng.int(1, 25),
        p,
        ctx: savings ? 'savings' : 'suppose',
      }
    }
    case 'months': {
      const late = rng.chance(0.4)
      return {
        form: 'months',
        K: 600 * rng.int(1, 16),
        p: late ? 5 : rng.pick([1, 2, 3, 4, 5]),
        m: rng.int(1, 11),
        ctx: late ? 'late' : 'suppose',
      }
    }
    case 'unknown':
      return {
        form: rng.chance(0.5) ? 'rate' : 'capital',
        K: 100 * rng.int(5, 100),
        p: rng.pick([rat(1, 2), rat(1), rat(3, 2), rat(2), rat(5, 2), rat(3), rat(4), rat(5)]),
      }
    case 'days':
      return {
        form: 'days',
        K: 3600 * rng.int(1, 5),
        p: rng.pick([1, 2, 3, 4, 5]),
        days: rng.pick([30, 45, 60, 72, 90, 120, 144, 180, 240, 270, 300]),
      }
  }
}

const INTEREST_FALLBACK: Readonly<Record<InterestStage, PctInterestData>> = {
  year: { form: 'year', K: 5000, p: rat(2), ctx: 'suppose' },
  balance: { form: 'balance', K: 2400, p: rat(1, 4), ctx: 'savings' },
  months: { form: 'months', K: 3600, p: 2, m: 5, ctx: 'suppose' },
  unknown: { form: 'capital', K: 1500, p: rat(2) },
  days: { form: 'days', K: 3600, p: 2, days: 90 },
}

function renderInterest(d: PctInterestData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'year':
    case 'balance':
      return {
        ...say(t, `pct.interest.prompt.${d.form}`, {
          ctx: d.ctx,
          K: t.money(toRappen(d.K)),
          p: pct(t, d.p),
        }),
        input: moneyInput(t),
      }
    case 'months':
      return {
        ...say(t, 'pct.interest.prompt.months', {
          ctx: d.ctx,
          K: t.money(toRappen(d.K)),
          p: pct(t, d.p),
          months: say(t, 'pct.interest.months', { m: d.m }),
        }),
        input: moneyInput(t),
      }
    case 'rate':
      return {
        ...say(t, 'pct.interest.prompt.rate', {
          K: t.money(toRappen(d.K)),
          Z: t.money(toRappen(interestOf(d))),
        }),
        input: { kind: 'number', keypad: 'decimal', after: '%' },
      }
    case 'capital':
      return {
        ...say(t, 'pct.interest.prompt.capital', {
          p: pct(t, d.p),
          Z: t.money(toRappen(interestOf(d))),
        }),
        input: moneyInput(t),
      }
    case 'days':
      return {
        ...say(t, 'pct.interest.prompt.days', {
          K: t.money(toRappen(d.K)),
          p: pct(t, d.p),
          days: d.days,
        }),
        input: moneyInput(t),
      }
  }
}

function explainInterest(d: PctInterestData, t: Toolkit): Step[] {
  const Zy = yearInterest(d.K, d.p)
  const yearSteps = () => [
    ...partSteps(t, d.K, d.p, true),
    say(t, 'pct.interest.step.year', { Z: t.money(toRappen(Zy)) }),
  ]
  switch (d.form) {
    case 'year':
      return yearSteps()
    case 'balance':
      return [
        ...yearSteps(),
        say(t, 'pct.interest.step.balance', {
          calc: eq(E.add(n(d.K), n(Zy)), n(interestAnswer(d))),
          B: t.money(toRappen(interestAnswer(d))),
        }),
      ]
    case 'months': {
      const Z = interestOf(d)
      return [
        ...yearSteps(),
        say(t, 'pct.interest.step.months', {
          months: say(t, 'pct.interest.months', { m: d.m }),
          calc: eq(E.divide(E.mul(n(Zy), E.num(d.m)), E.num(12)), n(Z)),
        }),
        say(t, 'pct.interest.step.result', { Z: t.money(toRappen(Z)) }),
      ]
    }
    case 'days': {
      const Z = interestOf(d)
      return [
        ...yearSteps(),
        say(t, 'pct.interest.step.days', {
          days: d.days,
          calc: eq(E.divide(E.mul(n(Zy), E.num(d.days)), E.num(360)), n(Z)),
        }),
        say(t, 'pct.interest.step.result', { Z: t.money(toRappen(Z)) }),
      ]
    }
    case 'rate': {
      const one = of(d.K, 1)
      return [
        say(t, 'pct.step.one', { calc: divEq(d.K, 100) }),
        say(t, 'pct.interest.step.how-many', { Z: t.money(toRappen(Zy)), calc: divEq(Zy, one) }),
        say(t, 'pct.interest.step.rate-result', { p: pct(t, d.p) }),
      ]
    }
    case 'capital':
      return [
        ...baseSteps(t, Zy, d.p, true),
        say(t, 'pct.interest.step.capital-result', { K: t.money(toRappen(d.K)) }),
      ]
  }
}

function interestBugs(d: PctInterestData): BugDef[] {
  const r = interestAnswer(d)
  const Zy = yearInterest(d.K, d.p)
  const confused = 'pct.interest.balance-confused'
  switch (d.form) {
    case 'year':
      return distinctBugs(numberValue(r), [
        { tag: confused, answer: numberValue(R.add(rat(d.K), Zy)) },
      ])
    case 'balance':
      return distinctBugs(numberValue(r), [{ tag: confused, answer: numberValue(Zy) }])
    case 'months':
      return distinctBugs(numberValue(r), [
        { tag: 'pct.interest.time-ignored', answer: numberValue(Zy) },
        { tag: 'pct.interest.months-as-years', answer: numberValue(R.mul(Zy, rat(d.m))) },
        { tag: confused, answer: numberValue(R.add(rat(d.K), r)) },
      ])
    case 'days':
      return distinctBugs(numberValue(r), [
        { tag: 'pct.interest.time-ignored', answer: numberValue(Zy) },
        { tag: confused, answer: numberValue(R.add(rat(d.K), r)) },
      ])
    case 'rate': {
      const ratio = R.div(Zy, rat(d.K))
      return distinctBugs(numberValue(r), [
        { tag: 'pct.rate.part-as-pct', answer: numberValue(Zy) },
        places(ratio) <= 4
          ? { tag: 'pct.rate.not-times-100', answer: numberValue(ratio) }
          : undefined,
      ])
    }
    case 'capital':
      return distinctBugs(numberValue(r), [
        { tag: 'pct.base.pct-of-given', answer: numberValue(of(Zy, d.p)) },
        { tag: 'pct.base.one-percent-only', answer: numberValue(R.div(Zy, d.p)) },
      ])
  }
}

function hintsInterest(d: PctInterestData, t: Toolkit): Said[] {
  const one = t.money(toRappen(of(d.K, 1)))
  switch (d.form) {
    case 'year':
      return [
        say(t, 'pct.interest.hint.year', { p: pct(t, d.p) }),
        say(t, 'pct.interest.hint.one', { K: t.money(toRappen(d.K)), v: one }),
      ]
    case 'balance':
      return [
        say(t, 'pct.interest.hint.balance'),
        say(t, 'pct.interest.hint.one', { K: t.money(toRappen(d.K)), v: one }),
      ]
    case 'months':
      return [
        say(t, 'pct.interest.hint.months', { months: say(t, 'pct.interest.months', { m: d.m }) }),
        say(t, 'pct.interest.hint.month'),
      ]
    case 'days':
      return [
        say(t, 'pct.interest.hint.days-first', { days: d.days }),
        say(t, 'pct.interest.hint.days'),
      ]
    case 'rate':
      return [
        say(t, 'pct.interest.hint.rate'),
        say(t, 'pct.interest.hint.one', { K: t.money(toRappen(d.K)), v: one }),
      ]
    case 'capital':
      return [
        say(t, 'pct.base.hint.whole', { P: t.money(toRappen(yearInterest(d.K, d.p))) }),
        say(t, 'pct.interest.hint.capital', {
          p: pct(t, d.p),
          Z: t.money(toRappen(yearInterest(d.K, d.p))),
        }),
      ]
  }
}

function feedbackInterest(tag: string, d: PctInterestData, t: Toolkit): Said | undefined {
  switch (tag) {
    case 'pct.interest.time-ignored':
      if (d.form === 'months') {
        return say(t, 'pct.interest.feedback.time-ignored', {
          time: say(t, 'pct.interest.months', { m: d.m }),
        })
      }
      if (d.form === 'days') {
        return say(t, 'pct.interest.feedback.time-ignored', {
          time: say(t, 'pct.interest.days', { d: d.days }),
        })
      }
      return undefined
    case 'pct.interest.months-as-years':
      return d.form === 'months'
        ? say(t, 'pct.interest.feedback.months-as-years', { m: d.m })
        : undefined
    case 'pct.interest.balance-confused':
      return say(t, 'pct.interest.feedback.balance-confused', {
        ask: d.form === 'balance' ? 'balance' : 'interest',
      })
    case 'pct.rate.part-as-pct':
      return d.form === 'rate'
        ? say(t, 'pct.rate.feedback.part-as-pct', {
            P: t.money(toRappen(yearInterest(d.K, d.p))),
            G: t.money(toRappen(d.K)),
          })
        : undefined
    case 'pct.rate.not-times-100': {
      if (d.form !== 'rate') return undefined
      const ratio = R.div(yearInterest(d.K, d.p), rat(d.K))
      return say(t, 'pct.rate.feedback.not-times-100', { x: ratio, p: pct(t, d.p) })
    }
    case 'pct.base.pct-of-given':
      return d.form === 'capital'
        ? say(t, 'pct.base.feedback.pct-of-given', {
            p: pct(t, d.p),
            P: t.money(toRappen(yearInterest(d.K, d.p))),
          })
        : undefined
    case 'pct.base.one-percent-only':
      return d.form === 'capital'
        ? say(t, 'pct.base.feedback.one-percent-only', {
            v: t.money(toRappen(R.div(yearInterest(d.K, d.p), d.p))),
          })
        : undefined
  }
  return undefined
}

export const pctInterestGenerator = defineGenerator({
  id: 'pct.interest.basic',
  skill: 'pct.interest',
  levels: INTEREST_LEVELS,
  candidate: interestCandidate,
  fallback: (level) => INTEREST_FALLBACK[level.stage],
  check: interestProblems,
  answer: (d) => ({ kind: 'number', value: interestAnswer(d) }),
  bugs: interestBugs,
  render: renderInterest,
  explain: explainInterest,
  hints: hintsInterest,
  feedback: feedbackInterest,
})
