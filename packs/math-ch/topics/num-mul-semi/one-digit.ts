/**
 * Semi-written multiplication by a one-digit number (theory.md sections 1, 5
 * and 8 B): split the other factor by place value, multiply every part, add
 * the partial products: 6 · 247 = 1200 + 240 + 42 = 1482. The part steps
 * expand into num.mul.place (6 · 200), num.mul.tens (6 · 40) and the times
 * tables (6 · 7). Level 4 also has compensation: 6 · 198 = 6 · 200 − 6 · 2.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  NBSP,
  numberValue,
} from '@openmathesis/pack-sdk'
import { factStep } from '../num-times-tables/generators.ts'
import { TENS_GENERATOR } from '../num-times-tables/tens.ts'
import { PLACE_GENERATOR, type PlaceData } from './place.ts'
import {
  digitPlace,
  layout,
  placeParts,
  product,
  roughly,
  splitEq,
  stripScene,
  times,
} from './shared.ts'

/** d · n. */
export interface Mul1Data {
  /** The one-digit factor, 3–9. */
  readonly d: number
  /** The factor that is split. */
  readonly n: number
  /** split: one line per place; compensate: from the next full hundred (6 · 198). */
  readonly way: 'split' | 'compensate'
  /** bare: the product; part: the missing tens line (6 · 247 = 1200 + □ + 42). */
  readonly form: 'bare' | 'part'
}

export const MUL1_GENERATOR = 'num.mul1.semi.basic'

type Mul1Stage = 'two-digit' | 'no-carry' | 'carry' | 'zero-or-four'

interface Mul1Level extends LevelDef {
  readonly stage: Mul1Stage
}

const MUL1_LEVELS: readonly Mul1Level[] = [
  {
    b: -0.9,
    stage: 'two-digit',
    names: localized(
      'Einstellig mal zweistellig: 7 · 38',
      `Un chiffre fois deux chiffres${NBSP}: 7 · 38`,
      'Una cifra per due cifre: 7 · 38',
      'One digit times two digits: 7 × 38',
      'Ina cifra giadas duas cifras: 7 · 38',
    ),
  },
  {
    b: -0.3,
    stage: 'no-carry',
    names: localized(
      'Dreistellig, ohne Übertrag beim Addieren: 3 · 214',
      `Trois chiffres, sans retenue dans l’addition${NBSP}: 3 · 214`,
      'Tre cifre, senza riporto nell’addizione: 3 · 214',
      'Three digits, no carrying in the sum: 3 × 214',
      'Trais cifras, senza transport cun addir: 3 · 214',
    ),
  },
  {
    b: 0.3,
    stage: 'carry',
    names: localized(
      'Dreistellig, mit Übertrag beim Addieren: 8 · 365',
      `Trois chiffres, avec retenue dans l’addition${NBSP}: 8 · 365`,
      'Tre cifre, con riporto nell’addizione: 8 · 365',
      'Three digits, carrying in the sum: 8 × 365',
      'Trais cifras, cun transport cun addir: 8 · 365',
    ),
  },
  {
    b: 0.9,
    stage: 'zero-or-four',
    names: localized(
      'Mit Null, vierstellig oder mit Hilfsaufgabe: 4 · 1208, 6 · 198',
      `Avec un zéro, quatre chiffres ou un calcul auxiliaire${NBSP}: 4 · 1208, 6 · 198`,
      'Con uno zero, quattro cifre o un calcolo ausiliario: 4 · 1208, 6 · 198',
      'With a zero, four digits or a helper task: 4 × 1208, 6 × 198',
      'Cun ina nulla, quatter cifras u in quint d’agid: 4 · 1208, 6 · 198',
    ),
  },
]

const digitsOf = (v: number) => [...String(v)].map(Number)
const hasZero = (v: number) => digitsOf(v).includes(0)
const tensDigit = (v: number) => Math.floor(v / 10) % 10
const onesDigit = (v: number) => v % 10
const result = (x: Mul1Data) => x.d * x.n
/** The partial products: 1200, 240, 42. */
const partials = (x: Mul1Data) => placeParts(x.n).map((p) => x.d * p)

/** Adding the partial products in columns needs a carry (2400 + 480 + 40: 8 + 4 tens). */
export function sumCarries(parts: readonly number[]): boolean {
  for (let place = 0; place < 6; place++) {
    const column = parts.reduce((s, p) => s + (Math.floor(p / 10 ** place) % 10), 0)
    if (column >= 10) return true
  }
  return false
}

