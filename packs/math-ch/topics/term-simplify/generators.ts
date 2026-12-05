/**
 * Collecting like terms (theory.md, skill term.collect). The data is the term
 * as written: a list of summands, each a sign and one or more factors, so
 * 2·3a and 4a·5b keep their form and the bugs of section 6 can be computed.
 * The five levels are the five stages of theory.md section 3; problems are
 * built from the collected result (section 7).
 */
import { E, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs } from '../../src/lib.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

// Data ---------------------------------------------------------------------------------

/**
 * A factor as written: its number (1 is not written, except for a plain number)
 * and its letters, each optionally followed by a power: 'x', 'ba', 'a2' (a²).
 */
export interface Factor {
  readonly c: number
  readonly v: string
}

/** A summand as written: the sign in front of it and its factors (2·3a has two). */
export interface Summand {
  readonly s: 1 | -1
  readonly f: readonly Factor[]
}

export interface CollectData {
  readonly items: readonly Summand[]
}

// Monomials ----------------------------------------------------------------------------

export function lettersOf(v: string): [string, number][] {
  const out: [string, number][] = []
  for (const m of v.matchAll(/([a-z])(\d*)/g)) out.push([m[1]!, m[2] ? Number(m[2]) : 1])
  return out
}

/** Key of a variable part: letters sorted, the power after a letter if above 1 ('a2b'); '' for a number. */
export function keyOf(v: string): string {
  const powers = new Map<string, number>()
  for (const [letter, p] of lettersOf(v)) powers.set(letter, (powers.get(letter) ?? 0) + p)
  return [...powers]
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([letter, p]) => (p === 1 ? letter : `${letter}${p}`))
    .join('')
}

interface Mono {
  readonly coef: number
  readonly key: string
}

function monoOf(sm: Summand): Mono {
  let coef: number = sm.s
  for (const f of sm.f) coef *= f.c
  return { coef, key: keyOf(sm.f.map((f) => f.v).join('')) }
}

const isProduct = (sm: Summand) => sm.f.length > 1
const isHiddenOne = (sm: Summand) => sm.f.length === 1 && sm.f[0]!.c === 1 && sm.f[0]!.v !== ''
const degree = (key: string) => lettersOf(key).reduce((sum, [, p]) => sum + p, 0)

/** The usual order: higher powers first, then alphabetical, the number last. */
function compareKeys(a: string, b: string): number {
  if (a === b) return 0
  if (a === '') return 1
  if (b === '') return -1
  const d = degree(b) - degree(a)
  if (d !== 0) return d
  return a < b ? -1 : 1
}

export function letterFactors(v: string): Expr[] {
  return lettersOf(v).map(([letter, p]) => (p === 1 ? E.v(letter) : E.pow(E.v(letter), p)))
}

/** The variable part alone, e.g. x, a², ab. */
export function kindExpr(key: string): Expr {
  const letters = letterFactors(key)
  return letters.length === 1 ? letters[0]! : E.mul(...letters)
}

/**
 * A monomial in collected form. A minus in front of a product is written into
 * the number when the monomial comes first ("−3a"), because the renderer
 * would bracket −(3a); after a plus or minus it is the sum's minus sign.
 */
export function monoExpr(coef: number, key: string, first: boolean): Expr {
  const letters = letterFactors(key)
  if (letters.length === 0 || coef === 0) return E.num(coef)
  const abs = Math.abs(coef)
  const body = abs === 1 ? letters : [E.num(abs), ...letters]
  const positive = body.length === 1 ? body[0]! : E.mul(...body)
  if (coef > 0) return positive
  if (!first) return E.neg(positive)
  if (abs !== 1) return E.mul(E.num(coef), ...letters)
  return letters.length === 1 ? E.neg(letters[0]!) : E.mul(E.num(-1), ...letters)
}

