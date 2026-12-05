/**
 * Lengths for the generators of qty.length: a length is stored in whole millimetres together with
 * the unit it is written in, so every value is exact (3.45 m = { mm: 3450, u: 'm' }). Shared
 * pieces: the written and spoken form, the unit place-value table and the worked conversion.
 */
import { E, rat, type Rational } from '@openmathesis/core'
import type { Said, Step, TableScene, Toolkit } from '@openmathesis/pack-sdk'

export type Unit = 'km' | 'm' | 'dm' | 'cm' | 'mm'

/** Millimetres per unit. */
export const MM: Readonly<Record<Unit, number>> = { km: 1_000_000, m: 1000, dm: 100, cm: 10, mm: 1 }

/** A length: whole millimetres, written in unit `u`. */
export interface Len {
  readonly mm: number
  readonly u: Unit
}

/** A length written in one or more units (3 m 5 cm), largest unit first. */
export type Mixed = readonly Len[]

export const len = (value: number, u: Unit): Len => ({ mm: Math.round(value * MM[u]), u })
export const total = (m: Mixed): number => m.reduce((s, p) => s + p.mm, 0)
/** The number written in front of the unit: exact. */
export const valueOf = (l: Len): Rational => rat(l.mm, MM[l.u])
export const toNumber = (r: Rational): number => r.n / r.d

/** Decimal places of mm written in unit u (0–6). */
export function placesOf(mm: number, u: Unit): number {
  let p = 0
  for (let f = MM[u]; f > 1 && mm % f !== 0; f /= 10) p++
  return p
}

/** Number of zeros of the factor between two units (m → cm: 2). */
export const zerosBetween = (a: Unit, b: Unit): number =>
  Math.round(Math.log10(Math.max(MM[a], MM[b]) / Math.min(MM[a], MM[b])))

export const isWhole = (mm: number, u: Unit): boolean => mm % MM[u] === 0

/** "3.45 m", spoken "3.45 Meter". */
export const sayLen = (t: Toolkit, l: Len): Said => t.say('qty.length.q', { v: valueOf(l), u: l.u })

/** "3 m 5 cm". */
export function sayMixed(t: Toolkit, m: Mixed): Said {
  const parts = m.map((p) => sayLen(t, p))
  return { text: parts.map((p) => p.text).join(' '), spoken: parts.map((p) => p.spoken).join(' ') }
}

/** "a = b", spoken "a sind b". */
export const sayEq = (t: Toolkit, a: Said, b: Said): Said => t.say('qty.length.eq', { a, b })

/** The unit text for an input box, from the messages. */
export const unitText = (t: Toolkit, u: Unit): string => t.msg(`qty.length.unit.${u}`)

/** Digits of a followed by the digits of b: 3 and 5 → 35. */
export const joined = (a: number, b: number): number => Number(`${a}${b}`)

/** A length in `u` split into whole big units and the rest in small units. */
export function split(mm: number, big: Unit, small: Unit): Mixed {
  const whole = Math.floor(mm / MM[big]) * MM[big]
  return [
    { mm: whole, u: big },
    { mm: mm - whole, u: small },
  ]
}

// Unit place-value table ---------------------------------------------------------------

const COLUMNS: readonly (readonly [string, number])[] = [
  ['km', 1_000_000],
  ['100 m', 100_000],
  ['10 m', 10_000],
  ['m', 1000],
  ['dm', 100],
  ['cm', 10],
  ['mm', 1],
]

/**
 * The digits of a length in the unit table, from the column of unit `hi` (or the first digit,
 * if further left) to the column of unit `lo`. Undefined when the length does not fit.
 */
export function unitTable(mm: number, hi: Unit, lo: Unit): TableScene | undefined {
  if (mm <= 0 || mm >= 10_000_000 || mm % MM[lo] !== 0) return undefined
  const hiIndex = COLUMNS.findIndex(([, f]) => f === MM[hi])
  const loIndex = COLUMNS.findIndex(([, f]) => f === MM[lo])
  const firstDigit = COLUMNS.findIndex(([, f]) => Math.floor(mm / f) > 0)
  const cols = COLUMNS.slice(Math.min(hiIndex, firstDigit), loIndex + 1)
  return {
    type: 'table',
    header: cols.map(([name]) => name),
    rows: [cols.map(([, f]) => Math.floor(mm / f) % 10)],
  }
}

// Worked conversion --------------------------------------------------------------------

const ORDER: readonly Unit[] = ['km', 'm', 'dm', 'cm', 'mm']

/** "1 m = 100 cm" for the larger and the smaller of two units. */
export function factorEq(t: Toolkit, a: Unit, b: Unit): Said {
  const [big, small] = MM[a] > MM[b] ? [a, b] : [b, a]
  return sayEq(t, sayLen(t, len(1, big)), sayLen(t, { mm: MM[big], u: small }))
}

