/**
 * Units of mass and capacity, how amounts are written and spoken, and the unit table
 * (theory.md sections 1 and 4). Amounts are kept as whole numbers of the family's base
 * unit (mg for mass, ml for capacity), so every conversion is exact.
 */
import { R, rat, type Rational } from '@openmathesis/core'
import type { Said, TableScene, Toolkit } from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'

export const MASS_UNITS = ['mg', 'g', 'kg', 't'] as const
export const CAPACITY_UNITS = ['ml', 'cl', 'dl', 'l'] as const
export type MassUnit = (typeof MASS_UNITS)[number]
export type CapacityUnit = (typeof CAPACITY_UNITS)[number]
export type Unit = MassUnit | CapacityUnit
export type Family = 'mass' | 'capacity'

/** One unit in base units (mg or ml). */
export const BASE: Readonly<Record<Unit, number>> = {
  mg: 1,
  g: 1000,
  kg: 1_000_000,
  t: 1_000_000_000,
  ml: 1,
  cl: 10,
  dl: 100,
  l: 1000,
}

export const familyOf = (u: Unit): Family =>
  (MASS_UNITS as readonly string[]).includes(u) ? 'mass' : 'capacity'

/** How many `small` make one `big` (1000 for kg and g). */
export const factor = (big: Unit, small: Unit): number => BASE[big] / BASE[small]

/** An amount in base units, written in `unit`. */
export const inUnit = (base: number, unit: Unit): Rational => rat(base, BASE[unit])

/** The unit's symbol in this locale ("kg"). */
export const unitText = (t: Toolkit, u: Unit): string => t.msg(`qty.mass-capacity.unit.${u}`)

/** The unit alone: "kg", spoken "Kilogramm" (plural form for `n`). */
export function unitSaid(t: Toolkit, u: Unit, n = 2): Said {
  return { text: unitText(t, u), spoken: t.say(`qty.mass-capacity.unit.${u}`, { n }).spoken }
}

/** "2.5 kg", spoken "zwei Komma fünf Kilogramm". */
export function qty(t: Toolkit, value: number | Rational, u: Unit): Said {
  const v = typeof value === 'number' ? rat(value) : value
  return {
    text: `${t.num(v)}${NBSP}${unitText(t, u)}`,
    spoken: `${t.speak(v)} ${unitSaid(t, u, R.toNumber(v)).spoken}`,
  }
}

/** An amount in base units written in one unit. */
export const amount = (t: Toolkit, base: number, u: Unit): Said => qty(t, inUnit(base, u), u)

/** Whole `big` units and the rest in `small` units. */
export function splitParts(base: number, big: Unit, small: Unit): { a: number; b: number } {
  const a = Math.floor(base / BASE[big])
  return { a, b: (base - a * BASE[big]) / BASE[small] }
}

/** "2 kg 50 g" (the small part left out when it is 0). */
export function mixed(t: Toolkit, base: number, big: Unit, small: Unit): Said {
  const { a, b } = splitParts(base, big, small)
  const x = qty(t, a, big)
  if (b === 0) return x
  const y = qty(t, b, small)
  return { text: `${x.text} ${y.text}`, spoken: `${x.spoken} ${y.spoken}` }
}

/** "x = y" with two amounts (spoken "x sind y"). */
export const equals = (t: Toolkit, x: Said, y: Said): Said =>
  t.say('qty.mass-capacity.equals', { x, y })

/** "1 kg = 1000 g"; two steps of 1000 through the unit between: "1 kg = 1000 g = 1'000'000 mg". */
export function relation(t: Toolkit, big: Unit, small: Unit): Said {
  const f = factor(big, small)
  const units = familyOf(big) === 'mass' ? MASS_UNITS : CAPACITY_UNITS
  const mid = units.find((u) => BASE[u] === BASE[small] * 1000)
  const last = qty(t, f, small)
  if (f === 1_000_000 && mid) return equals(t, equals(t, qty(t, 1, big), qty(t, 1000, mid)), last)
  return equals(t, qty(t, 1, big), last)
}

/** Number of decimal places of a terminating decimal. */
export const placesOf = (v: Rational): number => R.decimalPlaces(v) ?? 0

/**
 * The unit table from `big` down to `small` (theory.md section 1): the first column holds
 * the whole big units, then one column per power of ten, labelled with the unit in use
 * ("100 g", "10 g", "g"; for capacity "dl", "cl", "ml"). Undefined if it would not fit.
 */
export function unitTable(
  t: Toolkit,
  big: Unit,
  small: Unit,
  base: number,
): TableScene | undefined {
  const f = factor(big, small)
  const steps = Math.round(Math.log10(f))
  if (steps < 1 || steps > 7 || base % BASE[small] !== 0) return undefined
  const units = familyOf(big) === 'mass' ? MASS_UNITS : CAPACITY_UNITS
  const header: string[] = [unitText(t, big)]
  const row: number[] = [Math.floor(base / BASE[big])]
  let rest = (base % BASE[big]) / BASE[small]
  for (let k = steps - 1; k >= 0; k--) {
    const column = 10 ** k * BASE[small]
    let u: Unit = small
    for (const v of units) if (BASE[v] <= column && BASE[v] > BASE[u]) u = v
    const c = column / BASE[u]
    header.push(c === 1 ? unitText(t, u) : `${t.num(c)} ${unitText(t, u)}`)
    const digit = Math.floor(rest / 10 ** k)
    row.push(digit)
    rest -= digit * 10 ** k
  }
  return { type: 'table', header, rows: [row] }
}
