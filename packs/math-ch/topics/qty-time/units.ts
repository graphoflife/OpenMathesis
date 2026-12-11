/**
 * qty.time.units (theory.md sections 3–8, year 3–4): converting units of time
 * by saying the bundle (1 h = 60 min). Level 0 converts whole hours and
 * minutes (and back), level 1 quarter and half hours, level 2 mixed amounts
 * (2 h 15 min = □ min), level 3 splits into two units (150 min = □ h □ min,
 * compound), level 4 days and weeks.
 */
import { E, rat, type AnswerValue } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'

const K = 'qty.time.units'
const HUNDRED = `${K}.factor-hundred`
const QUARTER = `${K}.quarter-as-25`
const DAY = `${K}.day-sixty`

/**
 * `h-min` 3 h → min, `min-s` 3 min → s, `min-h` 180 min → h, `frac` ¾ h → min,
 * `hm-min` 2 h 15 min → min, `ms-s` 3 min 20 s → s, `min-hm` 150 min → h min,
 * `s-ms` 200 s → min s, `d-h` 3 d → h, `w-d` 3 weeks → days, `h-d` 72 h → days.
 */
type Form =
  | 'h-min'
  | 'min-s'
  | 'min-h'
  | 'frac'
  | 'hm-min'
  | 'ms-s'
  | 'min-hm'
  | 's-ms'
  | 'd-h'
  | 'w-d'
  | 'h-d'

export interface UnitsData {
  readonly form: Form
  /** The amount in the larger unit (whole part; for `frac` the whole hours). */
  readonly a: number
  /** The amount in the smaller unit; for `frac` the quarters 1–3. */
  readonly b: number
}

interface UnitsLevel extends LevelDef {
  readonly forms: readonly Form[]
}

const LEVELS: readonly UnitsLevel[] = [
  {
    b: -1.2,
    forms: ['h-min', 'min-s', 'min-h'],
    names: localized(
      'Stunden, Minuten, Sekunden',
      'Heures, minutes, secondes',
      'Ore, minuti, secondi',
      'Hours, minutes, seconds',
      'Uras, minutas, secundas',
    ),
  },
  {
    b: -0.5,
    forms: ['frac'],
    names: localized(
      'Viertel- und halbe Stunden',
      'Quarts d’heure et demi-heures',
      'Quarti d’ora e mezze ore',
      'Quarter and half hours',
      'Quarts d’ura e mesas uras',
    ),
  },
  {
    b: 0.2,
    forms: ['hm-min', 'ms-s'],
    names: localized(
      'Gemischte Angaben',
      'Mesures mixtes',
      'Misure miste',
      'Mixed amounts',
      'Indicaziuns maschadadas',
    ),
  },
  {
    b: 0.8,
    forms: ['min-hm', 's-ms'],
    names: localized(
      'In zwei Einheiten',
      'En deux unités',
      'In due unità',
      'In two units',
      'En duas unitads',
    ),
  },
  {
    b: 1.3,
    forms: ['d-h', 'w-d', 'h-d'],
    names: localized(
      'Tage und Wochen',
      'Jours et semaines',
      'Giorni e settimane',
      'Days and weeks',
      'Dis ed emnas',
    ),
  },
]

type Unit = 'h' | 'min' | 's' | 'd' | 'w'

/** Large unit, small unit and the bundle (how many small units make a large one). */
function unitsOf(form: Form): { big: Unit; small: Unit; bundle: number } {
  switch (form) {
    case 'min-s':
    case 'ms-s':
    case 's-ms':
      return { big: 'min', small: 's', bundle: 60 }
    case 'd-h':
    case 'h-d':
      return { big: 'd', small: 'h', bundle: 24 }
    case 'w-d':
      return { big: 'w', small: 'd', bundle: 7 }
    default:
      return { big: 'h', small: 'min', bundle: 60 }
  }
}

/** True when the item goes from the small unit to the large one. */
const upward = (form: Form) =>
  form === 'min-h' || form === 'h-d' || form === 'min-hm' || form === 's-ms'

const isCompound = (form: Form) => form === 'min-hm' || form === 's-ms'

/** The amount in the small unit. */
function total(d: UnitsData): number {
  const { bundle } = unitsOf(d.form)
  return d.form === 'frac' ? 60 * d.a + 15 * d.b : bundle * d.a + d.b
}

/** The symbol of a unit in the locale ("h", "min", "Tage"). */
const sym = (t: Toolkit, u: Unit) => (u === 'w' ? t.msg('qty.time.unit.w') : t.unit(u).text)