/** A summand as written (2·3a, 4a·5b, −x). */
function summandExpr(sm: Summand, first: boolean): Expr {
  const parts = sm.f.flatMap((f) =>
    f.c !== 1 || f.v === '' ? [E.num(f.c), ...letterFactors(f.v)] : letterFactors(f.v),
  )
  const positive = parts.length === 1 ? parts[0]! : E.mul(...parts)
  if (sm.s > 0) return positive
  if (!first) return E.neg(positive)
  const [head, ...rest] = parts
  if (head!.t === 'num') {
    const negative = E.num(-head!.v.n)
    return rest.length === 0 ? negative : E.mul(negative, ...rest)
  }
  return parts.length === 1 ? E.neg(head!) : E.mul(E.num(-1), ...parts)
}

function sumOf<T>(items: readonly T[], render: (item: T, first: boolean) => Expr): Expr {
  const terms = items.map((item, i) => render(item, i === 0))
  return terms.length === 1 ? terms[0]! : E.add(...terms)
}

/** The term as written. */
export function termExpr(items: readonly Summand[]): Expr {
  return sumOf(items, summandExpr)
}

type Coefs = ReadonlyMap<string, number>

function collect(monos: readonly Mono[]): Map<string, number> {
  const out = new Map<string, number>()
  for (const m of monos) out.set(m.key, (out.get(m.key) ?? 0) + m.coef)
  return out
}

/** A collected term from coefficients in the usual order; 0 if nothing is left. */
function polyExpr(coefs: Coefs): Expr {
  const entries = [...coefs].filter(([, c]) => c !== 0).sort(([a], [b]) => compareKeys(a, b))
  if (entries.length === 0) return E.num(0)
  return sumOf(entries, ([key, c], first) => monoExpr(c, key, first))
}

const coefsOf = (d: CollectData) => collect(d.items.map(monoOf))
export const answerExpr = (d: CollectData) => polyExpr(coefsOf(d))
const variableKeys = (coefs: Coefs) => [...coefs.keys()].filter((k) => k !== '')
const lettersIn = (d: CollectData) =>
  [...new Set(d.items.flatMap((sm) => sm.f.flatMap((f) => lettersOf(f.v).map(([l]) => l))))].sort()

/** The term after multiplying out every product: 2·3a becomes 6a, 2a·3a becomes 6a². */
function afterProducts(items: readonly Summand[]): Summand[] {
  return items.map((sm) => {
    if (!isProduct(sm)) return sm
    const m = monoOf(sm)
    return { s: sm.s, f: [{ c: Math.abs(m.coef), v: m.key }] }
  })
}

/** Value of collected coefficients at integer values of the letters. */
function valueAt(coefs: Coefs, values: Readonly<Record<string, number>>): number {
  let sum = 0
  for (const [key, c] of coefs) {
    let term = c
    for (const [letter, p] of lettersOf(key)) term *= (values[letter] ?? 0) ** p
    sum += term
  }
  return sum
}

// Bugs (theory.md section 6) ------------------------------------------------------------

export const TAG = {
  constantJoined: 'term.collect.constant-joined',
  variablesJoined: 'term.collect.variables-joined',
  minusToRest: 'term.collect.minus-to-rest',
  hiddenOneDropped: 'term.collect.hidden-one-dropped',
  productAdded: 'term.collect.product-added',
} as const

const exprBug = (tag: string, value: Expr): BugDef => ({
  tag,
  answer: { kind: 'expression', value },
})

/** (sum of the coefficients + sum of the numbers)·x, for items with one kind of variable. */
function constantJoined(d: CollectData): Expr | undefined {
  const coefs = coefsOf(d)
  const keys = variableKeys(coefs)
  const hasNumber = d.items.some((sm) => monoOf(sm).key === '')
  const numbers = coefs.get('') ?? 0
  if (keys.length !== 1 || !hasNumber || numbers === 0) return undefined
  const total = coefs.get(keys[0]!)! + numbers
  return total === 0 ? undefined : monoExpr(total, keys[0]!, true)
}

/** All single-letter kinds joined into one summand (2x + 3y = 5xy); the number stays. */
function variablesJoinedCoefs(d: CollectData): Map<string, number> | undefined {
  const coefs = coefsOf(d)
  const keys = variableKeys(coefs).filter((k) => (coefs.get(k) ?? 0) !== 0)
  if (keys.length < 2 || keys.some((k) => k.length !== 1)) return undefined
  const sum = keys.reduce((s, k) => s + coefs.get(k)!, 0)
  if (sum === 0) return undefined
  return new Map([
    [keys.slice().sort().join(''), sum],
    ['', coefs.get('') ?? 0],
  ])
}

