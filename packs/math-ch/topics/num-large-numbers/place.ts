/**
 * Numbers to a million and to a billion (theory.md sections 1, 3, 5 and 7):
 * groups of three, the place-value table, numbers as heard ("205 Tausend
 * 30"), bundles, the million, and unit words (2.5 Mio.).
 */
import { E, rat, type AnswerSpec, type Rng } from '@openmathesis/core'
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
import {
  boxedPair,
  concat,
  digitAt,
  digitCount,
  digitsOf,
  fromGroups,
  groupsOf,
  GROUP_UNITS,
  heardSaid,
  padded,
  relationSaid,
  relOf,
  SIGN_OPTIONS,
  SIGNS,
  tableScene,
  type Rel,
} from './shared.ts'

export const PLACE6_GENERATOR = 'num.place1e6.basic'
export const PLACE9_GENERATOR = 'num.place1e9.basic'

// Shared pieces ------------------------------------------------------------------------

/** A number with `length` digits from 1 to 9 (no zeros). */
function noZeros(rng: Rng, length: number): number {
  return Number(Array.from({ length }, () => rng.int(1, 9)).join(''))
}

/** A number with `length` different digits from 1 to 9. */
function distinctDigits(rng: Rng, length: number): number {
  return Number(rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], length).join(''))
}

/** Places whose digit is not 0 and appears only once in v. */
function uniquePlaces(v: number): number[] {
  const digits = digitsOf(v)
  return digits
    .map((d, i) => ({ d, p: digits.length - 1 - i }))
    .filter(({ d }) => d > 0 && digits.filter((x) => x === d).length === 1)
    .map(({ p }) => p)
}

/** "Tausender 205, Einer 030": the groups with three digits each (the first as it is). */
function groupDigits(t: Toolkit, groups: readonly number[]): Said {
  const parts = groups.map((g, i) =>
    t.say('num.large.group-digits', {
      unit: GROUP_UNITS[groups.length - 1 - i]!,
      digits: i === 0 ? String(g) : padded(g),
    }),
  )
  return {
    text: parts.map((p) => p.text).join(', '),
    spoken: parts.map((p) => p.spoken).join(', '),
  }
}

/** The first group after the first one that needs zeros in front (1–99), if any. */
const shortGroup = (groups: readonly number[]) => groups.slice(1).find((g) => g > 0 && g < 100)

/** Is group i empty with a non-empty group on both sides? */
const isInnerEmpty = (groups: readonly number[], i: number) =>
  groups[i] === 0 && groups.slice(0, i).some(Boolean) && groups.slice(i + 1).some(Boolean)

/** Is there an empty group with a non-empty group on both sides? */
const innerEmpty = (groups: readonly number[]) => groups.some((_, i) => isInnerEmpty(groups, i))

/** Steps for writing a heard number: the groups, padding or empty groups, the number. */
function heardSteps(t: Toolkit, v: number): Step[] {
  const groups = groupsOf(v)
  const steps: Step[] = [t.say('num.large.step.groups', { list: groupDigits(t, groups) })]
  const short = shortGroup(groups)
  if (short !== undefined) steps.push(t.say('num.large.step.pad', { g: short, gp: padded(short) }))
  if (groups.slice(1).includes(0)) steps.push(t.say('num.large.step.empty'))
  steps.push({
    ...t.say('num.large.step.number', { n: v }),
    scene: tableScene(v, digitCount(v) - 1),
  })
  return steps
}

/** Hints for a heard number. */
const heardHints = (t: Toolkit, v: number): Said[] => {
  const groups = groupsOf(v)
  return [
    t.say(groups.length > 2 ? 'num.large.hint.groups-all' : 'num.large.hint.groups'),
    t.say('num.large.hint.first-group', { g: groups[0]! }),
  ]
}

/** The digit at `place` of v and its value. */
function digitSteps(t: Toolkit, v: number, place: number): Step[] {
  const d = digitAt(v, place)
  return [
    {
      ...t.say('num.large.step.digit-place', { d, place: `p${place}` }),
      scene: tableScene(v, digitCount(v) - 1),
    },
    t.say('num.large.step.digit-value', { d, place: `p${place}`, value: d * 10 ** place }),
  ]
}

