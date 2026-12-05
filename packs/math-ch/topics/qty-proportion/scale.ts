/**
 * qty.scale: map → reality at 1 : 25 000 and 1 : 50 000 in m (L1), in km (L2), reality → map in cm
 * (L3), finding n of 1 : n (L4), and (extended) plans 1 : 50 and 1 : 100 and drawings enlarged
 * 2 : 1 to 10 : 1 (L5). Lengths are given in the text; there is no map scene yet (theory note
 * section 10). Lengths are kept in mm, so everything stays whole.
 */
import { R, rat, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type InputSpec,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { unitInput } from './shared.ts'

export type ScaleForm = 'to-real' | 'to-map' | 'find-n' | 'enlarge'
type Stage = 'map-m' | 'map-km' | 'to-map' | 'find-n' | 'plan'
type Unit = 'm' | 'km'

export interface ScaleData {
  readonly form: ScaleForm
  /** Scale 1 : n (enlarge: n : 1). */
  readonly n: number
  /** Length on the map, plan or drawing, in mm. */
  readonly mapMm: number
  /** Length in reality, in mm. */
  readonly realMm: number
  /** to-real: the asked unit; to-map and find-n: the unit the real length is given in. */
  readonly unit: Unit
}

interface ScaleLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly ScaleLevel[] = [
  {
    b: -1.2,
    stage: 'map-m',
    names: localized(
      'Karte → Wirklichkeit in m',
      'Carte → réalité en m',
      'Carta → realtà in m',
      'Map → reality in m',
      'Charta → realitad en m',
    ),
  },
  {
    b: -0.5,
    stage: 'map-km',
    names: localized(
      'Karte → Wirklichkeit in km',
      'Carte → réalité en km',
      'Carta → realtà in km',
      'Map → reality in km',
      'Charta → realitad en km',
    ),
  },
  {
    b: 0.2,
    stage: 'to-map',
    names: localized(
      'Wirklichkeit → Karte in cm',
      'Réalité → carte en cm',
      'Realtà → carta in cm',
      'Reality → map in cm',
      'Realitad → charta en cm',
    ),
  },
  {
    b: 0.9,
    stage: 'find-n',
    names: localized(
      'Massstab bestimmen',
      'Trouver l’échelle',
      'Trovare la scala',
      'Finding the scale',
      'Chattar la scala',
    ),
  },
  {
    b: 1.5,
    stage: 'plan',
    extended: true,
    names: localized(
      'Pläne 1 : 50 und 1 : 100, Vergrösserungen',
      'Plans 1 : 50 et 1 : 100, agrandissements',
      'Piante 1 : 50 e 1 : 100, ingrandimenti',
      'Plans 1 : 50 and 1 : 100, enlargements',
      'Plans 1 : 50 e 1 : 100, engrondiments',
    ),
  },
]

const MAP_SCALES = [25000, 50000, 100000]
const FIND_SCALES = [1000, 2000, 5000, 10000, 20000, 25000, 50000, 100000]

/** Map length 1 to `maxCm` cm in half centimetres, in mm. */
const halves = (rng: Rng, maxCm: number) => 5 * rng.int(2, 2 * maxCm)

function generate(stage: Stage, rng: Rng): ScaleData {
  switch (stage) {
    case 'map-m': {
      const n = rng.pick([25000, 50000])
      const mapMm = halves(rng, 12)
      return { form: 'to-real', n, mapMm, realMm: mapMm * n, unit: 'm' }
    }
    case 'map-km': {
      for (;;) {
        const n = rng.pick(MAP_SCALES)
        const mapMm = halves(rng, 20)
        // At most two decimals in km.
        if ((mapMm * n) % 10000 === 0) {
          return { form: 'to-real', n, mapMm, realMm: mapMm * n, unit: 'km' }
        }
      }
    }
    case 'to-map': {
      const n = rng.pick(MAP_SCALES)
      const mapMm = halves(rng, 20)
      const realMm = mapMm * n
      const unit: Unit = realMm % 100000 === 0 && rng.chance(0.6) ? 'km' : 'm'
      return { form: 'to-map', n, mapMm, realMm, unit }
    }
    case 'find-n': {
      const n = rng.pick(FIND_SCALES)
      const mapMm = 10 * rng.int(1, 15)
      const realMm = mapMm * n
      const unit: Unit = realMm % 100000 === 0 && realMm >= 1000000 ? 'km' : 'm'
      return { form: 'find-n', n, mapMm, realMm, unit }
    }
    case 'plan': {
      const form = rng.pick(['to-real', 'to-map', 'enlarge'] as const)
      if (form === 'enlarge') {
        const n = rng.pick([2, 5, 10])
        const realMm = rng.int(2, n === 10 ? 15 : 30)
        return { form, n, mapMm: n * realMm, realMm, unit: 'm' }
      }
      const n = rng.pick([50, 100])
      const mapMm = halves(rng, 20)
      return { form, n, mapMm, realMm: mapMm * n, unit: 'm' }
    }
  }
}

const stageOf = (d: ScaleData): Stage => {
  if (d.form === 'enlarge' || d.n <= 100) return 'plan'
  if (d.form === 'to-real') return d.unit === 'm' ? 'map-m' : 'map-km'
  return d.form
}

/** The real length in the unit u. */
const inUnit = (realMm: number, u: Unit | 'cm' | 'mm'): Rational =>
  rat(realMm, { mm: 1, cm: 10, m: 1000, km: 1000000 }[u])

function answerValue(d: ScaleData): Rational {
  switch (d.form) {
    case 'to-real':
      return inUnit(d.realMm, d.unit)
    case 'to-map':
      return rat(d.mapMm, 10)
    case 'find-n':
      return rat(d.n)
    case 'enlarge':
      return rat(d.realMm)
  }
}

/** "1 : 25'000", read "1 zu 25'000"; enlargements "10 : 1". */
const scaleOf = (t: Toolkit, d: ScaleData): Said =>
  t.say(d.form === 'enlarge' ? 'qty.scale.ratio.enlarge' : 'qty.scale.ratio', { n: d.n })

/** "3.5 km", "750 m", "4 cm". */
const len = (t: Toolkit, v: Rational | number, u: Unit | 'cm' | 'mm'): Said =>
  t.say(`qty.scale.len.${u}`, { v })

const where = (d: ScaleData) => (d.n <= 100 ? 'plan' : 'map')

/** Real length converted to cm: "3 km = 3000 m = 300'000 cm". */
function toCmStep(t: Toolkit, d: ScaleData): Step {
  return t.say(`qty.scale.step.to-cm.${d.unit}`, {
    r: len(t, inUnit(d.realMm, d.unit), d.unit),
    m: len(t, inUnit(d.realMm, 'm'), 'm'),
    cm: len(t, inUnit(d.realMm, 'cm'), 'cm'),
  })
}

export const scaleGenerator = defineGenerator({
  id: 'qty.scale.basic',
  skill: 'qty.scale',
  levels: LEVELS,
  generate: (level, rng): ScaleData => generate(level.stage, rng),
  check(d, level) {
    const problems: string[] = []
    if (stageOf(d) !== level.stage) problems.push(`item is not of the stage ${level.stage}`)
    if (d.form === 'enlarge') {
      if (d.mapMm !== d.n * d.realMm) problems.push('drawing = n · reality')
    } else if (d.realMm !== d.mapMm * d.n) problems.push('reality = n · map')
    if (d.form !== 'enlarge' && (d.mapMm < 5 || d.mapMm > 200 || d.mapMm % 5 !== 0))
      problems.push('map length 0.5 to 20 cm in half centimetres')
    if ((R.decimalPlaces(answerValue(d)) ?? 99) > 2) problems.push('at most two decimals')
    return problems
  },
  answer: (d) => ({ kind: 'number', value: answerValue(d) }),
  bugs(d) {
    const correct = numberValue(answerValue(d))
    switch (d.form) {
      case 'to-real':
        return distinctBugs(
          correct,
          d.unit === 'm'
            ? [
                {
                  tag: 'qty.scale.unit-not-converted',
                  answer: numberValue(inUnit(d.realMm, 'cm')),
                },
                { tag: 'qty.scale.unit-step-wrong', answer: numberValue(rat(d.realMm, 100)) },
                { tag: 'qty.scale.unit-step-wrong', answer: numberValue(rat(d.realMm, 10000)) },
                { tag: 'qty.scale.direction-swapped', answer: numberValue(rat(d.mapMm, 10 * d.n)) },
              ]
            : [
                {
                  tag: 'qty.scale.unit-not-converted',
                  answer: numberValue(inUnit(d.realMm, 'cm')),
                },
                { tag: 'qty.scale.unit-not-converted', answer: numberValue(inUnit(d.realMm, 'm')) },
                { tag: 'qty.scale.unit-step-wrong', answer: numberValue(rat(d.realMm, 10000)) },
                { tag: 'qty.scale.direction-swapped', answer: numberValue(rat(d.mapMm, 10 * d.n)) },
              ],
        )
      case 'to-map':
        return distinctBugs(correct, [
          { tag: 'qty.scale.direction-swapped', answer: numberValue((d.realMm / 10) * d.n) },
        ])
      case 'find-n':
        return distinctBugs(correct, [
          {
            tag: 'qty.scale.units-mixed',
            answer: numberValue(rat(10 * d.realMm, (d.unit === 'm' ? 1000 : 1000000) * d.mapMm)),
          },
          { tag: 'qty.scale.unit-step-wrong', answer: numberValue(rat(d.n, 10)) },
          { tag: 'qty.scale.unit-step-wrong', answer: numberValue(10 * d.n) },
        ])
      case 'enlarge':
        return distinctBugs(correct, [
          { tag: 'qty.scale.direction-swapped', answer: numberValue(d.mapMm * d.n) },
        ])
    }
  },
  render(d, t) {
    const s = scaleOf(t, d)
    const a = len(t, rat(d.mapMm, 10), 'cm')
    let input: InputSpec
    let said: Said
    switch (d.form) {
      case 'to-real':
        said = t.say(`qty.scale.prompt.to-real.${where(d)}`, { s, a, unit: d.unit })
        input = unitInput(t.msg(`qty.prop.unit.${d.unit}`))
        break
      case 'to-map':
        said = t.say(`qty.scale.prompt.to-map.${where(d)}`, {
          s,
          r: len(t, inUnit(d.realMm, d.unit), d.unit),
        })
        input = unitInput(t.msg('qty.prop.unit.cm'))
        break
      case 'find-n':
        said = t.say('qty.scale.prompt.find-n', { a, r: len(t, inUnit(d.realMm, d.unit), d.unit) })
        input = { kind: 'number', keypad: 'digits', before: '1 :' }
        break
      case 'enlarge':
        said = t.say('qty.scale.prompt.enlarge', { s, a })
        input = unitInput(t.msg('qty.prop.unit.mm'))
        break
    }
    return { ...said, input }
  },
  explain(d, t) {
    const s = scaleOf(t, d)
    const a = len(t, rat(d.mapMm, 10), 'cm')
    switch (d.form) {
      case 'to-real': {
        const steps: Step[] = [
          t.say(`qty.scale.step.means.${where(d)}`, { s, n: d.n }),
          t.say('qty.scale.step.times', {
            a: rat(d.mapMm, 10),
            n: d.n,
            cm: len(t, inUnit(d.realMm, 'cm'), 'cm'),
          }),
          t.say('qty.scale.step.to-m', {
            cm: len(t, inUnit(d.realMm, 'cm'), 'cm'),
            m: len(t, inUnit(d.realMm, 'm'), 'm'),
          }),
        ]
        if (d.unit === 'km') {
          steps.push(
            t.say('qty.scale.step.to-km', {
              m: len(t, inUnit(d.realMm, 'm'), 'm'),
              km: len(t, inUnit(d.realMm, 'km'), 'km'),
            }),
          )
        }
        return steps
      }
      case 'to-map':
        return [
          toCmStep(t, d),
          t.say(`qty.scale.step.divide.${where(d)}`, {
            n: d.n,
            cm: inUnit(d.realMm, 'cm'),
            a,
          }),
        ]
      case 'find-n':
        return [
          toCmStep(t, d),
          t.say('qty.scale.step.ratio', {
            cm: inUnit(d.realMm, 'cm'),
            a: rat(d.mapMm, 10),
            n: d.n,
          }),
          t.say('qty.scale.step.scale', { s }),
        ]
      case 'enlarge':
        return [
          t.say('qty.scale.step.enlarge', { s, n: d.n }),
          t.say('qty.scale.step.mm', { a, mm: len(t, d.mapMm, 'mm') }),
          t.say('qty.scale.step.shrink', {
            mm: d.mapMm,
            n: d.n,
            r: len(t, d.realMm, 'mm'),
          }),
        ]
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'to-real':
        return [
          t.say(`qty.scale.hint.times.${where(d)}`, { n: d.n }),
          t.say('qty.scale.hint.unit', { unit: d.unit }),
        ]
      case 'to-map':
        return [t.say(`qty.scale.hint.divide.${where(d)}`, { n: d.n }), t.say('qty.scale.hint.cm')]
      case 'find-n':
        return [
          t.say('qty.scale.hint.same-unit'),
          t.say('qty.scale.hint.ratio', {
            a: rat(d.mapMm, 10),
            cm: inUnit(d.realMm, 'cm'),
          }),
        ]
      case 'enlarge':
        return [
          t.say('qty.scale.hint.bigger', { n: d.n }),
          t.say('qty.scale.hint.mm', { a: rat(d.mapMm, 10), mm: d.mapMm }),
        ]
    }
  },
  feedback(tag, d, t) {
    if (tag === 'qty.scale.unit-not-converted')
      return t.say('qty.scale.feedback.unit-not-converted', { unit: d.unit })
    if (tag === 'qty.scale.unit-step-wrong') return t.say('qty.scale.feedback.unit-step-wrong')
    if (tag === 'qty.scale.direction-swapped')
      return t.say(`qty.scale.feedback.direction-swapped.${d.form}`, { n: d.n, where: where(d) })
    if (tag === 'qty.scale.units-mixed') return t.say('qty.scale.feedback.units-mixed')
    return undefined
  },
})