/** The minus applied to everything after it: 7a − 2a + 3a = 7a − (2a + 3a). */
function minusToRest(d: CollectData): Expr | undefined {
  const monos = d.items.map(monoOf)
  const key = monos[0]!.key
  if (monos.some((m) => m.key !== key)) return undefined
  const first = d.items.findIndex((sm, i) => i > 0 && sm.s < 0)
  if (first < 0) return undefined
  const before = monos.slice(0, first).reduce((s, m) => s + m.coef, 0)
  const rest = Math.abs(monos[first]!.coef) + monos.slice(first + 1).reduce((s, m) => s + m.coef, 0)
  return monoExpr(before - rest, key, true)
}

/** Every invisible 1 counted as 0, in kinds that also have a written number. */
function hiddenOneDropped(d: CollectData): Expr | undefined {
  const items = afterProducts(d.items)
  const out = new Map<string, number>()
  let changed = false
  for (const [key] of coefsOf(d)) {
    const ofKind = items.filter((sm) => monoOf(sm).key === key)
    const hidden = ofKind.filter(isHiddenOne)
    const written = ofKind.filter((sm) => !isHiddenOne(sm))
    const counted = hidden.length > 0 && written.length > 0 ? written : ofKind
    if (counted !== ofKind) changed = true
    out.set(
      key,
      counted.reduce((s, sm) => s + monoOf(sm).coef, 0),
    )
  }
  return changed ? polyExpr(out) : undefined
}

/** In a product the numbers are added: 4a·5b = 9ab. */
function productAdded(d: CollectData): Expr | undefined {
  if (!d.items.some(isProduct)) return undefined
  const monos = d.items.map((sm) => {
    const m = monoOf(sm)
    if (!isProduct(sm)) return m
    return { key: m.key, coef: sm.s * sm.f.reduce((s, f) => s + f.c, 0) }
  })
  return polyExpr(collect(monos))
}

export function collectBugs(d: CollectData): BugDef[] {
  const joined = variablesJoinedCoefs(d)
  const pick = (tag: string, value: Expr | undefined) => (value ? exprBug(tag, value) : undefined)
  return distinctBugs({ kind: 'expression', value: answerExpr(d) }, [
    pick(TAG.constantJoined, constantJoined(d)),
    pick(TAG.variablesJoined, joined && polyExpr(joined)),
    pick(TAG.minusToRest, minusToRest(d)),
    pick(TAG.hiddenOneDropped, hiddenOneDropped(d)),
    pick(TAG.productAdded, productAdded(d)),
  ])
}

// Levels and generation ----------------------------------------------------------------

type Stage = 1 | 2 | 3 | 4 | 5

interface CollectLevel extends LevelDef {
  readonly stage: Stage
}

const COLLECT_LEVELS: readonly CollectLevel[] = [
  {
    b: -1,
    stage: 1,
    names: same(
      'Eine Variable, nur Plus',
      'Une variable, seulement des additions',
      'Una variabile, solo addizioni',
      'One variable, adding only',
      'Ina variabla, mo plus',
    ),
  },
  {
    b: -0.4,
    stage: 2,
    names: same(
      'Minus, die unsichtbare 1 und Zahl mal Term',
      'Soustractions, le 1 invisible et nombre fois terme',
      'Sottrazioni, l’1 invisibile e numero per termine',
      'Subtraction, the hidden 1 and number times term',
      'Minus, il 1 nunvesaivel e dumber giada term',
    ),
  },
  {
    b: 0.3,
    stage: 3,
    names: same(
      'Zwei Variablen und Zahlen gemischt',
      'Deux variables et des nombres mélangés',
      'Due variabili e numeri mescolati',
      'Two variables and numbers mixed',
      'Duas variablas e dumbers maschadads',
    ),
  },
  {
    b: 1,
    stage: 4,
    names: same(
      'Negative Zahlen vor den Variablen',
      'Coefficients et résultats négatifs',
      'Coefficienti e risultati negativi',
      'Negative coefficients and results',
      'Coefficients e resultats negativs',
    ),
  },
  {
    b: 1.6,
    stage: 5,
    names: same(
      'Produkte und Potenzen',
      'Produits et puissances',
      'Prodotti e potenze',
      'Products and powers',
      'Products e potenzas',
    ),
  },
]

