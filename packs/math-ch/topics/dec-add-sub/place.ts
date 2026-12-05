/**
 * Decimal place value (theory.md sections 3 and 6): tenths, then hundredths
 * with zeros inside (3.05), then thousandths and the value of a digit, then
 * composing and counting (3 + 0.4 + 0.05; 0.45 is 45 hundredths). The
 * place-value table of section 4 is the picture of every item.
 */
import { E, rat, type AnswerValue, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  decimalDigitsOf,
  decTable,
  decValue,
  digitAt,
  placeName,
  ten,
  wholeDigitCount,
  wholeOf,
  type Dec,
} from './numbers.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/**
 * 'table': which number the table shows. 'words': "3 ones and 5 hundredths" as
 * a decimal. 'digit': the value of the digit at `place` (four choices, the
 * places of the options in `options`). 'compose': 3 + 0.4 + 0.05 as one
 * number. 'count': how many units of the last place x is (0.45 = 45
 * hundredths). 'missing': 3.45 = 3 + □ + 0.05, the part at `place` asked.
 */
export type PlaceForm = 'table' | 'words' | 'digit' | 'compose' | 'count' | 'missing'

export interface PlaceValueData {
  readonly form: PlaceForm
  /** The number, without trailing zeros. */
  readonly x: Dec
  /** 'digit' and 'missing': the asked place (0 ones, −1 tenths …); otherwise 0. */
  readonly place: number
  /** 'digit': the place of each option's value, in the order shown; otherwise empty. */
  readonly options: readonly number[]
}

type PlaceStage = 'tenths' | 'hundredths' | 'thousandths' | 'compose'

interface PlaceLevel extends LevelDef {
  readonly stage: PlaceStage
  readonly forms: readonly PlaceForm[]
}

const LEVELS: readonly PlaceLevel[] = [
  {
    b: -1.1,
    stage: 'tenths',
    forms: ['table', 'words'],
    names: same('Zehntel', 'Dixièmes', 'Decimi', 'Tenths', 'Dieschavels'),
  },
  {
    b: -0.4,
    stage: 'hundredths',
    forms: ['table', 'words', 'digit'],
    names: same(
      'Hundertstel, auch mit Nullen: 3.05',
      'Centièmes, aussi avec des zéros : 3,05',
      'Centesimi, anche con zeri: 3,05',
      'Hundredths, also with zeros: 3.05',
      'Tschientavels, er cun nullas: 3.05',
    ),
  },
  {
    b: 0.3,
    stage: 'thousandths',
    forms: ['table', 'words', 'digit'],
    names: same(
      'Tausendstel und der Wert einer Ziffer',
      'Millièmes et valeur d’un chiffre',
      'Millesimi e valore di una cifra',
      'Thousandths and the value of a digit',
      'Millavels e la valur d’ina cifra',
    ),
  },
  {
    b: 0.9,
    stage: 'compose',
    forms: ['compose', 'count', 'missing'],
    names: same(
      'Zerlegen und zusammensetzen: 3 + 0.4 + 0.05',
      'Décomposer et composer : 3 + 0,4 + 0,05',
      'Scomporre e comporre: 3 + 0,4 + 0,05',
      'Splitting and composing: 3 + 0.4 + 0.05',
      'Decumponer e cumponer: 3 + 0.4 + 0.05',
    ),
  },
]

// Numbers ----------------------------------------------------------------------------

/** The places of x that hold a digit other than 0, from the left. */
function nonZeroPlaces(x: Dec): number[] {
  const out: number[] = []
  for (let k = wholeDigitCount(x) - 1; k >= -x.p; k--) if (digitAt(x, k) !== 0) out.push(k)
  return out
}

/** A 0 after the point that stands before a digit other than 0 (3.05, 4.205). */
const hasInnerZero = (x: Dec): boolean => {
  for (let k = -1; k > -x.p; k--) if (digitAt(x, k) === 0) return true
  return false
}

/** The value of a digit at place k: 4 at −1 is 0.4. */
const digitValue = (digit: number, k: number) =>
  k >= 0 ? rat(digit * ten(k)) : rat(digit, ten(-k))

