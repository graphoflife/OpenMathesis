/**
 * Spoken math: the words a read-aloud voice says for an expression, per locale.
 * Numbers stay digits (every voice reads digits in its own language), decimal
 * digits are read one by one ("3 Komma 4 5"), common fractions become words
 * ("3 Viertel", "trois quarts"), and brackets are said out loud.
 *
 * Romansh words are AI-written and unreviewed (gate G4).
 */
import {
  formatNumber,
  isImplicitFactor,
  negTakesProduct,
  NOTATION,
  R,
  type ConstName,
  type Equation,
  type Expr,
  type FnName,
  type Locale,
  type Rational,
} from '@openmathesis/core'

interface Words {
  readonly plus: string
  readonly minus: string
  readonly times: string
  /** Inline division a : b. */
  readonly divided: string
  /** A fraction of expressions, (x + 1)/2. */
  readonly over: string
  readonly equals: string
  readonly open: string
  readonly close: string
  readonly comma: string
  /** Between whole and fraction of a mixed number. */
  readonly and: string
  power(base: string, exp: string): string
  /** Fraction word for a denominator: [singular, plural], when the language has one. */
  readonly parts: Readonly<Record<number, readonly [string, string]>>
}

const ordinalParts = (
  entries: readonly (readonly [number, string])[],
  plural: (s: string) => string,
): Record<number, readonly [string, string]> =>
  Object.fromEntries(entries.map(([d, s]) => [d, [s, plural(s)] as const]))

const WORDS: Readonly<Record<Locale, Words>> = {
  'de-CH': {
    plus: 'plus',
    minus: 'minus',
    times: 'mal',
    divided: 'durch',
    over: 'durch',
    equals: 'gleich',
    open: 'Klammer auf',
    close: 'Klammer zu',
    comma: 'Komma',
    and: 'und',
    power: (b, e) => `${b} hoch ${e}`,
    parts: {
      2: ['Halb', 'Halbe'],
      ...ordinalParts(
        [
          [3, 'Drittel'],
          [4, 'Viertel'],
          [5, 'Fünftel'],
          [6, 'Sechstel'],
          [7, 'Siebtel'],
          [8, 'Achtel'],
          [9, 'Neuntel'],
          [10, 'Zehntel'],
          [11, 'Elftel'],
          [12, 'Zwölftel'],
          [13, 'Dreizehntel'],
          [14, 'Vierzehntel'],
          [15, 'Fünfzehntel'],
          [16, 'Sechzehntel'],
          [17, 'Siebzehntel'],
          [18, 'Achtzehntel'],
          [19, 'Neunzehntel'],
          [20, 'Zwanzigstel'],
          [100, 'Hundertstel'],
          [1000, 'Tausendstel'],
        ],
        (s) => s,
      ),
    },
  },
  'fr-CH': {
    plus: 'plus',
    minus: 'moins',
    times: 'fois',
    divided: 'divisé par',
    over: 'sur',
    equals: 'égale',
    open: 'ouvrez la parenthèse',
    close: 'fermez la parenthèse',
    comma: 'virgule',
    and: 'et',
    power: (b, e) =>
      e === '2' ? `${b} au carré` : e === '3' ? `${b} au cube` : `${b} puissance ${e}`,
    parts: {
      2: ['demi', 'demis'],
      3: ['tiers', 'tiers'],
      4: ['quart', 'quarts'],
      ...ordinalParts(
        [
          [5, 'cinquième'],
          [6, 'sixième'],
          [7, 'septième'],
          [8, 'huitième'],
          [9, 'neuvième'],
          [10, 'dixième'],
          [11, 'onzième'],
          [12, 'douzième'],
          [13, 'treizième'],
          [14, 'quatorzième'],
          [15, 'quinzième'],
          [16, 'seizième'],
          [17, 'dix-septième'],
          [18, 'dix-huitième'],
          [19, 'dix-neuvième'],
          [20, 'vingtième'],
          [100, 'centième'],
          [1000, 'millième'],
        ],
        (s) => `${s}s`,
      ),
    },
  },
  'it-CH': {
    plus: 'più',
    minus: 'meno',
    times: 'per',
    divided: 'diviso',
    over: 'fratto',
    equals: 'uguale',
    open: 'aperta parentesi',
    close: 'chiusa parentesi',
    comma: 'virgola',
    and: 'e',
    power: (b, e) =>
      e === '2' ? `${b} al quadrato` : e === '3' ? `${b} al cubo` : `${b} elevato alla ${e}`,
    parts: ordinalParts(
      [
        [2, 'mezzo'],
        [3, 'terzo'],
        [4, 'quarto'],
        [5, 'quinto'],
        [6, 'sesto'],
        [7, 'settimo'],
        [8, 'ottavo'],
        [9, 'nono'],
        [10, 'decimo'],
        [11, 'undicesimo'],
        [12, 'dodicesimo'],
        [13, 'tredicesimo'],
        [14, 'quattordicesimo'],
        [15, 'quindicesimo'],
        [16, 'sedicesimo'],
        [17, 'diciassettesimo'],
        [18, 'diciottesimo'],
        [19, 'diciannovesimo'],
        [20, 'ventesimo'],
        [100, 'centesimo'],
        [1000, 'millesimo'],
      ],
      (s) => `${s.slice(0, -1)}i`,
    ),
  },
  en: {
    plus: 'plus',
    minus: 'minus',
    times: 'times',
    divided: 'divided by',
    over: 'over',
    equals: 'equals',
    open: 'open bracket',
    close: 'close bracket',
    comma: 'point',
    and: 'and',
    power: (b, e) =>
      e === '2' ? `${b} squared` : e === '3' ? `${b} cubed` : `${b} to the power of ${e}`,
    parts: {
      2: ['half', 'halves'],
      ...ordinalParts(
        [
          [3, 'third'],
          [4, 'quarter'],
          [5, 'fifth'],
          [6, 'sixth'],
          [7, 'seventh'],
          [8, 'eighth'],
          [9, 'ninth'],
          [10, 'tenth'],
          [11, 'eleventh'],
          [12, 'twelfth'],
          [13, 'thirteenth'],
          [14, 'fourteenth'],
          [15, 'fifteenth'],
          [16, 'sixteenth'],
          [17, 'seventeenth'],
          [18, 'eighteenth'],
          [19, 'nineteenth'],
          [20, 'twentieth'],
          [100, 'hundredth'],
          [1000, 'thousandth'],
        ],
        (s) => `${s}s`,
      ),
    },
  },
  rm: {
    plus: 'plus',
    minus: 'minus',
    times: 'giada',
    divided: 'dividì tras',
    over: 'tras',
    equals: 'egual',
    open: 'avrir parantesa',
    close: 'serrar parantesa',
    comma: 'comma',
    and: 'e',
    power: (b, e) => `${b} a la potenza ${e}`,
    parts: ordinalParts(
      [
        [2, 'mez'],
        [3, 'terz'],
        [4, 'quart'],
        [5, 'tschintgavel'],
        [6, 'sisavel'],
        [7, 'settavel'],
        [8, 'otgavel'],
        [9, 'novavel'],
        [10, 'diesavel'],
        [100, 'tschientavel'],
        [1000, 'millavel'],
      ],
      (s) => `${s}s`,
    ),
  },
}

