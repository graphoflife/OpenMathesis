/**
 * Ink B (PLAN.md 9, stage 3): reads a free-form line, a term or an equation,
 * into LaTeX with rules over the recognized symbols (docs/specs/ink.md,
 * "Layout"):
 *
 * 1. Fractions: the widest flat stroke with strokes above and below it inside
 *    its range is a fraction bar; above is the numerator, below the
 *    denominator, each read recursively.
 * 2. Roots: a stroke read as a root sign that covers strokes to the right of
 *    its hook; those strokes are the radicand.
 * 3. The rest is one line: strokes and the fractions and roots of step 1 and 2
 *    (as fixed atoms) are grouped and read like Ink A, with the tokens the
 *    answer allows: digits, operators, brackets and the answer's variables.
 * 4. Exponents: a symbol that is clearly smaller than the symbol before it and
 *    sits above its middle is raised; consecutive raised symbols form one
 *    exponent.
 * 5. Juxtaposition is implicit multiplication, as in LaTeX (2x).
 *
 * The output goes into the same checking path as the MathLive field.
 */
import type { Classification, Classifier } from './classify.ts'
import { centerX, centerY, height, strokeBounds, unionAll, width } from './geometry.ts'
import type { Overrides, ReadSymbol } from './read-number.ts'
import { estimateReference } from './read-number.ts'
import {
  alternativesOf,
  keyOf,
  searchLine,
  sortUnits,
  strokeUnits,
  type Grammar,
  type Option,
  type Unit,
} from './segment.ts'
import { DIGITS, LETTERS, SHAPES, type Shape } from './shapes.ts'
import type { Bounds, Guides, Ink, Reference } from './types.ts'

export interface ExpressionOptions {
  /** Variables the answer may use; only those the classifier knows (x, y, a, b) can be written. */
  readonly variables: readonly string[]
  /** LaTeX for a decimal separator written as a comma or a point ('{,}' or '.'). */
  readonly decimalComma?: boolean
  readonly overrides?: Overrides
}

export interface ExpressionReading {
  readonly latex: string
  /** Every symbol read, left to right within each part, for the correction step. */
  readonly symbols: readonly ReadSymbol[]
}

/** True when the classifier can write every variable of the answer. */
export function inkVariables(variables: readonly string[]): boolean {
  return variables.every((v) => (LETTERS as readonly string[]).includes(v))
}

/** A flat stroke: much wider than tall. */
const FLAT = 0.25
/** A fraction bar is at least this wide, in reference heights. */
const MIN_BAR = 0.45
/** An exponent is at most this tall relative to its base (at least a digit's height)... */
const RAISED_SIZE = 0.8
/** ...its bottom is above this share of the base's height, from the top... */
const RAISED_BOTTOM = 0.7
/** ...and its middle at least this share of the base's height above the base's middle. */
const RAISED_LIFT = 0.1
/** The root sign must be at least this likely before it may take a radicand. */
const ROOT_P = 0.4
const OVERRIDE_BONUS = 4

type Token = 'term' | 'sign' | 'op' | 'eq' | 'open' | 'close' | 'sep'

/**
 * A permissive line grammar: it only rules out what no answer contains: two
 * operators in a row (a sign may follow "=", "(" or the start), a decimal
 * separator that does not follow a term, and an answer ending in an operator.
 *
 * States: 0 start, after "=" or "("; 1 after a term; 2 after a separator;
 * 3 after ")"; 4 after an operator; 5 after a leading sign.
 */
const LINE: Grammar<Token> = {
  start: 0,
  accept: [1, 3],
  next: (s, t) => {
    switch (t) {
      case 'term':
        return 1
      case 'sign':
        return s === 1 || s === 3 ? 4 : s === 0 ? 5 : undefined
      case 'op':
        return s === 1 || s === 3 ? 4 : undefined
      case 'eq':
        return s === 1 || s === 3 ? 0 : undefined
      case 'open':
        return s === 2 ? undefined : 0
      case 'close':
        return s === 1 || s === 3 ? 3 : undefined
      case 'sep':
        return s === 1 ? 2 : undefined
    }
  },
}