const digitHints = (t: Toolkit, v: number, place: number): Said[] => [
  t.say('num.large.hint.digit'),
  t.say('num.large.step.digit-place', { d: digitAt(v, place), place: `p${place}` }),
]

/** Swaps tens and ones in every group where both are non-zero and different. */
function reversedGroups(v: number): number | undefined {
  let changed = false
  const groups = groupsOf(v).map((g) => {
    const tens = Math.floor(g / 10) % 10
    const ones = g % 10
    if (tens === 0 || ones === 0 || tens === ones) return g
    changed = true
    return g - 10 * tens - ones + 10 * ones + tens
  })
  return changed ? fromGroups(groups) : undefined
}

// num.place1e6 -------------------------------------------------------------------------

export type Place6Data =
  /** The number from a concealed place-value table, or as heard ("205 Tausend 30"). */
  | { readonly form: 'table' | 'heard'; readonly n: number }
  /** The value of the digit at `place`. */
  | { readonly form: 'digit'; readonly n: number; readonly place: number }
  /** a units of 10^place and b units of 10^(place − 1): 34 T 15 H. */
  | { readonly form: 'bundle'; readonly place: number; readonly a: number; readonly b: number }
  /** 1 Million = □ units of 10^place ('count'), or 10^(6 − place) such units = □ ('value'). */
  | { readonly form: 'million'; readonly place: number; readonly ask: 'count' | 'value' }

type Place6Stage = 'thousands' | 'groups' | 'zeros' | 'bundles'

interface Place6Level extends LevelDef {
  readonly stage: Place6Stage
}

const PLACE6_LEVELS: readonly Place6Level[] = [
  {
    b: -1.2,
    stage: 'thousands',
    names: localized(
      'Tausender: vierstellige Zahlen',
      'Les milliers : nombres à quatre chiffres',
      'Le migliaia: numeri di quattro cifre',
      'Thousands: four-digit numbers',
      'Ils millers: dumbers da quatter cifras',
    ),
  },
  {
    b: -0.4,
    stage: 'groups',
    names: localized(
      'Bis 999’999, ohne Nullen',
      'Jusqu’à 999 999, sans zéros',
      'Fino a 999’999, senza zeri',
      'Up to 999 999, no zeros',
      'Fin 999’999, senza nullas',
    ),
  },
  {
    b: 0.4,
    stage: 'zeros',
    names: localized(
      'Mit Nullen in einer Gruppe',
      'Avec des zéros dans une tranche',
      'Con zeri in un gruppo',
      'With zeros in a group',
      'Cun nullas en ina gruppa',
    ),
  },
  {
    b: 1.1,
    stage: 'bundles',
    names: localized(
      'Bündeln und die Million',
      'Regrouper et le million',
      'Raggruppare e il milione',
      'Bundles and the million',
      'Fasschar ed il milliun',
    ),
  },
]

const place6Answer = (d: Place6Data): number => {
  switch (d.form) {
    case 'table':
    case 'heard':
      return d.n
    case 'digit':
      return digitAt(d.n, d.place) * 10 ** d.place
    case 'bundle':
      return d.a * 10 ** d.place + d.b * 10 ** (d.place - 1)
    case 'million':
      return d.ask === 'count' ? 10 ** (6 - d.place) : 1_000_000
  }
}

/** A thousands group and a ones group for the stage (theory.md section 7). */
function place6Number(stage: Place6Stage, rng: Rng): number {
  if (stage === 'thousands') {
    const a = rng.int(1, 9)
    const b = rng.chance(0.4) ? rng.int(1, 99) : rng.int(100, 999)
    return a * 1000 + b
  }
  if (stage === 'groups') return noZeros(rng, rng.int(5, 6))
  // One group with an inner or leading zero: 205'030, 40'007, 300'300, 507'240.
  const a = rng.pick([rng.int(10, 99), rng.int(100, 999), 100 * rng.int(1, 9) + rng.int(1, 9)])
  const kind = rng.weighted<'short' | 'inner' | 'round'>([
    ['short', 3],
    ['inner', 2],
    ['round', 1],
  ])
  const b =
    kind === 'short'
      ? rng.chance(0.5)
        ? rng.int(1, 9)
        : rng.int(11, 99)
      : kind === 'inner'
        ? 100 * rng.int(1, 9) + rng.pick([rng.int(1, 9), 10 * rng.int(1, 9)])
        : 100 * rng.int(1, 9)
  return a * 1000 + b
}