/** Compensation: n is 1 or 2 below a full hundred, 198–899. */
const nearHundred = (v: number) => v >= 198 && v <= 899 && [98, 99].includes(v % 100)
const nextHundred = (v: number) => Math.ceil(v / 100) * 100

function mul1Problems(x: Mul1Data, level: Mul1Level): string[] {
  const problems: string[] = []
  const { d } = x
  const v = x.n
  if (!Number.isInteger(d) || d < 3 || d > 9) problems.push('d must be 3–9')
  if (!Number.isInteger(v) || placeParts(v).length < 2) problems.push('n must split into parts')
  if (x.way === 'compensate' && (level.stage !== 'zero-or-four' || !nearHundred(v)))
    problems.push('compensation only at level 4, 1–2 below a full hundred')
  if (x.form === 'part' && (x.way !== 'split' || tensDigit(v) === 0))
    problems.push('the missing line is the tens line')
  if (x.form === 'part' && level.stage !== 'no-carry' && level.stage !== 'carry')
    problems.push('missing lines only at levels 2 and 3')
  switch (level.stage) {
    case 'two-digit':
      if (v < 11 || v > 99 || onesDigit(v) === 0) problems.push('two digits, not a full ten')
      break
    case 'no-carry':
    case 'carry':
      if (v < 100 || v > 999 || hasZero(v)) problems.push('three digits without a zero')
      if (result(x) > 9999) problems.push('product up to 9999')
      if (sumCarries(partials(x)) !== (level.stage === 'carry'))
        problems.push(level.stage === 'carry' ? 'needs a carry' : 'no carry')
      break
    case 'zero-or-four':
      if (x.way === 'split' && !(v >= 100 && hasZero(v)) && !(v >= 1000 && v <= 9999))
        problems.push('a zero digit or four digits')
      if (result(x) > 99999) problems.push('product up to 99999')
      break
  }
  return problems
}

function pickN(stage: Mul1Stage, rng: Rng): Pick<Mul1Data, 'n' | 'way'> {
  switch (stage) {
    case 'two-digit':
      return { n: 10 * rng.int(1, 9) + rng.int(1, 9), way: 'split' }
    case 'no-carry':
    case 'carry':
      return { n: 100 * rng.int(1, 9) + 10 * rng.int(1, 9) + rng.int(1, 9), way: 'split' }
    case 'zero-or-four': {
      const kind = rng.int(1, 3)
      if (kind === 1) return { n: 100 * rng.int(2, 9) - rng.int(1, 2), way: 'compensate' }
      if (kind === 2) {
        // A zero digit: 507, 1208, 3046.
        const digits = rng.chance(0.5) ? 3 : 4
        const v = Array.from({ length: digits }, (_, i) =>
          i === 0 ? rng.int(1, 9) : rng.int(0, 9),
        )
        v[rng.int(1, digits - 1)] = 0
        return { n: Number(v.join('')), way: 'split' }
      }
      return { n: rng.int(1001, 9999), way: 'split' }
    }
  }
}

const FALLBACK: Readonly<Record<Mul1Stage, Mul1Data>> = {
  'two-digit': { d: 7, n: 38, way: 'split', form: 'bare' },
  'no-carry': { d: 6, n: 247, way: 'split', form: 'bare' },
  carry: { d: 8, n: 365, way: 'split', form: 'bare' },
  'zero-or-four': { d: 4, n: 1208, way: 'split', form: 'bare' },
}

const UNITS = ['ones', 'tens', 'hundreds', 'thousands'] as const

/** One line: 6 · 200 = 1200; expands into the place-value, tens or times-table skill behind it. */
export function partLine(d: number, part: number, t: Toolkit): Step {
  const { digit, place } = digitPlace(part)
  const eq = product(d, part)
  if (place === 0)
    return factStep(t.say('num.mul1.semi.step.part', { eq }), { a: d, b: digit, missing: 'none' })
  const said = t.say('num.mul1.semi.step.part-unit', {
    eq,
    d,
    k: digit,
    m: d * digit,
    place: UNITS[place] ?? 'thousands',
  })
  // 6 · 10 and 6 · 100 need no expansion.
  if (digit === 1) return said
  if (place === 1) {
    const sub = {
      skill: 'num.mul.tens',
      generator: TENS_GENERATOR,
      data: { k: d, m: digit, tensFirst: false, inverse: false },
    }
    return { ...said, uses: sub.skill, sub }
  }
  const data: PlaceData = { a0: d, za: 0, b0: digit, zb: place, missing: 'none' }
  const sub = { skill: 'num.mul.place', generator: PLACE_GENERATOR, data }
  return { ...said, uses: sub.skill, sub }
}