/** Letters that cannot be mistaken for digits or signs (theory.md section 7). */
const SINGLE = ['x', 'a', 'b', 'm', 'n', 'y'] as const
const PAIRS = [
  ['x', 'y'],
  ['a', 'b'],
  ['m', 'n'],
] as const
/** In products no x: the en locale writes × for times. */
const PRODUCT_LETTERS = ['a', 'b', 'm', 'n', 'y'] as const

const plain = (coef: number, v: string): Summand => ({
  s: coef < 0 ? -1 : 1,
  f: [{ c: Math.abs(coef), v }],
})

/** n nonzero integers with absolute values in [lo, hi] and the given sum. */
function split(
  rng: Rng,
  total: number,
  n: number,
  lo: number,
  hi: number,
  signed: boolean,
): number[] | undefined {
  for (let attempt = 0; attempt < 60; attempt++) {
    const parts: number[] = []
    for (let i = 0; i < n - 1; i++) {
      const size = rng.int(lo, hi)
      parts.push(signed && rng.chance(0.4) ? -size : size)
    }
    const last = total - parts.reduce((s, p) => s + p, 0)
    if (last === 0 || Math.abs(last) < lo || Math.abs(last) > hi) continue
    if (!signed && last < 0) continue
    parts.push(last)
    return parts
  }
  return undefined
}

const nonzero = (rng: Rng, lo: number, hi: number) => (rng.chance(0.5) ? -1 : 1) * rng.int(lo, hi)

/** The kinds in the order they first appear. */
function kindOrder(items: readonly Summand[]): string[] {
  return [...new Set(items.map((sm) => monoOf(sm).key))]
}

/** True if the summands already stand sorted by kind. */
function isSorted(items: readonly Summand[]): boolean {
  const keys = items.map((sm) => monoOf(sm).key)
  return keys.every((k, i) => i === 0 || compareKeys(keys[i - 1]!, k) <= 0)
}

/** Shuffles until the first summand has no minus (if asked) and the order is mixed (if asked). */
function arrange(
  rng: Rng,
  items: readonly Summand[],
  options: { leadingMinus: boolean; mixed: boolean },
): Summand[] | undefined {
  for (let attempt = 0; attempt < 30; attempt++) {
    const out = rng.shuffle(items)
    if (!options.leadingMinus && out[0]!.s < 0) continue
    if (options.mixed && kindOrder(out).length > 1 && isSorted(out)) continue
    return out
  }
  return undefined
}

function stage1(rng: Rng): Summand[] {
  const v = rng.pick(SINGLE)
  const withNumber = rng.chance(0.6)
  const count = withNumber
    ? rng.int(2, 3)
    : rng.weighted([
        [2, 0.3],
        [3, 0.5],
        [4, 0.2],
      ] as const)
  const items = Array.from({ length: count }, () => plain(rng.int(2, 9), v))
  if (withNumber) items.push(plain(rng.int(1, 9), ''))
  return rng.shuffle(items)
}