function place6Problems(d: Place6Data, level: Place6Level): string[] {
  const problems: string[] = []
  const forms: Record<Place6Stage, readonly Place6Data['form'][]> = {
    thousands: ['table', 'heard', 'digit'],
    groups: ['table', 'heard', 'digit'],
    zeros: ['table', 'heard'],
    bundles: ['bundle', 'million'],
  }
  if (!forms[level.stage].includes(d.form)) problems.push(`form ${d.form} is not in the level`)
  if (d.form === 'bundle') {
    if (d.b < 10 || d.place < 3 || d.place > 5)
      problems.push('a bundle needs 10 or more small units')
    if (place6Answer(d) >= 1_000_000) problems.push('below a million')
    return problems
  }
  if (d.form === 'million') {
    if (d.place < 2 || d.place > 5) problems.push('units from hundreds to hundred thousands')
    return problems
  }
  const digits = digitCount(d.n)
  if (level.stage === 'thousands' && digits !== 4) problems.push('four digits')
  if (level.stage !== 'thousands' && (digits < 5 || digits > 6)) problems.push('five or six digits')
  if (level.stage === 'groups' && String(d.n).includes('0')) problems.push('no zeros')
  if (level.stage === 'zeros' && !String(d.n).includes('0')) problems.push('a zero in a group')
  if (d.n % 1000 === 0) problems.push('the ones group is not empty')
  if (d.form === 'digit' && !uniquePlaces(d.n).includes(d.place))
    problems.push('the asked digit appears once')
  return problems
}

