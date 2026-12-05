/**
 * Generators of qty.length (theory.md section 3, planned item families).
 *
 * - measure: a strip on a ruler from 0 in whole cm; not from 0 (end − start); cm and mm (answer in
 *   mm or as cm and mm); the same not from 0; estimating a real length (choice) or comparing two
 *   strips on two rulers.
 * - units: m → cm, cm → mm, m → dm, dm → cm; back to the larger unit; mixed into the smaller unit
 *   (3 m 5 cm = 305 cm); into mixed units (compound answer) or comparing a mixed length with a
 *   single one (choice); m ↔ mm and dm ↔ mm across several steps.
 * - km: km → m; m → km; 2 km 50 m = 2050 m; 2350 m = 2 km 350 m (compound); stages of a trip.
 * - decimal: decimal → smaller unit (3.45 m = 345 cm); smaller unit → decimal; with zeros in the
 *   gaps (2.05 km, 0.7 m, 45 mm = 0.045 m); mixed → decimal (2 m 5 cm = 2.05 m); adding two
 *   lengths in different units.
 */
import { E, R, rat, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type RulerScene,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, NBSP, numberValue } from '../../src/lib.ts'
import {
  directionHint,
  explainConvert,
  explainSplit,
  factorEq,
  isWhole,
  joined,
  len,
  MM,
  placesOf,
  sayEq,
  sayLen,
  sayMixed,
  split,
  total,
  unitText,
  valueOf,
  zerosBetween,
  type Len,
  type Mixed,
  type Unit,
} from './length.ts'

const compoundValue = (values: readonly number[]) => ({ kind: 'compound' as const, values })
const choiceValue = (index: number) => ({ kind: 'choice' as const, index })

/** v · n / d as a number answer value, when it has at most three decimal places. */
function scaled(v: Rational, n: number, d = 1) {
  const r = R.div(R.mul(v, rat(n)), rat(d))
  const places = R.decimalPlaces(r)
  return places !== undefined && places <= 3 ? numberValue(r) : undefined
}

// Measuring ---------------------------------------------------------------------------

export const THINGS = {
  velo: { mm: 2000, options: [len(2, 'cm'), len(2, 'm'), len(20, 'm')] },
  pencil: { mm: 170, options: [len(17, 'mm'), len(17, 'cm'), len(17, 'm')] },
  door: { mm: 2000, options: [len(20, 'cm'), len(2, 'm'), len(20, 'm')] },
  classroom: { mm: 8000, options: [len(8, 'cm'), len(80, 'cm'), len(8, 'm')] },
  eraser: { mm: 40, options: [len(4, 'mm'), len(4, 'cm'), len(4, 'm')] },
  bus: { mm: 12000, options: [len(12, 'cm'), len(1, 'm'), len(12, 'm')] },
  desk: { mm: 750, options: [len(75, 'mm'), len(75, 'cm'), len(75, 'm')] },
  ant: { mm: 5, options: [len(5, 'mm'), len(5, 'cm'), len(5, 'm')] },
} as const
export type Thing = keyof typeof THINGS

export type MeasureData =
  | {
      readonly form: 'ruler'
      /** Start and end of the strip in mm. */
      readonly from: number
      readonly to: number
      /** Ticks of the ruler. */
      readonly ticks: 'cm' | 'mm'
      /** The answer in cm, in mm or as cm and mm. */
      readonly ask: 'cm' | 'mm' | 'cm-mm'
    }
  | {
      readonly form: 'estimate'
      readonly thing: Thing
      /** The options in the order shown, lengths in mm with their unit. */
      readonly options: readonly Len[]
    }
  | {
      readonly form: 'compare'
      /** Lengths of strips A (longer) and B in whole cm, both from 0. */
      readonly a: number
      readonly b: number
    }

type MeasureStage = 'zero' | 'start' | 'mm-zero' | 'mm-start' | 'estimate'

interface MeasureLevel extends LevelDef {
  readonly stage: MeasureStage
}

const MEASURE_LEVELS: readonly MeasureLevel[] = [
  {
    b: -1.2,
    stage: 'zero',
    names: localized(
      'Ab 0 messen, ganze cm',
      'Mesurer depuis 0, cm entiers',
      'Misurare da 0, cm interi',
      'Measuring from 0, whole cm',
      'Mesirar naven 0, cm entirs',
    ),
  },
  {
    b: -0.6,
    stage: 'start',
    names: localized(
      'Nicht ab 0 messen',
      'Mesurer sans partir de 0',
      'Misurare non da 0',
      'Not starting at 0',
      'Mesirar betg naven 0',
    ),
  },
  {
    b: 0,
    stage: 'mm-zero',
    names: localized(
      'Zentimeter und Millimeter',
      'Centimètres et millimètres',
      'Centimetri e millimetri',
      'Centimetres and millimetres',
      'Centimeters e millimeters',
    ),
  },
  {
    b: 0.6,
    stage: 'mm-start',
    names: localized(
      'Millimeter, nicht ab 0',
      'Millimètres, sans partir de 0',
      'Millimetri, non da 0',
      'Millimetres, not starting at 0',
      'Millimeters, betg naven 0',
    ),
  },
  {
    b: 1.2,
    stage: 'estimate',
    names: localized(
      'Schätzen und vergleichen',
      'Estimer et comparer',
      'Stimare e confrontare',
      'Estimating and comparing',
      'Stimar e cumparegliar',
    ),
  },
]

/** Ruler length in cm for a strip ending at `to` mm: a little longer than the strip. */
const rulerLength = (to: number) => Math.min(30, Math.max(10, Math.ceil(to / 10) + 2))

function measureItem(stage: MeasureStage, rng: Rng): MeasureData {
  switch (stage) {
    case 'zero':
      return { form: 'ruler', from: 0, to: 10 * rng.int(1, 20), ticks: 'cm', ask: 'cm' }
    case 'start': {
      const from = 10 * rng.int(1, 5)
      return { form: 'ruler', from, to: from + 10 * rng.int(2, 12), ticks: 'cm', ask: 'cm' }
    }
    case 'mm-zero':
    case 'mm-start': {
      const from = stage === 'mm-zero' ? 0 : 10 * rng.int(1, 5)
      const length = 10 * rng.int(1, 14) + rng.int(1, 9)
      return {
        form: 'ruler',
        from,
        to: from + length,
        ticks: 'mm',
        ask: rng.chance(0.5) ? 'mm' : 'cm-mm',
      }
    }
    case 'estimate': {
      if (rng.chance(0.5)) {
        const b = rng.int(2, 12)
        return { form: 'compare', a: b + rng.int(1, 6), b }
      }
      const thing = rng.pick(Object.keys(THINGS) as Thing[])
      const shift = rng.int(0, 2)
      const options = THINGS[thing].options.map((_, i, all) => all[(i + shift) % all.length]!)
      return { form: 'estimate', thing, options }
    }
  }
}

