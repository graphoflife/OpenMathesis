/**
 * Area and volume units of qty.area-volume-units (theory.md section 1): the
 * unit tables, exact conversion, the unit names (from core), the reasons for a
 * factor, the unit table as a scene and the shared steps of a conversion.
 */
import { E, R, rat, unitSymbol, unitWord, type Rational, type UnitId } from '@openmathesis/core'
import type { FigureScene, Said, Step, TableScene, Toolkit } from '@openmathesis/pack-sdk'

export const T = 'qty.area-volume-units'

export type AreaUnit = 'km2' | 'ha' | 'a' | 'm2' | 'dm2' | 'cm2' | 'mm2'
export type VolumeUnit = 'km3' | 'm3' | 'l' | 'dm3' | 'ml' | 'cm3' | 'mm3'
export type Unit = AreaUnit | VolumeUnit

/** Power of ten of a unit: areas in m², volumes in dm³ (= l). */
export const EXP: Readonly<Record<Unit, number>> = {
  km2: 6,
  ha: 4,
  a: 2,
  m2: 0,
  dm2: -2,
  cm2: -4,
  mm2: -6,
  km3: 12,
  m3: 3,
  l: 0,
  dm3: 0,
  ml: -3,
  cm3: -3,
  mm3: -6,
}

export const isVolume = (u: Unit): boolean => u.endsWith('3') || u === 'l' || u === 'ml'

/** Length unit whose square or cube the unit is (none for a, ha, l, ml). */
type LengthUnit = 'km' | 'm' | 'dm' | 'cm' | 'mm'

const LENGTH: Partial<Record<Unit, LengthUnit>> = {
  km2: 'km',
  m2: 'm',
  dm2: 'dm',
  cm2: 'cm',
  mm2: 'mm',
  km3: 'km',
  m3: 'm',
  dm3: 'dm',
  cm3: 'cm',
  mm3: 'mm',
}

/** Land units as squares: side length and how many small squares fit along a side. */
const LAND: Partial<Record<string, { side: number; len: LengthUnit; k: number }>> = {
  'a-m2': { side: 10, len: 'm', k: 10 },
  'ha-a': { side: 100, len: 'm', k: 10 },
  'ha-m2': { side: 100, len: 'm', k: 100 },
  'km2-ha': { side: 1, len: 'km', k: 10 },
}

/** l and ml as the cube units they equal. */
const CUBE_OF: Partial<Record<Unit, Unit>> = { l: 'dm3', ml: 'cm3' }

export const pow10 = (k: number): number => 10 ** k

/** Factor F between the two units (at least 1). */
export const factorOf = (from: Unit, to: Unit): number => pow10(Math.abs(EXP[from] - EXP[to]))

/** True when the new unit is smaller, so the number gets larger. */
export const isDown = (from: Unit, to: Unit): boolean => EXP[from] > EXP[to]

/** The length factor f behind F: square root for areas, cube root for volumes. */
export function lengthFactor(from: Unit, to: Unit): number {
  const d = Math.abs(EXP[from] - EXP[to])
  return pow10(isVolume(from) ? d / 3 : d / 2)
}

/** v by F up or down, as the unit gets smaller or larger. */
export function scale(v: Rational, factor: number, down: boolean): Rational {
  return down ? R.mul(v, rat(factor)) : R.div(v, rat(factor))
}

export const convert = (v: Rational, from: Unit, to: Unit): Rational =>
  scale(v, factorOf(from, to), isDown(from, to))

/** A unit alone, written and spoken; `n` picks singular or plural for speech. */
export const unitSay = (t: Toolkit, u: UnitId, n: number | Rational = 2): Said => ({
  text: unitSymbol(u, t.locale),
  spoken: unitWord(u, t.locale, typeof n === 'number' ? n : R.toNumber(n)),
})

/** The unit as plain text, for answer boxes and scene labels. */
export const unitText = (t: Toolkit, u: Unit): string => t.unit(u).text

const lengthSay = unitSay

/** "4 dm²" */
export const qtySay = (t: Toolkit, v: Rational | number, u: Unit): Said =>
  t.say(`${T}.qty`, { v, u: unitSay(t, u, v) })

/** "3 m² 5 dm²" */
export const mixedSay = (t: Toolkit, a: number, big: Unit, b: number, small: Unit): Said =>
  t.say(`${T}.qty2`, { a, A: unitSay(t, big, a), b, B: unitSay(t, small, b) })

