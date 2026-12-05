/**
 * Square roots (theory.md). `root.square`: the five stages of section 3 as five
 * levels (roots to 10², to 20², tens and powers of ten, decimals and fractions,
 * roots inside calculations). `root.estimate`: the four stages (between two
 * whole numbers, the nearest whole number, one decimal by squaring, exact or
 * rounded). Core has no root node (section 10), so the √ is written here as
 * LaTeX with its own spoken form, and every answer is a number, a fraction or a
 * choice.
 */
import { E, R, rat, type Expr, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type AreaModelScene,
  type BugDef,
  type DotFieldScene,
  type LevelDef,
  type NumberLineScene,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, fracExpr, numberValue } from '../../src/lib.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

// Math pieces with a root ----------------------------------------------------------

/** A piece of math as LaTeX and as speech (core cannot write √, section 10). */
export interface M {
  readonly latex: string
  readonly spoken: string
}

export const said = (m: M): Said => ({ text: `$${m.latex}$`, spoken: m.spoken })
const spokenArg = (m: M): Said => ({ text: '', spoken: m.spoken })

export const mExpr = (t: Toolkit, e: Expr): M => ({ latex: t.latex(e), spoken: t.speak(e) })
export const mNum = (t: Toolkit, x: number | Rational): M => mExpr(t, E.num(x))

export type RootSay = 'plain' | 'sum' | 'diff' | 'product'

/** √inner; the spoken form says "of the sum" where a bar covers a sum (section 7, read-aloud). */
export function mRoot(t: Toolkit, inner: M, say: RootSay = 'plain'): M {
  return {
    latex: `\\sqrt{${inner.latex}}`,
    spoken: t.say(`root.say.${say}`, { x: spokenArg(inner) }).spoken,
  }
}

export type Op = 'eq' | 'plus' | 'minus' | 'times' | 'lt' | 'approx'

/** a op b op c …, e.g. a chain of equal signs. */
export function mJoin(t: Toolkit, op: Op, ...parts: M[]): M {
  const symbol = {
    eq: ' = ',
    plus: ' + ',
    minus: ' - ',
    times: t.notation.times === '×' ? ' \\times ' : ' \\cdot ',
    lt: ' < ',
    approx: ' \\approx ',
  }[op]
  let spoken = parts[0]!.spoken
  for (const part of parts.slice(1)) {
    spoken = t.say(`root.say.${op}`, {
      a: spokenArg({ latex: '', spoken }),
      b: spokenArg(part),
    }).spoken
  }
  return { latex: parts.map((p) => p.latex).join(symbol), spoken }
}

/** √a for a number a, written as a fraction when `fraction`. */
export function rootOf(t: Toolkit, a: Rational, fraction = false): M {
  return mRoot(t, fraction ? mExpr(t, fracExpr(a.n, a.d)) : mNum(t, a))
}

const square = (t: Toolkit, base: Rational, fraction = false): M =>
  mExpr(t, E.pow(fraction ? E.group(fracExpr(base.n, base.d)) : E.num(base), 2))

// Numbers --------------------------------------------------------------------------

/** The whole square root of n, if n is a perfect square. */
export function isqrt(n: number): number | undefined {
  if (n < 0) return undefined
  const r = Math.round(Math.sqrt(n))
  return r * r === n ? r : undefined
}

/** The exact root of a rational square. */
export function sqrtRat(a: Rational): Rational | undefined {
  const n = isqrt(a.n)
  const d = isqrt(a.d)
  return n === undefined || d === undefined ? undefined : rat(n, d)
}

/** The whole part of √a for a ≥ 0. */
export function floorRoot(a: Rational): number {
  let k = Math.floor(Math.sqrt(R.toNumber(a)))
  while (R.compare(rat((k + 1) * (k + 1)), a) <= 0) k++
  while (k > 0 && R.compare(rat(k * k), a) > 0) k--
  return k
}

/** √a rounded to `places` decimals, exactly (a is never a square of such a number). */
export function roundRoot(a: Rational, places: number): Rational {
  const scale = 10 ** places
  const k = floorRoot(R.mul(a, rat(scale * scale)))
  const mid = rat(2 * k + 1, 2 * scale)
  return R.compare(R.pow(mid, 2), a) <= 0 ? rat(k + 1, scale) : rat(k, scale)
}

/** a = N · 10^k with N whole and without trailing zeros (k may be negative). */
function splitTens(a: Rational): { N: number; k: number } {
  const places = R.decimalPlaces(a) ?? 0
  let N = R.toNumber(R.mul(a, rat(10 ** places)))
  let k = -places
  while (N !== 0 && N % 10 === 0) {
    N /= 10
    k++
  }
  return { N: Math.round(N), k }
}

/** `root.square.place-value-kept`: √N · 10^k, keeping the zeros or places (section 6). */
export function placeValueKept(a: Rational): Rational | undefined {
  const { N, k } = splitTens(a)
  const root = isqrt(N)
  if (k === 0 || N === 1 || root === undefined) return undefined
  return R.mul(rat(root), k > 0 ? rat(10 ** k) : rat(1, 10 ** -k))
}

const half = (a: Rational): Rational => R.div(a, rat(2))

// root.square ----------------------------------------------------------------------

type SquareStage = 'small' | 'large' | 'tens' | 'decimals' | 'calc'

interface SquareLevel extends LevelDef {
  readonly stage: SquareStage
}

type Place = 'bed' | 'plot' | 'yard' | 'tile'

/**
 * - root: √a; `fraction` writes a as a fraction (√(9/16)).
 * - side: a square of area a m² (place says which); its side.
 * - missing: √□ = r.
 * - inside: √(x² ± y²), the summands as numbers or (`powers`) as squares.
 * - product: √(a·b). coef: c·√a. roots: √a ± √b.
 */
export type RootSquareData =
  | { readonly form: 'root'; readonly a: Rational; readonly fraction: boolean }
  | { readonly form: 'side'; readonly a: Rational; readonly place: Place }
  | { readonly form: 'missing'; readonly r: number }
  | {
      readonly form: 'inside'
      readonly x: number
      readonly y: number
      readonly op: 'add' | 'sub'
      readonly powers: boolean
    }
  | { readonly form: 'product'; readonly a: number; readonly b: number }
  | { readonly form: 'coef'; readonly c: number; readonly a: number }
  | { readonly form: 'roots'; readonly a: number; readonly b: number; readonly op: 'add' | 'sub' }