/** An amount with its unit: "3 h", "¾ h", "2 h 15 min". */
function amount(t: Toolkit, d: UnitsData, side: 'given' | 'small'): Said {
  const { big, small } = unitsOf(d.form)
  if (side === 'small') return t.say('qty.time.units.q', { x: total(d), u: sym(t, small) })
  switch (d.form) {
    case 'frac':
      return t.say('qty.time.units.q', { x: E.mixedExpr(rat(4 * d.a + d.b, 4)), u: sym(t, 'h') })
    case 'hm-min':
    case 'ms-s':
      return t.say('qty.time.units.q2', {
        x: d.a,
        u: sym(t, big),
        y: d.b,
        v: sym(t, small),
      })
    default:
      return upward(d.form)
        ? t.say('qty.time.units.q', { x: total(d), u: sym(t, small) })
        : t.say('qty.time.units.q', { x: d.a, u: sym(t, big) })
  }
}

const compoundOf = (a: number, b: number): AnswerValue => ({ kind: 'compound', values: [a, b] })

export const unitsGenerator = defineGenerator({
  id: 'qty.time.units.basic',
  skill: 'qty.time.units',
  levels: LEVELS,
  generate(level, rng): UnitsData {
    const form = rng.pick(level.forms)
    switch (form) {
      case 'h-min':
      case 'min-s':
        return { form, a: rng.int(1, 10), b: 0 }
      case 'min-h':
        return { form, a: rng.int(2, 8), b: 0 }
      case 'frac':
        return {
          form,
          a: rng.weighted([
            [0, 3],
            [1, 2],
            [2, 1],
            [3, 1],
          ] as const),
          b: rng.int(1, 3),
        }
      case 'hm-min':
        return { form, a: rng.int(1, 4), b: 5 * rng.int(1, 11) }
      case 'ms-s':
        return { form, a: rng.int(1, 5), b: rng.int(1, 59) }
      case 'min-hm':
      case 's-ms':
        return { form, a: rng.int(1, 4), b: rng.chance(0.5) ? 5 * rng.int(1, 11) : rng.int(1, 59) }
      case 'd-h':
        return { form, a: rng.int(1, 7), b: 0 }
      case 'w-d':
        return { form, a: rng.int(2, 10), b: 0 }
      case 'h-d':
        return { form, a: rng.int(2, 6), b: 0 }
    }
  },
  check(d, level) {
    const problems: string[] = []
    if (!level.forms.includes(d.form)) problems.push('form of the level')
    if (!Number.isInteger(d.a) || !Number.isInteger(d.b)) problems.push('whole numbers')
    if (d.form === 'frac' && (d.b < 1 || d.b > 3 || d.a < 0 || d.a > 3))
      problems.push('quarters of up to 3¾ h')
    if (['hm-min', 'ms-s', 'min-hm', 's-ms'].includes(d.form) && (d.b < 1 || d.b > 59 || d.a < 1))
      problems.push('a rest of 1–59')
    if (['h-min', 'min-s', 'min-h', 'd-h', 'w-d', 'h-d'].includes(d.form) && (d.b !== 0 || d.a < 1))
      problems.push('whole amounts')
    return problems
  },
  answer(d) {
    const { big, small } = unitsOf(d.form)
    if (isCompound(d.form)) {
      return {
        kind: 'compound',
        parts: [
          { value: d.a, unit: big },
          { value: d.b, unit: small },
        ],
      }
    }
    return { kind: 'number', value: rat(upward(d.form) ? d.a : total(d)) }
  },
  bugs(d) {
    switch (d.form) {
      case 'h-min':
      case 'min-s':
      case 'hm-min':
      case 'ms-s':
        return distinctBugs(numberValue(total(d)), [
          { tag: HUNDRED, answer: numberValue(100 * d.a + d.b) },
        ])
      case 'frac':
        return distinctBugs(numberValue(total(d)), [
          { tag: QUARTER, answer: numberValue(60 * d.a + 25 * d.b) },
          d.a > 0 ? { tag: HUNDRED, answer: numberValue(100 * d.a + 15 * d.b) } : undefined,
        ])
      case 'min-hm':
      case 's-ms': {
        // Split as if the bundle were 100: 150 min → 1 h 50 min.
        const x = total(d)
        const wrong =
          x >= 100 && x % 100 < 60 ? compoundOf(Math.floor(x / 100), x % 100) : undefined
        return distinctBugs(compoundOf(d.a, d.b), [
          wrong ? { tag: HUNDRED, answer: wrong } : undefined,
        ])
      }
      case 'd-h':
        return distinctBugs(numberValue(total(d)), [{ tag: DAY, answer: numberValue(60 * d.a) }])
      default:
        return []
    }
  },
  render(d, t) {
    const { big, small } = unitsOf(d.form)
    if (isCompound(d.form)) {
      return {
        ...t.say(`${K}.prompt.split`, {
          q: amount(t, d, 'given'),
          big: t.say(`${K}.name.${big}`),
          small: t.say(`${K}.name.${small}`),
        }),
        input: { kind: 'compound', units: [sym(t, big), sym(t, small)] },
      }
    }
    const target = upward(d.form) ? big : small
    return {
      ...t.say(`${K}.prompt.how-many`, {
        q: amount(t, d, 'given'),
        unit: t.say(`${K}.name.${target}`),
      }),
      input: { kind: 'number', unit: { text: sym(t, target) } },
    }
  },
  explain(d, t) {
    const { big, small, bundle } = unitsOf(d.form)
    const steps: Step[] = [t.say(`${K}.step.bundle`, { bundle: t.say(`${K}.bundle.${big}`) })]
    const x = total(d)
    const result = (eq: ReturnType<typeof E.eq>, u: Unit) =>
      t.say(`${K}.step.result`, { q: amount(t, d, 'given'), eq, u: sym(t, u) })
    switch (d.form) {
      case 'frac': {
        steps.push(
          t.say(`${K}.step.quarter`, {
            q: t.say('qty.time.units.q', { x: E.frac(1, 4), u: sym(t, 'h') }),
            eq: E.eq(E.divide(E.num(60), E.num(4)), E.num(15)),
          }),
        )
        if (d.b > 1) {
          steps.push(
            t.say(`${K}.step.quarters`, {
              q: t.say('qty.time.units.q', { x: E.frac(d.b, 4), u: sym(t, 'h') }),
              eq: E.eq(E.mul(E.num(d.b), E.num(15)), E.num(15 * d.b)),
            }),
          )
        }
        if (d.a > 0) {
          steps.push(
            t.say(`${K}.step.together`, {
              eq: E.eq(E.add(E.num(60 * d.a), E.num(15 * d.b)), E.num(x)),
            }),
          )
        }
        steps.push(
          t.say(`${K}.step.answer`, { q: amount(t, d, 'given'), r: amount(t, d, 'small') }),
        )
        return steps
      }
      case 'hm-min':
      case 'ms-s':
        steps.push(
          t.say(`${K}.step.big-part`, {
            q: t.say('qty.time.units.q', { x: d.a, u: sym(t, big) }),
            eq: E.eq(E.mul(E.num(d.a), E.num(bundle)), E.num(bundle * d.a)),
            u: sym(t, small),
          }),
          result(E.eq(E.add(E.num(bundle * d.a), E.num(d.b)), E.num(x)), small),
        )
        return steps
      case 'min-hm':
      case 's-ms':
        steps.push(
          t.say(`${K}.step.how-many-full`, {
            big: t.say(`${K}.name.${big}`),
            eq: E.eq(E.mul(E.num(d.a), E.num(bundle)), E.num(bundle * d.a)),
            u: sym(t, small),
          }),
          t.say(`${K}.step.rest`, {
            eq: E.eq(E.sub(E.num(x), E.num(bundle * d.a)), E.num(d.b)),
            u: sym(t, small),
          }),
          t.say(`${K}.step.answer`, {
            q: amount(t, d, 'given'),
            r: t.say('qty.time.units.q2', { x: d.a, u: sym(t, big), y: d.b, v: sym(t, small) }),
          }),
        )
        return steps
      default:
        steps.push(
          upward(d.form)
            ? result(E.eq(E.divide(E.num(x), E.num(bundle)), E.num(d.a)), big)
            : result(E.eq(E.mul(E.num(d.a), E.num(bundle)), E.num(x)), small),
        )
        return steps
    }
  },
  hints(d, t) {
    const { big, bundle } = unitsOf(d.form)
    const first = t.say(`${K}.hint.bundle`, { bundle: t.say(`${K}.bundle.${big}`) })
    switch (d.form) {
      case 'frac':
        return [
          t.say(`${K}.hint.quarter`),
          t.say(`${K}.hint.calc-min`, {
            expr:
              d.a > 0
                ? E.add(E.mul(E.num(d.a), E.num(60)), E.mul(E.num(d.b), E.num(15)))
                : E.mul(E.num(d.b), E.num(15)),
          }),
        ]
      case 'hm-min':
      case 'ms-s':
        return [
          first,
          t.say(`${K}.hint.calc`, { expr: E.add(E.mul(E.num(d.a), E.num(bundle)), E.num(d.b)) }),
        ]
      case 'min-hm':
      case 's-ms':
        return [first, t.say(`${K}.hint.full`, { x: total(d), bundle })]
      default:
        return [
          first,
          t.say(`${K}.hint.calc`, {
            expr: upward(d.form)
              ? E.divide(E.num(total(d)), E.num(bundle))
              : E.mul(E.num(d.a), E.num(bundle)),
          }),
        ]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case HUNDRED:
        return t.say(`${K}.feedback.hundred`, { big: unitsOf(d.form).big })
      case QUARTER:
        return t.say(`${K}.feedback.quarter`, {
          eq: E.eq(E.divide(E.num(60), E.num(4)), E.num(15)),
        })
      case DAY:
        return t.say(`${K}.feedback.day`)
      default:
        return undefined
    }
  },
})
