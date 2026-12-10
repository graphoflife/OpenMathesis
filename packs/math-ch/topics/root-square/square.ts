/**
 * Square roots (`root.square`, theory.md section 3): L1 roots up to 10²; L2 up to 20²; L3 tens and
 * powers of ten; L4 decimals and fractions; L5 roots inside calculations.
 */
import { E, R, rat, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type AreaModelScene,
  type BugDef,
  type DotFieldScene,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, fracExpr, numberValue } from '../../src/lib.ts'
import {
  half,
  isqrt,
  type M,
  mExpr,
  mJoin,
  mNum,
  mRoot,
  placeValueKept,
  rootOf,
  said,
  splitTens,
  spokenArg,
  sqrtRat,
  square,
} from './common.ts'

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
    names: localized('Bis 100', 'Jusqu’à 100', 'Fino a 100', 'Up to 100', 'Fin 100'),
  },
  {
    b: -0.5,
    stage: 'large',
    names: localized('Bis 400', 'Jusqu’à 400', 'Fino a 400', 'Up to 400', 'Fin 400'),
  },
  {
    b: 0.1,
    stage: 'tens',
    names: localized(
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
    names: localized(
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
    names: localized(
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
  candidate: squareCandidate,
  fallback: (level) => SQUARE_FALLBACK[level.stage],
  attempts: 100,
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