/** Why 1 big unit is F small units (theory.md section 5: square or cube the length step). */
export function reasonSteps(t: Toolkit, from: Unit, to: Unit): Step[] {
  const steps: Step[] = []
  const big = isDown(from, to) ? from : to
  const small = isDown(from, to) ? to : from
  const F = factorOf(from, to)
  const fact = t.say(`${T}.fact`, { big: unitSay(t, big, 1), F, small: unitSay(t, small, F) })
  // Litres first become cubic units.
  let b = big
  let s = small
  for (const u of [big, small]) {
    const cube = CUBE_OF[u]
    if (cube) {
      steps.push(t.say(`${T}.why.${u}`))
      if (u === big) b = cube
      else s = cube
    }
  }
  if (EXP[b] === EXP[s]) {
    if (steps.length === 0) steps.push(fact)
    return steps
  }
  const d = EXP[b] - EXP[s]
  const volume = isVolume(b)
  const step = volume ? 3 : 2
  const bigLen = LENGTH[b]
  const smallLen = LENGTH[s]
  if (d === step && bigLen && smallLen) {
    const f = 10
    const F1 = pow10(step)
    const product = volume
      ? E.eq(E.mul(E.num(f), E.num(f), E.num(f)), E.num(F1))
      : E.eq(E.mul(E.num(f), E.num(f)), E.num(F1))
    steps.push(
      t.say(`${T}.why.${volume ? 'cube' : 'square'}`, {
        big: unitSay(t, b, 1),
        bigLen: lengthSay(t, bigLen, 1),
        f,
        smallLen: lengthSay(t, smallLen, f),
        product,
        small: unitSay(t, s, F1),
      }),
    )
  } else if (LAND[`${b}-${s}`]) {
    const land = LAND[`${b}-${s}`]!
    const k = land.k
    steps.push(
      t.say(`${T}.why.land`, {
        big: unitSay(t, b, 1),
        side: t.say(`${T}.qty`, { v: land.side, u: lengthSay(t, land.len, land.side) }),
        product: E.eq(E.mul(E.num(k), E.num(k)), E.num(k * k)),
        small: unitSay(t, s, 1),
      }),
    )
  } else {
    steps.push(
      t.say(`${T}.why.chain`, {
        base: pow10(step),
        steps: d / step,
        big: unitSay(t, b, 1),
        small: unitSay(t, s),
      }),
    )
  }
  steps.push(fact)
  return steps
}

/** Unit table of two neighbouring units: two columns per area unit, three per volume unit. */
export function unitTable(
  t: Toolkit,
  big: Unit,
  small: Unit,
  /** The amount in the small unit, a whole number. */
  n: number,
): TableScene | undefined {
  const k = isVolume(big) ? 3 : 2
  if (EXP[big] - EXP[small] !== k || !Number.isInteger(n) || n < 0 || n >= pow10(2 * k))
    return undefined
  const header: string[] = []
  for (const u of [big, small])
    for (let i = k - 1; i >= 0; i--) header.push(`${pow10(i)} ${unitText(t, u)}`)
  const digits = String(n)
    .padStart(2 * k, '0')
    .split('')
    .map(Number)
  let leading = true
  const row = digits.map((digit, i) => {
    if (digit !== 0 || i >= k - 1) leading = false
    return leading ? null : digit
  })
  return { type: 'table', header, rows: [row] }
}

/** The step that multiplies or divides by F, and the result. */
export function convertSteps(
  t: Toolkit,
  v: Rational,
  from: Unit,
  to: Unit,
  shown: Said = qtySay(t, v, from),
): Step[] {
  const F = factorOf(from, to)
  const down = isDown(from, to)
  const r = convert(v, from, to)
  const steps: Step[] = []
  if (F > 1) {
    const eq = down
      ? E.eq(E.mul(E.num(v), E.num(F)), E.num(r))
      : E.eq(E.divide(E.num(v), E.num(F)), E.num(r))
    steps.push(t.say(`${T}.step.${down ? 'mul' : 'div'}`, { eq, F }))
  }
  steps.push(t.say(`${T}.result`, { q: shown, r: qtySay(t, r, to) }))
  return steps
}

/** The table step for neighbouring units, when the amount fits. */
export function tableStep(t: Toolkit, v: Rational, from: Unit, to: Unit): Step | undefined {
  const down = isDown(from, to)
  const big = down ? from : to
  const small = down ? to : from
  const inSmall = down ? convert(v, from, to) : v
  if (!R.isInteger(inSmall)) return undefined
  const scene = unitTable(t, big, small, R.toNumber(inSmall))
  if (!scene) return undefined
  return {
    ...t.say(`${T}.step.table`, {
      k: isVolume(big) ? 3 : 2,
      q: qtySay(t, v, from),
      to: unitSay(t, to),
    }),
    scene,
  }
}

/** n big unit squares of 10 × 10 small ones on squared paper (1 ≤ n ≤ 3). */
export function gridScene(t: Toolkit, n: number, small: Unit): FigureScene {
  const len = LENGTH[small] ?? 'm'
  return {
    type: 'figure',
    conceal: true,
    grid: { width: 10 * n, height: 10 },
    items: Array.from({ length: n }, (_, i) => ({
      kind: 'polygon' as const,
      points: [
        [10 * i, 0],
        [10 * i + 10, 0],
        [10 * i + 10, 10],
        [10 * i, 10],
      ] as const,
      fill: true,
      tone: i % 2 === 0 ? ('a' as const) : ('b' as const),
      ...(i === 0
        ? {
            sideLabels: [t.msg(`${T}.label.side`, { len: t.unit(len).text }), null, null, null],
          }
        : {}),
    })),
  }
}

/** Plain decimal places of a terminating rational (0 for whole numbers). */
export const placesOf = (v: Rational): number => R.decimalPlaces(v) ?? 0