interface Atom {
  readonly latex: string
  readonly bounds: Bounds
  readonly symbols: readonly ReadSymbol[]
  /** A digit or a decimal separator: they join without a space. */
  readonly kind: 'digit' | 'letter' | 'op' | 'sep' | 'open' | 'close' | 'group'
  readonly shape?: Shape
}

export function readExpression(
  ink: Ink,
  guides: Guides,
  classify: Classifier,
  options: ExpressionOptions,
): ExpressionReading {
  const all = ink.map((_, i) => i).filter((i) => ink[i]!.length > 0)
  if (all.length === 0) return { latex: '', symbols: [] }
  const ref = estimateReference(ink, guides)
  const letters = LETTERS.filter((l) => options.variables.includes(l))
  const allowed: Shape[] = [...DIGITS, '+', '-', '=', ':', 'dot', 'comma', '(', ')', ...letters]
  const ctx: Ctx = {
    ink,
    ref,
    classify,
    allowed,
    overrides: options.overrides ?? {},
    comma: options.decimalComma ?? false,
    cache: new Map(),
  }
  const atoms = readRegion(ctx, all)
  return { latex: joinAtoms(atoms), symbols: atoms.flatMap((a) => a.symbols) }
}

interface Ctx {
  readonly ink: Ink
  readonly ref: Reference
  readonly classify: Classifier
  readonly allowed: readonly Shape[]
  readonly overrides: Overrides
  readonly comma: boolean
  readonly cache: Map<string, Classification>
}

function classifyCached(ctx: Ctx, strokes: readonly number[]): Classification {
  const key = keyOf(strokes)
  let cls = ctx.cache.get(key)
  if (!cls) {
    cls = ctx.classify(
      strokes.map((s) => ctx.ink[s]!),
      ctx.ref,
    )
    ctx.cache.set(key, cls)
  }
  return cls
}

const p = (cls: Classification, shape: Shape) => cls.probs[SHAPES.indexOf(shape)]!