export const place6Generator = defineGenerator({
  id: PLACE6_GENERATOR,
  skill: 'num.place1e6',
  levels: PLACE6_LEVELS,
  generate(level, rng): Place6Data {
    if (level.stage === 'bundles') {
      if (rng.chance(0.3)) {
        return { form: 'million', place: rng.int(2, 5), ask: rng.chance(0.5) ? 'count' : 'value' }
      }
      const place = rng.weighted([
        [3, 3],
        [4, 1],
        [5, 1],
      ])
      const a = place === 3 ? rng.int(2, 99) : place === 4 ? rng.int(1, 9) : rng.int(1, 8)
      const b = place === 5 ? rng.int(10, 19) : rng.int(10, 29)
      return { form: 'bundle', place, a, b }
    }
    const forms: Place6Data['form'][] =
      level.stage === 'zeros' ? ['heard', 'heard', 'table'] : ['heard', 'table', 'digit']
    const form = rng.pick(forms)
    if (form === 'digit') {
      const v = distinctDigits(rng, level.stage === 'thousands' ? 4 : rng.int(5, 6))
      return { form: 'digit', n: v, place: rng.int(0, digitCount(v) - 1) }
    }
    return { form: form === 'table' ? 'table' : 'heard', n: place6Number(level.stage, rng) }
  },
  check: place6Problems,
  answer: (d): AnswerSpec => ({ kind: 'number', value: rat(place6Answer(d)) }),
  bugs(d): BugDef[] {
    if (d.form !== 'heard') return []
    const a = Math.floor(d.n / 1000)
    const b = d.n % 1000
    const reversed = reversedGroups(d.n)
    return distinctBugs(numberValue(d.n), [
      b > 0 && b < 100
        ? { tag: 'num.place1e6.group-not-padded', answer: numberValue(concat(a, b)) }
        : undefined,
      b > 0
        ? { tag: 'num.place1e6.written-as-heard', answer: numberValue(concat(a * 1000, b)) }
        : undefined,
      reversed !== undefined
        ? { tag: 'num.place1e6.group-digits-reversed', answer: numberValue(reversed) }
        : undefined,
    ])
  },
  render(d, t): Prompt {
    const input = { kind: 'number' as const }
    switch (d.form) {
      case 'table':
        return {
          ...t.say('num.large.prompt.table'),
          scenes: [tableScene(d.n, d.n >= 10_000 ? 5 : 3, true)],
          input,
        }
      case 'heard':
        return { ...t.say('num.large.prompt.heard', { heard: heardSaid(t, groupsOf(d.n)) }), input }
      case 'digit':
        return {
          ...t.say('num.large.prompt.digit', { d: digitAt(d.n, d.place), n: d.n }),
          input,
        }
      case 'bundle':
        return {
          ...t.say('num.place1e6.prompt.bundle', {
            a: d.a,
            high: `p${d.place}`,
            b: d.b,
            low: `p${d.place - 1}`,
          }),
          input,
        }
      case 'million':
        return {
          ...t.say(
            d.ask === 'count'
              ? 'num.place1e6.prompt.million-count'
              : 'num.place1e6.prompt.million-value',
            { k: 10 ** (6 - d.place), place: `p${d.place}` },
          ),
          input,
        }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'heard':
        return heardSteps(t, d.n)
      case 'table': {
        const groups = groupsOf(d.n)
        return [
          {
            ...t.say('num.large.step.read-table', { list: groupDigits(t, groups) }),
            scene: tableScene(d.n, d.n >= 10_000 ? 5 : 3),
          },
          t.say('num.large.step.number', { n: d.n }),
        ]
      }
      case 'digit':
        return digitSteps(t, d.n, d.place)
      case 'bundle': {
        const high = d.a * 10 ** d.place
        const low = d.b * 10 ** (d.place - 1)
        return [
          t.say('num.place1e6.step.bundle-part', { k: d.a, place: `p${d.place}`, v: high }),
          t.say('num.place1e6.step.bundle-part', { k: d.b, place: `p${d.place - 1}`, v: low }),
          t.say('num.place1e6.step.bundle-sum', {
            eq: E.eq(E.add(E.num(high), E.num(low)), E.num(high + low)),
          }),
        ]
      }
      case 'million': {
        const u = 10 ** d.place
        const k = 10 ** (6 - d.place)
        return [
          t.say('num.place1e6.step.million', { m: 1_000_000, one: 1, place: `p${d.place}`, u }),
          t.say(
            d.ask === 'count'
              ? 'num.place1e6.step.million-count'
              : 'num.place1e6.step.million-value',
            {
              eq:
                d.ask === 'count'
                  ? E.eq(E.divide(E.num(1_000_000), E.num(u)), E.num(k))
                  : E.eq(E.mul(E.num(k), E.num(u)), E.num(1_000_000)),
              k,
              place: `p${d.place}`,
            },
          ),
        ]
      }
    }
  },
  hints(d, t): Said[] {
    switch (d.form) {
      case 'heard':
        return heardHints(t, d.n)
      case 'table':
        return [
          t.say('num.large.hint.table'),
          t.say('num.large.hint.first-group', { g: Math.floor(d.n / 1000) }),
        ]
      case 'digit':
        return digitHints(t, d.n, d.place)
      case 'bundle':
        return [
          t.say('num.place1e6.hint.bundle'),
          t.say('num.place1e6.step.bundle-part', {
            k: d.b,
            place: `p${d.place - 1}`,
            v: d.b * 10 ** (d.place - 1),
          }),
        ]
      case 'million':
        return d.ask === 'count'
          ? [
              t.say('num.place1e6.hint.million', { m: 1_000_000 }),
              t.say('num.place1e6.hint.million-zeros', { u: 10 ** d.place }),
            ]
          : [
              t.say('num.place1e6.hint.times', {
                expr: E.mul(E.num(10 ** (6 - d.place)), E.num(10 ** d.place)),
              }),
            ]
    }
  },
  feedback(tag, d, t) {
    if (d.form !== 'heard') return undefined
    const b = d.n % 1000
    switch (tag) {
      case 'num.place1e6.group-not-padded':
        return t.say('num.large.feedback.not-padded', { g: b, gp: padded(b) })
      case 'num.place1e6.written-as-heard':
        return t.say('num.place1e6.feedback.as-heard', { b })
      case 'num.place1e6.group-digits-reversed':
        return t.say('num.place1e6.feedback.reversed')
      default:
        return undefined
    }
  },
})

// num.place1e9 -------------------------------------------------------------------------

export type BigUnit = 'one' | 'mio' | 'mrd'
const UNIT_VALUE: Readonly<Record<BigUnit, number>> = { one: 1, mio: 1e6, mrd: 1e9 }

/** An amount: `cents` hundredths of the unit (2.5 Mio. = 250 hundredths of a million). */
export interface Amount {
  readonly cents: number
  readonly unit: BigUnit
}