const SQUARE_LEVELS: readonly SquareLevel[] = [
  {
    b: -1.2,
    stage: 'small',
    names: same('Bis 100', 'Jusqu’à 100', 'Fino a 100', 'Up to 100', 'Fin 100'),
  },
  {
    b: -0.5,
    stage: 'large',
    names: same('Bis 400', 'Jusqu’à 400', 'Fino a 400', 'Up to 400', 'Fin 400'),
  },
  {
    b: 0.1,
    stage: 'tens',
    names: same(
      'Zehner und Zehnerpotenzen',
      'Dizaines et puissances de dix',
      'Decine e potenze di dieci',
      'Tens and powers of ten',
      'Diesches e potenzas da diesch',
    ),
  },
  {
    b: 0.7,
    stage: 'decimals',
    names: same(
      'Dezimalzahlen und Brüche',
      'Nombres décimaux et fractions',
      'Numeri decimali e frazioni',
      'Decimals and fractions',
      'Dumbers decimals e fracziuns',
    ),
  },
  {
    b: 1.3,
    stage: 'calc',
    names: same(
      'Wurzeln in Rechnungen',
      'Racines dans des calculs',
      'Radici nei calcoli',
      'Roots in calculations',
      'Ragischs en quints',
    ),
  },
]

/** Pythagorean triples x² + y² = z² with z ≤ 25 (section 7, stage 5). */
const TRIPLES: readonly (readonly [number, number, number])[] = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [9, 12, 15],
  [8, 15, 17],
  [12, 16, 20],
  [7, 24, 25],
]

/** Products a·b that are squares although a and b are not. */
const PRODUCTS: readonly (readonly [number, number])[] = [
  [2, 8],
  [2, 18],
  [3, 12],
  [2, 32],
  [3, 27],
  [5, 20],
  [2, 50],
  [8, 18],
  [3, 48],
  [6, 24],
  [7, 28],
  [5, 45],
  [12, 27],
  [10, 40],
]

/** The value of the root or calculation. */
export function squareAnswer(d: RootSquareData): Rational {
  switch (d.form) {
    case 'root':
    case 'side':
      return sqrtRat(d.a) ?? R.ZERO
    case 'missing':
      return rat(d.r * d.r)
    case 'inside':
      return rat(isqrt(d.op === 'add' ? d.x * d.x + d.y * d.y : d.x * d.x - d.y * d.y) ?? 0)
    case 'product':
      return rat(isqrt(d.a * d.b) ?? 0)
    case 'coef':
      return rat(d.c * (isqrt(d.a) ?? 0))
    case 'roots': {
      const a = isqrt(d.a) ?? 0
      const b = isqrt(d.b) ?? 0
      return rat(d.op === 'add' ? a + b : a - b)
    }
  }
}

/** The radicand of a one-root item. */
const radicand = (d: RootSquareData): Rational | undefined =>
  d.form === 'root' || d.form === 'side' ? d.a : undefined

function squareProblems(d: RootSquareData, level: SquareLevel): string[] {
  const out: string[] = []
  const a = radicand(d)
  if (a) {
    const r = sqrtRat(a)
    if (!r) out.push('radicand is not a square')
    if (R.eq(a, rat(4)) || R.compare(a, rat(1)) === 0 || R.sign(a) <= 0) {
      out.push('radicand 0, 1 or 4')
    }
    const whole = R.isInteger(a)
    const root = r ? R.toNumber(r) : 0
    switch (level.stage) {
      case 'small':
        if (!whole || root < 3 || root > 10) out.push('small: roots 3 to 10')
        break
      case 'large':
        if (!whole || root < 3 || root > 20) out.push('large: roots 3 to 20')
        break
      case 'tens': {
        const tens = root % 10 === 0 && root >= 20 && root <= 90
        const hundreds = root % 100 === 0 && root >= 100 && root <= 900
        if (!whole || !(tens || hundreds || root === 1000)) out.push('tens: (10k)², (100k)², 10⁶')
        break
      }
      case 'decimals':
        if (whole) out.push('decimals: not a whole number')
        if (d.form === 'root' && d.fraction && (a.d > 100 || a.n >= a.d)) {
          out.push('decimals: proper fractions with squares to 100')
        }
        if (!(d.form === 'root' && d.fraction) && (R.decimalPlaces(a) ?? 9) > 4) {
          out.push('decimals: at most four places')
        }
        break
      case 'calc':
        out.push('calc: no single roots')
    }
  } else {
    switch (d.form) {
      case 'missing':
        if (level.stage === 'small' && (d.r < 3 || d.r > 10)) out.push('missing: 3 to 10')
        if (level.stage === 'large' && (d.r < 3 || d.r > 20)) out.push('missing: 3 to 20')
        if (level.stage !== 'small' && level.stage !== 'large') out.push('missing: stages 1-2')
        break
      case 'inside': {
        const s = d.op === 'add' ? d.x * d.x + d.y * d.y : d.x * d.x - d.y * d.y
        if (isqrt(s) === undefined || s <= 0) out.push('inside: not a square')
        break
      }
      case 'product':
        if (isqrt(d.a * d.b) === undefined || isqrt(d.a) !== undefined) out.push('product')
        break
      case 'coef':
        if (isqrt(d.a) === undefined || d.a === 4 || d.c < 2) out.push('coef')
        break
      case 'roots':
        if (isqrt(d.a) === undefined || isqrt(d.b) === undefined || d.a <= d.b || d.b === 4) {
          out.push('roots')
        }
        break
      default:
        break
    }
    if (d.form !== 'missing' && level.stage !== 'calc') out.push('calculations only at stage 5')
  }
  return out
}