/** Reads a set of strokes as a sequence of atoms (one line, with fractions and roots inside). */
function readRegion(ctx: Ctx, strokes: readonly number[]): Atom[] {
  if (strokes.length === 0) return []
  const b = new Map(strokes.map((s) => [s, strokeBounds(ctx.ink[s]!)]))
  const units: Unit[] = []
  const atomsByUnit = new Map<Unit, Atom>()
  let rest = [...strokes]

  // 1. Fraction bars, the widest first.
  const bars = rest
    .filter((s) => {
      const r = b.get(s)!
      return width(r) >= MIN_BAR * ctx.ref.height && height(r) <= FLAT * width(r)
    })
    .sort((x, y) => width(b.get(y)!) - width(b.get(x)!))
  for (const bar of bars) {
    if (!rest.includes(bar)) continue
    const r = b.get(bar)!
    const slack = 0.1 * width(r)
    const inside = (s: number) => {
      const sb = b.get(s)!
      return s !== bar && centerX(sb) >= r.x0 - slack && centerX(sb) <= r.x1 + slack
    }
    const mid = centerY(r)
    const above = rest.filter(
      (s) => inside(s) && b.get(s)!.y1 <= mid + 0.1 * ctx.ref.height && centerY(b.get(s)!) < mid,
    )
    const below = rest.filter(
      (s) => inside(s) && b.get(s)!.y0 >= mid - 0.1 * ctx.ref.height && centerY(b.get(s)!) > mid,
    )
    if (above.length === 0 || below.length === 0) continue
    const num = readRegion(ctx, above)
    const den = readRegion(ctx, below)
    const used = [bar, ...above, ...below]
    rest = rest.filter((s) => !used.includes(s))
    const bounds = unionAll(used.map((s) => b.get(s)!))
    const atom: Atom = {
      latex: `\\frac{${joinAtoms(num)}}{${joinAtoms(den)}}`,
      bounds,
      symbols: [...num.flatMap((a) => a.symbols), ...den.flatMap((a) => a.symbols)],
      kind: 'group',
    }
    const unit: Unit = { strokes: used, bounds, atom: true }
    units.push(unit)
    atomsByUnit.set(unit, atom)
  }

  // 2. Roots: a likely root sign with strokes to the right of its hook, inside its box.
  for (const s of [...rest]) {
    if (!rest.includes(s)) continue
    const r = b.get(s)!
    if (width(r) < 0.5 * ctx.ref.height) continue
    const cls = classifyCached(ctx, [s])
    if (p(cls, 'root') < ROOT_P && ctx.overrides[keyOf([s])] !== 'root') continue
    const hook = r.x0 + Math.min(0.45 * ctx.ref.height, 0.4 * width(r))
    const inner = rest.filter((o) => {
      if (o === s) return false
      const ob = b.get(o)!
      return (
        centerX(ob) > hook &&
        centerX(ob) < r.x1 + 0.1 * ctx.ref.height &&
        centerY(ob) > r.y0 &&
        centerY(ob) < r.y1 + 0.1 * ctx.ref.height
      )
    })
    if (inner.length === 0) continue
    const radicand = readRegion(ctx, inner)
    const used = [s, ...inner]
    rest = rest.filter((o) => !used.includes(o))
    const bounds = unionAll(used.map((o) => b.get(o)!))
    const sign: ReadSymbol = {
      strokes: [s],
      key: keyOf([s]),
      shape: 'root',
      p: p(cls, 'root'),
      alternatives: [],
      bounds: r,
      corrected: ctx.overrides[keyOf([s])] === 'root',
    }
    const atom: Atom = {
      latex: `\\sqrt{${joinAtoms(radicand)}}`,
      bounds,
      symbols: [sign, ...radicand.flatMap((a) => a.symbols)],
      kind: 'group',
    }
    const unit: Unit = { strokes: used, bounds, atom: true }
    units.push(unit)
    atomsByUnit.set(unit, atom)
  }

  // 3. The line.
  units.push(...strokeUnits(ctx.ink, rest))
  const sorted = sortUnits(units)
  const chosen = searchLine<Token>({
    ink: ctx.ink,
    units: sorted,
    ref: ctx.ref,
    grammar: LINE,
    classify: (strokes) => classifyCached(ctx, strokesOf(ctx.ink, strokes)),
    options: (group, cls): Option<Token>[] => {
      if (group.to - group.from === 1 && sorted[group.from]!.atom) {
        return [{ shape: 'x', token: 'term', score: 0 }]
      }
      const forced = ctx.overrides[group.key]
      if (forced) return [{ shape: forced, token: tokenOf(forced), score: OVERRIDE_BONUS }]
      if (!cls) return []
      return ctx.allowed.map((shape) => ({
        shape,
        token: tokenOf(shape),
        score: Math.log(p(cls, shape) + 1e-9),
      }))
    },
  })

  // 4. Atoms, then exponents.
  const atoms: Atom[] = chosen.map((c) => {
    if (c.group.to - c.group.from === 1 && sorted[c.group.from]!.atom) {
      return atomsByUnit.get(sorted[c.group.from]!)!
    }
    const corrected = ctx.overrides[c.group.key] !== undefined
    const symbol: ReadSymbol = {
      strokes: c.group.strokes,
      key: c.group.key,
      shape: c.shape,
      p: corrected || !c.cls ? 1 : p(c.cls, c.shape),
      alternatives: alternativesOf(c.cls, ctx.allowed, c.shape),
      bounds: c.group.bounds,
      corrected,
    }
    return symbolAtom(ctx, symbol)
  })
  return raise(atoms, ctx.ref)
}

/** `searchLine` passes the strokes themselves; the cache needs their indices. */
function strokesOf(ink: Ink, strokes: Ink): number[] {
  return strokes.map((s) => ink.indexOf(s))
}

