/**
 * Generators of qty.area-volume-units (theory.md section 3, planned item families).
 *
 * - qty.area.units: neighbouring units and the 10 × 10 grid; two steps; mixed amounts
 *   (3 m² 5 dm²) into one unit; decimals and "which is larger?"; km² and mm².
 * - qty.volume.units: neighbouring units; litres with dm³, cm³ and ml; a tank in m³
 *   and litres; decimals; two steps, km³ and mm³.
 * - qty.area.ha: a and ha with m² (and the grid of 10 m squares), the fitting unit;
 *   ha with m²; km² with ha; a field from its sides in ha.
 *
 * Every answer is one number with its unit after the box: there is no answer with two
 * units in one box, so mixed amounts appear only in the question (theory.md section 3).
 */
import { E, R, rat, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type FigureScene,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  convert,
  convertSteps,
  factorOf,
  gridScene,
  isDown,
  lengthFactor,
  mixedSay,
  placesOf,
  pow10,
  qtySay,
  reasonSteps,
  scale,
  T,
  tableStep,
  type AreaUnit,
  type Unit,
  unitSay,
  unitTable,
  unitText,
  type VolumeUnit,
} from './units.ts'

type Pair<U extends Unit = Unit> = readonly [U, U]

/** A number with p decimal places (p ≥ 1), the last one not 0, whole part up to `maxWhole`. */
function decimal(rng: Rng, maxWhole: number, p: number, minWhole = 0): Rational {
  const whole = rng.int(minWhole, maxWhole)
  const tail = rng.int(1, pow10(p) - 1)
  const fixed = tail % 10 === 0 ? tail + 1 : tail
  return rat(whole * pow10(p) + fixed, pow10(p))
}

/** v in `from` such that the answer in `to` is `answer`. */
const fromAnswer = (answer: Rational, from: Unit, to: Unit): Rational => convert(answer, to, from)

/** A pair in one of its two directions. */
function oriented<U extends Unit>(rng: Rng, pairs: readonly Pair<U>[]): { from: U; to: U } {
  const [big, small] = rng.pick(pairs)
  return rng.chance(0.5) ? { from: big, to: small } : { from: small, to: big }
}

/** Is the (unordered) pair in the list? */
const hasPair = (pairs: readonly Pair[], a: Unit, b: Unit): boolean =>
  pairs.some(([x, y]) => (x === a && y === b) || (x === b && y === a))

/** Prompt of a conversion: "How many cm² are in 4 dm²?" with the unit after the box. */
function convertPrompt(t: Toolkit, key: string, q: Said, to: Unit) {
  return {
    ...t.say(key, { q, to: unitSay(t, to) }),
    input: { kind: 'number' as const, unit: { text: unitText(t, to) } },
  }
}

/** Steps of a plain conversion: why the factor, the unit table for decimals, the calculation. */
function plainSteps(t: Toolkit, v: Rational, from: Unit, to: Unit): Step[] {
  const decimals = placesOf(v) > 0 || placesOf(convert(v, from, to)) > 0
  const table = decimals ? tableStep(t, v, from, to) : undefined
  return [...reasonSteps(t, from, to), ...(table ? [table] : []), ...convertSteps(t, v, from, to)]
}

function directionHint(t: Toolkit, from: Unit, to: Unit): Said {
  const down = isDown(from, to)
  const F = factorOf(from, to)
  return t.say(`${T}.hint.${down ? 'down' : 'up'}`, {
    big: unitSay(t, down ? from : to, 1),
    F,
    small: unitSay(t, down ? to : from, F),
  })
}

// Areas ---------------------------------------------------------------------------------

export interface AreaConvert {
  readonly form: 'convert'
  readonly v: Rational
  readonly from: AreaUnit
  readonly to: AreaUnit
}

/** n squares of 1 `big` on squared paper of `small` squares. */
export interface AreaGrid {
  readonly form: 'grid'
  readonly n: number
  readonly big: AreaUnit
  readonly small: AreaUnit
}

/** a big b small into one unit. */
export interface AreaMixed {
  readonly form: 'mixed'
  readonly a: number
  readonly b: number
  readonly big: AreaUnit
  readonly small: AreaUnit
  readonly to: 'big' | 'small'
}

/** Which is larger: v big or w small? `first` is the option shown first (0: v big). */
export interface AreaCompare {
  readonly form: 'compare'
  readonly v: Rational
  readonly big: AreaUnit
  readonly w: number
  readonly small: AreaUnit
  readonly first: 0 | 1
}

export type AreaData = AreaConvert | AreaGrid | AreaMixed | AreaCompare

interface AreaLevel extends LevelDef {
  readonly stage: 0 | 1 | 2 | 3 | 4
}

const NEIGHBOURS: readonly Pair<AreaUnit>[] = [
  ['m2', 'dm2'],
  ['dm2', 'cm2'],
]
const AREA_PAIRS: Readonly<Record<AreaLevel['stage'], readonly Pair<AreaUnit>[]>> = {
  0: NEIGHBOURS,
  1: [...NEIGHBOURS, ['m2', 'cm2']],
  2: NEIGHBOURS,
  3: [...NEIGHBOURS, ['m2', 'cm2']],
  4: [
    ['km2', 'm2'],
    ['cm2', 'mm2'],
    ['dm2', 'mm2'],
    ['m2', 'mm2'],
  ],
}