const rulerScene = (from: number, to: number, ticks: 'cm' | 'mm', label = '?'): RulerScene => ({
  type: 'ruler',
  length: rulerLength(to),
  unit: ticks,
  object: { from, to, label },
})

/** A ruler reading in mm as written: "7 cm" or "7 cm 4 mm". */
function reading(t: Toolkit, mm: number): Said {
  if (mm % 10 === 0) return sayLen(t, { mm, u: 'cm' })
  return sayMixed(t, split(mm, 'cm', 'mm'))
}

export const measureGenerator = defineGenerator({
  id: 'qty.length.measure.basic',
  skill: 'qty.length.measure',
  levels: MEASURE_LEVELS,
  generate: (level, rng): MeasureData => measureItem(level.stage, rng),
  check(d, level) {
    const problems: string[] = []
    const ruler = level.stage !== 'estimate'
    if (ruler !== (d.form === 'ruler')) problems.push('form does not fit the level')
    if (d.form === 'ruler') {
      const length = d.to - d.from
      if (d.from < 0 || length <= 0 || d.to > 300) problems.push('strip off the ruler')
      if (d.from % 10 !== 0) problems.push('strip must start at a whole cm')
      const fromZero = level.stage === 'zero' || level.stage === 'mm-zero'
      if (fromZero !== (d.from === 0)) problems.push('start does not fit the level')
      const whole = level.stage === 'zero' || level.stage === 'start'
      if (whole !== (length % 10 === 0)) problems.push('whole cm only on the first levels')
      if (whole && (d.ask !== 'cm' || d.ticks !== 'cm')) problems.push('whole cm asks in cm')
      if (!whole && d.ask === 'cm') problems.push('mm lengths ask in mm')
      if (length > (whole ? 200 : 150)) problems.push('strip too long')
    }
    if (d.form === 'compare' && (d.a <= d.b || d.b < 1 || d.a > 20))
      problems.push('A must be longer than B, at most 20 cm')
    if (d.form === 'estimate') {
      const correct = d.options.filter((o) => o.mm === THINGS[d.thing].mm).length
      if (d.options.length !== 3 || correct !== 1) problems.push('three options, one right')
    }
    return problems
  },
  answer(d) {
    if (d.form === 'estimate')
      return {
        kind: 'choice',
        count: d.options.length,
        correct: d.options.findIndex((o) => o.mm === THINGS[d.thing].mm),
      }
    if (d.form === 'compare') return { kind: 'number', value: rat(d.a - d.b) }
    const length = d.to - d.from
    if (d.ask === 'cm-mm')
      return {
        kind: 'compound',
        parts: [
          { value: Math.floor(length / 10), unit: 'cm' },
          { value: length % 10, unit: 'mm' },
        ],
      }
    return { kind: 'number', value: rat(d.ask === 'cm' ? length / 10 : length) }
  },
  bugs(d) {
    if (d.form !== 'ruler') return []
    const length = d.to - d.from
    if (d.ask === 'cm-mm') {
      return distinctBugs(compoundValue([Math.floor(length / 10), length % 10]), [
        d.from > 0
          ? {
              tag: 'qty.length.measure.end-read',
              answer: compoundValue([Math.floor(d.to / 10), d.to % 10]),
            }
          : undefined,
      ])
    }
    const unit = d.ask === 'cm' ? 10 : 1
    return distinctBugs(numberValue(length / unit), [
      d.from > 0
        ? { tag: 'qty.length.measure.end-read', answer: numberValue(d.to / unit) }
        : undefined,
      { tag: 'qty.length.measure.ticks-counted', answer: numberValue(length / unit + 1) },
    ])
  },
  render(d, t) {
    if (d.form === 'estimate')
      return {
        ...t.say(`qty.length.measure.estimate.${d.thing}`),
        input: { kind: 'choice', options: d.options.map((o) => sayLen(t, o).text) },
      }
    if (d.form === 'compare')
      return {
        ...t.say('qty.length.measure.prompt.compare'),
        scenes: [
          rulerScene(0, 10 * d.a, 'cm', 'A'),
          { ...rulerScene(0, 10 * d.b, 'cm', 'B'), length: rulerLength(10 * d.a) },
        ],
        input: { kind: 'number', unit: { text: unitText(t, 'cm') } },
      }
    const scenes = [{ ...rulerScene(d.from, d.to, d.ticks), conceal: true }]
    if (d.ask === 'cm-mm')
      return {
        ...t.say('qty.length.measure.prompt.cm-mm'),
        scenes,
        input: { kind: 'compound', units: [unitText(t, 'cm'), unitText(t, 'mm')] },
      }
    return {
      ...t.say(d.ask === 'mm' ? 'qty.length.measure.prompt.mm' : 'qty.length.measure.prompt'),
      scenes,
      input: { kind: 'number', unit: { text: unitText(t, d.ask) } },
    }
  },
  explain(d, t) {
    if (d.form === 'estimate') {
      const right = d.options.find((o) => o.mm === THINGS[d.thing].mm)!
      return [
        t.say('qty.length.measure.step.benchmark'),
        t.say(`qty.length.measure.estimate.${d.thing}.answer`, { q: sayLen(t, right) }),
      ]
    }
    if (d.form === 'compare') {
      return [
        {
          ...t.say('qty.length.measure.step.both', {
            a: sayLen(t, len(d.a, 'cm')),
            b: sayLen(t, len(d.b, 'cm')),
          }),
          scene: rulerScene(0, 10 * d.a, 'cm', 'A'),
        },
        t.say('qty.length.measure.step.longer', {
          eq: E.eq(E.sub(E.num(d.a), E.num(d.b)), E.num(d.a - d.b)),
          d: sayLen(t, len(d.a - d.b, 'cm')),
        }),
      ]
    }
    const length = d.to - d.from
    const steps: Step[] = [
      {
        ...(d.from === 0
          ? t.say('qty.length.measure.step.from-zero', { to: reading(t, d.to) })
          : t.say('qty.length.measure.step.ends', {
              from: reading(t, d.from),
              to: reading(t, d.to),
            })),
        scene: rulerScene(d.from, d.to, d.ticks, ''),
      },
    ]
    if (d.ask === 'cm') {
      if (d.from > 0)
        steps.push(
          t.say('qty.length.measure.step.take-away', {
            eq: E.eq(E.sub(E.num(d.to / 10), E.num(d.from / 10)), E.num(length / 10)),
          }),
        )
      steps.push(t.say('qty.length.measure.step.length', { l: sayLen(t, len(length / 10, 'cm')) }))
      return steps
    }
    if (d.ask === 'mm') {
      for (const mm of d.from > 0 ? [d.from, d.to] : [d.to])
        steps.push(
          t.say('qty.length.measure.step.in-mm', {
            eq: sayEq(t, reading(t, mm), sayLen(t, { mm, u: 'mm' })),
          }),
        )
      if (d.from > 0)
        steps.push(
          t.say('qty.length.measure.step.take-away', {
            eq: E.eq(E.sub(E.num(d.to), E.num(d.from)), E.num(length)),
          }),
        )
      steps.push(t.say('qty.length.measure.step.length', { l: sayLen(t, { mm: length, u: 'mm' }) }))
      return steps
    }
    if (d.from > 0)
      steps.push(
        t.say('qty.length.measure.step.take-away-cm', {
          from: sayLen(t, { mm: d.from, u: 'cm' }),
          l: reading(t, length),
        }),
      )
    steps.push(t.say('qty.length.measure.step.length', { l: reading(t, length) }))
    return steps
  },
  hints(d, t) {
    if (d.form === 'estimate')
      return [t.say('qty.length.measure.hint.imagine'), t.say('qty.length.measure.hint.benchmark')]
    if (d.form === 'compare')
      return [t.say('qty.length.measure.hint.both'), t.say('qty.length.measure.hint.longer')]
    const second =
      d.ticks === 'mm'
        ? t.say('qty.length.measure.hint.mm')
        : t.say('qty.length.measure.hint.count')
    return [t.say('qty.length.measure.hint.start'), second]
  },
  feedback(tag, d, t) {
    if (d.form !== 'ruler') return undefined
    if (tag === 'qty.length.measure.end-read')
      return t.say('qty.length.measure.feedback.end-read', { from: reading(t, d.from) })
    if (tag === 'qty.length.measure.ticks-counted')
      return t.say('qty.length.measure.feedback.ticks-counted')
    return undefined
  },
})

