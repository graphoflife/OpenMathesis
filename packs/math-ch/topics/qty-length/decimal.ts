/**
 * Lengths as decimals (`qty.length.decimal`): decimal → smaller unit (3.45 m = 345 cm); smaller
 * unit → decimal; with zeros in the gaps (2.05 km, 0.7 m, 45 mm = 0.045 m); mixed → decimal (2 m 5
 * cm = 2.05 m); adding two lengths in different units.
 */
import { R, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Step,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, NBSP, numberValue } from '../../src/lib.ts'
import {
  factorEq,
  isWhole,
  type Len,
  len,
  MM,
  placesOf,
  sayEq,
  sayLen,
  total,
  type Unit,
  unitText,
  valueOf,
  zerosBetween,
} from './length.ts'
import {
  convertAnswer,
  type ConvertData,
  convertExplain,
  convertHints,
  convertPrompt,
  correctValue,
  withFactor,
} from './common.ts'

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
