/**
 * Seeded pseudo-random numbers. Generators get an `Rng` injected; nothing in the
 * pure packages may call `Math.random()`. The same seed always gives the same
 * sequence on every platform (Node, browsers, QuickJS), so a problem instance is
 * fully described by its generator, level and seed.
 *
 * Algorithm: sfc32 (Chris Doty-Humphrey's Small Fast Counter, public domain),
 * seeded from a 128-bit string hash (cyrb128). It passes PractRand and only uses
 * 32-bit integer operations, which behave identically in every JS engine.
 */

export interface Rng {
  /** Uniform float in [0, 1). */
  next(): number
  /** Uniform integer in [min, max], both inclusive. */
  int(min: number, max: number): number
  /** True with probability `p`. */
  chance(p: number): boolean
  /** One element, uniformly. */
  pick<T>(items: readonly T[]): T
  /** One element, with probability proportional to its weight. */
  weighted<T>(items: readonly (readonly [T, number])[]): T
  /** `k` distinct elements in random order. */
  sample<T>(items: readonly T[], k: number): T[]
  /** A shuffled copy. */
  shuffle<T>(items: readonly T[]): T[]
}

export type Seed = number | string

/** cyrb128: a fast 128-bit string hash (public domain, by bryc). */
function cyrb128(text: string): [number, number, number, number] {
  let h1 = 1779033703
  let h2 = 3144134277
  let h3 = 1013904242
  let h4 = 2773480762
  for (let i = 0; i < text.length; i++) {
    const k = text.charCodeAt(i)
    h1 = h2 ^ Math.imul(h1 ^ k, 597399067)
    h2 = h3 ^ Math.imul(h2 ^ k, 2869860233)
    h3 = h4 ^ Math.imul(h3 ^ k, 951274213)
    h4 = h1 ^ Math.imul(h4 ^ k, 2716044179)
  }
  h1 = Math.imul(h3 ^ (h1 >>> 18), 597399067)
  h2 = Math.imul(h4 ^ (h2 >>> 22), 2869860233)
  h3 = Math.imul(h1 ^ (h3 >>> 17), 951274213)
  h4 = Math.imul(h2 ^ (h4 >>> 19), 2716044179)
  h1 ^= h2 ^ h3 ^ h4
  h2 ^= h1
  h3 ^= h1
  h4 ^= h1
  return [h1 >>> 0, h2 >>> 0, h3 >>> 0, h4 >>> 0]
}

function sfc32(state: [number, number, number, number]): () => number {
  let [a, b, c, d] = state
  return () => {
    const t = (((a + b) | 0) + d) | 0
    d = (d + 1) | 0
    a = b ^ (b >>> 9)
    b = (c + (c << 3)) | 0
    c = (c << 21) | (c >>> 11)
    c = (c + t) | 0
    return (t >>> 0) / 4294967296
  }
}

/** Combines several parts into one seed string, e.g. `seedOf('frac.add', 2, 17)`. */
export function seedOf(...parts: readonly (string | number)[]): string {
  return parts.join('\u001f')
}

function assertInteger(value: number, name: string): void {
  if (!Number.isSafeInteger(value)) throw new RangeError(`${name} must be a safe integer: ${value}`)
}

export function createRng(seed: Seed): Rng {
  const text = typeof seed === 'number' ? `#${seed}` : seed
  const next = sfc32(cyrb128(text))
  // Discard the first outputs; sfc32 mixes its state in the first rounds.
  for (let i = 0; i < 12; i++) next()

  const int = (min: number, max: number): number => {
    assertInteger(min, 'min')
    assertInteger(max, 'max')
    if (max < min) throw new RangeError(`empty range [${min}, ${max}]`)
    const span = max - min + 1
    if (span > 2 ** 32) throw new RangeError('range larger than 2^32')
    return min + Math.floor(next() * span)
  }

  const rng: Rng = {
    next,
    int,
    chance: (p) => next() < p,
    pick(items) {
      if (items.length === 0) throw new RangeError('pick from an empty list')
      return items[int(0, items.length - 1)]!
    },
    weighted(items) {
      const total = items.reduce((sum, [, w]) => sum + Math.max(0, w), 0)
      if (!(total > 0)) throw new RangeError('weighted pick needs a positive total weight')
      let r = next() * total
      for (const [item, w] of items) {
        r -= Math.max(0, w)
        if (r < 0) return item
      }
      return items[items.length - 1]![0]
    },
    shuffle(items) {
      const out = [...items]
      for (let i = out.length - 1; i > 0; i--) {
        const j = int(0, i)
        ;[out[i], out[j]] = [out[j]!, out[i]!]
      }
      return out
    },
    sample(items, k) {
      assertInteger(k, 'k')
      if (k < 0 || k > items.length) throw new RangeError(`cannot sample ${k} of ${items.length}`)
      return rng.shuffle(items).slice(0, k)
    },
  }
  return rng
}