/**
 * Spoken functions and constants (phase 11): "Sinus von x". Romansh to be
 * confirmed by the native reviewer (G4).
 */
const FN_WORDS: Readonly<Record<Locale, Readonly<Record<FnName | ConstName, string>>>> = {
  'de-CH': {
    sin: 'Sinus von',
    cos: 'Kosinus von',
    tan: 'Tangens von',
    arcsin: 'Arkussinus von',
    arccos: 'Arkuskosinus von',
    arctan: 'Arkustangens von',
    ln: 'natürlicher Logarithmus von',
    log: 'Zehnerlogarithmus von',
    sqrt: 'Wurzel aus',
    abs: 'Betrag von',
    pi: 'Pi',
    e: 'e',
  },
  'fr-CH': {
    sin: 'sinus de',
    cos: 'cosinus de',
    tan: 'tangente de',
    arcsin: 'arc sinus de',
    arccos: 'arc cosinus de',
    arctan: 'arc tangente de',
    ln: 'logarithme naturel de',
    log: 'logarithme décimal de',
    sqrt: 'racine carrée de',
    abs: 'valeur absolue de',
    pi: 'pi',
    e: 'e',
  },
  'it-CH': {
    sin: 'seno di',
    cos: 'coseno di',
    tan: 'tangente di',
    arcsin: 'arcoseno di',
    arccos: 'arcocoseno di',
    arctan: 'arcotangente di',
    ln: 'logaritmo naturale di',
    log: 'logaritmo decimale di',
    sqrt: 'radice quadrata di',
    abs: 'valore assoluto di',
    pi: 'pi greco',
    e: 'e',
  },
  en: {
    sin: 'sine of',
    cos: 'cosine of',
    tan: 'tangent of',
    arcsin: 'arcsine of',
    arccos: 'arccosine of',
    arctan: 'arctangent of',
    ln: 'natural log of',
    log: 'log base ten of',
    sqrt: 'square root of',
    abs: 'absolute value of',
    pi: 'pi',
    e: 'e',
  },
  rm: {
    sin: 'sinus da',
    cos: 'cosinus da',
    tan: 'tangens da',
    arcsin: 'arcus sinus da',
    arccos: 'arcus cosinus da',
    arctan: 'arcus tangens da',
    ln: 'logaritmus natural da',
    log: 'logaritmus decimal da',
    sqrt: 'ragisch quadrata da',
    abs: 'valur absoluta da',
    pi: 'pi',
    e: 'e',
  },
}

function isTerminating(value: Rational): boolean {
  return R.decimalPlaces(value) !== undefined
}