const AREA_LEVELS: readonly AreaLevel[] = [
  {
    b: -1.2,
    stage: 0,
    names: localized(
      'Nachbareinheiten, ganze Zahlen',
      'Unités voisines, nombres entiers',
      'Unità vicine, numeri interi',
      'Neighbouring units, whole numbers',
      'Unitads vischinas, dumbers entirs',
    ),
  },
  {
    b: -0.5,
    stage: 1,
    names: localized(
      'Zwei Schritte: m² und cm²',
      'Deux pas : m² et cm²',
      'Due passi: m² e cm²',
      'Two steps: m² and cm²',
      'Dus pass: m² e cm²',
    ),
  },
  {
    b: 0.2,
    stage: 2,
    names: localized(
      'Gemischte Angaben: 3 m² 5 dm²',
      'Grandeurs composées : 3 m² 5 dm²',
      'Grandezze composte: 3 m² 5 dm²',
      'Mixed amounts: 3 m² 5 dm²',
      'Indicaziuns maschadas: 3 m² 5 dm²',
    ),
  },
  {
    b: 0.8,
    stage: 3,
    names: localized(
      'Dezimalzahlen und vergleichen',
      'Nombres décimaux et comparer',
      'Numeri decimali e confrontare',
      'Decimals and comparing',
      'Dumbers decimals e cumparegliar',
    ),
  },
  {
    b: 1.3,
    stage: 4,
    names: localized(
      'Mit km² und mm²',
      'Avec km² et mm²',
      'Con km² e mm²',
      'With km² and mm²',
      'Cun km² e mm²',
    ),
  },
]

function areaConvert(rng: Rng, stage: AreaLevel['stage']): AreaConvert {
  const pairs = AREA_PAIRS[stage]
  switch (stage) {
    case 0:
    case 1: {
      const two = stage === 1 && rng.chance(0.6)
      const { from, to } = two ? oriented(rng, [['m2', 'cm2'] as const]) : oriented(rng, NEIGHBOURS)
      const n = two ? rng.int(1, 30) : stage === 0 ? rng.int(1, 50) : rng.int(11, 300)
      const down = isDown(from, to)
      return { form: 'convert', from, to, v: down ? rat(n) : fromAnswer(rat(n), from, to) }
    }
    case 3: {
      const { from, to } = oriented(rng, pairs)
      const p = rng.int(1, 2)
      const d = rng.chance(0.25) ? decimal(rng, 0, p) : decimal(rng, 19, p, 1)
      return { form: 'convert', from, to, v: isDown(from, to) ? d : fromAnswer(d, from, to) }
    }
    default: {
      const { from, to } = oriented(rng, pairs)
      const n = rng.chance(0.6) ? rat(rng.int(1, 20)) : decimal(rng, 9, 1)
      return { form: 'convert', from, to, v: isDown(from, to) ? n : fromAnswer(n, from, to) }
    }
  }
}

function areaCompare(rng: Rng): AreaCompare {
  const [big, small] = rng.pick(NEIGHBOURS)
  let m = rng.int(11, 99)
  if (m % 10 === 0) m += 1
  const v = rat(m, 10)
  const exact = m * 10
  const roll = rng.next()
  // Between the length-factor value and the true value: the length factor picks the wrong one.
  const w =
    roll < 0.5 ? rng.int(m + 1, exact - 1) : roll < 0.85 ? exact + 10 * rng.int(1, 20) : exact
  return { form: 'compare', v, big, w, small, first: rng.chance(0.5) ? 0 : 1 }
}

/** Index of the correct option: the larger amount, or 2 for "the same". */
function compareCorrect(d: AreaCompare): number {
  const c = R.compare(convert(d.v, d.big, d.small), rat(d.w))
  if (c === 0) return 2
  const bigIndex = d.first === 0 ? 0 : 1
  return c > 0 ? bigIndex : 1 - bigIndex
}

/** The choice of someone who converts with the length factor 10. */
function compareLengthFactor(d: AreaCompare): number {
  const c = R.compare(R.mul(d.v, rat(10)), rat(d.w))
  if (c === 0) return 2
  const bigIndex = d.first === 0 ? 0 : 1
  return c > 0 ? bigIndex : 1 - bigIndex
}

const mixedTotal = (d: AreaMixed): number => d.a * factorOf(d.big, d.small) + d.b
const mixedAnswer = (d: AreaMixed): Rational =>
  d.to === 'small' ? rat(mixedTotal(d)) : convert(rat(mixedTotal(d)), d.small, d.big)

function areaAnswer(d: AreaData): Rational {
  switch (d.form) {
    case 'convert':
      return convert(d.v, d.from, d.to)
    case 'grid':
      return rat(d.n * factorOf(d.big, d.small))
    case 'mixed':
      return mixedAnswer(d)
    case 'compare':
      return rat(compareCorrect(d))
  }
}

