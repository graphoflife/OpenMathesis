/**
 * Times and divided by 10, 100, 1000 (theory.md sections 3–6): every digit
 * moves in the place-value table and empty places get a 0; then 1000 and
 * changing units (2.5 km = 2500 m); then the missing factor or operation.
 */
import { E, R, rat, type Rng } from '@openmathesis/core'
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
import { decSaid, decValue, ten, wholeDigitCount, type Dec } from '../dec-add-sub/numbers.ts'
import {
  decOf,
  hasTrailingZero,
  isDec,
  n,
  numberInput,
  numOf,
  qty,
  shifted,
  shiftTable,
  significant,
  times as mul,
  divided,
  type Unit,
} from './shared.ts'

/**
 * 'calc': a · 10^k or a : 10^k. 'convert': 2.5 km = □ m. 'missing': 3.6 · □ = 360.
 * 'operator': 3.6 □ = 0.36, which of four operations fits.
 */
export type Pow10Form = 'calc' | 'convert' | 'missing' | 'operator'

/** Pairs of units, the bigger first. */
export type ConvId = 'km-m' | 'm-cm' | 'm-mm' | 'cm-mm' | 'kg-g' | 'l-ml'

export const CONVERSIONS: Readonly<
  Record<ConvId, { readonly big: Unit; readonly small: Unit; readonly k: number }>
> = {
  'km-m': { big: 'km', small: 'm', k: 3 },
  'm-cm': { big: 'm', small: 'cm', k: 2 },
  'm-mm': { big: 'm', small: 'mm', k: 3 },
  'cm-mm': { big: 'cm', small: 'mm', k: 1 },
  'kg-g': { big: 'kg', small: 'g', k: 3 },
  'l-ml': { big: 'l', small: 'ml', k: 3 },
}
const CONV_IDS = Object.keys(CONVERSIONS) as ConvId[]

export interface Pow10Data {
  readonly form: Pow10Form
  /** The given number ('convert': the given amount in the unit it starts with). */
  readonly a: Dec
  /** 1, 2 or 3: by 10, 100 or 1000. */
  readonly k: number
  /** True: times 10^k ('convert': bigger unit to smaller); false: divided by 10^k. */
  readonly times: boolean
  /** 'convert': the pair of units; otherwise null. */
  readonly conv: ConvId | null
  /** 'operator': the operations shown, as signed k (+2 is · 100, −1 is : 10); otherwise empty. */
  readonly options: readonly number[]
}

type Pow10Stage = 'times' | 'divide' | 'thousand' | 'missing'

interface Pow10Level extends LevelDef {
  readonly stage: Pow10Stage
}

const LEVELS: readonly Pow10Level[] = [
  {
    b: -1.1,
    stage: 'times',
    names: localized(
      'Mal 10 und mal 100',
      'Fois 10 et fois 100',
      'Per 10 e per 100',
      'Times 10 and times 100',
      'Giadas 10 e giadas 100',
    ),
  },
  {
    b: -0.4,
    stage: 'divide',
    names: localized(
      'Durch 10 und durch 100, Nullen ergänzen',
      'Divisé par 10 et par 100, compléter avec des zéros',
      'Diviso 10 e diviso 100, aggiungere zeri',
      'Divided by 10 and 100, filling in zeros',
      'Tras 10 e tras 100, cumplettar cun nullas',
    ),
  },
  {
    b: 0.3,
    stage: 'thousand',
    names: localized(
      'Mit 1000 und beim Umwandeln: 2.5 km = 2500 m',
      'Avec 1000 et en convertissant : 2,5 km = 2500 m',
      'Con 1000 e nelle conversioni: 2,5 km = 2500 m',
      'With 1000 and converting units: 2.5 km = 2500 m',
      'Cun 1000 e cun midar unitads: 2.5 km = 2500 m',
    ),
  },
  {
    b: 0.9,
    stage: 'missing',
    names: localized(
      'Fehlende Zahl oder Rechnung: 3.6 · □ = 360',
      'Nombre ou opération manquante : 3,6 · □ = 360',
      'Numero o operazione mancante: 3,6 · □ = 360',
      'Missing number or operation: 3.6 × □ = 360',
      'Dumber u quint che manca: 3.6 · □ = 360',
    ),
  },
]

// Numbers -------------------------------------------------------------------------------

const factor = (d: Pow10Data) => ten(d.k)
const signedK = (d: Pow10Data) => (d.times ? d.k : -d.k)
/** The result of the item: a · 10^k or a : 10^k. */
export const pow10Result = (d: Pow10Data) => shifted(decValue(d.a), signedK(d))
const resultDec = (d: Pow10Data): Dec => decOf(pow10Result(d))