/** Spoken fraction n/d (n ≥ 0): "3 Viertel", "1 demi", "5 over 27". */
export function speakFraction(n: number, d: number, locale: Locale): string {
  const w = WORDS[locale]
  const part = w.parts[d]
  if (!part) return `${n} ${w.over} ${d}`
  const singular = locale === 'fr-CH' ? n < 2 : n === 1
  return `${n} ${singular ? part[0] : part[1]}`
}

/** Spoken number: digits, decimals digit by digit, non-decimal rationals as fractions. */
export function speakNumber(value: Rational | number, locale: Locale): string {
  const v = typeof value === 'number' ? R.fromNumber(value) : value
  const w = WORDS[locale]
  if (v.n < 0) return `${w.minus} ${speakNumber(R.neg(v), locale)}`
  if (v.d === 1) return String(v.n)
  if (!isTerminating(v)) {
    const m = R.toMixed(v)
    const fraction = speakFraction(m.n, m.d, locale)
    return m.whole === 0 ? fraction : `${m.whole} ${w.and} ${fraction}`
  }
  const text = formatNumber(v, { ...NOTATION.en, group: '', groupMinDigits: Infinity })
  const [whole = '0', decimals = ''] = text.split('.')
  return `${whole} ${w.comma} ${[...decimals].join(' ')}`
}

const PREC = { add: 1, mul: 2, neg: 3, pow: 4, atom: 5 } as const

function precedence(e: Expr): number {
  switch (e.t) {
    case 'add':
      return PREC.add
    case 'mul':
      return PREC.mul
    case 'div':
      return e.inline || !simpleFraction(e) ? PREC.mul : PREC.atom
    case 'neg':
      return PREC.neg
    case 'pow':
      return PREC.pow
    case 'num':
      return e.v.n < 0 ? PREC.neg : PREC.atom
    default:
      return PREC.atom
  }
}

/** A fraction of two natural numbers, spoken as one word group. */
function simpleFraction(e: Expr & { t: 'div' }): { n: number; d: number } | undefined {
  if (e.inline || e.num.t !== 'num' || e.den.t !== 'num') return undefined
  const n = e.num.v
  const d = e.den.v
  if (n.d !== 1 || d.d !== 1 || n.n < 0 || d.n <= 0) return undefined
  return { n: n.n, d: d.n }
}

function node(e: Expr, w: Words, locale: Locale, parentPrec: number): string {
  const out = bare(e, w, locale)
  return precedence(e) < parentPrec ? `${w.open} ${out} ${w.close}` : out
}

function bare(e: Expr, w: Words, locale: Locale): string {
  switch (e.t) {
    case 'num':
      return speakNumber(e.v, locale)
    case 'var':
      return e.name
    case 'group':
      return `${w.open} ${node(e.arg, w, locale, 0)} ${w.close}`
    case 'mixed':
      return `${e.whole} ${w.and} ${speakFraction(e.n, e.d, locale)}`
    case 'neg':
      return `${w.minus} ${node(e.arg, w, locale, negTakesProduct(e.arg) ? PREC.mul : PREC.neg + 1)}`
    case 'add':
      return e.args
        .map((arg, i) => {
          if (i === 0) return node(arg, w, locale, PREC.add)
          if (arg.t === 'neg') return ` ${w.minus} ${node(arg.arg, w, locale, PREC.add + 1)}`
          if (arg.t === 'num' && arg.v.n < 0)
            return ` ${w.minus} ${speakNumber(R.neg(arg.v), locale)}`
          return ` ${w.plus} ${node(arg, w, locale, PREC.add + 1)}`
        })
        .join('')
    case 'mul':
      return e.args
        .map((arg, i) => {
          const text = node(arg, w, locale, i === 0 ? PREC.mul : PREC.mul + 1)
          if (i === 0) return text
          return isImplicitFactor(e.args[i - 1]!, arg) ? ` ${text}` : ` ${w.times} ${text}`
        })
        .join('')
    case 'div': {
      const simple = simpleFraction(e)
      if (simple) return speakFraction(simple.n, simple.d, locale)
      const word = e.inline ? w.divided : w.over
      return `${node(e.num, w, locale, PREC.mul)} ${word} ${node(e.den, w, locale, PREC.mul + 1)}`
    }
    case 'pow':
      return w.power(node(e.base, w, locale, PREC.pow + 1), node(e.exp, w, locale, PREC.pow + 1))
    case 'const':
      return FN_WORDS[locale][e.name]
    case 'fn': {
      // A compound argument is bracketed in speech too: "Sinus von Klammer auf 2x Klammer zu".
      return `${FN_WORDS[locale][e.name]} ${node(e.arg, w, locale, PREC.atom)}`
    }
  }
}

/** Spoken form of an expression or equation. */
export function speakMath(e: Expr | Equation, locale: Locale): string {
  const w = WORDS[locale]
  if (e.t === 'eq')
    return `${node(e.left, w, locale, 0)} ${w.equals} ${node(e.right, w, locale, 0)}`
  return node(e, w, locale, 0)
}