const amountValue = (a: Amount): number => (a.cents * UNIT_VALUE[a.unit]) / 100
const mantissa = (a: Amount) => rat(a.cents, 100)
const isWhole = (a: Amount) => a.cents % 100 === 0

/** "2.5 Mio.", "750 Mio.", "250'000"; read "2 Komma 5 Millionen". */
const amountSaid = (t: Toolkit, a: Amount): Said =>
  a.unit === 'one'
    ? { text: t.math(E.num(amountValue(a))), spoken: t.speak(amountValue(a)) }
    : t.say('num.large.amount', { k: mantissa(a), unit: a.unit })

/** The amount with the decimal point left out: 2.5 Mio. → 25 Mio. (theory.md section 6). */
function pointIgnored(a: Amount): Amount | undefined {
  if (isWhole(a) || a.unit === 'one') return undefined
  const digits = String(a.cents / 100).replace('.', '')
  return { cents: Number(digits) * 100, unit: a.unit }
}

/** Milliarden read as Millionen, or Millionen as Milliarden (theory.md section 6). */
const unitsSwapped = (a: Amount): Amount =>
  a.unit === 'one' ? a : { cents: a.cents, unit: a.unit === 'mio' ? 'mrd' : 'mio' }

/** Both sides read with the same word: Milliarden as Millionen, else Millionen as Milliarden. */
function wordsConfused(l: Amount, r: Amount): [Amount, Amount] {
  const from: BigUnit = l.unit === 'mrd' || r.unit === 'mrd' ? 'mrd' : 'mio'
  const swap = (a: Amount) => (a.unit === from ? unitsSwapped(a) : a)
  return [swap(l), swap(r)]
}

export type Place9Data =
  /** A number as heard, "3 Milliarden 250 Tausend". */
  | { readonly form: 'heard'; readonly n: number }
  /** The value of the digit at `place`. */
  | { readonly form: 'digit'; readonly n: number; readonly place: number }
  /** An amount with a unit word written with all its digits: 2.5 Mio. = □. */
  | { readonly form: 'unit'; readonly amount: Amount }
  /** A number written with a unit word: 4'500'000 = □ Mio. */
  | { readonly form: 'tounit'; readonly n: number; readonly unit: 'mio' | 'mrd' }
  /** < > = between two amounts. */
  | { readonly form: 'compare'; readonly left: Amount; readonly right: Amount }

type Place9Stage = 'read' | 'empty' | 'unit' | 'compare'

interface Place9Level extends LevelDef {
  readonly stage: Place9Stage
}

const PLACE9_LEVELS: readonly Place9Level[] = [
  {
    b: -1,
    stage: 'read',
    names: localized(
      'Millionen und Milliarden lesen',
      'Lire les millions et les milliards',
      'Leggere milioni e miliardi',
      'Reading millions and billions',
      'Leger milliuns e milliardas',
    ),
  },
  {
    b: -0.2,
    stage: 'empty',
    names: localized(
      'Leere Gruppen',
      'Tranches vides',
      'Gruppi vuoti',
      'Empty groups',
      'Gruppas vidas',
    ),
  },
  {
    b: 0.6,
    stage: 'unit',
    names: localized(
      'Mio. und Mrd. mit Dezimalzahlen',
      'Millions et milliards avec des nombres à virgule',
      'Milioni e miliardi con numeri decimali',
      'Millions and billions with decimals',
      'Milliuns e milliardas cun dumbers decimals',
    ),
  },
  {
    b: 1.2,
    stage: 'compare',
    names: localized(
      'Grössen vergleichen',
      'Comparer des grandeurs',
      'Confrontare grandezze',
      'Comparing sizes',
      'Cumparegliar grondezzas',
    ),
  },
]

/** Groups of a number for the 'read' stage: 7–10 digits, every group after the first from 100. */
function readGroups(rng: Rng): number[] {
  const count = rng.int(3, 4)
  const first = count === 4 ? rng.int(1, 9) : rng.int(1, 999)
  return [first, ...Array.from({ length: count - 1 }, () => rng.int(100, 999))]
}