/** Bugs of a conversion v from → to (theory.md section 6, area rules). */
function areaConvertBugs(v: Rational, from: Unit, to: Unit, prefix: string) {
  const F = factorOf(from, to)
  const down = isDown(from, to)
  const p = placesOf(v)
  const zeros = Math.log10(F)
  const whole = R.floor(v)
  const digits = R.toNumber(R.mul(R.sub(v, rat(whole)), rat(pow10(p))))
  return [
    { tag: `${prefix}.length-factor`, answer: numberValue(scale(v, lengthFactor(from, to), down)) },
    { tag: `${prefix}.wrong-direction`, answer: numberValue(scale(v, F, !down)) },
    down && p > 0 && p < zeros
      ? { tag: `${prefix}.digits-as-unit`, answer: numberValue(whole * F + digits) }
      : undefined,
  ]
}

function mixedSteps(t: Toolkit, d: AreaMixed): Step[] {
  const F = factorOf(d.big, d.small)
  const total = mixedTotal(d)
  const shown = mixedSay(t, d.a, d.big, d.b, d.small)
  const scene = unitTable(t, d.big, d.small, total)
  const steps: Step[] = [...reasonSteps(t, d.big, d.small)]
  if (d.to === 'small') {
    steps.push({
      ...t.say(`${T}.step.mixed-big`, {
        q: qtySay(t, d.a, d.big),
        to: unitSay(t, d.small),
        eq: E.eq(E.mul(E.num(d.a), E.num(F)), E.num(d.a * F)),
      }),
      ...(scene ? { scene } : {}),
    })
    steps.push(
      t.say(`${T}.step.mixed-add`, {
        q: qtySay(t, d.b, d.small),
        eq: E.eq(E.add(E.num(d.a * F), E.num(d.b)), E.num(total)),
      }),
    )
  } else {
    const part = rat(d.b, F)
    steps.push({
      ...t.say(`${T}.step.mixed-small`, {
        q: qtySay(t, d.b, d.small),
        r: qtySay(t, part, d.big),
        eq: E.eq(E.divide(E.num(d.b), E.num(F)), E.num(part)),
      }),
      ...(scene ? { scene } : {}),
    })
    steps.push(
      t.say(`${T}.step.mixed-add`, {
        q: qtySay(t, d.a, d.big),
        eq: E.eq(E.add(E.num(d.a), E.num(part)), E.num(mixedAnswer(d))),
      }),
    )
  }
  const to = d.to === 'small' ? d.small : d.big
  steps.push(t.say(`${T}.result`, { q: shown, r: qtySay(t, mixedAnswer(d), to) }))
  return steps
}

function compareOptions(t: Toolkit, d: AreaCompare): string[] {
  const x = qtySay(t, d.v, d.big).text
  const y = qtySay(t, d.w, d.small).text
  return [...(d.first === 0 ? [x, y] : [y, x]), t.msg(`${T}.option.same`)]
}