/** The result with an estimate (6 · 247 ≈ 6 · 250 = 1500), when the rounded factor differs. */
function resultStep(x: Mul1Data, t: Toolkit): Said {
  const r = roughly(x.n)
  const eq = product(x.d, x.n)
  if (r === x.n) return t.say('common.result', { result: eq })
  return t.say('num.mul1.semi.step.result', { result: eq, estimate: product(x.d, r) })
}

function splitSteps(x: Mul1Data, t: Toolkit): Step[] {
  const parts = placeParts(x.n)
  const products = parts.map((p) => x.d * p)
  return [
    {
      ...t.say('num.mul1.semi.step.split', { n: x.n, d: x.d, split: splitEq(x.n) }),
      scene: stripScene(t, x.d, parts, 0),
    },
    ...parts.map((p) => partLine(x.d, p, t)),
    {
      ...t.say('num.mul1.semi.step.sum', {
        eq: E.eq(E.add(...products.map((v) => E.num(v))), E.num(result(x))),
      }),
      uses: 'num.add1000.semi',
      scene: stripScene(t, x.d, parts, parts.length),
    },
    {
      ...resultStep(x, t),
      math: layout(t, [[x.d, x.n], ...parts.map((p) => [x.d, p] as const)]),
    },
  ]
}

/** 6 · 198 = 6 · 200 − 6 · 2 (theory.md section 8 D). */
function compensateSteps(x: Mul1Data, t: Toolkit): Step[] {
  const r = nextHundred(x.n)
  const c = r - x.n
  const data: PlaceData = { a0: x.d, za: 0, b0: r / 100, zb: 2, missing: 'none' }
  const sub = { skill: 'num.mul.place', generator: PLACE_GENERATOR, data }
  return [
    t.say('num.mul1.semi.step.near', {
      n: x.n,
      r,
      eq: E.eq(E.num(x.n), E.sub(E.num(r), E.num(c))),
    }),
    { ...t.say('num.mul1.semi.step.round', { r, eq: product(x.d, r) }), uses: sub.skill, sub },
    factStep(t.say('num.mul1.semi.step.too-much', { r, c, n: x.n, d: x.d, eq: product(x.d, c) }), {
      a: x.d,
      b: c,
      missing: 'none',
    }),
    t.say('num.mul1.semi.step.take-away', {
      eq: E.eq(E.sub(E.num(x.d * r), E.num(x.d * c)), E.num(result(x))),
    }),
    t.say('common.result', { result: product(x.d, x.n) }),
  ]
}

/** 6 · 247 = 1200 + □ + 42 with the tens line asked. */
function partPrompt(x: Mul1Data, t: Toolkit): Said {
  const parts = placeParts(x.n)
  const asked = 10 * tensDigit(x.n)
  const latex = parts.map((p) => (p === asked ? '\\square' : t.latex(E.num(x.d * p))))
  const plain = parts.map((p) => (p === asked ? '□' : t.num(x.d * p)))
  return {
    text: `$${t.latex(times(x.d, x.n))} = ${latex.join(' + ')}$`,
    spoken: `${t.plain(times(x.d, x.n))} = ${plain.join(' + ')}`,
  }
}

const sizeOf = (v: number) => (v < 100 ? 'two' : v < 1000 ? 'three' : 'four')