// Converting units --------------------------------------------------------------------

/**
 * A conversion: `from` (one length or a mixed length) into unit `to`, into the two units of
 * `into` (compound answer), or compared with `other` (choice: <, =, >).
 */
export type ConvertData =
  | { readonly form: 'convert'; readonly from: Mixed; readonly to: Unit }
  | { readonly form: 'split'; readonly from: Len; readonly into: readonly [Unit, Unit] }
  | { readonly form: 'compare'; readonly from: Mixed; readonly other: Len }

const RELS = ['lt', 'eq', 'gt'] as const
type Rel = (typeof RELS)[number]
const relOf = (a: number, b: number): Rel => (a < b ? 'lt' : a > b ? 'gt' : 'eq')

function convertAnswer(d: ConvertData) {
  switch (d.form) {
    case 'convert':
      return { kind: 'number' as const, value: valueOf({ mm: total(d.from), u: d.to }) }
    case 'split': {
      const [big, small] = split(d.from.mm, d.into[0], d.into[1]) as [Len, Len]
      return {
        kind: 'compound' as const,
        parts: [
          { value: big.mm / MM[big.u], unit: big.u },
          { value: small.mm / MM[small.u], unit: small.u },
        ],
      }
    }
    case 'compare':
      return {
        kind: 'choice' as const,
        count: 3,
        correct: RELS.indexOf(relOf(total(d.from), d.other.mm)),
      }
  }
}

function correctValue(d: ConvertData) {
  const a = convertAnswer(d)
  if (a.kind === 'number') return numberValue(a.value)
  if (a.kind === 'compound') return compoundValue(a.parts.map((p) => p.value))
  return choiceValue(a.correct)
}

/** Converting one length into `to` with the factor g instead of the right one. */
function withFactor(from: Len, to: Unit, g: number) {
  const v = valueOf(from)
  return MM[from.u] > MM[to] ? scaled(v, g) : scaled(v, 1, g)
}

/** Dividing where multiplying is right, and the other way round. */
function otherWay(from: Len, to: Unit) {
  const v = valueOf(from)
  const f = Math.max(MM[from.u], MM[to]) / Math.min(MM[from.u], MM[to])
  return MM[from.u] > MM[to] ? scaled(v, 1, f) : scaled(v, f)
}

/** The joined-digits value of a two-part mixed length, in the small unit's number. */
const joinedOf = (m: Mixed) => joined(m[0]!.mm / MM[m[0]!.u], m[1]!.mm / MM[m[1]!.u])

function convertPrompt(d: ConvertData, t: Toolkit, keypad: 'digits' | 'decimal') {
  switch (d.form) {
    case 'convert':
      return {
        ...t.say('qty.length.prompt.convert', { a: sayMixed(t, d.from), u: d.to }),
        input: { kind: 'number' as const, keypad, unit: { text: unitText(t, d.to) } },
      }
    case 'split':
      return {
        ...t.say('qty.length.prompt.split', {
          a: sayLen(t, d.from),
          big: d.into[0],
          small: d.into[1],
        }),
        input: {
          kind: 'compound' as const,
          units: [unitText(t, d.into[0]), unitText(t, d.into[1])],
        },
      }
    case 'compare': {
      const a = sayMixed(t, d.from)
      const b = sayLen(t, d.other)
      return {
        ...t.say('qty.length.prompt.compare', { a, b }),
        input: {
          kind: 'choice' as const,
          options: RELS.map((rel) => t.say('qty.length.rel', { a, b, rel }).text),
        },
      }
    }
  }
}

function convertExplain(d: ConvertData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'convert':
      return explainConvert(t, d.from, d.to)
    case 'split':
      return explainSplit(t, d.from, d.into[0], d.into[1])
    case 'compare': {
      const u = d.other.u
      const steps = explainConvert(t, d.from, u).slice(0, -1)
      const a = sayLen(t, { mm: total(d.from), u })
      const b = sayLen(t, d.other)
      steps.push(
        t.say('qty.length.step.compare', {
          rel: t.say('qty.length.rel', { a, b, rel: relOf(total(d.from), d.other.mm) }),
        }),
      )
      steps.push(
        t.say('common.result', {
          result: t.say('qty.length.rel', {
            a: sayMixed(t, d.from),
            b,
            rel: relOf(total(d.from), d.other.mm),
          }),
        }),
      )
      return steps
    }
  }
}