/** The bigger and smaller unit in the order of the item: from, to. */
function unitsOf(d: Pow10Data): { from: Unit; to: Unit } {
  const c = CONVERSIONS[d.conv ?? 'km-m']
  return d.times ? { from: c.big, to: c.small } : { from: c.small, to: c.big }
}

function problems(d: Pow10Data, level: Pow10Level): string[] {
  const out: string[] = []
  if (!isDec(d.a)) return ['the number is not a positive decimal with up to three places']
  if (hasTrailingZero(d.a)) out.push('the number has a trailing zero after the point')
  if (significant(d.a.m) > 4) out.push('more than four significant digits')
  if (![1, 2, 3].includes(d.k)) out.push('k must be 1, 2 or 3')
  const r = resultDec(d)
  if (r.p > 4 || R.compare(pow10Result(d), rat(100000)) >= 0) out.push('the result is too long')
  if ((d.form === 'convert') !== (d.conv !== null)) out.push('units only for conversions')
  if (d.conv !== null && CONVERSIONS[d.conv]?.k !== d.k) out.push('k does not fit the units')
  if ((d.form === 'operator') !== d.options.length > 0) out.push('options only for operators')
  if (d.form === 'operator') {
    const s = signedK(d)
    const others = d.options.filter((o) => Math.abs(o) !== d.k)
    if (d.options.length !== 4 || !d.options.includes(s) || !d.options.includes(-s))
      out.push('the options must hold both directions of k')
    if (others.length !== 2 || others[0] !== -others[1]! || Math.abs(others[0]) > 3)
      out.push('the other two options are one k both ways')
  }
  switch (level.stage) {
    case 'times':
      if (d.form !== 'calc' || !d.times || d.k > 2) out.push('times 10 or 100 only')
      if (d.a.p < 1 || d.a.p > 2) out.push('one or two decimal places')
      break
    case 'divide':
      if (d.form !== 'calc' || d.times || d.k > 2) out.push('divided by 10 or 100 only')
      if (d.a.p > 1) out.push('a whole number or one decimal place')
      break
    case 'thousand':
      if (d.form !== 'convert' && !(d.form === 'calc' && d.k === 3))
        out.push('1000 or a conversion')
      break
    case 'missing':
      if (d.form !== 'missing' && d.form !== 'operator') out.push('a missing number or operation')
      break
  }
  return out
}

/** A decimal with p places (the last one not 0), the whole part up to `wholeMax`. */
function randomDec(rng: Rng, p: number, wholeMax: number): Dec {
  const w = rng.chance(0.3) ? 0 : rng.int(1, wholeMax)
  let digits = 0
  for (let i = 0; i < p; i++) digits = 10 * digits + (i === p - 1 ? rng.int(1, 9) : rng.int(0, 9))
  return { m: w * ten(p) + digits, p }
}

/** A whole number from 1 to `max` that does not end in 0. */
function randomWhole(rng: Rng, max: number): Dec {
  let v = rng.int(1, max)
  while (v % 10 === 0) v = rng.int(1, max)
  return { m: v, p: 0 }
}

function candidate(level: Pow10Level, rng: Rng): Pow10Data {
  const base = { conv: null, options: [] as number[] }
  switch (level.stage) {
    case 'times':
      return {
        form: 'calc',
        a: randomDec(rng, rng.int(1, 2), rng.pick([9, 99])),
        k: rng.int(1, 2),
        times: true,
        ...base,
      }
    case 'divide':
      return {
        form: 'calc',
        a: rng.chance(0.6) ? randomWhole(rng, rng.pick([9, 99, 999])) : randomDec(rng, 1, 99),
        k: rng.int(1, 2),
        times: false,
        ...base,
      }
    case 'thousand': {
      if (rng.chance(0.45)) {
        const t = rng.chance(0.5)
        const a = t ? randomDec(rng, rng.int(1, 3), 20) : randomWhole(rng, rng.pick([99, 9999]))
        return { form: 'calc', a, k: 3, times: t, ...base }
      }
      const conv = rng.pick(CONV_IDS)
      const { k } = CONVERSIONS[conv]
      const t = rng.chance(0.5)
      let a = randomDec(rng, rng.int(1, k), 9)
      if (!t) {
        // 450 g, 85 cm: whole amounts of the smaller unit, not a whole of the bigger one.
        const v = rng.int(1, ten(k + 1) - 1)
        a = { m: v % ten(k) === 0 ? v + 1 : v, p: 0 }
      }
      return { form: 'convert', a, k, times: t, conv, options: [] }
    }
    case 'missing': {
      const k = rng.int(1, 3)
      const t = rng.chance(0.5)
      const a = rng.chance(0.5) ? randomDec(rng, rng.int(1, 2), 99) : randomWhole(rng, 999)
      if (rng.chance(0.5)) return { form: 'missing', a, k, times: t, ...base }
      const s = t ? k : -k
      const other = k === 2 ? rng.pick([1, 3]) : 2
      return {
        form: 'operator',
        a,
        k,
        times: t,
        conv: null,
        options: rng.shuffle([s, -s, other, -other]),
      }
    }
  }
}