export const qtyAreaUnitsGenerator = defineGenerator<AreaData, AreaLevel>({
  id: 'qty.area.units.basic',
  skill: 'qty.area.units',
  levels: AREA_LEVELS,
  generate(level, rng): AreaData {
    switch (level.stage) {
      case 0: {
        if (rng.chance(0.2)) {
          const [big, small] = rng.pick(NEIGHBOURS)
          return { form: 'grid', n: rng.int(1, 3), big, small }
        }
        return areaConvert(rng, 0)
      }
      case 2: {
        const [big, small] = rng.pick(NEIGHBOURS)
        const b = rng.chance(0.4) ? rng.int(1, 9) : rng.int(11, 99)
        return {
          form: 'mixed',
          a: rng.int(1, 20),
          b: b % 10 === 0 ? b + 1 : b,
          big,
          small,
          to: rng.chance(0.7) ? 'small' : 'big',
        }
      }
      case 3:
        return rng.chance(0.25) ? areaCompare(rng) : areaConvert(rng, 3)
      default:
        return areaConvert(rng, level.stage)
    }
  },
  check(d, level) {
    const problems: string[] = []
    const answer = areaAnswer(d)
    switch (d.form) {
      case 'grid':
        if (level.stage !== 0) problems.push('the grid only on the first level')
        if (d.n < 1 || d.n > 3) problems.push('one to three squares')
        if (!hasPair(NEIGHBOURS, d.big, d.small)) problems.push('neighbouring units only')
        break
      case 'mixed':
        if (level.stage !== 2) problems.push('mixed amounts only on the third level')
        if (d.b < 1 || d.b > 99 || d.b % 10 === 0) problems.push('second part 1 to 99, not a ten')
        if (!hasPair(NEIGHBOURS, d.big, d.small)) problems.push('neighbouring units only')
        break
      case 'compare':
        if (level.stage !== 3) problems.push('comparing only on the fourth level')
        if (!hasPair(NEIGHBOURS, d.big, d.small)) problems.push('neighbouring units only')
        break
      case 'convert':
        if (!hasPair(AREA_PAIRS[level.stage], d.from, d.to))
          problems.push('unit pair not in the level')
        if (level.stage <= 1 && !(R.isInteger(d.v) && R.isInteger(answer)))
          problems.push('whole numbers only')
        if (level.stage === 3 && placesOf(d.v) === 0 && placesOf(answer) === 0)
          problems.push('a decimal is expected')
        if (placesOf(d.v) > 6 || placesOf(answer) > 6) problems.push('too many places')
        break
    }
    if (d.form !== 'compare' && R.sign(answer) <= 0) problems.push('the answer must be positive')
    return problems
  },
  answer(d) {
    if (d.form === 'compare') return { kind: 'choice', count: 3, correct: compareCorrect(d) }
    return { kind: 'number', value: areaAnswer(d) }
  },
  bugs(d) {
    const P = 'qty.area.units'
    switch (d.form) {
      case 'convert':
        return distinctBugs(numberValue(areaAnswer(d)), areaConvertBugs(d.v, d.from, d.to, P))
      case 'grid':
        return distinctBugs(numberValue(areaAnswer(d)), [
          { tag: `${P}.length-factor`, answer: numberValue(d.n * 10) },
        ])
      case 'mixed': {
        const correct = numberValue(mixedAnswer(d))
        if (d.to === 'small') {
          return distinctBugs(correct, [
            { tag: `${P}.mixed-joined`, answer: numberValue(Number(`${d.a}${d.b}`)) },
            { tag: `${P}.length-factor`, answer: numberValue(d.a * 10 + d.b) },
          ])
        }
        return distinctBugs(correct, [
          d.b < 10
            ? { tag: `${P}.zero-dropped`, answer: numberValue(R.add(rat(d.a), rat(d.b, 10))) }
            : undefined,
        ])
      }
      case 'compare': {
        const wrong = compareLengthFactor(d)
        return wrong === compareCorrect(d)
          ? []
          : [{ tag: `${P}.length-factor`, answer: { kind: 'choice', index: wrong } }]
      }
    }
  },
  render(d, t) {
    const P = 'qty.area.units'
    switch (d.form) {
      case 'convert':
        return convertPrompt(t, `${T}.prompt`, qtySay(t, d.v, d.from), d.to)
      case 'grid':
        return {
          ...t.say(`${T}.prompt.grid`, {
            q: qtySay(t, d.n, d.big),
            to: unitSay(t, d.small),
            big: unitSay(t, d.big, 1),
            small: unitSay(t, d.small, 1),
          }),
          scenes: [gridScene(t, d.n, d.small)],
          input: { kind: 'number', unit: { text: unitText(t, d.small) } },
        }
      case 'mixed':
        return convertPrompt(
          t,
          `${T}.prompt`,
          mixedSay(t, d.a, d.big, d.b, d.small),
          d.to === 'small' ? d.small : d.big,
        )
      case 'compare':
        return {
          ...t.say(`${P}.prompt.compare`),
          input: { kind: 'choice', options: compareOptions(t, d) },
        }
    }
  },
  explain(d, t) {
    switch (d.form) {
      case 'convert':
        return plainSteps(t, d.v, d.from, d.to)
      case 'grid':
        return [...reasonSteps(t, d.big, d.small), ...convertSteps(t, rat(d.n), d.big, d.small)]
      case 'mixed':
        return mixedSteps(t, d)
      case 'compare': {
        const inSmall = convert(d.v, d.big, d.small)
        const c = R.compare(inSmall, rat(d.w))
        return [
          ...reasonSteps(t, d.big, d.small),
          t.say(`${T}.step.both-in`, {
            to: unitSay(t, d.small),
            q: qtySay(t, d.v, d.big),
            r: qtySay(t, inSmall, d.small),
          }),
          c === 0
            ? t.say(`${T}.step.same`)
            : t.say(`${T}.step.larger`, {
                q: c > 0 ? qtySay(t, d.v, d.big) : qtySay(t, d.w, d.small),
                a: qtySay(t, c > 0 ? inSmall : rat(d.w), d.small),
                b: qtySay(t, c > 0 ? rat(d.w) : inSmall, d.small),
              }),
        ]
      }
    }
  },
  hints(d, t) {
    const first = t.say('qty.area.units.hint.factor')
    switch (d.form) {
      case 'convert':
        return [first, directionHint(t, d.from, d.to)]
      case 'grid':
        return [
          first,
          t.say(`${T}.hint.grid`, { big: unitSay(t, d.big, 1), small: unitSay(t, d.small) }),
        ]
      case 'mixed':
        return [
          first,
          d.to === 'small'
            ? t.say(`${T}.hint.mixed-small`, {
                q: qtySay(t, d.a, d.big),
                to: unitSay(t, d.small),
              })
            : t.say(`${T}.hint.mixed-big`, {
                big: unitSay(t, d.big, 1),
                F: factorOf(d.big, d.small),
                small: unitSay(t, d.small),
              }),
        ]
      case 'compare':
        return [first, t.say(`${T}.hint.both-in`, { to: unitSay(t, d.small) })]
    }
  },
  feedback(tag, d, t) {
    const P = 'qty.area.units'
    switch (tag) {
      case `${P}.length-factor`:
        return t.say(`${P}.feedback.length-factor`)
      case `${P}.wrong-direction`:
        return t.say(`${T}.feedback.wrong-direction`)
      case `${P}.digits-as-unit`:
        return t.say(`${P}.feedback.digits-as-unit`)
      case `${P}.mixed-joined`:
        return d.form === 'mixed'
          ? t.say(`${P}.feedback.mixed-joined`, {
              q: qtySay(t, d.a, d.big),
              r: qtySay(t, d.b, d.small),
              to: unitSay(t, d.small),
            })
          : undefined
      case `${P}.zero-dropped`:
        return d.form === 'mixed'
          ? t.say(`${P}.feedback.zero-dropped`, {
              q: qtySay(t, d.b, d.small),
              r: qtySay(t, rat(d.b, factorOf(d.big, d.small)), d.big),
            })
          : undefined
      default:
        return undefined
    }
  },
})