function convertHints(d: ConvertData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'convert': {
      const big = d.from[0]!.u
      if (d.from.length > 1)
        return [
          t.say('qty.length.hint.mixed', { big, to: d.to }),
          t.say('qty.length.hint.factor', { eq: factorEq(t, big, d.to) }),
        ]
      return [
        directionHint(t, big, d.to),
        t.say('qty.length.hint.factor', { eq: factorEq(t, big, d.to) }),
      ]
    }
    case 'split':
      return [
        t.say('qty.length.hint.split', { a: sayLen(t, d.from), big: d.into[0] }),
        t.say('qty.length.hint.factor', { eq: factorEq(t, d.into[0], d.into[1]) }),
      ]
    case 'compare':
      return [
        t.say('qty.length.hint.same-unit', { u: d.other.u }),
        t.say('qty.length.hint.factor', { eq: factorEq(t, d.from[0]!.u, d.other.u) }),
      ]
  }
}

// qty.length.units ----------------------------------------------------------------------

type UnitsStage = 'down' | 'up' | 'mixed' | 'split' | 'far'

interface UnitsLevel extends LevelDef {
  readonly stage: UnitsStage
}

const UNITS_LEVELS: readonly UnitsLevel[] = [
  {
    b: -1.2,
    stage: 'down',
    names: localized(
      'In die kleinere Einheit',
      'Vers l’unité plus petite',
      'Nell’unità più piccola',
      'Into the smaller unit',
      'En l’unitad pli pitschna',
    ),
  },
  {
    b: -0.6,
    stage: 'up',
    names: localized(
      'In die grössere Einheit',
      'Vers l’unité plus grande',
      'Nell’unità più grande',
      'Into the larger unit',
      'En l’unitad pli gronda',
    ),
  },
  {
    b: 0,
    stage: 'mixed',
    names: localized(
      'Gemischte Längen: 3 m 5 cm = 305 cm',
      `Longueurs mixtes${NBSP}: 3 m 5 cm = 305 cm`,
      'Lunghezze miste: 3 m 5 cm = 305 cm',
      'Mixed lengths: 3 m 5 cm = 305 cm',
      'Lunghezzas maschadadas: 3 m 5 cm = 305 cm',
    ),
  },
  {
    b: 0.6,
    stage: 'split',
    names: localized(
      'In zwei Einheiten zerlegen, vergleichen',
      'Décomposer en deux unités, comparer',
      'Scomporre in due unità, confrontare',
      'Splitting into two units, comparing',
      'Decumponer en duas unitads, cumparegliar',
    ),
  },
  {
    b: 1.2,
    stage: 'far',
    names: localized(
      'Über mehrere Stufen: m und mm',
      `Sur plusieurs rangs${NBSP}: m et mm`,
      'Su più passi: m e mm',
      'Across several steps: m and mm',
      'Sur pliras stgalims: m e mm',
    ),
  },
]

const NEIGHBOURS: readonly (readonly [Unit, Unit])[] = [
  ['m', 'cm'],
  ['m', 'cm'],
  ['m', 'dm'],
  ['dm', 'cm'],
  ['cm', 'mm'],
]

function unitsItem(stage: UnitsStage, rng: Rng): ConvertData {
  switch (stage) {
    case 'down': {
      const [big, small] = rng.pick(NEIGHBOURS)
      return { form: 'convert', from: [len(rng.int(2, 12), big)], to: small }
    }
    case 'up': {
      const [big, small] = rng.pick(NEIGHBOURS)
      return { form: 'convert', from: [{ mm: MM[big] * rng.int(2, 12), u: small }], to: big }
    }
    case 'mixed': {
      const [big, small] = rng.pick(NEIGHBOURS)
      const f = MM[big] / MM[small]
      const rest = f === 100 && rng.chance(0.5) ? rng.int(1, 9) : rng.int(1, f - 1)
      return {
        form: 'convert',
        from: [len(rng.int(1, 9), big), len(rest, small)],
        to: small,
      }
    }
    case 'split': {
      if (rng.chance(0.5)) {
        const [big, small] = rng.pick([
          ['m', 'cm'],
          ['m', 'cm'],
          ['cm', 'mm'],
        ] as const)
        const f = MM[big] / MM[small]
        const v = f * rng.int(1, 9) + rng.int(1, f - 1)
        return { form: 'split', from: len(v, small), into: [big, small] }
      }
      const a = rng.int(1, 9)
      const b = rng.chance(0.5) ? rng.int(1, 9) : 10 * rng.int(1, 9)
      const from: Mixed = [len(a, 'm'), len(b, 'cm')]
      const value = 100 * a + b
      const rel = rng.pick(RELS)
      const near = rng.pick([joined(a, b) * (b < 10 ? 10 : 1), value + 5 * rng.int(1, 9)])
      const other =
        rel === 'eq'
          ? value
          : rel === 'lt'
            ? Math.max(near, value + 1)
            : value - 5 * rng.int(1, Math.min(9, Math.floor((value - 1) / 5)))
      return { form: 'compare', from, other: len(other, 'cm') }
    }
    case 'far': {
      const [big, small] = rng.pick([
        ['m', 'mm'],
        ['m', 'mm'],
        ['dm', 'mm'],
      ] as const)
      const v = rng.int(2, big === 'm' ? 20 : 30)
      return rng.chance(0.5)
        ? { form: 'convert', from: [len(v, big)], to: small }
        : { form: 'convert', from: [{ mm: MM[big] * v, u: small }], to: big }
    }
  }
}

/** Bugs of the units skill (theory.md section 6). */
function unitsBugs(d: ConvertData): BugDef[] {
  const correct = correctValue(d)
  if (d.form === 'convert' && d.from.length === 1) {
    const from = d.from[0]!
    const big = Math.max(MM[from.u], MM[d.to]) / Math.min(MM[from.u], MM[d.to]) >= 100
    const ten = big ? withFactor(from, d.to, 10) : undefined
    const other = otherWay(from, d.to)
    return distinctBugs(correct, [
      ten ? { tag: 'qty.length.units.factor-ten', answer: ten } : undefined,
      other ? { tag: 'qty.length.units.wrong-direction', answer: other } : undefined,
    ])
  }
  if (d.form === 'convert') {
    const [a, b] = d.from as [Len, Len]
    const f = MM[a.u] / MM[b.u]
    const av = a.mm / MM[a.u]
    const bv = b.mm / MM[b.u]
    return distinctBugs(correct, [
      { tag: 'qty.length.units.mixed-joined', answer: numberValue(joinedOf(d.from)) },
      f === 100
        ? { tag: 'qty.length.units.factor-ten', answer: numberValue(av * 10 + bv) }
        : undefined,
    ])
  }
  if (d.form === 'split') {
    const f = MM[d.into[0]] / MM[d.into[1]]
    const v = d.from.mm / MM[d.from.u]
    return f === 100
      ? distinctBugs(correct, [
          {
            tag: 'qty.length.units.factor-ten',
            answer: compoundValue([Math.floor(v / 10), v % 10]),
          },
        ])
      : []
  }
  const wrong = relOf(joinedOf(d.from), d.other.mm / MM[d.other.u])
  return distinctBugs(correct, [
    { tag: 'qty.length.units.mixed-joined', answer: choiceValue(RELS.indexOf(wrong)) },
  ])
}

