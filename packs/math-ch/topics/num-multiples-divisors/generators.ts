/**
 * Generators for gcd and lcm (theory.md sections 6–8). Both are mostly used
 * as expandable sub-steps of fraction work (frac.reduce, frac.add.unlike).
 */
import { gcd, lcm, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type NumberLineScene,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** Two numbers a, b (order as shown). */
export interface PairData {
  readonly a: number
  readonly b: number
}

/** g·p and g·q with p, q coprime and different, both between 2 and maxPart. */
function pairWithFactor(rng: Rng, g: number, maxPart: number, max: number): PairData | undefined {
  for (let i = 0; i < 50; i++) {
    const p = rng.int(2, maxPart)
    const q = rng.int(2, maxPart)
    if (p === q || gcd(p, q) !== 1 || g * p > max || g * q > max) continue
    return { a: g * p, b: g * q }
  }
  return undefined
}

function divisorsOf(n: number): number[] {
  const out: number[] = []
  for (let d = 1; d <= n; d++) if (n % d === 0) out.push(d)
  return out
}

function smallestPrimeFactor(n: number): number {
  for (let p = 2; p * p <= n; p++) if (n % p === 0) return p
  return n
}

const list = (t: Toolkit, values: readonly number[]) => values.map((v) => t.num(v)).join(', ')

// lcm ---------------------------------------------------------------------------------

interface LcmLevel extends LevelDef {
  readonly kind: 'multiple' | 'coprime' | 'factor'
  readonly max: number
}

const LCM_LEVELS: readonly LcmLevel[] = [
  {
    b: -1,
    kind: 'multiple',
    max: 40,
    names: same(
      'Eine Zahl ist ein Vielfaches der anderen',
      'Un nombre est un multiple de l’autre',
      'Un numero è multiplo dell’altro',
      'One number is a multiple of the other',
      'In dumber è in multipel da l’auter',
    ),
  },
  {
    b: 0,
    kind: 'coprime',
    max: 10,
    names: same(
      'Ohne gemeinsamen Teiler, bis 10',
      'Sans diviseur commun, jusqu’à 10',
      'Senza divisori comuni, fino a 10',
      'No common factor, up to 10',
      'Senza divisur cuminaivel, fin 10',
    ),
  },
  {
    b: 0.8,
    kind: 'factor',
    max: 30,
    names: same(
      'Mit gemeinsamem Teiler, bis 30',
      'Avec un diviseur commun, jusqu’à 30',
      'Con un divisore comune, fino a 30',
      'With a common factor, up to 30',
      'Cun in divisur cuminaivel, fin 30',
    ),
  },
  {
    b: 1.5,
    kind: 'factor',
    max: 60,
    names: same(
      'Mit gemeinsamem Teiler, bis 60',
      'Avec un diviseur commun, jusqu’à 60',
      'Con un divisore comune, fino a 60',
      'With a common factor, up to 60',
      'Cun in divisur cuminaivel, fin 60',
    ),
  },
]

function lcmScene(a: number, b: number): NumberLineScene | undefined {
  const m = lcm(a, b)
  const tick = m <= 40 ? 1 : gcd(a, b)
  if (m / tick > 60) return undefined
  const [small, big] = a < b ? [a, b] : [b, a]
  const marks: { at: number; tone: 'a' | 'b' | 'c' }[] = []
  for (let x = big; x < m; x += big) marks.push({ at: x, tone: 'a' })
  for (let x = small; x < m; x += small) if (x % big !== 0) marks.push({ at: x, tone: 'b' })
  marks.push({ at: m, tone: 'c' })
  marks.sort((x, y) => x.at - y.at)
  return {
    type: 'number-line',
    min: 0,
    max: m,
    tick,
    labelEvery: Math.max(1, Math.ceil(m / tick / 10)),
    marks,
  }
}

export const lcmGenerator = defineGenerator({
  id: 'num.lcm.basic',
  skill: 'num.lcm',
  levels: LCM_LEVELS,
  generate(level, rng): PairData {
    let pair: PairData | undefined
    if (level.kind === 'multiple') {
      const s = rng.int(2, 8)
      const k = rng.int(2, 5)
      pair = { a: s, b: s * k }
    } else if (level.kind === 'coprime') {
      pair = pairWithFactor(rng, 1, level.max - 1, level.max)
    } else {
      pair = pairWithFactor(
        rng,
        rng.int(2, level.max >= 60 ? 12 : 5),
        level.max >= 60 ? 7 : 5,
        level.max,
      )
    }
    pair ??= level.kind === 'coprime' ? { a: 3, b: 4 } : { a: 4, b: 6 }
    return rng.chance(0.5) ? pair : { a: pair.b, b: pair.a }
  },
  check(d, level) {
    const problems: string[] = []
    const g = gcd(d.a, d.b)
    const small = Math.min(d.a, d.b)
    const big = Math.max(d.a, d.b)
    if (small < 2 || small === big) problems.push('numbers must be different and at least 2')
    if (level.kind === 'multiple' && big % small !== 0) problems.push('one must divide the other')
    if (level.kind === 'coprime' && (g !== 1 || big > level.max))
      problems.push('must be coprime and small')
    if (level.kind === 'factor' && (g === 1 || big % small === 0 || big > level.max)) {
      problems.push('must share a factor without dividing')
    }
    return problems
  },
  answer: (d) => ({ kind: 'number', value: rat(lcm(d.a, d.b)) }),
  bugs(d) {
    const g = gcd(d.a, d.b)
    return distinctBugs(numberValue(lcm(d.a, d.b)), [
      g > 1 ? { tag: 'num.lcm.product', answer: numberValue(d.a * d.b) } : undefined,
      { tag: 'num.lcm.gave-gcd', answer: numberValue(g) },
    ])
  },
  render: (d, t) => ({ ...t.say('num.lcm.prompt', { a: d.a, b: d.b }), input: { kind: 'number' } }),
  explain(d, t) {
    const m = lcm(d.a, d.b)
    const [small, big] = d.a < d.b ? [d.a, d.b] : [d.b, d.a]
    const multiples: number[] = []
    for (let x = big; x <= m; x += big) multiples.push(x)
    const scene = lcmScene(d.a, d.b)
    return [
      {
        ...t.say('num.lcm.step.multiples', { big, list: list(t, multiples) }),
        ...(scene ? { scene } : {}),
      },
      t.say('num.lcm.step.first', { big, small, m }),
      t.say('num.lcm.step.result', { a: d.a, b: d.b, m }),
    ]
  },
  hints(d, t) {
    const [small, big] = d.a < d.b ? [d.a, d.b] : [d.b, d.a]
    return [t.say('num.lcm.hint.list'), t.say('num.lcm.hint.which', { big, small })]
  },
  feedback(tag, d, t) {
    if (tag === 'num.lcm.product') return t.say('num.lcm.feedback.product', { p: d.a * d.b })
    if (tag === 'num.lcm.gave-gcd') return t.say('num.lcm.feedback.gave-gcd', { g: gcd(d.a, d.b) })
    return undefined
  },
})

// gcd ---------------------------------------------------------------------------------

interface GcdLevel extends LevelDef {
  readonly kind: 'divides' | 'factor'
  readonly max: number
}

const GCD_LEVELS: readonly GcdLevel[] = [
  {
    b: -1,
    kind: 'divides',
    max: 50,
    names: same(
      'Eine Zahl teilt die andere',
      'Un nombre divise l’autre',
      'Un numero divide l’altro',
      'One number divides the other',
      'In dumber divida l’auter',
    ),
  },
  {
    b: 0,
    kind: 'factor',
    max: 30,
    names: same(
      'Zahlen bis 30',
      'Nombres jusqu’à 30',
      'Numeri fino a 30',
      'Numbers up to 30',
      'Dumbers fin 30',
    ),
  },
  {
    b: 0.8,
    kind: 'factor',
    max: 60,
    names: same(
      'Zahlen bis 60',
      'Nombres jusqu’à 60',
      'Numeri fino a 60',
      'Numbers up to 60',
      'Dumbers fin 60',
    ),
  },
  {
    b: 1.5,
    kind: 'factor',
    max: 100,
    names: same(
      'Zahlen bis 100',
      'Nombres jusqu’à 100',
      'Numeri fino a 100',
      'Numbers up to 100',
      'Dumbers fin 100',
    ),
  },
]

export const gcdGenerator = defineGenerator({
  id: 'num.gcd.basic',
  skill: 'num.gcd',
  levels: GCD_LEVELS,
  generate(level, rng): PairData {
    let pair: PairData | undefined
    if (level.kind === 'divides') {
      const s = rng.int(2, 10)
      pair = { a: s, b: s * rng.int(2, 5) }
    } else {
      const maxG = level.max === 30 ? 6 : 12
      const minG = level.max === 100 ? 4 : 2
      pair = pairWithFactor(
        rng,
        rng.int(minG, maxG),
        level.max === 100 ? 9 : level.max === 60 ? 7 : 5,
        level.max,
      )
    }
    pair ??= { a: 12, b: 18 }
    return rng.chance(0.5) ? pair : { a: pair.b, b: pair.a }
  },
  check(d, level) {
    const small = Math.min(d.a, d.b)
    const big = Math.max(d.a, d.b)
    const problems: string[] = []
    if (small < 2 || small === big || big > level.max) problems.push('numbers out of range')
    if (level.kind === 'divides' && big % small !== 0) problems.push('one must divide the other')
    if (level.kind === 'factor' && (big % small === 0 || gcd(d.a, d.b) === 1))
      problems.push('must share a factor')
    return problems
  },
  answer: (d) => ({ kind: 'number', value: rat(gcd(d.a, d.b)) }),
  bugs(d) {
    const g = gcd(d.a, d.b)
    const p = smallestPrimeFactor(g)
    return distinctBugs(numberValue(g), [
      { tag: 'num.gcd.gave-lcm', answer: numberValue(lcm(d.a, d.b)) },
      p < g ? { tag: 'num.gcd.common-not-greatest', answer: numberValue(p) } : undefined,
    ])
  },
  render: (d, t) => ({ ...t.say('num.gcd.prompt', { a: d.a, b: d.b }), input: { kind: 'number' } }),
  explain(d, t) {
    const [small, big] = d.a < d.b ? [d.a, d.b] : [d.b, d.a]
    const g = gcd(d.a, d.b)
    return [
      t.say('num.gcd.step.divisors', { small, list: list(t, divisorsOf(small)) }),
      t.say('num.gcd.step.largest', { big, g }),
      t.say('num.gcd.step.result', { a: d.a, b: d.b, g }),
    ]
  },
  hints(d, t) {
    const [small, big] = d.a < d.b ? [d.a, d.b] : [d.b, d.a]
    return [t.say('num.gcd.hint.list'), t.say('num.gcd.hint.which', { big, small })]
  },
  feedback(tag, d, t) {
    if (tag === 'num.gcd.gave-lcm') return t.say('num.gcd.feedback.gave-lcm', { l: lcm(d.a, d.b) })
    if (tag === 'num.gcd.common-not-greatest') {
      return t.say('num.gcd.feedback.common-not-greatest', {
        c: smallestPrimeFactor(gcd(d.a, d.b)),
      })
    }
    return undefined
  },
})