// Volumes -------------------------------------------------------------------------------

export interface VolumeData {
  readonly v: Rational
  readonly from: VolumeUnit
  readonly to: VolumeUnit
  /** Asked as a water tank's capacity. */
  readonly tank?: boolean
}

interface VolumeLevel extends LevelDef {
  readonly stage: 0 | 1 | 2 | 3 | 4
}

const CUBES: readonly Pair<VolumeUnit>[] = [
  ['m3', 'dm3'],
  ['dm3', 'cm3'],
]
const LITRES: readonly Pair<VolumeUnit>[] = [
  ['l', 'cm3'],
  ['l', 'ml'],
  ['dm3', 'ml'],
]
const SAME: readonly Pair<VolumeUnit>[] = [
  ['l', 'dm3'],
  ['ml', 'cm3'],
]
const VOLUME_PAIRS: Readonly<Record<VolumeLevel['stage'], readonly Pair<VolumeUnit>[]>> = {
  0: CUBES,
  1: [...LITRES, ...SAME],
  2: [['m3', 'l']],
  3: [...CUBES, ['l', 'ml'], ['m3', 'l']],
  4: [
    ['m3', 'cm3'],
    ['cm3', 'mm3'],
    ['dm3', 'mm3'],
    ['km3', 'm3'],
  ],
}

const VOLUME_LEVELS: readonly VolumeLevel[] = [
  {
    b: -1.2,
    stage: 0,
    names: localized(
      'm³, dm³ und cm³, ganze Zahlen',
      'm³, dm³ et cm³, nombres entiers',
      'm³, dm³ e cm³, numeri interi',
      'm³, dm³ and cm³, whole numbers',
      'm³, dm³ e cm³, dumbers entirs',
    ),
  },
  {
    b: -0.5,
    stage: 1,
    names: localized(
      'Liter, dm³, cm³ und ml',
      'Litres, dm³, cm³ et ml',
      'Litri, dm³, cm³ e ml',
      'Litres, dm³, cm³ and ml',
      'Liters, dm³, cm³ e ml',
    ),
  },
  {
    b: 0.1,
    stage: 2,
    names: localized(
      'Kubikmeter und Liter',
      'Mètres cubes et litres',
      'Metri cubi e litri',
      'Cubic metres and litres',
      'Meters cubics e liters',
    ),
  },
  {
    b: 0.7,
    stage: 3,
    names: localized(
      'Dezimalzahlen',
      'Nombres décimaux',
      'Numeri decimali',
      'Decimals',
      'Dumbers decimals',
    ),
  },
  {
    b: 1.3,
    stage: 4,
    names: localized(
      'Zwei Schritte, km³ und mm³',
      'Deux pas, km³ et mm³',
      'Due passi, km³ e mm³',
      'Two steps, km³ and mm³',
      'Dus pass, km³ e mm³',
    ),
  },
]

/** A litre amount: whole, or with .25, .5 or .75. */
function friendly(rng: Rng, max: number): Rational {
  const whole = rng.int(0, max)
  const quarter = rng.chance(0.5) ? 0 : rng.int(1, 3)
  return whole === 0 && quarter === 0 ? rat(1) : rat(4 * whole + quarter, 4)
}

/** v in `from` that gives `answer` when going down, or the answer itself when going up. */
const placed = (n: Rational, from: Unit, to: Unit): Rational =>
  isDown(from, to) ? n : fromAnswer(n, from, to)