function feedbackArgs(d: ConvertData, t: Toolkit) {
  if (d.form === 'split') return { eq: factorEq(t, ...d.into), a: sayLen(t, d.from) }
  const to = d.form === 'convert' ? d.to : d.other.u
  return { eq: factorEq(t, d.from[0]!.u, to), a: sayMixed(t, d.from) }
}

export const unitsGenerator = defineGenerator({
  id: 'qty.length.units.basic',
  skill: 'qty.length.units',
  levels: UNITS_LEVELS,
  generate: (level, rng): ConvertData => unitsItem(level.stage, rng),
  check(d, level) {
    const problems: string[] = []
    const units: Unit[] =
      d.form === 'split'
        ? [d.from.u, ...d.into]
        : [...d.from.map((p) => p.u), d.form === 'convert' ? d.to : d.other.u]
    if (units.includes('km')) problems.push('no km in this skill')
    const lens =
      d.form === 'split' ? [d.from] : d.form === 'convert' ? d.from : [...d.from, d.other]
    if (lens.some((l) => l.mm <= 0 || !isWhole(l.mm, l.u))) problems.push('whole numbers only')
    if (d.form === 'convert' && !isWhole(total(d.from), d.to)) problems.push('result must be whole')
    const result = d.form === 'convert' ? total(d.from) / MM[d.to] : 0
    if (result > 100_000) problems.push('result above 100 000')
    const expected: Record<UnitsStage, ConvertData['form'][]> = {
      down: ['convert'],
      up: ['convert'],
      mixed: ['convert'],
      split: ['split', 'compare'],
      far: ['convert'],
    }
    if (!expected[level.stage].includes(d.form)) problems.push('form does not fit the level')
    if (d.form === 'convert') {
      const from = d.from[0]!.u
      const steps = zerosBetween(from, d.to)
      if (level.stage === 'mixed' && d.from.length !== 2) problems.push('mixed length expected')
      if (level.stage !== 'mixed' && d.from.length !== 1) problems.push('one length expected')
      if (level.stage === 'down' && MM[d.to] >= MM[from]) problems.push('into the smaller unit')
      if (level.stage === 'up' && MM[d.to] <= MM[from]) problems.push('into the larger unit')
      if (level.stage === 'far' && steps < 2) problems.push('several steps expected')
      if (level.stage !== 'far' && level.stage !== 'mixed' && steps > 2)
        problems.push('too many steps')
    }
    if (d.form === 'split' && split(d.from.mm, d.into[0], d.into[1])[1]!.mm === 0)
      problems.push('both parts must be non-zero')
    return problems
  },
  answer: (d) => convertAnswer(d),
  bugs: unitsBugs,
  render: (d, t) => convertPrompt(d, t, 'digits'),
  explain: convertExplain,
  hints: convertHints,
  feedback(tag, d, t) {
    const args = feedbackArgs(d, t)
    if (tag === 'qty.length.units.factor-ten') return t.say('qty.length.feedback.factor-ten', args)
    if (tag === 'qty.length.units.wrong-direction')
      return t.say('qty.length.feedback.wrong-direction', args)
    if (tag === 'qty.length.units.mixed-joined')
      return t.say('qty.length.feedback.mixed-joined', args)
    return undefined
  },
})

// qty.length.km -------------------------------------------------------------------------

export type KmData =
  | ConvertData
  | {
      readonly form: 'story'
      readonly context: 'bike' | 'school' | 'hike'
      /** First stage (km, or km and m) and second stage (m). */
      readonly first: Mixed
      readonly second: Len
    }

type KmStage = 'down' | 'up' | 'mixed' | 'split' | 'story'

interface KmLevel extends LevelDef {
  readonly stage: KmStage
}

const KM_LEVELS: readonly KmLevel[] = [
  {
    b: -1.2,
    stage: 'down',
    names: localized(
      'Kilometer in Meter',
      'Kilomètres en mètres',
      'Chilometri in metri',
      'Kilometres into metres',
      'Kilometers en meters',
    ),
  },
  {
    b: -0.6,
    stage: 'up',
    names: localized(
      'Meter in Kilometer',
      'Mètres en kilomètres',
      'Metri in chilometri',
      'Metres into kilometres',
      'Meters en kilometers',
    ),
  },
  {
    b: 0,
    stage: 'mixed',
    names: localized(
      '2 km 50 m = 2050 m',
      '2 km 50 m = 2050 m',
      '2 km 50 m = 2050 m',
      '2 km 50 m = 2050 m',
      '2 km 50 m = 2050 m',
    ),
  },
  {
    b: 0.6,
    stage: 'split',
    names: localized(
      '2350 m = 2 km 350 m',
      '2350 m = 2 km 350 m',
      '2350 m = 2 km 350 m',
      '2350 m = 2 km 350 m',
      '2350 m = 2 km 350 m',
    ),
  },
  {
    b: 1.2,
    stage: 'story',
    names: localized(
      'Strecken zusammenzählen',
      'Additionner des trajets',
      'Sommare tragitti',
      'Adding stages of a trip',
      'Sumar etappas',
    ),
  },
]

/** Metres below 1000: one, two or three digits. */
const metres = (rng: Rng) =>
  rng.weighted<number>([
    [rng.int(1, 9), 1],
    [10 * rng.int(1, 9), 2],
    [rng.int(101, 999), 2],
    [100 * rng.int(1, 9), 1],
  ])

/** Whole kilometres: 1–20 or tens up to 90. */
const wholeKm = (rng: Rng) => (rng.chance(0.7) ? rng.int(1, 20) : 10 * rng.int(3, 9))

function kmItem(stage: KmStage, rng: Rng): KmData {
  switch (stage) {
    case 'down':
      return { form: 'convert', from: [len(wholeKm(rng), 'km')], to: 'm' }
    case 'up':
      return { form: 'convert', from: [len(1000 * wholeKm(rng), 'm')], to: 'km' }
    case 'mixed':
      return { form: 'convert', from: [len(rng.int(1, 9), 'km'), len(metres(rng), 'm')], to: 'm' }
    case 'split':
      return {
        form: 'split',
        from: len(1000 * rng.int(1, 9) + metres(rng), 'm'),
        into: ['km', 'm'],
      }
    case 'story': {
      const km = rng.int(1, 6)
      const m = rng.chance(0.3) ? 0 : 50 * rng.int(1, 19)
      const first: Mixed = m === 0 ? [len(km, 'km')] : [len(km, 'km'), len(m, 'm')]
      return {
        form: 'story',
        context: rng.pick(['bike', 'school', 'hike'] as const),
        first,
        second: len(50 * rng.int(2, 19), 'm'),
      }
    }
  }
}