/** x with every 0 deleted that stands after the point before a digit other than 0 (3.05 → 3.5). */
function zeroDropped(x: Dec): Dec {
  const digits = String(decimalDigitsOf(x))
    .padStart(x.p, '0')
    .replace(/0+(?=[1-9])/g, '')
  return { m: wholeOf(x) * ten(digits.length) + Number(digits), p: digits.length }
}

/** The parts of x by place, the summands of composing: 3.45 → 3, 0.4, 0.05 (the whole part in one). */
function partsOf(x: Dec): { readonly k: number; readonly value: Expr }[] {
  const out: { k: number; value: Expr }[] = []
  if (wholeOf(x) > 0) out.push({ k: 0, value: E.num(wholeOf(x)) })
  for (let k = -1; k >= -x.p; k--) {
    const d = digitAt(x, k)
    if (d !== 0) out.push({ k, value: E.num(digitValue(d, k)) })
  }
  return out
}

/** The option places for the digit at k: its own, one left, one right (or two left), the mirror (tenths → tens). */
function optionPlaces(k: number): number[] {
  return [k, k + 1, k - 1 >= -3 ? k - 1 : k + 2, -k]
}

/** The asked digit of a 'digit' item. */
const askedDigit = (d: PlaceValueData) => digitAt(d.x, d.place)

/** True if the digit at place k occurs only once in x. */
function uniqueDigit(x: Dec, k: number): boolean {
  const digit = digitAt(x, k)
  let count = 0
  for (let j = wholeDigitCount(x) - 1; j >= -x.p; j--) if (digitAt(x, j) === digit) count++
  return count === 1
}

// Levels ---------------------------------------------------------------------------------

const PLACES: Readonly<Record<Exclude<PlaceStage, 'compose'>, number>> = {
  tenths: 1,
  hundredths: 2,
  thousandths: 3,
}

function problems(d: PlaceValueData, level: PlaceLevel): string[] {
  const out: string[] = []
  const { x } = d
  if (!Number.isInteger(x.m) || x.m <= 0 || !Number.isInteger(x.p) || x.p < 1 || x.p > 3) {
    return ['the number is not a positive decimal with one to three places']
  }
  if (x.m % 10 === 0) out.push('the number has a trailing zero')
  if (x.m >= 100000 || wholeOf(x) >= 100) out.push('the number is too large')
  if (!level.forms.includes(d.form)) out.push(`form ${d.form} is not used on this level`)
  if (level.stage !== 'compose' && x.p !== PLACES[level.stage]) {
    out.push('the number of decimal places does not fit the level')
  }
  switch (d.form) {
    case 'digit': {
      const sorted = [...d.options].sort((a, b) => a - b)
      const expected = optionPlaces(d.place).sort((a, b) => a - b)
      if (d.place >= 0 || d.place < -x.p) out.push('the asked digit is not after the point')
      else if (digitAt(x, d.place) === 0) out.push('the asked digit is 0')
      else if (!uniqueDigit(x, d.place)) out.push('the asked digit occurs twice')
      if (sorted.join() !== expected.join()) out.push('options are not the four places')
      break
    }
    case 'missing':
      if (d.place >= 0 || digitAt(x, d.place) === 0)
        out.push('the missing part is not a decimal digit')
      if (partsOf(x).length < 3) out.push('fewer than three parts')
      if (d.options.length > 0) out.push('options only for digit items')
      break
    case 'count':
      if (x.m < 10) out.push('the count is a single digit')
      if (d.place !== 0 || d.options.length > 0) out.push('count items have no place')
      break
    case 'compose':
      if (partsOf(x).length < 2 || wholeOf(x) === 0)
        out.push('fewer than two parts or no whole part')
      if (d.place !== 0 || d.options.length > 0) out.push('compose items have no place')
      break
    default:
      if (d.place !== 0 || d.options.length > 0) out.push('no place or options here')
      if (d.form === 'words' && nonZeroPlaces(x).length < 2) out.push('fewer than two parts')
  }
  return out
}

