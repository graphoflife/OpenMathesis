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
  isEulerBase,
  isImplicitFactor,
  isTenBase,
  negTakesProduct,
  NOTATION,
  R,
  type ConstName,
  type Equation,
  type Expr,
  type FnName,
  type Locale,
  type Rational,
  type RelOp,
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
 * Words for the notation of the Gymnasium (roots, logarithms to a base, f(x),
 * degrees, integrals, limits, sets, relations). Taken from the topics that
 * first spoke them (alg-powers-logs, calc-*, geo-trig-right, eq-exp-log,
 * eq-inequalities); Romansh to be confirmed by the native reviewer (G4).
 */
interface NotationWords {
  /** The n-th root with its article, without its preposition: "die dritte Wurzel". */
  root(n: number): string
  /** "aus" in "Wurzel aus 8". */
  readonly rootOf: string
  /** log to a base that is not 10 or e: "Logarithmus zur Basis 2 von". */
  logBase(b: string): string
  /** "von" in "f von x". */
  readonly of: string
  /** f' and f'': "f Strich", "f zwei Strich". */
  primes(f: string, n: number): string
  /** f⁻¹: "f invers". */
  inverse(f: string): string
  degrees(n: string): string
  definite(a: string, b: string, f: string, v: string): string
  indefinite(f: string, v: string): string
  limit(side: 'both' | 'left' | 'right', v: string, to: string, body: string): string
  evaluated(body: string, a: string, b: string): string
  readonly emptySet: string
  set(items: string): string
  readonly rel: Readonly<Record<Exclude<RelOp, '='>, string>>
  readonly box: string
}