const storyTotal = (d: { first: Mixed; second: Len }) => total(d.first) + d.second.mm

export const kmGenerator = defineGenerator({
  id: 'qty.length.km.basic',
  skill: 'qty.length.km',
  levels: KM_LEVELS,
  generate: (level, rng): KmData => kmItem(level.stage, rng),
  check(d, level) {
    const problems: string[] = []
    const expected: Record<KmStage, KmData['form']> = {
      down: 'convert',
      up: 'convert',
      mixed: 'convert',
      split: 'split',
      story: 'story',
    }
    if (expected[level.stage] !== d.form) problems.push('form does not fit the level')
    const lens =
      d.form === 'story'
        ? [...d.first, d.second]
        : d.form === 'split'
          ? [d.from]
          : d.form === 'convert'
            ? d.from
            : [...d.from, d.other]
    if (lens.some((l) => l.mm <= 0 || !isWhole(l.mm, l.u) || (l.u !== 'km' && l.u !== 'm')))
      problems.push('whole km and m only')
    const mixed = d.form === 'story' ? d.first : d.form === 'convert' ? d.from : []
    if (mixed.length > 1 && mixed[1]!.mm >= 1_000_000) problems.push('metres below 1000 next to km')
    if (d.form === 'convert' && !isWhole(total(d.from), d.to)) problems.push('result must be whole')
    if (d.form === 'convert' && level.stage === 'mixed' && d.from.length !== 2)
      problems.push('mixed length expected')
    if (d.form === 'story' && storyTotal(d) > 10_000_000) problems.push('trip above 10 km')
    return problems
  },
  answer(d) {
    if (d.form === 'story') return { kind: 'number', value: rat(storyTotal(d), 1000) }
    return convertAnswer(d)
  },
  bugs(d) {
    const hundred = 'qty.length.km.factor-hundred'
    if (d.form === 'story') {
      const correct = numberValue(rat(storyTotal(d), 1000))
      const km = d.first[0]!.mm / 1_000_000
      const m = d.first.length > 1 ? d.first[1]!.mm / 1000 : 0
      const s = d.second.mm / 1000
      return distinctBugs(correct, [
        { tag: hundred, answer: numberValue(km * 100 + m + s) },
        m > 0
          ? { tag: 'qty.length.km.mixed-joined', answer: numberValue(joined(km, m) + s) }
          : undefined,
      ])
    }
    const correct = correctValue(d)
    if (d.form === 'split') {
      const v = d.from.mm / 1000
      return distinctBugs(correct, [
        { tag: hundred, answer: compoundValue([Math.floor(v / 100), v % 100]) },
      ])
    }
    if (d.form === 'convert' && d.from.length === 1) {
      const wrong = withFactor(d.from[0]!, d.to, 100)
      return distinctBugs(correct, [wrong ? { tag: hundred, answer: wrong } : undefined])
    }
    if (d.form === 'convert') {
      const [a, b] = d.from as [Len, Len]
      return distinctBugs(correct, [
        { tag: 'qty.length.km.mixed-joined', answer: numberValue(joinedOf(d.from)) },
        { tag: hundred, answer: numberValue((a.mm / 1_000_000) * 100 + b.mm / 1000) },
      ])
    }
    return []
  },
  render(d, t) {
    if (d.form === 'story')
      return {
        ...t.say(`qty.length.km.story.${d.context}`, {
          a: sayMixed(t, d.first),
          b: sayLen(t, d.second),
        }),
        input: { kind: 'number', keypad: 'digits', unit: { text: unitText(t, 'm') } },
      }
    return convertPrompt(d, t, 'digits')
  },
  explain(d, t) {
    if (d.form !== 'story') return convertExplain(d, t)
    const firstM: Len = { mm: total(d.first), u: 'm' }
    const result: Len = { mm: storyTotal(d), u: 'm' }
    const steps: Step[] = [t.say('qty.length.step.factor', { eq: factorEq(t, 'km', 'm') })]
    steps.push(
      t.say('qty.length.step.part', { eq: sayEq(t, sayMixed(t, d.first), sayLen(t, firstM)) }),
    )
    steps.push(
      t.say('qty.length.step.add', {
        sum: t.say('qty.length.sum', {
          a: sayLen(t, firstM),
          b: sayLen(t, d.second),
          c: sayLen(t, result),
        }),
      }),
    )
    steps.push(t.say('qty.length.km.step.trip', { r: sayLen(t, result) }))
    return steps
  },
  hints(d, t) {
    if (d.form === 'story')
      return [
        t.say('qty.length.km.hint.same-unit'),
        t.say('qty.length.hint.factor', { eq: factorEq(t, 'km', 'm') }),
      ]
    return [t.say('qty.length.km.hint.kilo'), ...convertHints(d, t).slice(1)]
  },
  feedback(tag, d, t) {
    const first = d.form === 'story' ? d.first : d.form === 'split' ? [d.from] : d.from
    if (tag === 'qty.length.km.factor-hundred') return t.say('qty.length.feedback.factor-hundred')
    if (tag === 'qty.length.km.mixed-joined')
      return t.say('qty.length.feedback.km-mixed-joined', {
        a: sayMixed(t, first),
        km: sayLen(t, first[0]!),
        m: sayLen(t, { mm: first[0]!.mm, u: 'm' }),
      })
    return undefined
  },
})

// qty.length.decimal --------------------------------------------------------------------

export type DecimalData =
  | ConvertData
  | {
      readonly form: 'add'
      /** A decimal length and a length in a smaller unit; the sum in unit `to`. */
      readonly a: Len
      readonly b: Len
      readonly to: Unit
    }

type DecimalStage = 'down' | 'up' | 'zeros' | 'mixed' | 'add'

interface DecimalLevel extends LevelDef {
  readonly stage: DecimalStage
}