/** A random decimal with p places below 100: whole part, then digits; `zero` puts a 0 inside. */
function randomDec(rng: Rng, p: number, wholeMax: number, zero: boolean): Dec {
  const w = rng.int(0, wholeMax)
  const digits: number[] = []
  for (let i = 0; i < p; i++) digits.push(i === p - 1 ? rng.int(1, 9) : rng.int(0, 9))
  if (zero && p >= 2) digits[rng.int(0, p - 2)] = 0
  if (!zero) for (let i = 0; i < p - 1; i++) if (digits[i] === 0) digits[i] = rng.int(1, 9)
  return { m: w * ten(p) + Number(digits.join('')), p }
}

function candidate(level: PlaceLevel, rng: Rng): PlaceValueData {
  const form = rng.pick(level.forms)
  const none = { place: 0, options: [] as number[] }
  if (level.stage !== 'compose') {
    const p = PLACES[level.stage]
    const x = randomDec(rng, p, rng.chance(0.3) ? 99 : 9, p >= 2 && rng.chance(0.5))
    if (form === 'digit') {
      const place = -rng.int(1, p)
      return { form, x, place, options: rng.shuffle(optionPlaces(place)) }
    }
    return { form, x, ...none }
  }
  const p = rng.int(2, 3)
  switch (form) {
    case 'compose':
      return { form, x: randomDec(rng, p, 30, rng.chance(0.5)), ...none }
    case 'count': {
      const q = rng.int(1, 3)
      return { form, x: randomDec(rng, q, rng.chance(0.5) ? 0 : 9, false), ...none }
    }
    default: {
      const x = randomDec(rng, p, 30, false)
      return { form, x, place: -rng.int(1, p), options: [] }
    }
  }
}

const FALLBACK: Readonly<Record<PlaceStage, PlaceValueData>> = {
  tenths: { form: 'table', x: { m: 37, p: 1 }, place: 0, options: [] },
  hundredths: { form: 'words', x: { m: 305, p: 2 }, place: 0, options: [] },
  thousandths: { form: 'digit', x: { m: 4285, p: 3 }, place: -2, options: [-1, -2, 2, -3] },
  compose: { form: 'compose', x: { m: 345, p: 2 }, place: 0, options: [] },
}

// Answers and mistakes --------------------------------------------------------------------

function answerValue(d: PlaceValueData) {
  return d.form === 'count'
    ? rat(d.x.m)
    : d.form === 'missing'
      ? digitValue(digitAt(d.x, d.place), d.place)
      : decValue(d.x)
}

function bugsOf(d: PlaceValueData): BugDef[] {
  if (d.form === 'digit') {
    const index = d.options.indexOf(-d.place)
    return [{ tag: 'dec.place-value.tens-for-tenths', answer: { kind: 'choice', index } }]
  }
  const list: { tag: string; answer: AnswerValue }[] = []
  if (d.form === 'count') {
    list.push({ tag: 'dec.place-value.digit-only', answer: numberValue(digitAt(d.x, -d.x.p)) })
  } else if (d.form === 'missing') {
    list.push({ tag: 'dec.place-value.digit-only', answer: numberValue(digitAt(d.x, d.place)) })
  } else if (hasInnerZero(d.x)) {
    list.push({
      tag: 'dec.place-value.zero-dropped',
      answer: numberValue(decValue(zeroDropped(d.x))),
    })
  }
  return distinctBugs(numberValue(answerValue(d)), list)
}

// Texts ------------------------------------------------------------------------------------

/** "3 Einer und 5 Hundertstel": the parts of x with a digit other than 0. */
function partsInWords(t: Toolkit, x: Dec): Said {
  const items = nonZeroPlaces(x).map((k) =>
    t.say('dec.place.amount', { n: digitAt(x, k), unit: placeName(k) }),
  )
  return joinList(t, items)
}

/** "a, b, c" (no "and"). */
const commaList = (items: readonly Said[]): Said => ({
  text: items.map((s) => s.text).join(', '),
  spoken: items.map((s) => s.spoken).join(', '),
})