export const qtyVolumeUnitsGenerator = defineGenerator<VolumeData, VolumeLevel>({
  id: 'qty.volume.units.basic',
  skill: 'qty.volume.units',
  levels: VOLUME_LEVELS,
  generate(level, rng): VolumeData {
    switch (level.stage) {
      case 0: {
        const { from, to } = oriented(rng, CUBES)
        return { from, to, v: placed(rat(rng.int(1, 50)), from, to) }
      }
      case 1: {
        if (rng.chance(0.15)) {
          const { from, to } = oriented(rng, SAME)
          return { from, to, v: rat(rng.int(2, 999)) }
        }
        const { from, to } = oriented(rng, LITRES)
        return { from, to, v: placed(friendly(rng, 12), from, to) }
      }
      case 2: {
        const down = rng.chance(0.6)
        const n = rng.chance(0.7) ? rat(rng.int(1, 30)) : friendly(rng, 9)
        return down
          ? { from: 'm3', to: 'l', v: n, tank: true }
          : { from: 'l', to: 'm3', v: fromAnswer(n, 'l', 'm3') }
      }
      case 3: {
        const { from, to } = oriented(rng, VOLUME_PAIRS[3])
        const n = decimal(rng, rng.chance(0.3) ? 0 : 9, rng.int(1, 3))
        return { from, to, v: placed(n, from, to) }
      }
      case 4: {
        const { from, to } = oriented(rng, VOLUME_PAIRS[4])
        const n = rng.chance(0.6) ? rat(rng.int(1, 9)) : decimal(rng, 9, 1)
        return { from, to, v: placed(n, from, to) }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    const answer = convert(d.v, d.from, d.to)
    if (!hasPair(VOLUME_PAIRS[level.stage], d.from, d.to))
      problems.push('unit pair not in the level')
    if (level.stage === 0 && !(R.isInteger(d.v) && R.isInteger(answer)))
      problems.push('whole numbers only')
    if (level.stage === 3 && placesOf(d.v) === 0 && placesOf(answer) === 0)
      problems.push('a decimal is expected')
    if (placesOf(d.v) > 3 || placesOf(answer) > 3) problems.push('at most three places')
    if (d.tank && !(d.from === 'm3' && d.to === 'l')) problems.push('the tank goes from m³ to l')
    if (R.sign(answer) <= 0) problems.push('the answer must be positive')
    return problems
  },
  answer: (d) => ({ kind: 'number', value: convert(d.v, d.from, d.to) }),
  bugs(d) {
    const P = 'qty.volume.units'
    const down = isDown(d.from, d.to)
    const f = lengthFactor(d.from, d.to)
    const litre = (d.from === 'l' && d.to === 'cm3') || (d.from === 'ml' && d.to === 'dm3')
    return distinctBugs(numberValue(convert(d.v, d.from, d.to)), [
      f > 1 ? { tag: `${P}.area-factor`, answer: numberValue(scale(d.v, f * f, down)) } : undefined,
      f > 1 ? { tag: `${P}.length-factor`, answer: numberValue(scale(d.v, f, down)) } : undefined,
      litre ? { tag: `${P}.litre-as-cm3`, answer: numberValue(d.v) } : undefined,
    ])
  },
  render(d, t) {
    const key = d.tank ? 'qty.volume.units.prompt.tank' : `${T}.prompt`
    return convertPrompt(t, key, qtySay(t, d.v, d.from), d.to)
  },
  explain: (d, t) => plainSteps(t, d.v, d.from, d.to),
  hints: (d, t) => [t.say('qty.volume.units.hint.factor'), directionHint(t, d.from, d.to)],
  feedback(tag, _d, t) {
    const P = 'qty.volume.units'
    if (tag === `${P}.area-factor` || tag === `${P}.length-factor` || tag === `${P}.litre-as-cm3`)
      return t.say(`${P}.feedback.${tag.slice(P.length + 1)}`)
    return undefined
  },
})

// Are, hectare, square kilometre ----------------------------------------------------------

export interface HaConvert {
  readonly form: 'convert'
  readonly v: Rational
  readonly from: AreaUnit
  readonly to: AreaUnit
}

/** n ares as squares of 10 × 10 square metres. */
export interface HaGrid {
  readonly form: 'grid'
  readonly n: number
}

/** Which unit fits "a garden of about 2 …"? `start` is the first unit of the four options. */
export interface HaFit {
  readonly form: 'fit'
  readonly item: number
  readonly start: number
}

/** A rectangular field of L m by W m, asked in hectares. */
export interface HaField {
  readonly form: 'field'
  readonly L: number
  readonly W: number
}

export type HaData = HaConvert | HaGrid | HaFit | HaField

interface HaLevel extends LevelDef {
  readonly stage: 0 | 1 | 2 | 3
}

/** Units of the fitting-unit choice, smallest first. */
const FIT_UNITS: readonly AreaUnit[] = ['cm2', 'dm2', 'm2', 'a', 'ha', 'km2']

/** Things with their size (theory.md sections 5 and 7); `id` names the message. */
export const FIT_ITEMS: readonly { id: string; v: number; unit: AreaUnit }[] = [
  { id: 'stamp', v: 6, unit: 'cm2' },
  { id: 'sheet', v: 6, unit: 'dm2' },
  { id: 'classroom', v: 70, unit: 'm2' },
  { id: 'flat', v: 85, unit: 'm2' },
  { id: 'garden', v: 2, unit: 'a' },
  { id: 'plot', v: 8, unit: 'a' },
  { id: 'pitch', v: 0.7, unit: 'ha' },
  { id: 'farm', v: 20, unit: 'ha' },
  { id: 'canton', v: 240, unit: 'km2' },
  { id: 'switzerland', v: 41000, unit: 'km2' },
]

const fitOptions = (d: HaFit): readonly AreaUnit[] => FIT_UNITS.slice(d.start, d.start + 4)
const fitCorrect = (d: HaFit): number => fitOptions(d).indexOf(FIT_ITEMS[d.item]!.unit)

const HA_PAIRS: Readonly<Record<HaLevel['stage'], readonly Pair<AreaUnit>[]>> = {
  0: [
    ['a', 'm2'],
    ['ha', 'a'],
  ],
  1: [
    ['ha', 'm2'],
    ['a', 'm2'],
  ],
  2: [
    ['km2', 'ha'],
    ['ha', 'a'],
    ['km2', 'a'],
  ],
  3: [['ha', 'm2']],
}

const HA_LEVELS: readonly HaLevel[] = [
  {
    b: -1,
    stage: 0,
    names: localized(
      'Aren und Hektaren, ganze Zahlen',
      'Ares et hectares, nombres entiers',
      'Are ed ettari, numeri interi',
      'Ares and hectares, whole numbers',
      'Aras e hectaras, dumbers entirs',
    ),
  },
  {
    b: -0.3,
    stage: 1,
    names: localized(
      'Hektaren und m²',
      'Hectares et m²',
      'Ettari e m²',
      'Hectares and m²',
      'Hectaras e m²',
    ),
  },
  {
    b: 0.4,
    stage: 2,
    names: localized(
      'Quadratkilometer und Hektaren',
      'Kilomètres carrés et hectares',
      'Chilometri quadrati ed ettari',
      'Square kilometres and hectares',
      'Kilometers quadrats e hectaras',
    ),
  },
  {
    b: 1.1,
    stage: 3,
    names: localized(
      'Ein Feld in Hektaren',
      'Un champ en hectares',
      'Un campo in ettari',
      'A field in hectares',
      'In champ en hectaras',
    ),
  },
]

function haAnswer(d: HaData): Rational {
  switch (d.form) {
    case 'convert':
      return convert(d.v, d.from, d.to)
    case 'grid':
      return rat(100 * d.n)
    case 'fit':
      return rat(fitCorrect(d))
    case 'field':
      return rat(d.L * d.W, 10000)
  }
}

function fieldScene(t: Toolkit, d: HaField): FigureScene {
  const w = d.L / 10
  const h = d.W / 10
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [
          [0, 0],
          [w, 0],
          [w, h],
          [0, h],
        ],
        fill: true,
        sideLabels: [
          t.msg(`${T}.qty`, { v: d.L, u: t.msg(`${T}.len.m`) }),
          t.msg(`${T}.qty`, { v: d.W, u: t.msg(`${T}.len.m`) }),
          null,
          null,
        ],
        rightAngles: [0, 1, 2, 3],
      },
    ],
  }
}