/** Steps of ten between two units below km (m → mm: 10 · 10 · 10 = 1000), or undefined. */
function chain(t: Toolkit, a: Unit, b: Unit): Said | undefined {
  if (a === 'km' || b === 'km') return undefined
  const n = Math.abs(ORDER.indexOf(a) - ORDER.indexOf(b))
  if (n < 2) return undefined
  const f = 10 ** n
  return t.say('qty.length.step.chain', {
    n,
    eq: E.eq(E.mul(...Array.from({ length: n }, () => E.num(10))), E.num(f)),
  })
}

/** One length into another unit: the factor, then times or divided by it. */
function convertOne(t: Toolkit, from: Len, to: Unit): Said {
  const f = MM[from.u] > MM[to] ? MM[from.u] / MM[to] : MM[to] / MM[from.u]
  const r = valueOf({ mm: from.mm, u: to })
  const v = valueOf(from)
  return MM[from.u] > MM[to]
    ? t.say('qty.length.step.times', { eq: E.eq(E.mul(E.num(v), E.num(f)), E.num(r)) })
    : t.say('qty.length.step.divide', { eq: E.eq(E.divide(E.num(v), E.num(f)), E.num(r)) })
}

/** The unit table step, when the length fits into the table. */
function tableStep(t: Toolkit, from: Mixed, to: Unit): Step | undefined {
  const units = [...from.map((p) => p.u), to]
  const hi = units.reduce((a, b) => (MM[a] >= MM[b] ? a : b))
  const lo = units.reduce((a, b) => (MM[a] <= MM[b] ? a : b))
  const scene = unitTable(total(from), hi, lo)
  if (!scene) return undefined
  return {
    ...t.say('qty.length.step.table', {
      a: sayMixed(t, from),
      u: to,
      r: sayLen(t, { mm: total(from), u: to }),
    }),
    scene,
  }
}

/**
 * Worked solution of "from = ? to": the factor, the calculation (part by part for a mixed
 * length), the unit table, the result.
 */
export function explainConvert(t: Toolkit, from: Mixed, to: Unit): Step[] {
  const steps: Step[] = []
  const result = sayLen(t, { mm: total(from), u: to })
  const units = [...new Set(from.map((p) => p.u))]
  for (const u of units) {
    if (u === to) continue
    const c = chain(t, u, to)
    steps.push(t.say('qty.length.step.factor', { eq: factorEq(t, u, to) }))
    if (c) steps.push(c)
  }
  if (from.length === 1) {
    steps.push(convertOne(t, from[0]!, to))
  } else {
    const converted = from.map((p) => ({ mm: p.mm, u: to }))
    from.forEach((p, i) => {
      if (p.u !== to)
        steps.push(
          t.say('qty.length.step.part', {
            eq: sayEq(t, sayLen(t, p), sayLen(t, converted[i]!)),
          }),
        )
    })
    steps.push(
      t.say('qty.length.step.add', {
        sum: t.say('qty.length.sum', {
          a: sayLen(t, converted[0]!),
          b: sayLen(t, converted[1]!),
          c: result,
        }),
      }),
    )
  }
  const table = tableStep(t, from, to)
  if (table) steps.push(table)
  steps.push(t.say('common.result', { result: sayEq(t, sayMixed(t, from), result) }))
  return steps
}

/** Worked solution of "from = ? big ? small". */
export function explainSplit(t: Toolkit, from: Len, big: Unit, small: Unit): Step[] {
  const parts = split(from.mm, big, small)
  const [whole, rest] = parts as [Len, Len]
  const steps: Step[] = [
    t.say('qty.length.step.factor', { eq: factorEq(t, big, small) }),
    t.say('qty.length.step.split', {
      sum: t.say('qty.length.split', {
        a: sayLen(t, from),
        b: sayLen(t, { mm: whole.mm, u: from.u }),
        c: sayLen(t, { mm: rest.mm, u: from.u }),
      }),
    }),
    t.say('qty.length.step.part', {
      eq: sayEq(t, sayLen(t, { mm: whole.mm, u: from.u }), sayLen(t, whole)),
    }),
  ]
  const scene = unitTable(from.mm, big, small)
  if (scene)
    steps.push({
      ...t.say('qty.length.step.table-split', { a: sayLen(t, from), big, small }),
      scene,
    })
  steps.push(t.say('common.result', { result: sayEq(t, sayLen(t, from), sayMixed(t, parts)) }))
  return steps
}

/** Hint: direction of the conversion. */
export const directionHint = (t: Toolkit, from: Unit, to: Unit): Said =>
  t.say('qty.length.hint.direction', { dir: MM[to] < MM[from] ? 'down' : 'up' })