/** "a, b und c" in the locale. */
export function joinList(t: Toolkit, items: readonly Said[], joiner: 'and' | 'or' = 'and'): Said {
  if (items.length === 1) return items[0]!
  const head: Said = {
    text: items
      .slice(0, -1)
      .map((s) => s.text)
      .join(', '),
    spoken: items
      .slice(0, -1)
      .map((s) => s.spoken)
      .join(', '),
  }
  return t.say(`dec.place.${joiner}`, { a: head, b: items.at(-1)! })
}

/** Every place of x with its digit, zeros included: "3 Einer, 0 Zehntel und 5 Hundertstel". */
function everyPlace(t: Toolkit, x: Dec): Said {
  const items: Said[] = []
  for (let k = wholeDigitCount(x) - 1; k >= -x.p; k--) {
    items.push(t.say('dec.place.amount', { n: digitAt(x, k), unit: placeName(k) }))
  }
  return joinList(t, items)
}

const xNum = (x: Dec): Expr => E.num(decValue(x))

/** The sum of the parts of x as math, one part replaced by a box when `box` is a place. */
function partsSum(t: Toolkit, x: Dec, box?: number): string {
  return partsOf(x)
    .map((part) => (part.k === box ? '\\square' : t.latex(part.value)))
    .join(' + ')
}

function missingSaid(t: Toolkit, d: PlaceValueData): Said {
  return { text: `$${t.latex(xNum(d.x))} = ${partsSum(t, d.x, d.place)}$`, spoken: '' }
}

const sumOfParts = (x: Dec): Expr => E.add(...partsOf(x).map((part) => part.value))