/** Groups with an empty group between full ones, or a short group that needs zeros in front. */
function emptyGroups(rng: Rng): number[] {
  const g = () => rng.int(100, 999)
  const short = () => rng.pick([rng.int(1, 9), rng.int(10, 99)])
  const mrd = rng.int(1, 9)
  switch (rng.int(0, 4)) {
    case 0: // 3'000'250'000
      return [mrd, 0, g(), 0]
    case 1: // 2'005'000'000
      return [mrd, short(), 0, 0]
    case 2: // 45'000'200
      return [rng.int(1, 99), 0, g()]
    case 3: // 7'040'500
      return [rng.int(1, 99), short(), g()]
    default: // 4'000'000'035
      return [mrd, 0, 0, short()]
  }
}

function place9Problems(d: Place9Data, level: Place9Level): string[] {
  const problems: string[] = []
  const forms: Record<Place9Stage, readonly Place9Data['form'][]> = {
    read: ['heard', 'digit'],
    empty: ['heard'],
    unit: ['unit', 'tounit'],
    compare: ['compare'],
  }
  if (!forms[level.stage].includes(d.form)) problems.push(`form ${d.form} is not in the level`)
  if (d.form === 'heard' || d.form === 'digit') {
    const digits = digitCount(d.n)
    if (digits < 7 || digits > 10) problems.push('7 to 10 digits')
    const groups = groupsOf(d.n)
    if (level.stage === 'read' && groups.slice(1).some((x) => x < 100))
      problems.push('no empty or short groups')
    if (level.stage === 'empty' && !innerEmpty(groups) && shortGroup(groups) === undefined)
      problems.push('an empty or short group')
    if (d.form === 'digit' && !uniquePlaces(d.n).includes(d.place))
      problems.push('the asked digit appears once')
  }
  if (d.form === 'unit' && (d.amount.unit === 'one' || d.amount.cents % 5 !== 0))
    problems.push('a unit word with at most two decimals')
  if (d.form === 'compare' && d.left.unit === 'one' && d.right.unit === 'one')
    problems.push('a unit word on one side')
  return problems
}

/** Two amounts for comparing (theory.md section 7, level 4). */
function comparePair(rng: Rng): [Amount, Amount] {
  if (rng.chance(0.5)) {
    // Milliarden against Millionen: 0.75 Mrd. and 750 Mio., 1.2 Mrd. and 980 Mio.
    const x = rng.pick([rng.int(5, 19) * 10, rng.int(10, 25) * 10, rng.int(2, 9) * 25])
    const mio = 10 * x + rng.pick([0, 0, -150, -50, 50, 150, 200])
    return [
      { cents: x, unit: 'mrd' },
      { cents: Math.max(100, mio) * 100, unit: 'mio' },
    ]
  }
  // Millionen with a decimal against a number with all its digits: 2.5 Mio. and 3'000'000.
  const k = rng.int(11, 99)
  const cents = k % 10 === 0 ? k * 10 + 50 : k * 10
  const value = cents * 10_000
  const other = rng.pick([
    value,
    value + rng.pick([-1, 1]) * rng.int(1, 4) * 100_000,
    Math.round(value / 10),
    (Math.floor(cents / 100) + 1) * 1_000_000,
  ])
  return [
    { cents, unit: 'mio' },
    { cents: other * 100, unit: 'one' },
  ]
}

const compareRel = (l: Amount, r: Amount): Rel => relOf(amountValue(l), amountValue(r))