function stage2(rng: Rng): Summand[] | undefined {
  const variant = rng.weighted([
    ['minus', 0.35],
    ['hidden', 0.2],
    ['product', 0.3],
    ['number', 0.15],
  ] as const)
  if (variant === 'product') {
    const v = rng.pick(PRODUCT_LETTERS)
    const k1 = rng.int(2, 5)
    const k2 = rng.int(2, 6)
    if (k1 * k2 === k1 + k2) return undefined
    const items: Summand[] = [
      {
        s: 1,
        f: [
          { c: k1, v: '' },
          { c: k2, v },
        ],
      },
    ]
    if (rng.chance(0.7)) {
      const extra = nonzero(rng, 1, 9)
      if (k1 * k2 + extra < 2) return undefined
      items.push(plain(extra, v))
    }
    if (rng.chance(0.3)) items.push(plain(rng.int(1, 9), ''))
    return arrange(rng, items, { leadingMinus: false, mixed: false })
  }
  const v = rng.pick(SINGLE)
  if (variant === 'hidden') {
    const big = rng.int(3, 9)
    const items = [plain(big, v), plain(rng.chance(0.6) ? -1 : 1, v)]
    return items[1]!.s < 0 ? items : rng.shuffle(items)
  }
  const result = rng.int(2, 12)
  const n = rng.int(2, 3)
  // About half of the items have an invisible 1 (7x − x, 5a − 2a + a).
  const one = rng.chance(0.5) ? (rng.chance(0.6) ? -1 : 1) : 0
  const rest =
    one === 0 ? split(rng, result, n, 2, 9, true) : split(rng, result - one, n - 1, 2, 9, true)
  if (!rest) return undefined
  const parts = one === 0 ? rest : [...rest, one]
  if (one === 0 && !parts.some((p) => p < 0)) return undefined
  const items = parts.map((p) => plain(p, v))
  if (variant === 'number') items.push(plain(rng.int(1, 9), ''))
  return arrange(rng, items, { leadingMinus: false, mixed: false })
}

function stage3(rng: Rng): Summand[] | undefined {
  const [p, q] = rng.pick(PAIRS)
  if (rng.chance(0.1)) {
    // Already fully collected.
    const items = [plain(rng.int(1, 9), p), plain(rng.int(1, 9), q)]
    if (rng.chance(0.7)) items.push(plain(rng.int(1, 9), ''))
    return arrange(rng, items, { leadingMinus: false, mixed: true })
  }
  // At most one kind appears only once, so there is real collecting to do.
  const single = rng.pick(['q', 'n', 'none'] as const)
  const counts = { p: 2, q: single === 'q' ? 1 : 2, n: single === 'n' ? 1 : 2 }
  const items: Summand[] = []
  for (const [v, count] of [
    [p, counts.p],
    [q, counts.q],
    ['', counts.n],
  ] as const) {
    const total = rng.int(1, 12)
    const parts = count === 1 ? [rng.int(1, 9)] : split(rng, total, count, 1, 9, true)
    if (!parts) return undefined
    items.push(...parts.map((c) => plain(c, v)))
  }
  return arrange(rng, items, { leadingMinus: false, mixed: true })
}

function stage4(rng: Rng): Summand[] | undefined {
  const variant = rng.weighted([
    ['one', 0.35],
    ['only', 0.2],
    ['two', 0.45],
  ] as const)
  const items: Summand[] = []
  const addKind = (v: string, total: number, count: number): boolean => {
    const parts = split(rng, total, count, 1, 12, true)
    if (!parts) return false
    items.push(...parts.map((c) => plain(c, v)))
    return true
  }
  if (variant === 'only') {
    if (!addKind(rng.pick(SINGLE), -rng.int(1, 12), rng.int(2, 3))) return undefined
  } else if (variant === 'one') {
    const v = rng.pick(SINGLE)
    if (!addKind(v, nonzero(rng, 1, 12), rng.int(2, 3))) return undefined
    if (!addKind('', nonzero(rng, 1, 12), rng.int(1, 2))) return undefined
  } else {
    const [p, q] = rng.pick(PAIRS)
    const cancel = rng.chance(0.25)
    if (!addKind(p, cancel ? 0 : nonzero(rng, 1, 12), 2)) return undefined
    const qCount = cancel ? 2 : rng.int(1, 2)
    if (!addKind(q, nonzero(rng, 1, 12), qCount)) return undefined
    if (rng.chance(0.8) && !addKind('', nonzero(rng, 1, 12), rng.int(1, 2))) return undefined
  }
  return arrange(rng, items, { leadingMinus: true, mixed: true })
}