const FALLBACK: Readonly<Record<Pow10Stage, Pow10Data>> = {
  times: { form: 'calc', a: { m: 345, p: 2 }, k: 1, times: true, conv: null, options: [] },
  divide: { form: 'calc', a: { m: 7, p: 0 }, k: 2, times: false, conv: null, options: [] },
  thousand: { form: 'convert', a: { m: 25, p: 1 }, k: 3, times: true, conv: 'km-m', options: [] },
  missing: { form: 'missing', a: { m: 36, p: 1 }, k: 2, times: true, conv: null, options: [] },
}

// Mistakes ---------------------------------------------------------------------------------

function bugsOf(d: Pow10Data): BugDef[] {
  if (d.form === 'operator') {
    const index = d.options.indexOf(-signedK(d))
    return [{ tag: 'dec.pow10.wrong-direction', answer: { kind: 'choice', index } }]
  }
  if (d.form === 'missing') return []
  const a = decValue(d.a)
  const placeholderShift = d.times ? Math.min(d.k, d.a.p) : -Math.min(d.k, wholeDigitCount(d.a))
  return distinctBugs(numberValue(pow10Result(d)), [
    {
      tag: 'dec.pow10.wrong-direction',
      answer: numberValue(shifted(a, -signedK(d))),
    },
    d.times && d.a.p >= 1 ? { tag: 'dec.pow10.zero-appended', answer: numberValue(a) } : undefined,
    {
      tag: 'dec.pow10.no-placeholder-zeros',
      answer: numberValue(shifted(a, placeholderShift)),
    },
  ])
}

// Texts -------------------------------------------------------------------------------------

const op = (d: Pow10Data) => (d.times ? 'times' : 'divide')

/** a · 10^k or a : 10^k as math. */
const calcExpr = (d: Pow10Data) =>
  d.times ? mul(numOf(d.a), n(factor(d))) : divided(numOf(d.a), n(factor(d)))

/** "3.6 · □ = 360" or "3.6 □ = 0.36"; the prompt's spoken form reads it in words. */
function boxSaid(t: Toolkit, d: Pow10Data): Said {
  const box = '\\square'
  const a = t.latex(numOf(d.a))
  const r = t.latex(n(pow10Result(d)))
  const opTex = t.latex(calcExpr(d)).slice(a.length).trim().split(' ')[0] ?? ''
  const text = d.form === 'missing' ? `$${a} ${opTex} ${box} = ${r}$` : `$${a} \\;${box}\\; = ${r}$`
  return { text, spoken: '' }
}

/** The arguments of the 'missing' and 'operator' prompts. */
const boxArgs = (t: Toolkit, d: Pow10Data) => ({
  eq: boxSaid(t, d),
  a: numOf(d.a),
  r: n(pow10Result(d)),
  op: op(d),
})

/** Zeros the student must write: at the end (0.7 · 100 = 70) or in front (7 : 100 = 0.07). */
function zeroStep(t: Toolkit, d: Pow10Data): Said | undefined {
  const needed = d.times ? d.k > d.a.p : d.k >= wholeDigitCount(d.a)
  return needed ? t.say('dec.pow10.step.zeros', { r: n(pow10Result(d)) }) : undefined
}

function shiftStep(t: Toolkit, d: Pow10Data): Step {
  return {
    ...t.say('dec.pow10.step.shift', { op: op(d), f: factor(d), k: d.k }),
    scene: shiftTable(d.a, resultDec(d)),
  }
}