export const place9Generator = defineGenerator({
  id: PLACE9_GENERATOR,
  skill: 'num.place1e9',
  levels: PLACE9_LEVELS,
  generate(level, rng): Place9Data {
    switch (level.stage) {
      case 'read': {
        if (rng.chance(0.35)) {
          for (let i = 0; i < 50; i++) {
            const v = fromGroups(readGroups(rng))
            const places = uniquePlaces(v).filter((p) => p >= 3)
            if (places.length > 0) return { form: 'digit', n: v, place: rng.pick(places) }
          }
        }
        return { form: 'heard', n: fromGroups(readGroups(rng)) }
      }
      case 'empty':
        return { form: 'heard', n: fromGroups(emptyGroups(rng)) }
      case 'unit': {
        const unit = rng.chance(0.6) ? 'mio' : 'mrd'
        const tenths = rng.int(11, 98)
        const cents = rng.weighted([
          [rng.int(1, 9) * 100, 1], // 3 Mrd.
          [(tenths % 10 === 0 ? tenths + 1 : tenths) * 10, 3], // 2.5 Mio.
          [rng.pick([20, 25, 40, 50, 60, 75, 80]), 1], // 0.75 Mrd.
          [25 * (2 * rng.int(2, 19) + 1), 1], // 1.25 Mio., 9.75 Mio.
        ])
        if (cents % 100 !== 0 && rng.chance(0.3)) {
          return { form: 'tounit', n: (cents * UNIT_VALUE[unit]) / 100, unit }
        }
        return { form: 'unit', amount: { cents, unit } }
      }
      case 'compare': {
        const [a, b] = comparePair(rng)
        return rng.chance(0.5)
          ? { form: 'compare', left: a, right: b }
          : { form: 'compare', left: b, right: a }
      }
    }
  },
  check: place9Problems,
  answer(d): AnswerSpec {
    switch (d.form) {
      case 'heard':
        return { kind: 'number', value: rat(d.n) }
      case 'digit':
        return { kind: 'number', value: rat(digitAt(d.n, d.place) * 10 ** d.place) }
      case 'unit':
        return { kind: 'number', value: rat(amountValue(d.amount)) }
      case 'tounit':
        return { kind: 'number', value: rat(d.n, UNIT_VALUE[d.unit]) }
      case 'compare':
        return { kind: 'choice', count: 3, correct: SIGNS.indexOf(compareRel(d.left, d.right)) }
    }
  },
  bugs(d): BugDef[] {
    switch (d.form) {
      case 'heard': {
        const groups = groupsOf(d.n)
        const unpadded = groups.map((g, i) => (i === 0 ? String(g) : g === 0 ? '000' : String(g)))
        const dropped = groups.filter((g, i) => !isInnerEmpty(groups, i))
        return distinctBugs(numberValue(d.n), [
          shortGroup(groups) !== undefined
            ? { tag: 'num.place1e6.group-not-padded', answer: numberValue(concat(...unpadded)) }
            : undefined,
          innerEmpty(groups)
            ? { tag: 'num.place1e9.empty-group-dropped', answer: numberValue(fromGroups(dropped)) }
            : undefined,
        ])
      }
      case 'digit':
        return []
      case 'unit': {
        const ignored = pointIgnored(d.amount)
        return distinctBugs(numberValue(amountValue(d.amount)), [
          {
            tag: 'num.place1e9.million-milliarde-confused',
            answer: numberValue(amountValue(unitsSwapped(d.amount))),
          },
          ignored
            ? {
                tag: 'num.place1e9.decimal-point-ignored',
                answer: numberValue(amountValue(ignored)),
              }
            : undefined,
        ])
      }
      case 'tounit':
        return distinctBugs(numberValue(rat(d.n, UNIT_VALUE[d.unit])), [
          {
            tag: 'num.place1e9.million-milliarde-confused',
            answer: numberValue(rat(d.n, UNIT_VALUE[d.unit === 'mio' ? 'mrd' : 'mio'])),
          },
        ])
      case 'compare': {
        const correct = compareRel(d.left, d.right)
        const out: BugDef[] = []
        const add = (tag: string, rel: Rel) => {
          const index = SIGNS.indexOf(rel)
          const taken = out.some((b) => b.answer.kind === 'choice' && b.answer.index === index)
          if (rel !== correct && !taken) out.push({ tag, answer: { kind: 'choice', index } })
        }
        add(
          'num.place1e9.million-milliarde-confused',
          compareRel(...wordsConfused(d.left, d.right)),
        )
        const li = pointIgnored(d.left) ?? d.left
        const ri = pointIgnored(d.right) ?? d.right
        add('num.place1e9.decimal-point-ignored', compareRel(li, ri))
        if (correct !== 'eq') add('num.compare20.sign-reversed', correct === 'lt' ? 'gt' : 'lt')
        return out
      }
    }
  },
  render(d, t): Prompt {
    const input = { kind: 'number' as const }
    switch (d.form) {
      case 'heard':
        return { ...t.say('num.large.prompt.heard', { heard: heardSaid(t, groupsOf(d.n)) }), input }
      case 'digit':
        return { ...t.say('num.large.prompt.digit', { d: digitAt(d.n, d.place), n: d.n }), input }
      case 'unit':
        return {
          ...t.say('num.place1e9.prompt.unit', { amount: amountSaid(t, d.amount) }),
          input,
        }
      case 'tounit':
        return {
          ...t.say('num.place1e9.prompt.tounit', { n: d.n, unit: d.unit }),
          input: {
            kind: 'number',
            keypad: 'decimal',
            after: t.msg('num.large.unit-short', { unit: d.unit }),
          },
        }
      case 'compare':
        return {
          ...t.say('num.place1e9.prompt.compare', {
            pair: boxedPair(t, amountSaid(t, d.left), amountSaid(t, d.right)),
          }),
          input: { kind: 'choice', options: [...SIGN_OPTIONS] },
        }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'heard':
        return heardSteps(t, d.n)
      case 'digit':
        return digitSteps(t, d.n, d.place)
      case 'unit': {
        const u = UNIT_VALUE[d.amount.unit]
        return [
          t.say('num.place1e9.step.unit', { unit: d.amount.unit, u }),
          t.say('num.place1e9.step.times', {
            amount: amountSaid(t, d.amount),
            eq: E.eq(E.mul(E.num(mantissa(d.amount)), E.num(u)), E.num(amountValue(d.amount))),
          }),
        ]
      }
      case 'tounit': {
        const u = UNIT_VALUE[d.unit]
        const k = rat(d.n, u)
        return [
          t.say('num.place1e9.step.unit', { unit: d.unit, u }),
          t.say('num.place1e9.step.divide', {
            eq: E.eq(E.divide(E.num(d.n), E.num(u)), E.num(k)),
            n: d.n,
            amount: t.say('num.large.amount', { k, unit: d.unit }),
          }),
        ]
      }
      case 'compare': {
        const rel = compareRel(d.left, d.right)
        const sides = [d.left, d.right].filter((a) => a.unit !== 'one')
        return [
          ...sides.map((a) =>
            t.say('num.place1e9.step.write-out', {
              amount: amountSaid(t, a),
              v: amountValue(a),
            }),
          ),
          t.say('num.large.step.sign', {
            rel: relationSaid(t, amountSaid(t, d.left), amountSaid(t, d.right), rel),
          }),
        ]
      }
    }
  },
  hints(d, t): Said[] {
    switch (d.form) {
      case 'heard':
        return heardHints(t, d.n)
      case 'digit':
        return digitHints(t, d.n, d.place)
      case 'unit':
        return [
          t.say('num.place1e9.hint.zeros'),
          t.say('num.place1e9.hint.times', {
            amount: amountSaid(t, d.amount),
            expr: E.mul(E.num(mantissa(d.amount)), E.num(UNIT_VALUE[d.amount.unit])),
          }),
        ]
      case 'tounit':
        return [
          t.say('num.place1e9.hint.zeros'),
          t.say('num.place1e9.hint.divide', {
            expr: E.divide(E.num(d.n), E.num(UNIT_VALUE[d.unit])),
          }),
        ]
      case 'compare':
        return [t.say('num.place1e9.hint.write-out'), t.say('num.place1e9.hint.zeros')]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.place1e6.group-not-padded': {
        if (d.form !== 'heard') return undefined
        const g = shortGroup(groupsOf(d.n))!
        return t.say('num.large.feedback.not-padded', { g, gp: padded(g) })
      }
      case 'num.place1e9.empty-group-dropped':
        return d.form === 'heard' ? t.say('num.place1e9.feedback.empty-dropped') : undefined
      case 'num.place1e9.million-milliarde-confused':
        return t.say('num.place1e9.feedback.million-milliarde', { mio: 1e6, mrd: 1e9 })
      case 'num.place1e9.decimal-point-ignored': {
        const a =
          d.form === 'unit'
            ? d.amount
            : d.form === 'compare'
              ? [d.left, d.right].find((x) => pointIgnored(x))
              : undefined
        if (!a) return undefined
        const whole = Math.floor(a.cents / 100)
        return t.say('num.place1e9.feedback.point', {
          amount: amountSaid(t, a),
          wrong: amountSaid(t, pointIgnored(a)!),
          one: t.say('num.large.amount', { k: 1, unit: a.unit }),
          whole: t.say('num.large.amount', { k: whole, unit: a.unit }),
          size: whole === 0 ? 'small' : 'big',
        })
      }
      case 'num.compare20.sign-reversed':
        return t.say('num.large.feedback.sign-reversed')
      default:
        return undefined
    }
  },
})