function stage5(rng: Rng): Summand[] | undefined {
  const variant = rng.weighted([
    ['product-two', 0.35],
    ['product-same', 0.3],
    ['powers', 0.35],
  ] as const)
  const items: Summand[] = []
  if (variant === 'powers') {
    const v = rng.pick(['x', 'a', 'b', 'y'] as const)
    const squares = split(rng, nonzero(rng, 1, 9), 2, 1, 9, true)
    const linear = split(rng, nonzero(rng, 1, 12), rng.int(1, 2), 1, 9, true)
    if (!squares || !linear) return undefined
    items.push(...squares.map((c) => plain(c, `${v}2`)), ...linear.map((c) => plain(c, v)))
  } else {
    const [p, q] = rng.sample(PRODUCT_LETTERS, 2) as [string, string]
    const k1 = rng.int(2, 6)
    const k2 = rng.int(2, 6)
    if (k1 * k2 === k1 + k2) return undefined
    const sign = rng.chance(0.8) ? 1 : -1
    if (variant === 'product-two') {
      const c = nonzero(rng, 2, 9)
      if (Math.abs(sign * k1 * k2 + c) < 2) return undefined
      const written = rng.chance(0.5) ? `${q}${p}` : `${p}${q}`
      items.push(
        {
          s: sign,
          f: [
            { c: k1, v: p },
            { c: k2, v: q },
          ],
        },
        plain(c, written),
      )
    } else {
      const c = nonzero(rng, 1, 9)
      if (sign * k1 * k2 + c === 0) return undefined
      items.push(
        {
          s: sign,
          f: [
            { c: k1, v: p },
            { c: k2, v: p },
          ],
        },
        plain(c, `${p}2`),
        plain(nonzero(rng, 1, 9), p),
      )
    }
  }
  if (items.length < 5 && rng.chance(0.5)) items.push(plain(nonzero(rng, 1, 12), ''))
  return arrange(rng, items, { leadingMinus: true, mixed: true })
}

const STAGES: Record<Stage, (rng: Rng) => Summand[] | undefined> = {
  1: stage1,
  2: stage2,
  3: stage3,
  4: stage4,
  5: stage5,
}

/** One fixed item per stage, used only if the random search fails. */
const FALLBACK: Record<Stage, readonly Summand[]> = {
  1: [plain(4, 'x'), plain(3, ''), plain(2, 'x')],
  2: [plain(5, 'a'), plain(-2, 'a'), plain(1, 'a')],
  3: [plain(3, 'x'), plain(5, ''), plain(-1, 'x'), plain(2, 'y'), plain(-4, '')],
  4: [plain(-4, 'a'), plain(-3, ''), plain(1, 'a'), plain(7, '')],
  5: [plain(3, 'x2'), plain(2, 'x'), plain(-1, 'x2')],
}

function fits(d: CollectData, level: CollectLevel): string[] {
  const problems: string[] = []
  const { items } = d
  const stage = level.stage
  const coefs = coefsOf(d)
  const keys = variableKeys(coefs)
  const results = [...coefs.values()]
  const maxWritten = stage <= 3 ? 9 : 12
  if (items.length < 2 || items.length > 6) problems.push('2–6 summands')
  for (const sm of items) {
    if (sm.f.length > 2) problems.push('a product has at most two factors')
    for (const f of sm.f) {
      if (!Number.isInteger(f.c) || f.c < 1 || f.c > maxWritten)
        problems.push('number out of range')
      if (!/^([a-z]\d?)*$/.test(f.v)) problems.push('bad letters')
    }
    if (isProduct(sm) && sm.f.some((f) => f.c < 2)) problems.push('product with an invisible 1')
    if (isProduct(sm)) {
      const product = sm.f.reduce((p, f) => p * f.c, 1)
      if (product === sm.f.reduce((s, f) => s + f.c, 0)) problems.push('2·2: product = sum')
      if (items.some((x) => x.f.some((f) => f.v.includes('x'))))
        problems.push('x in an item with a product')
    }
    if (isHiddenOne(sm) && lettersOf(sm.f[0]!.v).length > 1)
      problems.push('invisible 1 before two letters')
  }
  if (results.every((c) => c === 0)) problems.push('the result is 0')
  for (const key of keys) {
    if (key.length > 1 && !/^[a-z]2$/.test(key) && Math.abs(coefs.get(key)!) < 2)
      problems.push('result ±1 before two letters')
  }
  const letters = new Set(keys.flatMap((k) => lettersOf(k).map(([l]) => l)))
  const hasProduct = items.some(isProduct)
  const hasPower = keys.some((k) => /\d/.test(k))
  switch (stage) {
    case 1:
      if (letters.size !== 1 || keys.length !== 1) problems.push('one variable')
      if (items.some((sm) => sm.s < 0 || isProduct(sm) || isHiddenOne(sm)))
        problems.push('only additions with written numbers')
      if (items.filter((sm) => monoOf(sm).key === '').length > 1) problems.push('one number')
      break
    case 2:
      if (keys.length !== 1 || letters.size !== 1 || hasPower) problems.push('one variable')
      if (results.some((c) => c <= 0)) problems.push('results positive')
      if (items[0]!.s < 0) problems.push('no leading minus')
      if (!items.some((sm) => sm.s < 0 || isProduct(sm) || isHiddenOne(sm)))
        problems.push('no subtraction, invisible 1 or product')
      break
    case 3:
      if (keys.length !== 2 || keys.some((k) => k.length !== 1)) problems.push('two variables')
      if (hasProduct) problems.push('no products')
      if (results.some((c) => c <= 0)) problems.push('results positive')
      if (items[0]!.s < 0) problems.push('no leading minus')
      break
    case 4:
      if (keys.length < 1 || keys.length > 2 || keys.some((k) => k.length !== 1))
        problems.push('one or two variables')
      if (hasProduct) problems.push('no products')
      if (!results.some((c) => c < 0)) problems.push('a negative result')
      if (results.filter((c) => c === 0).length > 1) problems.push('at most one kind cancels')
      break
    case 5:
      if (!hasProduct && !hasPower) problems.push('a product or a power')
      break
  }
  if (stage >= 3 && kindOrder(items).length > 1 && isSorted(items))
    problems.push('summands already sorted')
  return problems
}

