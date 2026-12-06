/**
 * Exact rational numbers for answers and checking. Values are plain JSON
 * (`{ n, d }`), always normalized: d > 0, gcd(|n|, d) = 1, both safe integers.
 * School mathematics stays far below 2^53; an operation that would leave the
 * safe range throws instead of silently losing precision.
 */

export interface Rational {
  readonly n: number
  readonly d: number
}

function checkSafe(value: number, what: string): number {
  if (!Number.isSafeInteger(value)) throw new RangeError(`rational overflow in ${what}`)
  return value
}

/** Greatest common divisor of two integers (always ≥ 0; gcd(0, 0) = 0). */
export function gcd(a: number, b: number): number {
  let x = Math.abs(a)
  let y = Math.abs(b)
  while (y !== 0) {
    ;[x, y] = [y, x % y]
  }
  return x
}

/** Least common multiple of two integers (lcm(0, x) = 0). */
export function lcm(a: number, b: number): number {
  if (a === 0 || b === 0) return 0
  return checkSafe(Math.abs((a / gcd(a, b)) * b), 'lcm')
}

/** Creates a normalized rational n/d. */
export function rat(n: number, d = 1): Rational {
  if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d)) {
    throw new RangeError(`rational parts must be safe integers: ${n}/${d}`)
  }
  if (d === 0) throw new RangeError('denominator 0')
  const g = gcd(n, d) || 1
  const sign = d < 0 ? -1 : 1
  // `+ 0` turns -0 into 0, so equal values are also equal as JSON.
  return { n: (sign * n) / g + 0, d: (sign * d) / g }
}

export const ZERO: Rational = rat(0)
export const ONE: Rational = rat(1)

export function isRational(value: unknown): value is Rational {
  // An expression node such as a mixed number also has n and d; it is not a plain rational.
  if (typeof value !== 'object' || value === null || 't' in value) return false
  const { n, d } = value as Record<string, unknown>
  return (
    typeof n === 'number' &&
    typeof d === 'number' &&
    Number.isSafeInteger(n) &&
    Number.isSafeInteger(d) &&
    d > 0 &&
    gcd(n, d) === 1
  )
}

export function add(a: Rational, b: Rational): Rational {
  const g = gcd(a.d, b.d)
  const d = checkSafe((a.d / g) * b.d, 'add')
  return rat(checkSafe(a.n * (d / a.d) + b.n * (d / b.d), 'add'), d)
}

export function neg(a: Rational): Rational {
  return rat(-a.n, a.d)
}

export function sub(a: Rational, b: Rational): Rational {
  return add(a, neg(b))
}

export function mul(a: Rational, b: Rational): Rational {
  const g1 = gcd(a.n, b.d) || 1
  const g2 = gcd(b.n, a.d) || 1
  return rat(checkSafe((a.n / g1) * (b.n / g2), 'mul'), checkSafe((a.d / g2) * (b.d / g1), 'mul'))
}

export function inv(a: Rational): Rational {
  if (a.n === 0) throw new RangeError('division by 0')
  return rat(a.d, a.n)
}

export function div(a: Rational, b: Rational): Rational {
  return mul(a, inv(b))
}

/** a^k for an integer k (negative k inverts). */
export function pow(a: Rational, k: number): Rational {
  if (!Number.isSafeInteger(k)) throw new RangeError('exponent must be an integer')
  if (k < 0) return pow(inv(a), -k)
  let result = ONE
  for (let i = 0; i < k; i++) result = mul(result, a)
  return result
}

export function abs(a: Rational): Rational {
  return a.n < 0 ? neg(a) : a
}

export function sign(a: Rational): -1 | 0 | 1 {
  return a.n === 0 ? 0 : a.n < 0 ? -1 : 1
}

export function compare(a: Rational, b: Rational): -1 | 0 | 1 {
  return sign(sub(a, b))
}

export function eq(a: Rational, b: Rational): boolean {
  return a.n === b.n && a.d === b.d
}

export function isInteger(a: Rational): boolean {
  return a.d === 1
}

export function toNumber(a: Rational): number {
  return a.n / a.d
}

/** Largest integer ≤ a. */
export function floor(a: Rational): number {
  return Math.floor(a.n / a.d)
}

/** Splits into sign, whole part and proper fraction: −7/4 → { sign: −1, whole: 1, n: 3, d: 4 }. */
export function toMixed(a: Rational): { sign: -1 | 0 | 1; whole: number; n: number; d: number } {
  const s = sign(a)
  const absN = Math.abs(a.n)
  return { sign: s, whole: Math.floor(absN / a.d), n: absN % a.d, d: a.d }
}

/** Number of decimal places needed to write `a` exactly, or undefined if it does not terminate. */
export function decimalPlaces(a: Rational): number | undefined {
  let d = a.d
  let twos = 0
  let fives = 0
  while (d % 2 === 0) {
    d /= 2
    twos++
  }
  while (d % 5 === 0) {
    d /= 5
    fives++
  }
  return d === 1 ? Math.max(twos, fives) : undefined
}

/** Rational from an integer or a terminating decimal number (rounded to 12 places). */
export function fromNumber(value: number): Rational {
  if (Number.isSafeInteger(value)) return rat(value)
  if (!Number.isFinite(value)) throw new RangeError(`not a finite number: ${value}`)
  // The shortest decimal that reads back as the same float: 4492.93, not
  // 4492.930000000000291 (Math.round(4492.93 * 100) / 100 is such a float).
  const shortest = /^(-?)(\d+)\.(\d{1,12})$/.exec(String(value))
  if (shortest) {
    const [, minus, whole, fraction] = shortest
    const scale = 10 ** fraction!.length
    const n = Number(whole) * scale + Number(fraction)
    if (Number.isSafeInteger(n)) return rat(minus ? -n : n, scale)
  }
  const scale = 10 ** 12
  return rat(Math.round(value * scale), scale)
}

/** "a/b" for debugging and stable keys; integers without "/1". */
export function ratToString(a: Rational): string {
  return a.d === 1 ? String(a.n) : `${a.n}/${a.d}`
}