function squareCandidate(level: SquareLevel, rng: Rng): RootSquareData {
  switch (level.stage) {
    case 'small':
    case 'large': {
      const r = level.stage === 'small' || rng.chance(0.3) ? rng.int(3, 10) : rng.int(11, 20)
      const form = rng.weighted([
        ['root', 0.6],
        ['side', level.stage === 'small' ? 0.25 : 0.2],
        ['missing', level.stage === 'small' ? 0.15 : 0.2],
      ] as const)
      if (form === 'missing') return { form, r }
      const a = rat(r * r)
      return form === 'side'
        ? { form, a, place: r > 10 ? 'plot' : 'bed' }
        : { form, a, fraction: false }
    }
    case 'tens': {
      const r = rng.weighted([
        [10 * rng.int(2, 9), 0.6],
        [100 * rng.int(2, 9), 0.25],
        [100, 0.08],
        [1000, 0.07],
      ] as const)
      const a = rat(r * r)
      return r <= 90 && rng.chance(0.25)
        ? { form: 'side', a, place: 'yard' }
        : { form: 'root', a, fraction: false }
    }
    case 'decimals': {
      const kind = rng.weighted([
        ['tenths', 0.3],
        ['above-one', 0.2],
        ['hundredths', 0.15],
        ['fraction', 0.25],
        ['side', 0.3],
      ] as const)
      switch (kind) {
        case 'tenths':
          return { form: 'root', a: R.pow(rat(rng.int(1, 9), 10), 2), fraction: false }
        case 'above-one':
          return { form: 'root', a: R.pow(rat(rng.int(11, 19), 10), 2), fraction: false }
        case 'hundredths':
          return { form: 'root', a: R.pow(rat(rng.int(2, 9), 100), 2), fraction: false }
        case 'fraction': {
          const q = rng.int(2, 10)
          // p/q in lowest terms, so √(p²/q²) = p/q needs no reducing.
          const ps = Array.from({ length: q - 1 }, (_, i) => i + 1).filter((p) => rat(p, q).d === q)
          const p = rng.pick(ps)
          return { form: 'root', a: R.pow(rat(p, q), 2), fraction: true }
        }
        case 'side': {
          const tile = rng.chance(0.5)
          const k = tile ? rng.int(2, 9) : rng.int(11, 19)
          return { form: 'side', a: R.pow(rat(k, 10), 2), place: tile ? 'tile' : 'bed' }
        }
      }
      break
    }
    case 'calc': {
      const form = rng.weighted([
        ['inside', 0.4],
        ['product', 0.2],
        ['coef', 0.2],
        ['roots', 0.2],
      ] as const)
      switch (form) {
        case 'inside': {
          const [x, y, z] = rng.pick(TRIPLES)
          const powers = rng.chance(0.5)
          if (rng.chance(0.6)) {
            const [p, q] = rng.shuffle([x, y])
            return { form, x: p!, y: q!, op: 'add', powers }
          }
          return { form, x: z, y: rng.pick([x, y]), op: 'sub', powers }
        }
        case 'product': {
          const [a, b] = rng.shuffle(rng.pick(PRODUCTS))
          return { form, a: a!, b: b! }
        }
        case 'coef':
          return { form, c: rng.int(2, 9), a: rng.int(3, 10) ** 2 }
        case 'roots': {
          const [p, q] = rng.sample([3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 2) as [number, number]
          return {
            form,
            a: Math.max(p, q) ** 2,
            b: Math.min(p, q) ** 2,
            op: rng.chance(0.6) ? 'add' : 'sub',
          }
        }
      }
    }
  }
  return { form: 'root', a: rat(49), fraction: false }
}

const SQUARE_FALLBACK: Readonly<Record<SquareStage, RootSquareData>> = {
  small: { form: 'root', a: rat(49), fraction: false },
  large: { form: 'root', a: rat(144), fraction: false },
  tens: { form: 'root', a: rat(3600), fraction: false },
  decimals: { form: 'root', a: rat(9, 100), fraction: false },
  calc: { form: 'inside', x: 4, y: 3, op: 'add', powers: false },
}

/** Which way the item is written, for the steps: a whole root, tens, a decimal or a fraction. */
type Kind = 'whole' | 'tens' | 'decimal' | 'fraction'

function kindOf(a: Rational, fraction: boolean): Kind {
  if (fraction) return 'fraction'
  if (!R.isInteger(a)) return 'decimal'
  return splitTens(a).k >= 2 ? 'tens' : 'whole'
}

/** The inner part of √(x ± y) as written: 16 + 9 or 4² + 3². */
function insideM(t: Toolkit, d: Extract<RootSquareData, { form: 'inside' }>): M {
  const part = (n: number) => (d.powers ? E.pow(E.num(n), 2) : E.num(n * n))
  return mExpr(t, d.op === 'add' ? E.add(part(d.x), part(d.y)) : E.sub(part(d.x), part(d.y)))
}

/** The item's term with the root(s), as LaTeX and speech. */
export function squareTerm(t: Toolkit, d: RootSquareData): M {
  switch (d.form) {
    case 'root':
      return rootOf(t, d.a, d.fraction)
    case 'side':
      return rootOf(t, d.a)
    case 'missing':
      return mRoot(t, { latex: '\\square', spoken: '' })
    case 'inside':
      return mRoot(t, insideM(t, d), d.op === 'add' ? 'sum' : 'diff')
    case 'product':
      return mRoot(t, mExpr(t, E.mul(E.num(d.a), E.num(d.b))), 'product')
    case 'coef':
      return mJoin(t, 'times', mNum(t, d.c), rootOf(t, rat(d.a)))
    case 'roots':
      return mJoin(t, d.op === 'add' ? 'plus' : 'minus', rootOf(t, rat(d.a)), rootOf(t, rat(d.b)))
  }
}

function sideScene(t: Toolkit, a: Rational): AreaModelScene {
  return {
    type: 'area-model',
    rows: ['?'],
    cols: ['?'],
    rowSizes: [1],
    colSizes: [1],
    cells: [[`${t.num(a)} m²`]],
  }
}

/** A square of r · r cells (r ≤ 20). */
export function squareField(r: number): DotFieldScene {
  return { type: 'dot-field', rows: r, cols: r, squares: true }
}

function renderSquare(d: RootSquareData, t: Toolkit): Prompt {
  const r = squareAnswer(d)
  const keypad = R.isInteger(r) ? ('digits' as const) : ('decimal' as const)
  switch (d.form) {
    case 'side':
      return {
        ...t.say(`root.square.prompt.${d.place}`, { a: d.a }),
        scenes: [sideScene(t, d.a)],
        input: { kind: 'number', keypad, after: 'm' },
      }
    case 'missing':
      return {
        ...t.say('root.square.prompt.missing', {
          eq: said({ latex: `\\sqrt{\\square} = ${t.latex(E.num(d.r))}`, spoken: '' }),
          r: d.r,
        }),
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'root':
      if (d.fraction) {
        return {
          ...t.say('common.calculate', { expr: said(squareTerm(t, d)) }),
          input: { kind: 'fraction' },
        }
      }
      return {
        ...t.say('common.calculate', { expr: said(squareTerm(t, d)) }),
        input: { kind: 'number', keypad },
      }
    default:
      return {
        ...t.say('common.calculate', { expr: said(squareTerm(t, d)) }),
        input: { kind: 'number', keypad: 'digits' },
      }
  }
}

const powSub = (base: Rational, shown: 'integer' | 'decimal' | 'fraction') => ({
  uses: 'pow.eval',
  sub: {
    skill: 'pow.eval',
    generator: 'pow.eval.basic',
    data: { form: 'power', base, exp: 2, shown },
  },
})

/** The steps that find √a (without the final result line). */
function rootSteps(t: Toolkit, a: Rational, fraction: boolean): Step[] {
  const r = sqrtRat(a) ?? R.ZERO
  const kind = kindOf(a, fraction)
  const check = (shown: 'integer' | 'decimal' | 'fraction'): Step => ({
    ...t.say('root.square.step.check', {
      calc: said(
        mJoin(t, 'eq', square(t, r, fraction), mExpr(t, fraction ? fracExpr(a.n, a.d) : E.num(a))),
      ),
    }),
    // pow.eval explains decimal bases with one place only (0.3², not 0.03²).
    ...(shown !== 'decimal' || R.decimalPlaces(r) === 1 ? powSub(r, shown) : {}),
  })
  switch (kind) {
    case 'whole': {
      const n = R.toNumber(r)
      return [
        {
          ...t.say('root.square.step.ask', { a }),
          ...(n <= 20 ? { scene: squareField(n) } : {}),
        },
        {
          ...t.say('root.square.step.times', {
            calc: E.eq(E.mul(E.num(r), E.num(r)), E.num(a)),
          }),
          ...powSub(r, 'integer'),
        },
      ]
    }
    case 'tens': {
      const { N, k } = splitTens(a)
      const zeros = rat(10 ** k)
      if (N === 1) {
        return [
          t.say('root.square.step.zeros', {
            a,
            k,
            half: k / 2,
            calc: said(mJoin(t, 'eq', rootOf(t, a), mNum(t, r))),
          }),
          check('integer'),
        ]
      }
      return [
        t.say('root.square.step.split', {
          calc: said(
            mJoin(
              t,
              'eq',
              rootOf(t, a),
              mJoin(t, 'times', rootOf(t, rat(N)), rootOf(t, zeros)),
              mExpr(t, E.mul(E.num(isqrt(N) ?? 0), E.num(isqrt(10 ** k) ?? 0))),
              mNum(t, r),
            ),
          ),
        }),
        check('integer'),
      ]
    }
    case 'decimal': {
      const { N, k } = splitTens(a)
      return [
        t.say('root.square.step.without-point', {
          calc: said(mJoin(t, 'eq', rootOf(t, rat(N)), mNum(t, isqrt(N) ?? 0))),
        }),
        t.say('root.square.step.places', {
          a,
          p: -k,
          q: -k / 2,
          calc: said(mJoin(t, 'eq', rootOf(t, a), mNum(t, r))),
        }),
        check('decimal'),
      ]
    }
    case 'fraction': {
      const frac: M = {
        latex: `\\frac{${rootOf(t, rat(a.n)).latex}}{${rootOf(t, rat(a.d)).latex}}`,
        spoken: t.say('root.say.over', {
          a: spokenArg(rootOf(t, rat(a.n))),
          b: spokenArg(rootOf(t, rat(a.d))),
        }).spoken,
      }
      return [
        t.say('root.square.step.fraction', {
          calc: said(mJoin(t, 'eq', rootOf(t, a, true), frac, mExpr(t, fracExpr(r.n, r.d)))),
        }),
        check('fraction'),
      ]
    }
  }
}

function result(t: Toolkit, term: M, value: M): Step {
  return t.say('common.result', { result: said(mJoin(t, 'eq', term, value)) })
}

function explainSquare(d: RootSquareData, t: Toolkit): Step[] {
  const r = squareAnswer(d)
  const value = d.form === 'root' && d.fraction ? mExpr(t, fracExpr(r.n, r.d)) : mNum(t, r)
  switch (d.form) {
    case 'root':
      return [...rootSteps(t, d.a, d.fraction), result(t, squareTerm(t, d), value)]
    case 'side':
      return [
        { ...t.say('root.square.step.side', { a: d.a }), scene: sideScene(t, d.a) },
        ...rootSteps(t, d.a, false),
        t.say('root.square.step.side-result', { r }),
      ]
    case 'missing': {
      const a = rat(d.r * d.r)
      return [
        {
          ...t.say('root.square.step.missing', {
            r: d.r,
            calc: E.eq(E.pow(E.num(d.r), 2), E.num(a)),
          }),
          ...powSub(rat(d.r), 'integer'),
        },
        result(t, rootOf(t, a), mNum(t, d.r)),
      ]
    }
    case 'inside':
    case 'product': {
      const inner = d.form === 'inside' ? insideM(t, d) : mExpr(t, E.mul(E.num(d.a), E.num(d.b)))
      const s =
        d.form === 'inside'
          ? d.op === 'add'
            ? d.x * d.x + d.y * d.y
            : d.x * d.x - d.y * d.y
          : d.a * d.b
      const chain =
        d.form === 'inside' && d.powers
          ? mJoin(
              t,
              'eq',
              inner,
              mExpr(
                t,
                d.op === 'add'
                  ? E.add(E.num(d.x * d.x), E.num(d.y * d.y))
                  : E.sub(E.num(d.x * d.x), E.num(d.y * d.y)),
              ),
              mNum(t, s),
            )
          : mJoin(t, 'eq', inner, mNum(t, s))
      return [
        t.say('root.square.step.inside-first', { calc: said(chain) }),
        t.say('root.square.step.then-root', {
          calc: said(mJoin(t, 'eq', rootOf(t, rat(s)), mNum(t, r))),
        }),
        result(t, squareTerm(t, d), value),
      ]
    }
    case 'coef': {
      const s = isqrt(d.a) ?? 0
      return [
        t.say('root.square.step.root-first', {
          calc: said(mJoin(t, 'eq', rootOf(t, rat(d.a)), mNum(t, s))),
        }),
        t.say('root.square.step.then-calc', { calc: E.eq(E.mul(E.num(d.c), E.num(s)), E.num(r)) }),
        result(t, squareTerm(t, d), value),
      ]
    }
    case 'roots': {
      const p = isqrt(d.a) ?? 0
      const q = isqrt(d.b) ?? 0
      const steps: Step[] = [
        t.say('root.square.step.roots-first', {
          first: said(mJoin(t, 'eq', rootOf(t, rat(d.a)), mNum(t, p))),
          second: said(mJoin(t, 'eq', rootOf(t, rat(d.b)), mNum(t, q))),
        }),
        t.say('root.square.step.then-calc', {
          calc: E.eq(
            d.op === 'add' ? E.add(E.num(p), E.num(q)) : E.sub(E.num(p), E.num(q)),
            E.num(r),
          ),
        }),
      ]
      // √16 + √9 = 7 next to √(16 + 9) = 5 (section 7, "satisfying").
      const s = d.op === 'add' ? d.a + d.b : d.a - d.b
      const root = isqrt(s)
      if (root !== undefined) {
        const inner = mExpr(
          t,
          d.op === 'add' ? E.add(E.num(d.a), E.num(d.b)) : E.sub(E.num(d.a), E.num(d.b)),
        )
        steps.push(
          t.say('root.square.step.contrast', {
            calc: said(
              mJoin(
                t,
                'eq',
                mRoot(t, inner, d.op === 'add' ? 'sum' : 'diff'),
                rootOf(t, rat(s)),
                mNum(t, root),
              ),
            ),
          }),
        )
      }
      steps.push(result(t, squareTerm(t, d), value))
      return steps
    }
  }
}

function squareBugs(d: RootSquareData): BugDef[] {
  const r = squareAnswer(d)
  const halved = 'root.square.halved'
  switch (d.form) {
    case 'root':
    case 'side': {
      const kept = placeValueKept(d.a)
      if (d.form === 'root' && d.fraction) {
        return distinctBugs({ kind: 'fraction', value: r }, [
          { tag: halved, answer: { kind: 'fraction', value: half(d.a) } },
        ])
      }
      return distinctBugs(numberValue(r), [
        { tag: halved, answer: numberValue(half(d.a)) },
        kept ? { tag: 'root.square.place-value-kept', answer: numberValue(kept) } : undefined,
      ])
    }
    case 'missing':
      return distinctBugs(numberValue(r), [{ tag: halved, answer: numberValue(2 * d.r) }])
    case 'inside':
      return distinctBugs(numberValue(r), [
        {
          tag: 'root.square.sum-split',
          answer: numberValue(d.op === 'add' ? d.x + d.y : d.x - d.y),
        },
      ])
    case 'product':
      return distinctBugs(numberValue(r), [{ tag: halved, answer: numberValue(rat(d.a * d.b, 2)) }])
    case 'coef':
      return distinctBugs(numberValue(r), [{ tag: halved, answer: numberValue(rat(d.c * d.a, 2)) }])
    case 'roots':
      return []
  }
}

function squareHints(d: RootSquareData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'root':
    case 'side': {
      const r = sqrtRat(d.a) ?? R.ZERO
      switch (kindOf(d.a, d.form === 'root' && d.fraction)) {
        case 'whole': {
          const n = R.toNumber(r)
          const q = n > 3 ? n - 1 : n + 1
          return [
            t.say('root.square.hint.ask', { a: d.a }),
            t.say('root.square.hint.near', { calc: E.eq(E.pow(E.num(q), 2), E.num(q * q)) }),
          ]
        }
        case 'tens': {
          const { N, k } = splitTens(d.a)
          return [
            t.say('root.square.hint.ask', { a: d.a }),
            t.say('root.square.hint.zeros', {
              calc: E.eq(E.num(d.a), E.mul(E.num(N), E.num(10 ** k))),
            }),
          ]
        }
        case 'decimal':
          return [t.say('root.square.hint.ask', { a: d.a }), t.say('root.square.hint.decimal')]
        case 'fraction':
          return [t.say('root.square.hint.ask', { a: d.a }), t.say('root.square.hint.fraction')]
      }
      break
    }
    case 'missing':
      return [
        t.say('root.square.hint.missing'),
        t.say('root.square.hint.missing-calc', { calc: E.mul(E.num(d.r), E.num(d.r)) }),
      ]
    case 'inside':
    case 'product': {
      const s =
        d.form === 'product'
          ? d.a * d.b
          : d.op === 'add'
            ? d.x * d.x + d.y * d.y
            : d.x * d.x - d.y * d.y
      return [t.say('root.square.hint.inside'), t.say('root.square.hint.inside-value', { s })]
    }
    case 'coef':
    case 'roots':
      return [
        t.say('root.square.hint.roots-first'),
        t.say('root.square.hint.roots-value', {
          calc: said(mJoin(t, 'eq', rootOf(t, rat(d.a)), mNum(t, isqrt(d.a) ?? 0))),
        }),
      ]
  }
  return []
}

function squareFeedback(tag: string, d: RootSquareData, t: Toolkit): Said | undefined {
  switch (tag) {
    case 'root.square.halved': {
      if (d.form === 'missing') return t.say('root.square.feedback.doubled', { r: d.r })
      const a =
        d.form === 'product'
          ? rat(d.a * d.b)
          : d.form === 'coef'
            ? rat(d.a)
            : d.form === 'root' || d.form === 'side'
              ? d.a
              : undefined
      if (!a) return undefined
      return t.say('root.square.feedback.halved', { a, h: half(a) })
    }
    case 'root.square.sum-split': {
      if (d.form !== 'inside') return undefined
      const s = d.op === 'add' ? d.x * d.x + d.y * d.y : d.x * d.x - d.y * d.y
      return t.say('root.square.feedback.sum-split', {
        op: d.op,
        calc: said(mJoin(t, 'eq', squareTerm(t, d), rootOf(t, rat(s)), mNum(t, isqrt(s) ?? 0))),
      })
    }
    case 'root.square.place-value-kept': {
      if (d.form !== 'root' && d.form !== 'side') return undefined
      const kept = placeValueKept(d.a)
      if (!kept) return undefined
      return t.say('root.square.feedback.place-value', {
        calc: E.eq(E.pow(E.num(kept), 2), E.num(R.pow(kept, 2))),
        a: d.a,
        kind: R.isInteger(d.a) ? 'zeros' : 'places',
      })
    }
  }
  return undefined
}

export const rootSquareGenerator = defineGenerator({
  id: 'root.square.basic',
  skill: 'root.square',
  levels: SQUARE_LEVELS,
  generate(level, rng): RootSquareData {
    for (let i = 0; i < 100; i++) {
      const data = squareCandidate(level, rng)
      if (squareProblems(data, level).length === 0) return data
    }
    return SQUARE_FALLBACK[level.stage]
  },
  check: squareProblems,
  answer(d) {
    const value = squareAnswer(d)
    return d.form === 'root' && d.fraction ? { kind: 'fraction', value } : { kind: 'number', value }
  },
  bugs: squareBugs,
  render: renderSquare,
  explain: explainSquare,
  hints: squareHints,
  feedback: squareFeedback,
})

// root.estimate --------------------------------------------------------------------

type EstimateStage = 'between' | 'nearest' | 'tenth' | 'exact'

interface EstimateLevel extends LevelDef {
  readonly stage: EstimateStage
}

/**
 * - between: between which two whole numbers is √a (choice); also large a at stage 4.
 * - nearest: the nearest whole number to √a.
 * - tenth: √a rounded to one decimal.
 * - tenth-between: between which two numbers with one decimal is √a (choice).
 * - square-rounded: √a ≈ r (one decimal); compute r².
 * - near: which of three values is nearest to √a (choice).
 */
export type RootEstimateData =
  | { readonly form: 'between'; readonly a: number }
  | { readonly form: 'nearest'; readonly a: number }
  | { readonly form: 'tenth'; readonly a: number }
  | { readonly form: 'tenth-between'; readonly a: number }
  | { readonly form: 'square-rounded'; readonly a: number }
  | { readonly form: 'near'; readonly a: Rational }

const ESTIMATE_LEVELS: readonly EstimateLevel[] = [
  {
    b: -1,
    stage: 'between',
    names: same(
      'Zwischen zwei ganzen Zahlen',
      'Entre deux nombres entiers',
      'Tra due numeri interi',
      'Between two whole numbers',
      'Tranter dus dumbers entirs',
    ),
  },
  {
    b: -0.3,
    stage: 'nearest',
    names: same(
      'Nächste ganze Zahl',
      'Nombre entier le plus proche',
      'Numero intero più vicino',
      'Nearest whole number',
      'Il dumber entir il pli datiers',
    ),
  },
  {
    b: 0.5,
    stage: 'tenth',
    names: same(
      'Auf eine Dezimale',
      'À un chiffre après la virgule',
      'A una cifra decimale',
      'To one decimal place',
      'Sin ina cifra decimala',
    ),
  },
  {
    b: 1.2,
    stage: 'exact',
    names: same(
      'Exakt oder gerundet',
      'Exact ou arrondi',
      'Esatto o arrotondato',
      'Exact or rounded',
      'Exact u arrundà',
    ),
  },
]

/** Large radicands with a root between 10 and 100 (stage 4). */
const LARGE = [200, 300, 500, 600, 700, 800, 1000, 2000, 3000, 5000, 6000, 7000, 8000]

/** Radicands for "which value is nearest" (stage 4): a = N/10 or N·10 with N a square. */
const NEAR: readonly Rational[] = [
  rat(9, 10),
  rat(16, 10),
  rat(25, 10),
  rat(49, 10),
  rat(64, 10),
  rat(81, 10),
  rat(90),
  rat(160),
  rat(250),
  rat(490),
  rat(640),
  rat(810),
]

type Pair = readonly [number, number]

/** The four options of a "between" item, sorted, with the index of each tagged one. */
export function betweenOptions(a: number): {
  pairs: Pair[]
  correct: number
  square: number
  halved: number
} {
  const n = floorRoot(rat(a))
  const correct: Pair = [n, n + 1]
  const squares: Pair = [n * n, (n + 1) * (n + 1)]
  const h = Math.floor(a / 2)
  const halved: Pair = [h, h + 1]
  const nearLow = a - n * n < (n + 1) * (n + 1) - a
  const other: Pair = nearLow && n >= 2 ? [n - 1, n] : [n + 1, n + 2]
  const spare: Pair = [n + 2, n + 3]
  const key = (p: Pair) => `${p[0]}-${p[1]}`
  const seen = new Set<string>()
  const chosen: Pair[] = []
  for (const p of [correct, squares, halved, other, spare]) {
    if (chosen.length === 4 || seen.has(key(p))) continue
    seen.add(key(p))
    chosen.push(p)
  }
  const pairs = [...chosen].sort((p, q) => p[0] - q[0] || p[1] - q[1])
  const index = (p: Pair) => pairs.findIndex((q) => key(q) === key(p))
  return { pairs, correct: index(correct), square: index(squares), halved: index(halved) }
}

/** Tenths around √a: the lower bound with one decimal and the rounded value. */
export function tenths(a: number): {
  lower: Rational
  upper: Rational
  mid: Rational
  rounded: Rational
} {
  const lower = rat(floorRoot(rat(a * 100)), 10)
  return {
    lower,
    upper: R.add(lower, rat(1, 10)),
    mid: R.add(lower, rat(1, 20)),
    rounded: roundRoot(rat(a), 1),
  }
}

/** The three options of a "near" item: the root to two places, the kept places, the half. */
export function nearOptions(a: Rational): {
  values: Rational[]
  correct: number
  kept: number
  halved: number
} {
  const correct = roundRoot(a, 2)
  const kept = placeValueKept(a) ?? R.ZERO
  const halved = half(a)
  const values = [correct, kept, halved].sort((p, q) => R.compare(p, q))
  const index = (v: Rational) => values.findIndex((w) => R.eq(v, w))
  return { values, correct: index(correct), kept: index(kept), halved: index(halved) }
}

/** The options of a "tenth-between" item: three neighbouring intervals of one tenth. */
export function tenthOptions(a: number): { starts: Rational[]; correct: number } {
  const { lower } = tenths(a)
  const n = floorRoot(rat(a))
  const d = Math.round(R.toNumber(R.mul(R.sub(lower, rat(n)), rat(10))))
  const first = Math.min(Math.max(d - (a % 3), 0), 7)
  const starts = [0, 1, 2].map((i) => R.add(rat(n), rat(first + i, 10)))
  return { starts, correct: d - first }
}

function estimateAnswerValue(d: RootEstimateData): Rational {
  switch (d.form) {
    case 'nearest':
      return roundRoot(rat(d.a), 0)
    case 'tenth':
      return roundRoot(rat(d.a), 1)
    case 'square-rounded':
      return R.pow(roundRoot(rat(d.a), 1), 2)
    default:
      return R.ZERO
  }
}

function estimateProblems(d: RootEstimateData, level: EstimateLevel): string[] {
  const out: string[] = []
  const a = d.form === 'near' ? d.a : rat(d.a)
  if (sqrtRat(a)) out.push('radicand is a square')
  switch (d.form) {
    case 'between':
      if (level.stage === 'between' && (d.a < 2 || d.a > 99)) out.push('between: 2 to 99')
      if (level.stage === 'exact' && !LARGE.includes(d.a)) out.push('between: large radicands')
      if (level.stage !== 'between' && level.stage !== 'exact') out.push('between: stages 1, 4')
      if (betweenOptions(d.a).pairs.length !== 4) out.push('between: four options')
      break
    case 'nearest':
      if (level.stage !== 'nearest' || d.a < 2 || d.a > 400) out.push('nearest: 2 to 400')
      break
    case 'tenth':
    case 'tenth-between': {
      if (level.stage !== 'tenth' || d.a < 2 || d.a > 99) out.push('tenth: 2 to 99')
      if (d.form === 'tenth' && R.isInteger(roundRoot(a, 1))) out.push('tenth: rounds to a whole')
      break
    }
    case 'square-rounded':
      if (level.stage !== 'exact' || d.a < 2 || d.a > 99) out.push('square-rounded: 2 to 99')
      if (R.isInteger(roundRoot(a, 1))) out.push('square-rounded: rounds to a whole')
      break
    case 'near': {
      if (level.stage !== 'exact') out.push('near: stage 4')
      const { values } = nearOptions(d.a)
      const unique = new Set(values.map((v) => R.toNumber(v)))
      if (unique.size !== 3 || values.some((v) => R.sign(v) <= 0)) out.push('near: three options')
      break
    }
  }
  return out
}

function nonSquare(rng: Rng, min: number, max: number): number {
  for (;;) {
    const a = rng.int(min, max)
    if (isqrt(a) === undefined) return a
  }
}

function estimateCandidate(level: EstimateLevel, rng: Rng): RootEstimateData {
  switch (level.stage) {
    case 'between':
      return { form: 'between', a: nonSquare(rng, 2, 99) }
    case 'nearest':
      return {
        form: 'nearest',
        a: rng.chance(0.4) ? nonSquare(rng, 2, 99) : nonSquare(rng, 101, 399),
      }
    case 'tenth':
      return { form: rng.chance(0.55) ? 'tenth' : 'tenth-between', a: nonSquare(rng, 2, 99) }
    case 'exact':
      return rng.weighted([
        [{ form: 'square-rounded', a: nonSquare(rng, 2, 99) }, 0.35],
        [{ form: 'near', a: rng.pick(NEAR) }, 0.35],
        [{ form: 'between', a: rng.pick(LARGE) }, 0.3],
      ] as const)
  }
}

const ESTIMATE_FALLBACK: Readonly<Record<EstimateStage, RootEstimateData>> = {
  between: { form: 'between', a: 40 },
  nearest: { form: 'nearest', a: 40 },
  tenth: { form: 'tenth', a: 40 },
  exact: { form: 'square-rounded', a: 2 },
}

const pairText = (t: Toolkit, p: Pair) => t.msg('root.estimate.option.pair', { a: p[0], b: p[1] })

/** lo < √a < hi as text and speech. */
export function chain(t: Toolkit, lo: number | Rational, a: Rational, hi: number | Rational): M {
  return mJoin(t, 'lt', mNum(t, lo), rootOf(t, a), mNum(t, hi))
}

/** A number line from lo to hi with √a marked (lo and hi whole, or tenths). */
export function rootLine(t: Toolkit, a: Rational, lo: number, hi: number): NumberLineScene {
  const at = Math.round(Math.sqrt(R.toNumber(a)) * 1000) / 1000
  return {
    type: 'number-line',
    min: lo,
    max: hi,
    tick: (hi - lo) / 10,
    labelEvery: 5,
    marks: [{ at, tone: 'a', label: `√${t.num(a)}` }],
  }
}

function renderEstimate(d: RootEstimateData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'between':
      return {
        ...t.say('root.estimate.prompt.between', { root: said(rootOf(t, rat(d.a))) }),
        input: { kind: 'choice', options: betweenOptions(d.a).pairs.map((p) => pairText(t, p)) },
      }
    case 'nearest':
      return {
        ...t.say('root.estimate.prompt.nearest', { root: said(rootOf(t, rat(d.a))) }),
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'tenth':
      return {
        ...t.say('root.estimate.prompt.tenth', { root: said(rootOf(t, rat(d.a))) }),
        input: { kind: 'number', keypad: 'decimal' },
      }
    case 'tenth-between':
      return {
        ...t.say('root.estimate.prompt.between-tenths', { root: said(rootOf(t, rat(d.a))) }),
        input: {
          kind: 'choice',
          options: tenthOptions(d.a).starts.map((s) =>
            t.msg('root.estimate.option.pair', { a: s, b: R.add(s, rat(1, 10)) }),
          ),
        },
      }
    case 'square-rounded': {
      const r = roundRoot(rat(d.a), 1)
      return {
        ...t.say('root.estimate.prompt.square-rounded', {
          approx: said(mJoin(t, 'approx', rootOf(t, rat(d.a)), mNum(t, r))),
          power: E.pow(E.num(r), 2),
        }),
        input: { kind: 'number', keypad: 'decimal' },
      }
    }
    case 'near':
      return {
        ...t.say('root.estimate.prompt.near', { root: said(rootOf(t, d.a)) }),
        input: { kind: 'choice', options: nearOptions(d.a).values.map((v) => t.num(v)) },
      }
  }
}

/** n² = …, (n+1)² = …: √a lies between n and n + 1. */
function wholeSteps(t: Toolkit, a: number): Step[] {
  const n = floorRoot(rat(a))
  return [
    t.say('root.estimate.step.squares', {
      lo: E.eq(E.pow(E.num(n), 2), E.num(n * n)),
      hi: E.eq(E.pow(E.num(n + 1), 2), E.num((n + 1) * (n + 1))),
    }),
    {
      ...t.say('root.estimate.step.between', {
        squares: said(mJoin(t, 'lt', mNum(t, n * n), mNum(t, a), mNum(t, (n + 1) * (n + 1)))),
        roots: said(chain(t, n, rat(a), n + 1)),
      }),
      scene: rootLine(t, rat(a), n, n + 1),
    },
  ]
}

function explainEstimate(d: RootEstimateData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'between': {
      if (d.a < 100) return wholeSteps(t, d.a)
      const n = floorRoot(rat(d.a))
      const lo = Math.floor(n / 10) * 10
      return [
        t.say('root.estimate.step.tens', {
          lo: E.eq(E.pow(E.num(lo), 2), E.num(lo * lo)),
          hi: E.eq(E.pow(E.num(lo + 10), 2), E.num((lo + 10) * (lo + 10))),
          roots: said(chain(t, lo, rat(d.a), lo + 10)),
        }),
        ...wholeSteps(t, d.a),
      ]
    }
    case 'nearest': {
      const n = floorRoot(rat(d.a))
      const r = R.toNumber(roundRoot(rat(d.a), 0))
      const below = d.a - n * n
      const above = (n + 1) * (n + 1) - d.a
      return [
        ...wholeSteps(t, d.a),
        t.say('root.estimate.step.distances', {
          below: E.eq(E.sub(E.num(d.a), E.num(n * n)), E.num(below)),
          above: E.eq(E.sub(E.num((n + 1) * (n + 1)), E.num(d.a)), E.num(above)),
          a: d.a,
          near: r === n ? n * n : (n + 1) * (n + 1),
        }),
        t.say('root.estimate.step.nearer', {
          calc: said(mJoin(t, 'approx', rootOf(t, rat(d.a)), mNum(t, r))),
        }),
      ]
    }
    case 'tenth':
    case 'tenth-between': {
      const { lower, upper, mid, rounded } = tenths(d.a)
      const a = rat(d.a)
      const steps: Step[] = [
        ...wholeSteps(t, d.a).slice(1),
        {
          ...t.say('root.estimate.step.tenths', {
            lo: E.eq(E.pow(E.num(lower), 2), E.num(R.pow(lower, 2))),
            hi: E.eq(E.pow(E.num(upper), 2), E.num(R.pow(upper, 2))),
            a: d.a,
            roots: said(chain(t, lower, a, upper)),
          }),
          scene: rootLine(t, a, R.toNumber(lower), R.toNumber(upper)),
        },
      ]
      if (d.form === 'tenth-between') return steps
      const more = R.compare(R.pow(mid, 2), a) > 0
      return [
        ...steps,
        t.say('root.estimate.step.mid', {
          calc: E.eq(E.pow(E.num(mid), 2), E.num(R.pow(mid, 2))),
          cmp: more ? 'more' : 'less',
          a: d.a,
          mid,
          root: said(rootOf(t, a)),
        }),
        t.say('common.result', {
          result: said(mJoin(t, 'approx', rootOf(t, a), mNum(t, rounded))),
        }),
      ]
    }
    case 'square-rounded': {
      const r = roundRoot(rat(d.a), 1)
      const whole = R.toNumber(R.mul(r, rat(10)))
      const r2 = R.pow(r, 2)
      return [
        t.say('root.estimate.step.without-point', {
          calc: E.eq(E.mul(E.num(whole), E.num(whole)), E.num(whole * whole)),
        }),
        t.say('root.estimate.step.places', { r, calc: E.eq(E.pow(E.num(r), 2), E.num(r2)) }),
        t.say('root.estimate.step.not-exact', { r2, a: d.a, r, root: said(rootOf(t, rat(d.a))) }),
        t.say('common.result', { result: E.eq(E.pow(E.num(r), 2), E.num(r2)) }),
      ]
    }
    case 'near': {
      const big = R.compare(d.a, rat(10)) >= 0
      const scale = big ? 1 : 10
      const k = floorRoot(R.mul(d.a, rat(scale * scale)))
      const lo = rat(k, scale)
      const hi = rat(k + 1, scale)
      const { values, correct } = nearOptions(d.a)
      const r = values[correct]!
      return [
        {
          ...t.say('root.estimate.step.tenths', {
            lo: E.eq(E.pow(E.num(lo), 2), E.num(R.pow(lo, 2))),
            hi: E.eq(E.pow(E.num(hi), 2), E.num(R.pow(hi, 2))),
            a: d.a,
            roots: said(chain(t, lo, d.a, hi)),
          }),
          scene: rootLine(t, d.a, R.toNumber(lo), R.toNumber(hi)),
        },
        t.say('root.estimate.step.only-option', { r, lo, hi }),
        t.say('common.result', { result: said(mJoin(t, 'approx', rootOf(t, d.a), mNum(t, r))) }),
      ]
    }
  }
}