function tokenOf(shape: Shape): Token {
  if (shape === '+' || shape === '-') return 'sign'
  // A dot is a decimal point or a times dot: both stand between terms, decided by place in symbolAtom.
  if (shape === ':' || shape === 'dot') return 'op'
  if (shape === '=') return 'eq'
  if (shape === '(') return 'open'
  if (shape === ')') return 'close'
  if (shape === 'comma') return 'sep'
  return 'term'
}

function symbolAtom(ctx: Ctx, symbol: ReadSymbol): Atom {
  const base = { bounds: symbol.bounds, symbols: [symbol], shape: symbol.shape }
  switch (symbol.shape) {
    case '+':
      return { ...base, latex: '+', kind: 'op' }
    case '-':
      return { ...base, latex: '-', kind: 'op' }
    case '=':
      return { ...base, latex: '=', kind: 'op' }
    case ':':
      return { ...base, latex: ':', kind: 'op' }
    case '(':
      return { ...base, latex: '(', kind: 'open' }
    case ')':
      return { ...base, latex: ')', kind: 'close' }
    case 'comma':
      return { ...base, latex: '{,}', kind: 'sep' }
    case 'dot': {
      // On the baseline a decimal point, higher up a times dot.
      const low = centerY(symbol.bounds) > ctx.ref.mid + 0.25 * ctx.ref.height
      if (low) return { ...base, latex: ctx.comma ? '{,}' : '.', kind: 'sep' }
      return { ...base, latex: '\\cdot', kind: 'op' }
    }
    case 'x':
    case 'y':
    case 'a':
    case 'b':
      return { ...base, latex: symbol.shape, kind: 'letter' }
    default:
      return { ...base, latex: symbol.shape === 'root' ? '\\sqrt{}' : symbol.shape, kind: 'digit' }
  }
}

/** Step 4: marks exponents and folds them into their base. */
function raise(atoms: readonly Atom[], ref: Reference): Atom[] {
  const out: Atom[] = []
  let i = 0
  while (i < atoms.length) {
    const baseAtom = atoms[i]!
    out.push(baseAtom)
    i++
    if (!(
      baseAtom.kind === 'digit' ||
      baseAtom.kind === 'letter' ||
      baseAtom.kind === 'close' ||
      baseAtom.kind === 'group'
    ))
      continue
    const baseBox = baseAtom.kind === 'group' ? baseAtom.bounds : normalBox(baseAtom.bounds, ref)
    const raised: Atom[] = []
    while (i < atoms.length && isRaised(atoms[i]!, baseBox, ref)) {
      raised.push(atoms[i]!)
      i++
    }
    if (raised.length > 0) {
      out[out.length - 1] = {
        latex: `${baseAtom.latex}^{${joinAtoms(raised)}}`,
        bounds: unionAll([baseAtom.bounds, ...raised.map((r) => r.bounds)]),
        symbols: [...baseAtom.symbols, ...raised.flatMap((r) => r.symbols)],
        kind: 'group',
      }
    }
  }
  return out
}

/** A small base (a lowercase letter) still counts as at least 0.65 of a digit for raising. */
function normalBox(b: Bounds, ref: Reference): Bounds {
  const h = Math.max(height(b), 0.65 * ref.height)
  return { x0: b.x0, x1: b.x1, y1: b.y1, y0: b.y1 - h }
}

function isRaised(atom: Atom, base: Bounds, ref: Reference): boolean {
  if (atom.kind !== 'digit' && atom.kind !== 'letter') return false
  const h = height(base)
  return (
    height(atom.bounds) <= RAISED_SIZE * Math.max(h, ref.height) &&
    atom.bounds.y1 <= base.y0 + RAISED_BOTTOM * h &&
    centerY(atom.bounds) <= centerY(base) - RAISED_LIFT * h
  )
}

/** LaTeX of a sequence of atoms; a space only where two commands or letters would merge. */
function joinAtoms(atoms: readonly Atom[]): string {
  let out = ''
  for (const atom of atoms) {
    if (out !== '' && /\\[a-zA-Z]+$/.test(out) && /^[a-zA-Z]/.test(atom.latex)) out += ' '
    out += atom.latex
  }
  return out
}