/** Random search for an item that fits the level, built from its result. */
function generateCollect(level: CollectLevel, rng: Rng): CollectData {
  for (let attempt = 0; attempt < 200; attempt++) {
    const items = STAGES[level.stage](rng)
    if (!items) continue
    const data = { items }
    if (fits(data, level).length === 0) return data
  }
  return { items: FALLBACK[level.stage] }
}

// Explanation --------------------------------------------------------------------------

/** The summands of one kind as written (after products) and their collected form. */
function kindEquation(items: readonly Summand[], key: string) {
  const ofKind = items.filter((sm) => monoOf(sm).key === key)
  const coefs = ofKind.map((sm) => monoOf(sm).coef)
  const total = coefs.reduce((s, c) => s + c, 0)
  return {
    count: ofKind.length,
    eq: E.eq(termExpr(ofKind), monoExpr(total, key, true)),
    coef: E.eq(
      sumOf(coefs, (c) => E.num(c)),
      E.num(total),
    ),
  }
}

function sortedItems(items: readonly Summand[]): Summand[] {
  const keys = kindOrder(items).sort(compareKeys)
  return keys.flatMap((k) => items.filter((sm) => monoOf(sm).key === k))
}

function explainCollect(d: CollectData, t: Toolkit): Step[] {
  const steps: Step[] = []
  const original = termExpr(d.items)
  const answer = answerExpr(d)
  for (const sm of d.items.filter(isProduct)) {
    const m = monoOf(sm)
    const positive = { s: 1 as const, f: sm.f }
    steps.push(
      t.say('term.collect.step.product', {
        eq: E.eq(summandExpr(positive, true), monoExpr(Math.abs(m.coef), m.key, true)),
      }),
    )
  }
  const items = afterProducts(d.items)
  const keys = kindOrder(items).sort(compareKeys)
  const groups = keys.map((key) => ({ key, ...kindEquation(items, key) }))
  if (groups.every((g) => g.count === 1)) {
    if (steps.length === 0) steps.push(t.say('term.collect.step.done'))
  } else {
    const sorted = sortedItems(items)
    if (keys.length > 1 && JSON.stringify(sorted) !== JSON.stringify(items))
      steps.push(t.say('term.collect.step.sort', { term: termExpr(sorted) }))
    for (const g of groups) {
      if (g.count < 2) continue
      steps.push(
        g.key === ''
          ? t.say('term.collect.step.numbers', { eq: g.eq })
          : {
              ...t.say('term.collect.step.kind', { kind: kindExpr(g.key), coef: g.coef, eq: g.eq }),
              uses: 'int.addsub',
            },
      )
    }
  }
  const unchanged = JSON.stringify(original) === JSON.stringify(answer)
  steps.push(t.say('common.result', { result: unchanged ? answer : E.eq(original, answer) }))
  return steps
}