export const pow10Generator = defineGenerator({
  id: 'dec.pow10.basic',
  skill: 'dec.pow10',
  levels: LEVELS,
  generate(level, rng): Pow10Data {
    for (let i = 0; i < 200; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length === 0) return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer(d) {
    if (d.form === 'operator')
      return { kind: 'choice', count: 4, correct: d.options.indexOf(signedK(d)) }
    if (d.form === 'missing') return { kind: 'number', value: rat(factor(d)) }
    return { kind: 'number', value: pow10Result(d) }
  },
  bugs: bugsOf,
  render(d, t) {
    switch (d.form) {
      case 'calc':
        return { ...t.say('common.calculate', { expr: calcExpr(d) }), input: numberInput() }
      case 'convert': {
        const { from, to } = unitsOf(d)
        return {
          ...t.say('dec.pow10.prompt.convert', { q: qty(t, decValue(d.a), from), to }),
          input: numberInput(to),
        }
      }
      case 'missing':
        return {
          ...t.say('dec.pow10.prompt.missing', boxArgs(t, d)),
          input: { kind: 'number', keypad: 'digits' },
        }
      case 'operator':
        return {
          ...t.say('dec.pow10.prompt.operator', boxArgs(t, d)),
          input: {
            kind: 'choice',
            options: d.options.map((o) =>
              t.msg('dec.pow10.option', { op: o > 0 ? 'times' : 'divide', f: ten(Math.abs(o)) }),
            ),
          },
        }
    }
  },
  explain(d, t) {
    const steps: Step[] = []
    const r = pow10Result(d)
    if (d.form === 'calc' || d.form === 'convert') {
      if (d.form === 'convert') {
        const c = CONVERSIONS[d.conv ?? 'km-m']
        steps.push(
          t.say('dec.pow10.step.relation', {
            big: c.big,
            small: c.small,
            f: factor(d),
            op: op(d),
          }),
        )
      }
      steps.push(shiftStep(t, d))
      const zeros = zeroStep(t, d)
      if (zeros) steps.push(zeros)
      if (d.form === 'convert') {
        const { from, to } = unitsOf(d)
        steps.push(
          t.say('dec.pow10.step.convert-result', {
            given: qty(t, decValue(d.a), from),
            result: qty(t, r, to),
          }),
        )
      } else {
        steps.push(t.say('common.result', { result: E.eq(calcExpr(d), n(r)) }))
      }
      return steps
    }
    if (d.form === 'operator') {
      steps.push(t.say('dec.pow10.step.size', { a: numOf(d.a), r: n(r), op: op(d) }))
    }
    steps.push({
      ...t.say('dec.pow10.step.moved', {
        a: numOf(d.a),
        r: n(r),
        k: d.k,
        dir: d.times ? 'left' : 'right',
      }),
      scene: shiftTable(d.a, resultDec(d)),
    })
    steps.push(t.say('dec.pow10.step.which', { k: d.k, f: factor(d), op: op(d) }))
    steps.push(
      d.form === 'missing'
        ? t.say('common.result', { result: E.eq(calcExpr(d), n(r)) })
        : t.say('dec.pow10.step.operator-result', { eq: E.eq(calcExpr(d), n(r)) }),
    )
    return steps
  },
  hints(d, t) {
    switch (d.form) {
      case 'calc':
        return d.times
          ? [t.say('dec.pow10.hint.left'), t.say('dec.pow10.hint.zeros-end')]
          : [t.say('dec.pow10.hint.right'), t.say('dec.pow10.hint.zeros-front')]
      case 'convert': {
        const c = CONVERSIONS[d.conv ?? 'km-m']
        return [
          t.say('dec.pow10.hint.unit', { big: c.big, small: c.small, f: factor(d) }),
          t.say('dec.pow10.hint.direction'),
        ]
      }
      default:
        return [t.say('dec.pow10.hint.count'), t.say('dec.pow10.hint.size')]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'dec.pow10.wrong-direction':
        if (d.form === 'convert') {
          const { from, to } = unitsOf(d)
          return t.say('dec.pow10.feedback.wrong-direction-unit', {
            from,
            to,
            op: op(d),
            f: factor(d),
          })
        }
        return t.say('dec.pow10.feedback.wrong-direction', { op: op(d), f: factor(d) })
      case 'dec.pow10.zero-appended':
        return t.say('dec.pow10.feedback.zero-appended', {
          a: decSaid(t, d.a),
          wrong: decSaid(t, { m: d.a.m * 10, p: d.a.p + 1 }),
          f: factor(d),
        })
      case 'dec.pow10.no-placeholder-zeros':
        return t.say(
          d.times ? 'dec.pow10.feedback.no-zeros-end' : 'dec.pow10.feedback.no-zeros-front',
          { k: d.k, f: factor(d) },
        )
      default:
        return undefined
    }
  },
})