function estimateAnswer(d: RootEstimateData) {
  switch (d.form) {
    case 'between': {
      const o = betweenOptions(d.a)
      return { kind: 'choice' as const, count: o.pairs.length, correct: o.correct }
    }
    case 'tenth-between':
      return { kind: 'choice' as const, count: 3, correct: tenthOptions(d.a).correct }
    case 'near':
      return { kind: 'choice' as const, count: 3, correct: nearOptions(d.a).correct }
    default:
      return { kind: 'number' as const, value: estimateAnswerValue(d) }
  }
}

const choice = (index: number) => ({ kind: 'choice' as const, index })

function estimateBugs(d: RootEstimateData): BugDef[] {
  switch (d.form) {
    case 'between': {
      const o = betweenOptions(d.a)
      return distinctBugs(choice(o.correct), [
        o.square >= 0 ? { tag: 'root.estimate.square-given', answer: choice(o.square) } : undefined,
        o.halved >= 0 ? { tag: 'root.square.halved', answer: choice(o.halved) } : undefined,
      ])
    }
    case 'nearest': {
      const n = floorRoot(rat(d.a))
      const r = R.toNumber(roundRoot(rat(d.a), 0))
      return distinctBugs(numberValue(r), [
        { tag: 'root.estimate.other-neighbour', answer: numberValue(r === n ? n + 1 : n) },
        { tag: 'root.estimate.square-given', answer: numberValue(r * r) },
        { tag: 'root.square.halved', answer: numberValue(rat(d.a, 2)) },
      ])
    }
    case 'tenth':
      return distinctBugs(numberValue(estimateAnswerValue(d)), [
        { tag: 'root.square.halved', answer: numberValue(rat(d.a, 2)) },
      ])
    case 'tenth-between':
      return []
    case 'square-rounded':
      return distinctBugs(numberValue(estimateAnswerValue(d)), [
        { tag: 'root.estimate.rounded-is-exact', answer: numberValue(d.a) },
      ])
    case 'near': {
      const o = nearOptions(d.a)
      return distinctBugs(choice(o.correct), [
        { tag: 'root.square.place-value-kept', answer: choice(o.kept) },
        { tag: 'root.square.halved', answer: choice(o.halved) },
      ])
    }
  }
}