const DECIMAL_LEVELS: readonly DecimalLevel[] = [
  {
    b: -1.2,
    stage: 'down',
    names: localized(
      '3.45 m = 345 cm',
      '3,45 m = 345 cm',
      '3,45 m = 345 cm',
      '3.45 m = 345 cm',
      '3,45 m = 345 cm',
    ),
  },
  {
    b: -0.6,
    stage: 'up',
    names: localized(
      '345 cm = 3.45 m',
      '345 cm = 3,45 m',
      '345 cm = 3,45 m',
      '345 cm = 3.45 m',
      '345 cm = 3,45 m',
    ),
  },
  {
    b: 0,
    stage: 'zeros',
    names: localized(
      'Mit Nullen: 2.05 km, 0.7 m',
      `Avec des zéros${NBSP}: 2,05 km, 0,7 m`,
      'Con zeri: 2,05 km, 0,7 m',
      'With zeros: 2.05 km, 0.7 m',
      'Cun nullas: 2,05 km, 0,7 m',
    ),
  },
  {
    b: 0.6,
    stage: 'mixed',
    names: localized(
      '2 m 5 cm = 2.05 m',
      '2 m 5 cm = 2,05 m',
      '2 m 5 cm = 2,05 m',
      '2 m 5 cm = 2.05 m',
      '2 m 5 cm = 2,05 m',
    ),
  },
  {
    b: 1.2,
    stage: 'add',
    names: localized(
      'Längen in verschiedenen Einheiten addieren',
      'Additionner des longueurs en unités différentes',
      'Sommare lunghezze in unità diverse',
      'Adding lengths in different units',
      'Sumar lunghezzas en unitads differentas',
    ),
  },
]

const DECIMAL_PAIRS: readonly (readonly [Unit, Unit])[] = [
  ['m', 'cm'],
  ['m', 'cm'],
  ['cm', 'mm'],
  ['km', 'm'],
  ['m', 'mm'],
]

/** A decimal in `big` with exactly `places` places (last digit not 0), as mm. */
function decimalMm(rng: Rng, big: Unit, whole: number, places: number): number {
  const scale = 10 ** places
  const frac = rng.int(1, scale - 1)
  const last = frac % 10 === 0 ? frac + 1 : frac
  return (whole * scale + last) * (MM[big] / scale)
}

function decimalItem(stage: DecimalStage, rng: Rng): DecimalData {
  switch (stage) {
    case 'down': {
      const [big, small] = rng.pick(DECIMAL_PAIRS)
      const z = zerosBetween(big, small)
      const places = rng.int(1, z)
      return {
        form: 'convert',
        from: [{ mm: decimalMm(rng, big, rng.int(1, 9), places), u: big }],
        to: small,
      }
    }
    case 'up': {
      const [big, small] = rng.pick(DECIMAL_PAIRS)
      const f = MM[big] / MM[small]
      const below = f === 10 ? rng.int(1, 9) : rng.int(11, f - 1)
      const v = rng.chance(0.25) ? below : f * rng.int(1, 9) + rng.int(1, f - 1)
      return { form: 'convert', from: [len(v, small)], to: big }
    }
    case 'zeros': {
      const kind = rng.int(0, 3)
      if (kind === 0) {
        // 2.05 km, 3.008 km → m
        const rest = rng.pick([10 * rng.int(1, 9), rng.int(1, 9)])
        return {
          form: 'convert',
          from: [{ mm: (1000 * rng.int(1, 9) + rest) * 1000, u: 'km' }],
          to: 'm',
        }
      }
      if (kind === 1) {
        // 0.7 m, 3.08 m → cm
        const mm = rng.chance(0.5) ? 100 * rng.int(1, 9) : 1000 * rng.int(1, 9) + 10 * rng.int(1, 9)
        return { form: 'convert', from: [{ mm, u: 'm' }], to: 'cm' }
      }
      if (kind === 2) {
        // 45 mm, 8 cm → m
        return rng.chance(0.5)
          ? { form: 'convert', from: [len(rng.int(11, 99), 'mm')], to: 'm' }
          : { form: 'convert', from: [len(rng.int(1, 9), 'cm')], to: 'm' }
      }
      // 0.6 km, 0.05 km → m; 50 m → km
      return rng.chance(0.5)
        ? { form: 'convert', from: [{ mm: 100_000 * rng.int(1, 9), u: 'km' }], to: 'm' }
        : { form: 'convert', from: [len(10 * rng.int(1, 9), 'm')], to: 'km' }
    }
    case 'mixed': {
      const [big, small] = rng.pick([
        ['m', 'cm'],
        ['m', 'cm'],
        ['km', 'm'],
        ['cm', 'mm'],
      ] as const)
      const f = MM[big] / MM[small]
      const rest = f === 10 ? rng.int(1, 9) : rng.chance(0.6) ? rng.int(1, 9) : rng.int(1, f - 1)
      return {
        form: 'convert',
        from: [len(rng.int(1, 9), big), len(f === 1000 && rest < 10 ? rest * 10 : rest, small)],
        to: big,
      }
    }
    case 'add': {
      const [big, small] = rng.pick([
        ['m', 'cm'],
        ['m', 'cm'],
        ['km', 'm'],
      ] as const)
      const places = rng.int(1, 2)
      const a: Len = { mm: decimalMm(rng, big, rng.int(1, 5), places), u: big }
      const b = big === 'km' ? len(50 * rng.int(1, 19), 'm') : len(rng.int(5, 95), 'cm')
      return { form: 'add', a, b, to: rng.chance(0.65) ? small : big }
    }
  }
}

const addTotal = (d: { a: Len; b: Len }) => d.a.mm + d.b.mm