/** "a, b und c". */
const listed = (items: readonly string[], and: string): string =>
  items.length < 2 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} ${and} ${items.at(-1)}`

const NOTATION_WORDS: Readonly<Record<Locale, NotationWords>> = {
  'de-CH': {
    root: (n) =>
      ({ 2: 'die Wurzel', 3: 'die dritte Wurzel', 4: 'die vierte Wurzel', 5: 'die fünfte Wurzel' })[
        n
      ] ?? `die ${n}-te Wurzel`,
    rootOf: 'aus',
    logBase: (b) => `Logarithmus zur Basis ${b} von`,
    of: 'von',
    primes: (f, n) => (n === 1 ? `${f} Strich` : n === 2 ? `${f} zwei Strich` : `${f} ${n} Strich`),
    inverse: (f) => `${f} invers`,
    degrees: (n) => `${n} Grad`,
    definite: (a, b, f, v) => `Integral von ${a} bis ${b} über ${f} d${v}`,
    indefinite: (f, v) => `Integral über ${f} d${v}`,
    limit: (side, v, to, body) =>
      `Limes${side === 'left' ? ' von links' : side === 'right' ? ' von rechts' : ''} für ${v} gegen ${to} von ${body}`,
    evaluated: (body, a, b) => `${body} in den Grenzen von ${a} bis ${b}`,
    emptySet: 'leere Menge',
    set: (items) => `Menge mit ${items}`,
    rel: {
      '≈': 'ungefähr gleich',
      '<': 'kleiner als',
      '>': 'grösser als',
      '≤': 'kleiner oder gleich',
      '≥': 'grösser oder gleich',
      '≠': 'ungleich',
    },
    box: 'Kästchen',
  },
  'fr-CH': {
    root: (n) =>
      ({
        2: 'la racine carrée',
        3: 'la racine cubique',
        4: 'la racine quatrième',
        5: 'la racine cinquième',
        6: 'la racine sixième',
      })[n] ?? `la racine ${n}-ième`,
    rootOf: 'de',
    logBase: (b) => `logarithme en base ${b} de`,
    of: 'de',
    primes: (f, n) => (n === 1 ? `${f} prime` : n === 2 ? `${f} seconde` : `${f} ${n} primes`),
    inverse: (f) => `${f} inverse`,
    degrees: (n) => (n === '1' ? '1 degré' : `${n} degrés`),
    definite: (a, b, f, v) => `intégrale de ${a} à ${b} de ${f} d${v}`,
    indefinite: (f, v) => `intégrale de ${f} d${v}`,
    limit: (side, v, to, body) =>
      `limite${side === 'left' ? ' à gauche' : side === 'right' ? ' à droite' : ''} de ${body} quand ${v} tend vers ${to}`,
    evaluated: (body, a, b) => `${body} entre ${a} et ${b}`,
    emptySet: 'ensemble vide',
    set: (items) => `ensemble contenant ${items}`,
    rel: {
      '≈': 'environ égal à',
      '<': 'plus petit que',
      '>': 'plus grand que',
      '≤': 'plus petit ou égal à',
      '≥': 'plus grand ou égal à',
      '≠': 'différent de',
    },
    box: 'case',
  },
  'it-CH': {
    root: (n) =>
      ({
        2: 'la radice quadrata',
        3: 'la radice cubica',
        4: 'la radice quarta',
        5: 'la radice quinta',
        6: 'la radice sesta',
      })[n] ?? `la radice ${n}-esima`,
    rootOf: 'di',
    logBase: (b) => `logaritmo in base ${b} di`,
    of: 'di',
    primes: (f, n) => (n === 1 ? `${f} primo` : n === 2 ? `${f} secondo` : `${f} ${n} primi`),
    inverse: (f) => `${f} inversa`,
    degrees: (n) => (n === '1' ? '1 grado' : `${n} gradi`),
    definite: (a, b, f, v) => `integrale da ${a} a ${b} di ${f} d${v}`,
    indefinite: (f, v) => `integrale di ${f} d${v}`,
    limit: (side, v, to, body) =>
      `limite${side === 'left' ? ' da sinistra' : side === 'right' ? ' da destra' : ''} di ${body} per ${v} che tende a ${to}`,
    evaluated: (body, a, b) => `${body} tra ${a} e ${b}`,
    emptySet: 'insieme vuoto',
    set: (items) => `insieme contenente ${items}`,
    rel: {
      '≈': 'circa uguale a',
      '<': 'minore di',
      '>': 'maggiore di',
      '≤': 'minore o uguale a',
      '≥': 'maggiore o uguale a',
      '≠': 'diverso da',
    },
    box: 'casella',
  },
  en: {
    root: (n) =>
      ({
        2: 'the square root',
        3: 'the cube root',
        4: 'the fourth root',
        5: 'the fifth root',
        6: 'the sixth root',
      })[n] ?? `the ${n}th root`,
    rootOf: 'of',
    logBase: (b) => `log base ${b} of`,
    of: 'of',
    primes: (f, n) => (n === 1 ? `${f} prime` : n === 2 ? `${f} double prime` : `${f} ${n} primes`),
    inverse: (f) => `${f} inverse`,
    degrees: (n) => (n === '1' ? '1 degree' : `${n} degrees`),
    definite: (a, b, f, v) => `integral from ${a} to ${b} of ${f} d${v}`,
    indefinite: (f, v) => `integral of ${f} d${v}`,
    limit: (side, v, to, body) =>
      `the limit of ${body} as ${v} approaches ${to}${side === 'left' ? ' from the left' : side === 'right' ? ' from the right' : ''}`,
    evaluated: (body, a, b) => `${body} evaluated from ${a} to ${b}`,
    emptySet: 'the empty set',
    set: (items) => `the set of ${items}`,
    rel: {
      '≈': 'is approximately',
      '<': 'less than',
      '>': 'greater than',
      '≤': 'less than or equal to',
      '≥': 'greater than or equal to',
      '≠': 'is not equal to',
    },
    box: 'box',
  },
  rm: {
    root: (n) =>
      ({
        2: 'la ragisch quadrata',
        3: 'la ragisch cubica',
        4: 'la quarta ragisch',
        5: 'la tschintgavla ragisch',
        6: 'la sisavla ragisch',
      })[n] ?? `la ragisch ${n}`,
    rootOf: 'da',
    logBase: (b) => `logaritmus a basa ${b} da`,
    of: 'da',
    primes: (f, n) =>
      n === 1 ? `${f} strich` : n === 2 ? `${f} dus strichs` : `${f} ${n} strichs`,
    inverse: (f) => `${f} inversa`,
    degrees: (n) => (n === '1' ? '1 grad' : `${n} grads`),
    definite: (a, b, f, v) => `integral da ${a} fin ${b} da ${f} d${v}`,
    indefinite: (f, v) => `integral da ${f} d${v}`,
    limit: (side, v, to, body) =>
      `valur limita${side === 'left' ? ' da sanestra' : side === 'right' ? ' da dretga' : ''} da ${body} per ${v} che tenda a ${to}`,
    evaluated: (body, a, b) => `${body} tranter ${a} e ${b}`,
    emptySet: 'quantitad vida',
    set: (items) => `quantitad cun ${items}`,
    rel: {
      '≈': 'circa egual',
      '<': 'pli pitschen che',
      '>': 'pli grond che',
      '≤': 'pli pitschen u egual',
      '≥': 'pli grond u egual',
      '≠': 'betg egual',
    },
    box: 'chaschetta',
  },
}

/** Greek letters used as variables (angles), read by their names: "Sinus von Alpha". */
const GREEK_WORDS: Readonly<Record<Locale, Readonly<Record<string, string>>>> = {
  'de-CH': { α: 'Alpha', β: 'Beta', γ: 'Gamma', δ: 'Delta', ε: 'Epsilon', φ: 'Phi' },
  'fr-CH': { α: 'alpha', β: 'bêta', γ: 'gamma', δ: 'delta', ε: 'epsilon', φ: 'phi' },
  'it-CH': { α: 'alfa', β: 'beta', γ: 'gamma', δ: 'delta', ε: 'epsilon', φ: 'fi' },
  en: { α: 'alpha', β: 'beta', γ: 'gamma', δ: 'delta', ε: 'epsilon', φ: 'phi' },
  rm: { α: 'alfa', β: 'beta', γ: 'gamma', δ: 'delta', ε: 'epsilon', φ: 'fi' },
}

/** A letter, a Greek letter by its name, an index after `_` read after it: "a 20", "Beta 1". */
function speakVariable(name: string, locale: Locale): string {
  const i = name.indexOf('_')
  const letter = i < 0 ? name : name.slice(0, i)
  const word = GREEK_WORDS[locale][letter] ?? letter
  return i < 0 ? word : `${word} ${name.slice(i + 1).replace(/^\{(.*)\}$/, '$1')}`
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
    sqrt: 'die Wurzel aus',
    abs: 'Betrag von',
    pi: 'Pi',
    e: 'e',
    inf: 'unendlich',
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
    sqrt: 'la racine carrée de',
    abs: 'valeur absolue de',
    pi: 'pi',
    e: 'e',
    inf: 'l’infini',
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
    sqrt: 'la radice quadrata di',
    abs: 'valore assoluto di',
    pi: 'pi greco',
    e: 'e',
    inf: 'infinito',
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
    sqrt: 'the square root of',
    abs: 'absolute value of',
    pi: 'pi',
    e: 'e',
    inf: 'infinity',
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
    sqrt: 'la ragisch quadrata da',
    abs: 'valur absoluta da',
    pi: 'pi',
    e: 'e',
    inf: 'infinit',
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
    case 'log':
      return PREC.pow
    case 'limit':
      return PREC.add
    case 'rel':
      return 0
    default:
      return PREC.atom
  }
}

/** −3 or −x: an exponent that is read without brackets ("10 hoch minus 3"). */
function isNegativeAtom(e: Expr): boolean {
  if (e.t === 'num') return e.v.n < 0
  return e.t === 'neg' && precedence(e.arg) === PREC.atom && e.arg.t !== 'div'
}

/** A number, letter or constant: no brackets after log ("Logarithmus zur Basis 2 von 8"). */
function isBareArgument(e: Expr): boolean {
  return (
    (e.t === 'num' && e.v.n >= 0 && isTerminating(e.v)) ||
    e.t === 'var' ||
    e.t === 'const' ||
    e.t === 'box'
  )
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
      return speakVariable(e.name, locale)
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
          return !e.dots && isImplicitFactor(e.args[i - 1]!, arg)
            ? ` ${text}`
            : ` ${w.times} ${text}`
        })
        .join('')
    case 'div': {
      const simple = simpleFraction(e)
      if (simple) return speakFraction(simple.n, simple.d, locale)
      const word = e.inline ? w.divided : w.over
      return `${node(e.num, w, locale, PREC.mul)} ${word} ${node(e.den, w, locale, PREC.mul + 1)}`
    }
    case 'pow': {
      // A negative number as exponent needs no brackets: "10 hoch minus 3".
      const exp = isNegativeAtom(e.exp)
        ? bare(e.exp, w, locale)
        : node(e.exp, w, locale, PREC.pow + 1)
      return w.power(node(e.base, w, locale, PREC.pow + 1), exp)
    }
    case 'const':
      return FN_WORDS[locale][e.name]
    case 'fn': {
      // A compound argument is bracketed in speech too: "Sinus von Klammer auf 2x Klammer zu".
      return `${FN_WORDS[locale][e.name]} ${node(e.arg, w, locale, PREC.atom)}`
    }
    case 'box':
      return NOTATION_WORDS[locale].box
    case 'root': {
      const n = NOTATION_WORDS[locale]
      return `${n.root(e.index)} ${n.rootOf} ${node(e.arg, w, locale, PREC.atom)}`
    }
    case 'log': {
      const arg = isBareArgument(e.arg)
        ? bare(e.arg, w, locale)
        : `${w.open} ${node(e.arg, w, locale, 0)} ${w.close}`
      if (isEulerBase(e.base)) return `${FN_WORDS[locale].ln} ${arg}`
      if (isTenBase(e.base)) return `${FN_WORDS[locale].log} ${arg}`
      return `${NOTATION_WORDS[locale].logBase(node(e.base, w, locale, PREC.atom))} ${arg}`
    }
    case 'apply': {
      const n = NOTATION_WORDS[locale]
      const fnName = e.name as FnName
      const known = fnName in FN_WORDS[locale]
      const args = e.args.map((arg) => node(arg, w, locale, 0)).join(', ')
      if (known && e.inverse) {
        const arc = `arc${fnName}` as FnName
        if (arc in FN_WORDS[locale]) return `${FN_WORDS[locale][arc]} ${args}`
      }
      if (known && !e.inverse && !e.primes) return `${FN_WORDS[locale][fnName]} ${args}`
      let name = e.name
      if (e.primes) name = n.primes(name, e.primes)
      if (e.inverse) name = n.inverse(name)
      return `${name} ${n.of} ${args}`
    }
    case 'deg':
      return NOTATION_WORDS[locale].degrees(node(e.arg, w, locale, PREC.atom))
    case 'integral': {
      const n = NOTATION_WORDS[locale]
      const body = node(e.body, w, locale, 0)
      return e.lo && e.hi
        ? n.definite(node(e.lo, w, locale, 0), node(e.hi, w, locale, 0), body, e.var)
        : n.indefinite(body, e.var)
    }
    case 'limit':
      return NOTATION_WORDS[locale].limit(
        e.side ?? 'both',
        e.var,
        node(e.to, w, locale, 0),
        node(e.body, w, locale, 0),
      )
    case 'eval':
      return NOTATION_WORDS[locale].evaluated(
        node(e.body, w, locale, 0),
        node(e.lo, w, locale, 0),
        node(e.hi, w, locale, 0),
      )
    case 'set': {
      const n = NOTATION_WORDS[locale]
      if (e.items.length === 0) return n.emptySet
      return n.set(
        listed(
          e.items.map((item) => node(item, w, locale, 1)),
          w.and,
        ),
      )
    }
    case 'rel':
      return e.args
        .map((arg, i) => {
          const text = node(arg, w, locale, 1)
          if (i === 0) return text
          const op = e.ops[i - 1]!
          return ` ${op === '=' ? w.equals : NOTATION_WORDS[locale].rel[op]} ${text}`
        })
        .join('')
  }
}

/** Spoken form of an expression or equation. */
export function speakMath(e: Expr | Equation, locale: Locale): string {
  const w = WORDS[locale]
  if (e.t === 'eq')
    return `${node(e.left, w, locale, 0)} ${w.equals} ${node(e.right, w, locale, 0)}`
  return node(e, w, locale, 0)
}