export const placeValueGenerator = defineGenerator({
  id: 'dec.place-value.basic',
  skill: 'dec.place-value',
  levels: LEVELS,
  generate(level, rng): PlaceValueData {
    for (let i = 0; i < 200; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length === 0) return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer(d) {
    if (d.form === 'digit') return { kind: 'choice', count: 4, correct: d.options.indexOf(d.place) }
    return { kind: 'number', value: answerValue(d) }
  },
  bugs: bugsOf,
  render(d, t) {
    const decimal = { kind: 'number', keypad: 'decimal' } as const
    switch (d.form) {
      case 'table':
        return { ...t.say('dec.place.prompt.table'), scenes: [decTable(d.x, true)], input: decimal }
      case 'words':
        return {
          ...t.say('dec.place.prompt.words', { parts: partsInWords(t, d.x) }),
          input: decimal,
        }
      case 'digit':
        return {
          ...t.say('dec.place.prompt.digit', { digit: askedDigit(d), x: xNum(d.x) }),
          input: {
            kind: 'choice',
            options: d.options.map((k) => t.math(E.num(digitValue(askedDigit(d), k)))),
          },
        }
      case 'compose':
        return { ...t.say('dec.place.prompt.compose', { sum: sumOfParts(d.x) }), input: decimal }
      case 'count':
        return {
          ...t.say('dec.place.prompt.count', { unit: placeName(-d.x.p), x: xNum(d.x) }),
          input: { kind: 'number', keypad: 'digits' },
        }
      case 'missing':
        return {
          ...t.say('dec.place.prompt.missing', {
            eq: missingSaid(t, d),
            x: xNum(d.x),
            known: commaList(
              partsOf(d.x)
                .filter((part) => part.k !== d.place)
                .map((part) => ({ text: t.math(part.value), spoken: t.speak(part.value) })),
            ),
          }),
          input: decimal,
        }
    }
  },
  explain(d, t) {
    const { x } = d
    const steps: Step[] = []
    const result = (value: Expr) => t.say('common.result', { result: E.eq(sumOrX(d), value) })
    switch (d.form) {
      case 'table':
      case 'words':
      case 'compose': {
        steps.push({
          ...t.say(d.form === 'table' ? 'dec.place.step.read' : 'dec.place.step.write', {
            parts: everyPlace(t, x),
          }),
          scene: decTable(x),
        })
        if (hasInnerZero(x)) steps.push(t.say('dec.place.step.zero'))
        steps.push(t.say('dec.place.step.point'))
        if (d.form === 'compose') steps.push(result(xNum(x)))
        else steps.push(t.say('dec.place.step.number', { x: xNum(x) }))
        return steps
      }
      case 'digit': {
        const digit = askedDigit(d)
        steps.push({
          ...t.say('dec.place.step.digit-place', { digit, unit: placeName(d.place) }),
          scene: decTable(x),
        })
        steps.push(
          t.say('dec.place.step.digit-value', {
            amount: t.say('dec.place.amount', { n: digit, unit: placeName(d.place) }),
            eq: E.eq(
              E.mul(E.num(digit), E.num(digitValue(1, d.place))),
              E.num(digitValue(digit, d.place)),
            ),
          }),
        )
        steps.push(
          t.say('dec.place.step.digit-result', {
            digit,
            x: xNum(x),
            value: E.num(digitValue(digit, d.place)),
          }),
        )
        return steps
      }
      case 'count': {
        const unit = placeName(-x.p)
        steps.push({
          ...t.say('dec.place.step.count-places', { parts: everyPlace(t, x) }),
          scene: decTable(x),
        })
        steps.push(
          t.say('dec.place.step.count-fraction', {
            eq: E.eq(xNum(x), E.frac(E.num(x.m), E.num(ten(x.p)))),
            amount: t.say('dec.place.amount', { n: x.m, unit }),
          }),
        )
        steps.push(
          t.say('dec.place.step.count-result', {
            x: xNum(x),
            amount: t.say('dec.place.amount', { n: x.m, unit }),
          }),
        )
        return steps
      }
      case 'missing': {
        const digit = digitAt(x, d.place)
        steps.push({
          ...t.say('dec.place.step.read', { parts: everyPlace(t, x) }),
          scene: decTable(x),
        })
        steps.push(
          t.say('dec.place.step.missing', {
            n: digit,
            amount: t.say('dec.place.amount', { n: digit, unit: placeName(d.place) }),
            value: E.num(digitValue(digit, d.place)),
          }),
        )
        steps.push(t.say('common.result', { result: E.eq(xNum(x), sumOfParts(x)) }))
        return steps
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'table':
      case 'words':
        return [
          t.say('dec.place.hint.point'),
          hasInnerZero(d.x) ? t.say('dec.place.hint.zero') : t.say('dec.place.hint.places'),
        ]
      case 'compose':
        return [t.say('dec.place.hint.compose'), t.say('dec.place.hint.zero')]
      case 'digit':
        return [t.say('dec.place.hint.digit'), t.say('dec.place.hint.names')]
      case 'count':
        return [
          t.say('dec.place.hint.count', { unit: placeName(-d.x.p) }),
          t.say('dec.place.hint.count-fraction', {
            eq: E.eq(xNum(d.x), E.frac(E.num(d.x.m), E.num(ten(d.x.p)))),
          }),
        ]
      case 'missing':
        return [t.say('dec.place.hint.missing'), t.say('dec.place.hint.names')]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'dec.place-value.zero-dropped':
        return t.say('dec.place.feedback.zero-dropped', {
          wrong: E.num(decValue(zeroDropped(d.x))),
          x: xNum(d.x),
        })
      case 'dec.place-value.tens-for-tenths':
        return t.say('dec.place.feedback.tens-for-tenths', {
          wrong: placeName(-d.place),
          right: placeName(d.place),
        })
      case 'dec.place-value.digit-only':
        return d.form === 'count'
          ? t.say('dec.place.feedback.digit-only-count', {
              x: xNum(d.x),
              amount: t.say('dec.place.amount', { n: d.x.m, unit: placeName(-d.x.p) }),
            })
          : t.say('dec.place.feedback.digit-only-missing', {
              digit: digitAt(d.x, d.place),
              unit: placeName(d.place),
              value: E.num(digitValue(digitAt(d.x, d.place), d.place)),
            })
      default:
        return undefined
    }
  },
})

/** The left side of a compose result: the sum of the parts. */
function sumOrX(d: PlaceValueData): Expr {
  return d.form === 'compose' ? sumOfParts(d.x) : E.num(decValue(d.x))
}