function decimalBugs(d: DecimalData): BugDef[] {
  if (d.form === 'add') {
    const correct = numberValue(valueOf({ mm: addTotal(d), u: d.to }))
    if (MM[d.to] >= MM[d.a.u]) return []
    const f = MM[d.a.u] / MM[d.to]
    const v = valueOf(d.a)
    const whole = Math.floor(v.n / v.d)
    const places = placesOf(d.a.mm, d.a.u)
    const digits = Math.round((d.a.mm - whole * MM[d.a.u]) / (MM[d.a.u] / 10 ** places))
    const bTo = R.toNumber(rat(d.b.mm, MM[d.to]))
    return distinctBugs(correct, [
      places < zerosBetween(d.a.u, d.to)
        ? {
            tag: 'qty.length.decimal.digits-as-unit',
            answer: numberValue(whole * f + digits + bTo),
          }
        : undefined,
      f === 1000
        ? {
            tag: 'qty.length.decimal.wrong-factor',
            answer: numberValue(R.add(R.mul(valueOf(d.a), rat(100)), rat(d.b.mm, MM[d.to]))),
          }
        : undefined,
    ])
  }
  const correct = correctValue(d)
  if (d.form !== 'convert') return []
  if (d.from.length === 2) {
    // Mixed → decimal in the big unit: a + b/10 (f = 100) or a + b/100 (f = 1000).
    const [a, b] = d.from as [Len, Len]
    const f = MM[a.u] / MM[b.u]
    const av = a.mm / MM[a.u]
    const bv = b.mm / MM[b.u]
    const dropped =
      f === 100 && bv < 10
        ? rat(av * 10 + bv, 10)
        : f === 1000 && bv < 100
          ? rat(av * 100 + bv, 100)
          : undefined
    return distinctBugs(correct, [
      dropped
        ? { tag: 'qty.length.decimal.zero-dropped', answer: numberValue(dropped) }
        : undefined,
    ])
  }
  const from = d.from[0]!
  const f = Math.max(MM[from.u], MM[d.to]) / Math.min(MM[from.u], MM[d.to])
  const down = MM[from.u] > MM[d.to]
  const bugs: (BugDef | undefined)[] = []
  if (down) {
    const v = valueOf(from)
    const whole = Math.floor(v.n / v.d)
    const places = placesOf(from.mm, from.u)
    if (places > 0 && places < zerosBetween(from.u, d.to)) {
      const digits = Math.round((from.mm - whole * MM[from.u]) / (MM[from.u] / 10 ** places))
      bugs.push({
        tag: 'qty.length.decimal.digits-as-unit',
        answer: numberValue(whole * f + digits),
      })
    }
  } else {
    // Smaller → decimal: the rest written right after the point.
    const whole = Math.floor(from.mm / MM[d.to])
    const rest = (from.mm - whole * MM[d.to]) / MM[from.u]
    if (whole > 0 && rest > 0 && ((f === 100 && rest < 10) || (f === 1000 && rest < 100)))
      bugs.push({
        tag: 'qty.length.decimal.zero-dropped',
        answer: numberValue(rat(whole * (f / 10) + rest, f / 10)),
      })
  }
  const wrongFactor =
    (from.u === 'km' && d.to === 'm') ||
    (from.u === 'm' && d.to === 'km') ||
    (from.u === 'm' && d.to === 'mm') ||
    (from.u === 'mm' && d.to === 'm')
  if (wrongFactor) {
    const w = withFactor(from, d.to, 100)
    if (w) bugs.push({ tag: 'qty.length.decimal.wrong-factor', answer: w })
  }
  return distinctBugs(correct, bugs)
}

export const decimalGenerator = defineGenerator({
  id: 'qty.length.decimal.basic',
  skill: 'qty.length.decimal',
  levels: DECIMAL_LEVELS,
  generate: (level, rng): DecimalData => decimalItem(level.stage, rng),
  check(d, level) {
    const problems: string[] = []
    const expectedAdd = level.stage === 'add'
    if (expectedAdd !== (d.form === 'add')) problems.push('form does not fit the level')
    if (d.form === 'add') {
      if (placesOf(addTotal(d), d.to) > 3) problems.push('at most three decimal places')
      if (MM[d.b.u] >= MM[d.a.u]) problems.push('second length in a smaller unit')
      return problems
    }
    if (d.form !== 'convert') return ['conversion expected']
    const from = d.from
    if (from.some((l) => l.mm <= 0)) problems.push('lengths must be positive')
    const result = total(from)
    if (placesOf(result, d.to) > 3 || from.some((l) => placesOf(l.mm, l.u) > 3))
      problems.push('at most three decimal places')
    const decimalIn = from.some((l) => !isWhole(l.mm, l.u))
    const decimalOut = !isWhole(result, d.to)
    if (!decimalIn && !decimalOut) problems.push('a decimal is expected')
    if (level.stage === 'down' && (!decimalIn || MM[d.to] >= MM[from[0]!.u]))
      problems.push('decimal into a smaller unit')
    if (level.stage === 'up' && (decimalIn || MM[d.to] <= MM[from[0]!.u]))
      problems.push('whole into a larger unit')
    if (level.stage === 'mixed' && from.length !== 2) problems.push('mixed length expected')
    if (level.stage !== 'mixed' && from.length !== 1) problems.push('one length expected')
    return problems
  },
  answer(d) {
    if (d.form === 'add') return { kind: 'number', value: valueOf({ mm: addTotal(d), u: d.to }) }
    return convertAnswer(d)
  },
  bugs: decimalBugs,
  render(d, t) {
    if (d.form === 'add')
      return {
        ...t.say('qty.length.decimal.prompt.add', {
          a: sayLen(t, d.a),
          b: sayLen(t, d.b),
          u: d.to,
        }),
        input: { kind: 'number', keypad: 'decimal', unit: { text: unitText(t, d.to) } },
      }
    return convertPrompt(d, t, 'decimal')
  },
  explain(d, t) {
    if (d.form !== 'add') return convertExplain(d, t)
    const result: Len = { mm: addTotal(d), u: d.to }
    const steps: Step[] = [t.say('qty.length.decimal.step.same-unit', { u: d.to })]
    for (const l of [d.a, d.b])
      if (l.u !== d.to)
        steps.push(
          t.say('qty.length.step.part', {
            eq: sayEq(t, sayLen(t, l), sayLen(t, { mm: l.mm, u: d.to })),
          }),
        )
    steps.push(
      t.say('common.result', {
        result: t.say('qty.length.sum', {
          a: sayLen(t, { mm: d.a.mm, u: d.to }),
          b: sayLen(t, { mm: d.b.mm, u: d.to }),
          c: sayLen(t, result),
        }),
      }),
    )
    return steps
  },
  hints(d, t) {
    if (d.form === 'add')
      return [
        t.say('qty.length.decimal.hint.same-unit', { u: d.to }),
        t.say('qty.length.hint.factor', { eq: factorEq(t, d.a.u, d.b.u) }),
      ]
    if (d.form === 'convert' && d.from.length === 1)
      return [
        t.say('qty.length.decimal.hint.table'),
        t.say('qty.length.hint.factor', { eq: factorEq(t, d.from[0]!.u, d.to) }),
      ]
    return convertHints(d, t)
  },
  feedback(tag, d, t) {
    if (tag === 'qty.length.decimal.digits-as-unit')
      return t.say('qty.length.feedback.digits-as-unit')
    if (tag === 'qty.length.decimal.zero-dropped') return t.say('qty.length.feedback.zero-dropped')
    if (tag === 'qty.length.decimal.wrong-factor') {
      const u = d.form === 'add' ? d.a.u : d.form === 'convert' ? d.from[0]!.u : 'm'
      const to = d.form === 'add' ? d.to : d.form === 'convert' ? d.to : 'mm'
      return t.say('qty.length.feedback.wrong-factor', { eq: factorEq(t, u, to) })
    }
    return undefined
  },
})

export const generators = [measureGenerator, unitsGenerator, kmGenerator, decimalGenerator]