const metres = (t: Toolkit, v: number): Said =>
  t.say(`${T}.qty`, { v, u: t.say(`${T}.len.m`, { n: v }) })

export const qtyAreaHaGenerator = defineGenerator<HaData, HaLevel>({
  id: 'qty.area.ha.basic',
  skill: 'qty.area.ha',
  levels: HA_LEVELS,
  generate(level, rng): HaData {
    const fit = (): HaFit => {
      const item = rng.int(0, FIT_ITEMS.length - 1)
      const idx = FIT_UNITS.indexOf(FIT_ITEMS[item]!.unit)
      return { form: 'fit', item, start: rng.int(Math.max(0, idx - 3), Math.min(idx, 2)) }
    }
    switch (level.stage) {
      case 0: {
        const roll = rng.next()
        if (roll < 0.15) return { form: 'grid', n: rng.int(1, 3) }
        if (roll < 0.35) return fit()
        const { from, to } = oriented(rng, HA_PAIRS[0])
        return { form: 'convert', from, to, v: placed(rat(rng.int(1, 40)), from, to) }
      }
      case 1: {
        if (rng.chance(0.2)) return fit()
        const { from, to } = oriented(rng, HA_PAIRS[1])
        const n = rng.chance(0.5) ? rat(rng.int(1, 30)) : decimal(rng, 9, rng.int(1, 2))
        return { form: 'convert', from, to, v: placed(n, from, to) }
      }
      case 2: {
        const { from, to } = oriented(rng, HA_PAIRS[2])
        const n = rng.chance(0.5) ? rat(rng.int(1, 30)) : decimal(rng, 9, rng.int(1, 2))
        return { form: 'convert', from, to, v: placed(n, from, to) }
      }
      case 3: {
        if (rng.chance(0.25)) {
          const { from, to } = oriented(rng, HA_PAIRS[3])
          return { form: 'convert', from, to, v: placed(decimal(rng, 19, 2), from, to) }
        }
        const L = 10 * rng.int(10, 30)
        return { form: 'field', L, W: 10 * rng.int(5, Math.min(25, L / 10)) }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    switch (d.form) {
      case 'grid':
        if (level.stage !== 0 || d.n < 1 || d.n > 3) problems.push('one to three ares, first level')
        break
      case 'fit':
        if (level.stage > 1) problems.push('the fitting unit only on the first two levels')
        if (fitCorrect(d) < 0) problems.push('the fitting unit must be an option')
        break
      case 'field':
        if (level.stage !== 3) problems.push('the field only on the last level')
        if (d.L % 10 !== 0 || d.W % 10 !== 0) problems.push('sides in tens of metres')
        if (d.L > 300 || d.W > d.L || d.W < 50) problems.push('sides out of range')
        break
      case 'convert': {
        const answer = haAnswer(d)
        if (!hasPair(HA_PAIRS[level.stage], d.from, d.to))
          problems.push('unit pair not in the level')
        if (level.stage === 0 && !(R.isInteger(d.v) && R.isInteger(answer)))
          problems.push('whole numbers only')
        if (placesOf(d.v) > 4 || placesOf(answer) > 4) problems.push('too many places')
        if (R.sign(answer) <= 0) problems.push('the answer must be positive')
        break
      }
    }
    return problems
  },
  answer(d) {
    if (d.form === 'fit') return { kind: 'choice', count: 4, correct: fitCorrect(d) }
    return { kind: 'number', value: haAnswer(d) }
  },
  bugs(d) {
    const P = 'qty.area.ha'
    switch (d.form) {
      case 'convert': {
        const { v, from, to } = d
        const is = (a: Unit, b: Unit) => from === a && to === b
        return distinctBugs(numberValue(haAnswer(d)), [
          is('ha', 'm2')
            ? { tag: `${P}.hecto-hundred`, answer: numberValue(R.mul(v, rat(100))) }
            : undefined,
          is('m2', 'ha')
            ? { tag: `${P}.hecto-hundred`, answer: numberValue(R.div(v, rat(100))) }
            : undefined,
          is('a', 'm2')
            ? { tag: `${P}.are-ten`, answer: numberValue(R.mul(v, rat(10))) }
            : undefined,
          is('m2', 'a')
            ? { tag: `${P}.are-ten`, answer: numberValue(R.div(v, rat(10))) }
            : undefined,
          is('km2', 'ha')
            ? { tag: `${P}.kilo-thousand`, answer: numberValue(R.mul(v, rat(1000))) }
            : undefined,
          is('ha', 'km2')
            ? { tag: `${P}.kilo-thousand`, answer: numberValue(R.div(v, rat(1000))) }
            : undefined,
        ])
      }
      case 'grid':
        return distinctBugs(numberValue(haAnswer(d)), [
          { tag: `${P}.are-ten`, answer: numberValue(10 * d.n) },
        ])
      case 'field':
        return distinctBugs(numberValue(haAnswer(d)), [
          { tag: `${P}.hecto-hundred`, answer: numberValue(rat(d.L * d.W, 100)) },
        ])
      case 'fit':
        return []
    }
  },
  render(d, t) {
    const P = 'qty.area.ha'
    switch (d.form) {
      case 'convert':
        return convertPrompt(t, `${T}.prompt`, qtySay(t, d.v, d.from), d.to)
      case 'grid':
        return {
          ...t.say(`${T}.prompt.grid`, {
            q: qtySay(t, d.n, 'a'),
            to: unitSay(t, 'm2'),
            big: unitSay(t, 'a', 1),
            small: unitSay(t, 'm2', 1),
          }),
          scenes: [gridScene(t, d.n, 'm2')],
          input: { kind: 'number', unit: { text: unitText(t, 'm2') } },
        }
      case 'fit': {
        const item = FIT_ITEMS[d.item]!
        return {
          ...t.say(`${P}.prompt.fit`, { s: t.say(`${P}.fit.${item.id}`, { v: item.v }) }),
          input: { kind: 'choice', options: fitOptions(d).map((u) => unitText(t, u)) },
        }
      }
      case 'field':
        return {
          ...t.say(`${P}.prompt.field`, { L: metres(t, d.L), W: metres(t, d.W) }),
          scenes: [fieldScene(t, d)],
          input: { kind: 'number', unit: { text: unitText(t, 'ha') } },
        }
    }
  },
  explain(d, t) {
    const P = 'qty.area.ha'
    switch (d.form) {
      case 'convert':
        return plainSteps(t, d.v, d.from, d.to)
      case 'grid':
        return [...reasonSteps(t, 'a', 'm2'), ...convertSteps(t, rat(d.n), 'a', 'm2')]
      case 'fit': {
        const item = FIT_ITEMS[d.item]!
        return [
          t.say(`${P}.step.fit-${item.unit}`),
          t.say(`${P}.step.fit`, {
            s: t.say(`${P}.fit.${item.id}`, { v: item.v }),
            u: unitSay(t, item.unit, item.v),
          }),
        ]
      }
      case 'field': {
        const area = d.L * d.W
        return [
          t.say(`${P}.step.area`, {
            eq: E.eq(E.mul(E.num(d.L), E.num(d.W)), E.num(area)),
            q: qtySay(t, area, 'm2'),
          }),
          ...reasonSteps(t, 'ha', 'm2'),
          ...convertSteps(t, rat(area), 'm2', 'ha'),
        ]
      }
    }
  },
  hints(d, t) {
    const P = 'qty.area.ha'
    switch (d.form) {
      case 'convert':
        return [t.say(`${P}.hint.table`), directionHint(t, d.from, d.to)]
      case 'grid':
        return [
          t.say(`${P}.hint.table`),
          t.say(`${T}.hint.grid`, { big: unitSay(t, 'a', 1), small: unitSay(t, 'm2') }),
        ]
      case 'fit':
        return [t.say(`${P}.hint.fit`), t.say(`${P}.hint.fit-squares`)]
      case 'field':
        return [t.say(`${P}.hint.field`), t.say(`${P}.hint.table`)]
    }
  },
  feedback(tag, _d, t) {
    const P = 'qty.area.ha'
    if (tag === `${P}.hecto-hundred` || tag === `${P}.are-ten` || tag === `${P}.kilo-thousand`)
      return t.say(`${P}.feedback.${tag.slice(P.length + 1)}`)
    return undefined
  },
})

export const generators = [qtyAreaUnitsGenerator, qtyVolumeUnitsGenerator, qtyAreaHaGenerator]