function estimateHints(d: RootEstimateData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'between':
    case 'nearest': {
      const n = floorRoot(rat(d.a))
      const first = t.say('root.estimate.hint.squares', { a: d.a })
      if (d.a >= 100 && d.form === 'between') {
        const lo = Math.floor(n / 10) * 10
        return [
          first,
          t.say('root.estimate.hint.tens', {
            lo: E.eq(E.pow(E.num(lo), 2), E.num(lo * lo)),
            hi: E.eq(E.pow(E.num(lo + 10), 2), E.num((lo + 10) * (lo + 10))),
          }),
        ]
      }
      return [
        first,
        t.say('root.estimate.hint.squares-are', {
          lo: E.eq(E.pow(E.num(n), 2), E.num(n * n)),
          hi: E.eq(E.pow(E.num(n + 1), 2), E.num((n + 1) * (n + 1))),
        }),
      ]
    }
    case 'tenth':
    case 'tenth-between': {
      const { lower } = tenths(d.a)
      return [
        t.say('root.estimate.hint.squares', { a: d.a }),
        t.say('root.estimate.hint.tenths', {
          calc: E.eq(E.pow(E.num(lower), 2), E.num(R.pow(lower, 2))),
        }),
      ]
    }
    case 'square-rounded': {
      const r = roundRoot(rat(d.a), 1)
      const whole = R.toNumber(R.mul(r, rat(10)))
      return [
        t.say('root.estimate.hint.multiply', { calc: E.mul(E.num(r), E.num(r)) }),
        t.say('root.estimate.hint.without-point', { calc: E.mul(E.num(whole), E.num(whole)) }),
      ]
    }
    case 'near':
      return [t.say('root.estimate.hint.squares', { a: d.a }), t.say('root.estimate.hint.near')]
  }
}