export const mul1Generator = defineGenerator({
  id: MUL1_GENERATOR,
  skill: 'num.mul1.semi',
  levels: MUL1_LEVELS,
  generate(level, rng): Mul1Data {
    for (let i = 0; i < 200; i++) {
      const d = rng.int(3, 9)
      const { n: v, way } = pickN(level.stage, rng)
      const partForm = (level.stage === 'no-carry' || level.stage === 'carry') && rng.chance(0.25)
      const x: Mul1Data = { d, n: v, way, form: partForm ? 'part' : 'bare' }
      if (mul1Problems(x, level).length === 0) return x
    }
    return FALLBACK[level.stage]
  },
  check: mul1Problems,
  answer: (x) => ({
    kind: 'number',
    value: rat(x.form === 'part' ? 10 * x.d * tensDigit(x.n) : result(x)),
  }),
  bugs(x) {
    if (x.form === 'part') {
      const line = 10 * x.d * tensDigit(x.n)
      return distinctBugs(numberValue(line), [
        { tag: 'num.mul1.semi.tens-part-as-ones', answer: numberValue(line / 10) },
      ])
    }
    const p = result(x)
    const lead = placeParts(x.n)[0]!
    const u = onesDigit(x.n)
    const t = tensDigit(x.n)
    return distinctBugs(numberValue(p), [
      { tag: 'num.mul1.semi.only-first-part', answer: numberValue(x.d * lead + (x.n - lead)) },
      u !== 0
        ? { tag: 'num.mul1.semi.ones-part-dropped', answer: numberValue(x.d * (x.n - u)) }
        : undefined,
      t !== 0
        ? { tag: 'num.mul1.semi.tens-part-as-ones', answer: numberValue(p - 9 * x.d * t) }
        : undefined,
    ])
  },
  render(x, t) {
    if (x.form === 'part') {
      const parts = placeParts(x.n)
      const asked = 10 * tensDigit(x.n)
      return {
        ...t.say('num.mul1.semi.prompt.part', {
          eq: partPrompt(x, t),
          task: times(x.d, x.n),
          known: E.add(...parts.filter((p) => p !== asked).map((p) => E.num(x.d * p))),
        }),
        input: { kind: 'number' },
      }
    }
    return {
      ...t.say('common.calculate', { expr: times(x.d, x.n) }),
      input: { kind: 'number' },
    }
  },
  explain(x, t): Step[] {
    if (x.way === 'compensate') return compensateSteps(x, t)
    if (x.form === 'part') {
      const asked = 10 * tensDigit(x.n)
      return [
        {
          ...t.say('num.mul1.semi.step.split', { n: x.n, d: x.d, split: splitEq(x.n) }),
          scene: stripScene(t, x.d, placeParts(x.n), 0),
        },
        t.say('num.mul1.semi.step.missing-line', { part: asked, mul: times(x.d, asked) }),
        partLine(x.d, asked, t),
      ]
    }
    return splitSteps(x, t)
  },
  hints(x, t): Said[] {
    const v = x.n
    if (x.way === 'compensate') {
      const r = nextHundred(v)
      return [
        t.say('num.mul1.semi.hint.near', { n: v, r, mul: times(x.d, r) }),
        t.say('num.mul1.semi.hint.back', { n: v, r, c: r - v, d: x.d }),
      ]
    }
    const split = t.say('num.mul1.semi.hint.split', { n: v, size: sizeOf(v) })
    if (x.form === 'part') {
      const asked = 10 * tensDigit(v)
      return [split, t.say('num.mul1.semi.hint.missing-line', { mul: times(x.d, asked) })]
    }
    return [
      split,
      t.say('num.mul1.semi.hint.each', { d: x.d, first: times(x.d, placeParts(v)[0]!) }),
      t.say('num.mul1.semi.hint.add', { sum: E.add(...partials(x).map((v) => E.num(v))) }),
    ]
  },
  feedback(tag, x, t) {
    const v = x.n
    switch (tag) {
      case 'num.mul1.semi.only-first-part': {
        const parts = placeParts(v)
        return t.say('num.mul1.semi.feedback.only-first', {
          n: v,
          d: x.d,
          lead: parts[0]!,
          split: E.eq(times(x.d, v), E.add(...parts.map((p) => times(x.d, p)))),
          estimate: product(x.d, roughly(v)),
        })
      }
      case 'num.mul1.semi.ones-part-dropped':
        return t.say('num.mul1.semi.feedback.ones-dropped', {
          u: onesDigit(v),
          eq: product(x.d, onesDigit(v)),
        })
      case 'num.mul1.semi.tens-part-as-ones': {
        const k = tensDigit(v)
        return t.say('num.mul1.semi.feedback.tens-as-ones', {
          d: x.d,
          k,
          m: x.d * k,
          eq: product(x.d, 10 * k),
        })
      }
      default:
        return undefined
    }
  },
})