function hintsCollect(d: CollectData, t: Toolkit): Said[] {
  const hints = [t.say('term.collect.hint.like')]
  if (d.items.some((sm, i) => i > 0 && sm.s < 0)) hints.push(t.say('term.collect.hint.sign'))
  const hidden = d.items.find(isHiddenOne)
  if (hidden) {
    const v = hidden.f[0]!.v
    hints.push(
      t.say('term.collect.hint.one', { v: kindExpr(v), one: E.mul(E.num(1), ...letterFactors(v)) }),
    )
  }
  if (d.items.some(isProduct)) hints.push(t.say('term.collect.hint.product'))
  const items = afterProducts(d.items)
  const sorted = sortedItems(items)
  if (kindOrder(items).length > 1 && JSON.stringify(sorted) !== JSON.stringify(items))
    hints.push(t.say('term.collect.hint.sorted', { term: termExpr(sorted) }))
  return hints
}

/** Values for the test with numbers: not 0, 1 or 2 (theory.md section 5). */
const TEST_VALUES = [
  [3, 5],
  [4, 7],
  [5, 3],
  [6, 11],
] as const

function feedbackCollect(tag: string, d: CollectData, t: Toolkit): Said | undefined {
  const coefs = coefsOf(d)
  switch (tag) {
    case TAG.constantJoined: {
      const [key] = variableKeys(coefs)
      return key === undefined
        ? undefined
        : t.say('term.collect.feedback.constant-joined', { kind: kindExpr(key) })
    }
    case TAG.variablesJoined: {
      const joined = variablesJoinedCoefs(d)
      const [p, q] = variableKeys(coefs).sort()
      if (!joined || !p || !q) return undefined
      for (const [vp, vq] of TEST_VALUES) {
        const values = { [p]: vp, [q]: vq }
        const right = valueAt(coefs, values)
        const wrong = valueAt(joined, values)
        if (right === wrong) continue
        return t.say('term.collect.feedback.variables-joined', {
          p: E.v(p),
          q: E.v(q),
          pv: E.eq(E.v(p), E.num(vp)),
          qv: E.eq(E.v(q), E.num(vq)),
          right,
          wrong,
        })
      }
      return undefined
    }
    case TAG.minusToRest: {
      const first = d.items.find((sm, i) => i > 0 && sm.s < 0)
      return first
        ? t.say('term.collect.feedback.minus-to-rest', { term: summandExpr(first, true) })
        : undefined
    }
    case TAG.hiddenOneDropped: {
      const hidden = afterProducts(d.items).find(isHiddenOne)
      if (!hidden) return undefined
      const v = hidden.f[0]!.v
      return t.say('term.collect.feedback.hidden-one-dropped', {
        v: kindExpr(v),
        one: E.mul(E.num(1), ...letterFactors(v)),
      })
    }
    case TAG.productAdded: {
      const product = d.items.find(isProduct)
      if (!product) return undefined
      const numbers = product.f.map((f) => E.num(f.c))
      return t.say('term.collect.feedback.product-added', {
        prod: summandExpr({ s: 1, f: product.f }, true),
        eq: E.eq(E.mul(...numbers), E.num(product.f.reduce((p, f) => p * f.c, 1))),
      })
    }
    default:
      return undefined
  }
}

export const collectGenerator = defineGenerator({
  id: 'term.collect.basic',
  skill: 'term.collect',
  levels: COLLECT_LEVELS,
  generate: (level, rng): CollectData => generateCollect(level, rng),
  check: (d, level) => fits(d, level),
  answer: (d) => ({ kind: 'expression', value: answerExpr(d), collected: true }),
  bugs: collectBugs,
  render: (d, t) => ({
    ...t.say('term.collect.prompt', { term: termExpr(d.items) }),
    input: { kind: 'expression', variables: lettersIn(d) },
  }),
  explain: explainCollect,
  hints: hintsCollect,
  feedback: feedbackCollect,
})