function estimateFeedback(tag: string, d: RootEstimateData, t: Toolkit): Said | undefined {
  const a = d.form === 'near' ? d.a : rat(d.a)
  const n = floorRoot(a)
  switch (tag) {
    case 'root.estimate.other-neighbour': {
      if (d.form !== 'nearest') return undefined
      const r = R.toNumber(roundRoot(a, 0))
      return t.say('root.estimate.feedback.other-neighbour', {
        below: E.eq(E.sub(E.num(d.a), E.num(n * n)), E.num(d.a - n * n)),
        above: E.eq(E.sub(E.num((n + 1) * (n + 1)), E.num(d.a)), E.num((n + 1) * (n + 1) - d.a)),
        near: r === n ? n * n : (n + 1) * (n + 1),
        r,
        a: d.a,
      })
    }
    case 'root.estimate.square-given':
      return t.say('root.estimate.feedback.square-given', {
        lo: n * n,
        hi: (n + 1) * (n + 1),
        n,
        m: n + 1,
      })
    case 'root.estimate.rounded-is-exact': {
      const r = roundRoot(a, 1)
      return t.say('root.estimate.feedback.rounded-is-exact', {
        calc: E.eq(E.pow(E.num(r), 2), E.num(R.pow(r, 2))),
        a,
        r,
      })
    }
    case 'root.square.halved':
      return t.say('root.estimate.feedback.halved', { a, h: half(a) })
    case 'root.square.place-value-kept': {
      const kept = placeValueKept(a)
      if (!kept) return undefined
      return t.say('root.square.feedback.place-value', {
        calc: E.eq(E.pow(E.num(kept), 2), E.num(R.pow(kept, 2))),
        a,
        kind: R.isInteger(a) ? 'zeros' : 'places',
      })
    }
  }
  return undefined
}

export const rootEstimateGenerator = defineGenerator({
  id: 'root.estimate.basic',
  skill: 'root.estimate',
  levels: ESTIMATE_LEVELS,
  generate(level, rng): RootEstimateData {
    for (let i = 0; i < 100; i++) {
      const data = estimateCandidate(level, rng)
      if (estimateProblems(data, level).length === 0) return data
    }
    return ESTIMATE_FALLBACK[level.stage]
  },
  check: estimateProblems,
  answer: estimateAnswer,
  bugs: estimateBugs,
  render: renderEstimate,
  explain: explainEstimate,
  hints: estimateHints,
  feedback: estimateFeedback,
})
