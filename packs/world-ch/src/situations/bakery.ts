/**
 * The bakery, years 1–5: Mira doubles and halves recipes (num.doubles20,
 * num.halves20), fills trays (num.mul.facts) and weighs flour
 * (frac.of-quantity). Levels and b follow the math generators of these skills.
 */
import { E, rat } from '@openmathesis/core'
import {
  distinctBugs,
  localized,
  numberValue,
  type LevelDef,
  type Said,
  type Step,
} from '@openmathesis/pack-sdk'
import { defineSituation } from '@openmathesis/world'
import { messages } from '../text.ts'
import { n, unitInput, within } from './shared.ts'

const Q = ' ?'
const C = ' :'
const EX = ' !'

const reversedTeen = (x: number) => (x >= 12 && x <= 19 ? (x % 10) * 10 + 1 : undefined)

// Double the recipe (num.doubles20) ------------------------------------------------------

interface RangeLevel extends LevelDef {
  readonly min: number
  readonly max: number
}

export interface DoubleData {
  /** Eggs for one cake. */
  readonly n: number
}

export const bakeryDouble = defineSituation<DoubleData, RangeLevel>({
  id: 'village.sit.bakery-double',
  skill: 'num.doubles20',
  station: 'village.bakery.table',
  interaction: 'type',
  levels: [
    {
      b: -1,
      min: 1,
      max: 5,
      names: localized(
        'Verdoppeln bis 5 + 5',
        "Doubles jusqu'à 5 + 5",
        'Doppi fino a 5 + 5',
        'Doubles up to 5 + 5',
        'Dubels fin 5 + 5',
      ),
    },
    {
      b: -0.2,
      min: 6,
      max: 10,
      names: localized(
        '6 bis 10 verdoppeln',
        'Doubler de 6 à 10',
        'Raddoppiare da 6 a 10',
        'Doubling 6 to 10',
        'Dublar 6 fin 10',
      ),
    },
    {
      b: 0.8,
      min: 2,
      max: 10,
      names: localized('Gemischt', 'Mélangé', 'Misto', 'Mixed', 'Maschadà'),
    },
  ],
  generate: (level, rng) => ({ n: rng.int(level.min, level.max) }),
  check: (d, level) => within('n', d.n, level.min, level.max),
  fact: (d) => `${d.n}+${d.n}`,
  answer: (d) => ({ kind: 'number', value: rat(2 * d.n) }),
  bugs(d) {
    const x = 2 * d.n
    const rev = reversedTeen(x)
    return distinctBugs(numberValue(x), [
      { tag: 'num.doubles20.added-two', answer: numberValue(d.n + 2) },
      { tag: 'num.doubles20.off-by-one', answer: numberValue(x - 1) },
      rev === undefined
        ? undefined
        : { tag: 'num.count20.teen-digits-reversed', answer: numberValue(rev) },
    ])
  },
  render(d, t) {
    return { ...t.say('village.sit.bakery-double.prompt', { n: d.n }), input: { kind: 'number' } }
  },
  explain(d, t): Step[] {
    const x = 2 * d.n
    const steps: Step[] = []
    if (d.n > 5) {
      const k = d.n - 5
      steps.push(
        t.say('village.sit.bakery-double.step.five', {
          n: d.n,
          k,
          ten: E.eq(E.add(n(5), n(5)), n(10)),
          rest: E.eq(E.add(n(k), n(k)), n(2 * k)),
        }),
      )
    } else steps.push(t.say('village.sit.bakery-double.step.twice', { n: d.n }))
    steps.push(
      t.say('village.sit.bakery-double.step.done', { eq: E.eq(E.add(n(d.n), n(d.n)), n(x)), x }),
    )
    return steps
  },
  hints(d, t): Said[] {
    return [
      t.say('village.sit.bakery-double.hint.twice'),
      t.say('village.sit.common.calc', { expr: E.add(n(d.n), n(d.n)) }),
    ]
  },
  feedback(tag, d, t) {
    const x = 2 * d.n
    switch (tag) {
      case 'num.doubles20.added-two':
        return t.say('village.sit.bakery-double.feedback.added-two', { n: d.n })
      case 'num.doubles20.off-by-one':
        return t.say('village.sit.bakery-double.feedback.off', { expr: E.add(n(d.n), n(d.n)) })
      case 'num.count20.teen-digits-reversed':
        return t.say('village.sit.shelf-apples.feedback.reversed', { n: x, ones: x - 10 })
      default:
        return undefined
    }
  },
})

// Halve the recipe (num.halves20) --------------------------------------------------------

export interface HalfData {
  /** Cookies of the whole recipe, even. */
  readonly n: number
}

export const bakeryHalf = defineSituation<HalfData, RangeLevel>({
  id: 'village.sit.bakery-half',
  skill: 'num.halves20',
  station: 'village.bakery.table',
  interaction: 'type',
  levels: [
    {
      b: -1,
      min: 2,
      max: 10,
      names: localized(
        'Halbieren bis 10',
        "Partager en deux jusqu'à 10",
        'Dimezzare fino a 10',
        'Halving to 10',
        'Dimezzar fin 10',
      ),
    },
    {
      b: -0.2,
      min: 12,
      max: 20,
      names: localized(
        '12 bis 20 halbieren',
        'Partager en deux de 12 à 20',
        'Dimezzare da 12 a 20',
        'Halving 12 to 20',
        'Dimezzar 12 fin 20',
      ),
    },
    {
      b: 0.6,
      min: 4,
      max: 20,
      names: localized('Gemischt', 'Mélangé', 'Misto', 'Mixed', 'Maschadà'),
    },
  ],
  generate: (level, rng) => ({ n: 2 * rng.int(level.min / 2, level.max / 2) }),
  check: (d, level) => [
    ...within('n', d.n, level.min, level.max),
    ...(d.n % 2 === 0 ? [] : ['n must be even']),
  ],
  fact: (d) => `${d.n}:2`,
  answer: (d) => ({ kind: 'number', value: rat(d.n / 2) }),
  bugs(d) {
    const h = d.n / 2
    const u = d.n - 10
    return distinctBugs(numberValue(h), [
      d.n >= 12 && d.n < 20
        ? { tag: 'num.halves20.ten-not-halved', answer: numberValue(10 + u / 2) }
        : undefined,
      { tag: 'num.halves20.doubled', answer: numberValue(2 * d.n) },
      h >= 2 ? { tag: 'num.halves20.neighbour-double', answer: numberValue(h - 1) } : undefined,
      { tag: 'num.halves20.neighbour-double', answer: numberValue(h + 1) },
    ])
  },
  render(d, t) {
    return { ...t.say('village.sit.bakery-half.prompt', { n: d.n }), input: { kind: 'number' } }
  },
  explain(d, t): Step[] {
    const h = d.n / 2
    const done = t.say('village.sit.bakery-half.step.done', { h })
    if (d.n <= 10 || d.n === 20) {
      return [
        t.say('village.sit.bakery-half.step.split', {
          n: d.n,
          eq: E.eq(E.add(n(h), n(h)), n(d.n)),
        }),
        done,
      ]
    }
    const u = d.n - 10
    return [
      t.say('village.sit.bakery-half.step.ten', { eq: E.eq(n(d.n), E.add(n(10), n(u))) }),
      t.say('village.sit.bakery-half.step.halves', { u, hu: u / 2 }),
      t.say('village.sit.bakery-half.step.join', { eq: E.eq(E.add(n(5), n(u / 2)), n(h)) }),
      done,
    ]
  },
  hints(d, t): Said[] {
    return [
      t.say('village.sit.bakery-half.hint.split'),
      t.say('village.sit.bakery-half.hint.self', { n: d.n }),
    ]
  },
  feedback(tag, _d, t) {
    switch (tag) {
      case 'num.halves20.doubled':
        return t.say('village.sit.bakery-half.feedback.doubled')
      case 'num.halves20.neighbour-double':
        return t.say('village.sit.bakery-half.feedback.neighbour')
      case 'num.halves20.ten-not-halved':
        return t.say('village.sit.bakery-half.feedback.ten')
      default:
        return undefined
    }
  },
})

// Trays in the oven (num.mul.facts) ------------------------------------------------------

interface TrayLevel extends LevelDef {
  readonly pairs: readonly (readonly [number, number])[]
  readonly missing: boolean
}

export interface TrayData {
  /** Rows on the tray. */
  readonly r: number
  /** Cookies in a row. */
  readonly c: number
  /** The total is given and the cookies in a row are asked. */
  readonly missing: boolean
}

const ALL_PAIRS: readonly (readonly [number, number])[] = [
  [3, 4],
  [3, 6],
  [4, 6],
  [3, 9],
  [4, 9],
  [3, 7],
  [3, 8],
  [4, 7],
  [4, 8],
  [6, 7],
  [6, 8],
  [6, 9],
  [7, 8],
  [7, 9],
  [8, 9],
]

/** Rows split into a core fact and the rest: 7 = 5 + 2, 4 = 2 + 2, 3 = 2 + 1. */
const coreRows = (r: number) => (r >= 6 ? 5 : 2)

export const ovenTrays = defineSituation<TrayData, TrayLevel>({
  id: 'village.sit.oven-trays',
  skill: 'num.mul.facts',
  station: 'village.bakery.oven',
  interaction: 'type',
  levels: [
    {
      b: -1,
      pairs: ALL_PAIRS.slice(0, 5),
      missing: false,
      names: localized(
        'Mit 3, 4 und 9: ein Schritt von einer Kernaufgabe',
        "Avec 3, 4 et 9 : à un pas d'un calcul clé",
        'Con 3, 4 e 9: a un passo da un calcolo chiave',
        'With 3, 4 and 9: one step from a core fact',
        "Cun 3, 4 e 9: in pass d'in quint da basa",
      ),
    },
    {
      b: -0.4,
      pairs: ALL_PAIRS.slice(5, 9),
      missing: false,
      names: localized(
        'Mal 3 und mal 4 mit 7 und 8',
        'Fois 3 et fois 4 avec 7 et 8',
        'Per 3 e per 4 con 7 e 8',
        'Times 3 and times 4 with 7 and 8',
        'Giadas 3 e giadas 4 cun 7 ed 8',
      ),
    },
    {
      b: 0.3,
      pairs: ALL_PAIRS.slice(9),
      missing: false,
      names: localized(
        'Die schwierigsten: 6, 7, 8 und 9',
        'Les plus difficiles : 6, 7, 8 et 9',
        'I più difficili: 6, 7, 8 e 9',
        'The hardest: 6, 7, 8 and 9',
        'Ils pli grevs: 6, 7, 8 e 9',
      ),
    },
    {
      b: 0.8,
      pairs: ALL_PAIRS,
      missing: true,
      names: localized(
        'Alle gemischt, auch mit fehlender Zahl',
        'Tout mélangé, aussi avec un nombre manquant',
        'Tutto misto, anche con un numero mancante',
        'All mixed, also with a missing number',
        'Tut maschadà, era cun in dumber che manca',
      ),
    },
  ],
  generate(level, rng): TrayData {
    const [x, y] = rng.pick(level.pairs)
    const swap = rng.chance(0.5)
    return { r: swap ? y : x, c: swap ? x : y, missing: level.missing && rng.chance(0.5) }
  },
  check(d, level) {
    const out: string[] = []
    if (!level.pairs.some(([x, y]) => (x === d.r && y === d.c) || (x === d.c && y === d.r)))
      out.push('fact not in the level')
    if (d.missing && !level.missing) out.push('missing number not in the level')
    return out
  },
  fact: (d) => `${Math.min(d.r, d.c)}x${Math.max(d.r, d.c)}`,
  answer: (d) => ({ kind: 'number', value: rat(d.missing ? d.c : d.r * d.c) }),
  bugs(d) {
    const p = d.r * d.c
    if (d.missing) {
      return distinctBugs(numberValue(d.c), [
        { tag: 'num.mul.facts.neighbour-product', answer: numberValue(d.c - 1) },
        { tag: 'num.mul.facts.neighbour-product', answer: numberValue(d.c + 1) },
        { tag: 'num.mul.facts.subtracted', answer: numberValue(p - d.r) },
      ])
    }
    return distinctBugs(numberValue(p), [
      { tag: 'num.mul.facts.added', answer: numberValue(d.r + d.c) },
      { tag: 'num.mul.facts.neighbour-product', answer: numberValue((d.r - 1) * d.c) },
      { tag: 'num.mul.facts.neighbour-product', answer: numberValue((d.r + 1) * d.c) },
    ])
  },
  render(d, t) {
    const said = d.missing
      ? t.say('village.sit.oven-trays.prompt.missing', { p: d.r * d.c, r: d.r })
      : t.say('village.sit.oven-trays.prompt', { r: d.r, c: d.c })
    return { ...said, input: { kind: 'number' } }
  },
  explain(d, t): Step[] {
    const p = d.r * d.c
    if (d.missing) {
      return [
        t.say('village.sit.oven-trays.step.think', { r: d.r, p }),
        t.say('village.sit.oven-trays.step.row', { eq: E.eq(E.mul(n(d.r), n(d.c)), n(p)), c: d.c }),
      ]
    }
    const k = coreRows(d.r)
    const rest = d.r - k
    return [
      t.say('village.sit.oven-trays.step.rows', { k, eq: E.eq(E.mul(n(k), n(d.c)), n(k * d.c)) }),
      t.say('village.sit.oven-trays.step.rows', {
        k: rest,
        eq: E.eq(E.mul(n(rest), n(d.c)), n(rest * d.c)),
      }),
      t.say('village.sit.oven-trays.step.total', {
        eq: E.eq(E.add(n(k * d.c), n(rest * d.c)), n(p)),
        p,
      }),
    ]
  },
  hints(d, t): Said[] {
    const p = d.r * d.c
    if (d.missing) {
      return [
        t.say('village.sit.oven-trays.hint.which', { r: d.r, p }),
        t.say('village.sit.oven-trays.hint.steps', { r: d.r, p }),
      ]
    }
    const k = coreRows(d.r)
    return [
      t.say('village.sit.oven-trays.hint.split', { k, rest: d.r - k }),
      t.say('village.sit.common.calc', {
        expr: E.add(E.mul(n(k), n(d.c)), E.mul(n(d.r - k), n(d.c))),
      }),
    ]
  },
  feedback(tag, d, t) {
    const p = d.r * d.c
    switch (tag) {
      case 'num.mul.facts.added':
        return t.say('village.sit.oven-trays.feedback.added', { r: d.r, c: d.c })
      case 'num.mul.facts.neighbour-product':
        return d.missing
          ? t.say('village.sit.oven-trays.feedback.check', { r: d.r, p })
          : t.say('village.sit.oven-trays.feedback.rows')
      case 'num.mul.facts.subtracted':
        return t.say('village.sit.oven-trays.feedback.share', { r: d.r, p })
      default:
        return undefined
    }
  },
})

// Weigh flour (frac.of-quantity) -----------------------------------------------------------

type FlourMode = 'part' | 'kg' | 'left'

interface FlourLevel extends LevelDef {
  readonly mode: FlourMode
  readonly fractions: readonly (readonly [number, number])[]
}

export interface FlourData {
  readonly mode: FlourMode
  readonly a: number
  readonly b: number
  /** Grams of the whole (1000 for 'kg'). */
  readonly w: number
}

const AMOUNTS: readonly (readonly [number, number])[] = [
  [2, 3],
  [3, 4],
  [2, 5],
  [3, 5],
  [4, 5],
  [3, 10],
  [7, 10],
  [3, 8],
  [5, 8],
]

const flourPart = (d: FlourData) => (d.w * d.a) / d.b
const flourAnswer = (d: FlourData) => (d.mode === 'left' ? d.w - flourPart(d) : flourPart(d))
const frac = (d: FlourData) => E.frac(n(d.a), n(d.b))

export const bakeryFlour = defineSituation<FlourData, FlourLevel>({
  id: 'village.sit.bakery-flour',
  skill: 'frac.of-quantity',
  station: 'village.bakery.table',
  interaction: 'weigh',
  thing: 'g',
  levels: [
    {
      b: -1,
      mode: 'part',
      fractions: [
        [1, 2],
        [1, 4],
        [1, 5],
        [1, 10],
      ],
      names: localized(
        'Stammbruch einer Menge',
        "Fraction unitaire d'une quantité",
        'Frazione unitaria di una quantità',
        'Unit fraction of an amount',
        "Fracziun unitara d'ina quantitad",
      ),
    },
    {
      b: -0.4,
      mode: 'part',
      fractions: AMOUNTS,
      names: localized(
        'Bruchteil einer Menge',
        "Fraction d'une quantité",
        'Frazione di una quantità',
        'Fraction of an amount',
        "Fracziun d'ina quantitad",
      ),
    },
    {
      b: 0.3,
      mode: 'kg',
      fractions: [
        [1, 2],
        [1, 4],
        [3, 4],
        [1, 5],
        [2, 5],
        [3, 5],
        [1, 10],
        [3, 10],
        [7, 10],
        [1, 8],
        [3, 8],
      ],
      names: localized(
        'Mit Einheiten: 3/4 kg in g',
        'Avec des unités : 3/4 kg en g',
        'Con unità: 3/4 kg in g',
        'With units: 3/4 kg in g',
        'Cun unitads: 3/4 kg en g',
      ),
    },
    {
      b: 0.9,
      mode: 'left',
      fractions: AMOUNTS,
      names: localized(
        'Was bleibt übrig?',
        'Que reste-t-il ?',
        'Che cosa resta?',
        'What is left?',
        'Tge resta?',
      ),
    },
  ],
  generate(level, rng): FlourData {
    const [a, b] = rng.pick(level.fractions)
    if (level.mode === 'kg') return { mode: 'kg', a, b, w: 1000 }
    const w = 10 * b * rng.int(Math.ceil(10 / b), Math.floor(120 / b))
    return { mode: level.mode, a, b, w }
  },
  check(d, level) {
    const out: string[] = []
    if (d.mode !== level.mode) out.push('mode not in the level')
    if (!level.fractions.some(([a, b]) => a === d.a && b === d.b))
      out.push('fraction not in the level')
    if (d.w % d.b !== 0) out.push('the whole must split into equal parts')
    if (d.mode === 'kg' ? d.w !== 1000 : d.w < 100 || d.w > 1200) out.push('whole out of range')
    return out
  },
  answer: (d) => ({ kind: 'number', value: rat(flourAnswer(d)) }),
  bugs(d) {
    const s = d.w / d.b
    const x = flourAnswer(d)
    return distinctBugs(numberValue(x), [
      d.a >= 2 ? { tag: 'frac.of-quantity.divide-only', answer: numberValue(s) } : undefined,
      d.a >= 2 && d.w % d.a === 0
        ? { tag: 'frac.of-quantity.roles-swapped', answer: numberValue((d.w / d.a) * d.b) }
        : undefined,
      d.mode === 'kg' && (100 * d.a) % d.b === 0
        ? { tag: 'frac.of-quantity.kg-as-100', answer: numberValue((100 * d.a) / d.b) }
        : undefined,
      d.mode === 'left'
        ? { tag: 'frac.of-quantity.part-not-rest', answer: numberValue(flourPart(d)) }
        : undefined,
    ])
  },
  render(d, t) {
    const said =
      d.mode === 'kg'
        ? t.say('village.sit.bakery-flour.prompt.kg', { f: frac(d) })
        : t.say(`village.sit.bakery-flour.prompt.${d.mode}`, { f: frac(d), w: d.w })
    return { ...said, input: unitInput(t, 'village.sit.common.g') }
  },
  explain(d, t): Step[] {
    const s = d.w / d.b
    const part = flourPart(d)
    const steps: Step[] = []
    if (d.mode === 'kg') steps.push(t.say('village.sit.bakery-flour.step.kg', { g: 1000 }))
    steps.push(
      t.say('village.sit.bakery-flour.step.split', {
        w: d.w,
        b: d.b,
        eq: E.eq(E.divide(n(d.w), n(d.b)), n(s)),
      }),
    )
    if (d.a > 1) {
      steps.push(
        t.say('village.sit.bakery-flour.step.parts', {
          a: d.a,
          eq: E.eq(E.mul(n(d.a), n(s)), n(part)),
        }),
      )
    }
    if (d.mode === 'left') {
      steps.push(
        t.say('village.sit.bakery-flour.step.left', {
          eq: E.eq(E.sub(n(d.w), n(part)), n(d.w - part)),
          x: d.w - part,
        }),
      )
    } else if (d.mode === 'kg')
      steps.push(t.say('village.sit.bakery-flour.step.kg-done', { f: frac(d), x: part }))
    else steps.push(t.say('village.sit.bakery-flour.step.done', { x: part }))
    return steps
  },
  hints(d, t): Said[] {
    const first = t.say('village.sit.bakery-flour.hint.divide', { b: d.b })
    const calc =
      d.a === 1
        ? t.say('village.sit.common.calc', { expr: E.divide(n(d.w), n(d.b)) })
        : t.say('village.sit.bakery-flour.hint.parts', { expr: E.divide(n(d.w), n(d.b)), a: d.a })
    return d.mode === 'left'
      ? [first, calc, t.say('village.sit.bakery-flour.hint.left')]
      : [first, calc]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'frac.of-quantity.divide-only':
        return t.say('village.sit.bakery-flour.feedback.divide-only', { a: d.a })
      case 'frac.of-quantity.roles-swapped':
        return t.say('village.sit.bakery-flour.feedback.swapped', { a: d.a, b: d.b })
      case 'frac.of-quantity.kg-as-100':
        return t.say('village.sit.bakery-flour.feedback.kg', { g: 1000, wrong: 100 })
      case 'frac.of-quantity.part-not-rest':
        return t.say('village.sit.bakery-flour.feedback.rest')
      default:
        return undefined
    }
  },
})

export const BAKERY_SITUATIONS = [bakeryDouble, bakeryHalf, ovenTrays, bakeryFlour]

export const BAKERY_MESSAGES = messages({
  'village.sit.bakery-double.prompt': [
    'Für einen Kuchen braucht Mira {n, plural, one {# Ei} other {# Eier}}. Sie backt zwei Kuchen. Wie viele Eier braucht sie?',
    `Pour un gâteau, Mira a besoin de {n, plural, one {# œuf} other {# œufs}}. Elle fait deux gâteaux. Combien d'œufs lui faut-il${Q}`,
    'Per una torta Mira ha bisogno di {n, plural, one {# uovo} other {# uova}}. Fa due torte. Quante uova le servono?',
    'Mira needs {n, plural, one {# egg} other {# eggs}} for one cake. She bakes two cakes. How many eggs does she need?',
    'Per ina turta dovra Mira {n, plural, one {# ov} other {# ovs}}. Ella fa duas turtas. Quants ovs dovra ella?',
  ],
  'village.sit.bakery-double.step.twice': [
    'Zwei Kuchen: zweimal {n}.',
    `Deux gâteaux${C} deux fois {n}.`,
    'Due torte: due volte {n}.',
    'Two cakes: {n} twice.',
    'Duas turtas: duas giadas {n}.',
  ],
  'village.sit.bakery-double.step.five': [
    '{n} ist 5 und {k}. Also {ten} und {rest}.',
    `{n}, c'est 5 et {k}. Donc {ten} et {rest}.`,
    '{n} è 5 e {k}. Quindi {ten} e {rest}.',
    '{n} is 5 and {k}. So {ten} and {rest}.',
    '{n} è 5 e {k}. Pia {ten} e {rest}.',
  ],
  'village.sit.bakery-double.step.done': [
    '{eq}. Mira braucht {x} Eier.',
    `{eq}. Mira a besoin de {x} œufs.`,
    '{eq}. A Mira servono {x} uova.',
    '{eq}. Mira needs {x} eggs.',
    '{eq}. Mira dovra {x} ovs.',
  ],
  'village.sit.bakery-double.hint.twice': [
    'Zwei Kuchen brauchen doppelt so viele Eier.',
    "Deux gâteaux, c'est deux fois plus d'œufs.",
    'Due torte vogliono il doppio delle uova.',
    'Two cakes need twice as many eggs.',
    'Duas turtas dovran il dubel ovs.',
  ],
  'village.sit.bakery-double.feedback.added-two': [
    'Doppelt heisst: {n} und noch einmal {n}.',
    `Le double, c'est {n} et encore {n}.`,
    'Il doppio è {n} e ancora {n}.',
    'Double means {n} and {n} again.',
    'Il dubel è {n} ed anc ina giada {n}.',
  ],
  'village.sit.bakery-double.feedback.off': [
    'Fast! Rechne {expr} noch einmal.',
    `Presque${EX} Calcule encore {expr}.`,
    'Quasi! Calcola di nuovo {expr}.',
    'Nearly! Work out {expr} again.',
    'Prest! Quinta anc ina giada {expr}.',
  ],

  'village.sit.bakery-half.prompt': [
    'Das Rezept ist für {n} Guetzli. Mira macht nur die Hälfte. Wie viele Guetzli gibt es?',
    `La recette est pour {n} biscuits. Mira n'en fait que la moitié. Combien de biscuits y aura-t-il${Q}`,
    'La ricetta è per {n} biscotti. Mira ne fa solo la metà. Quanti biscotti ci saranno?',
    'The recipe makes {n} cookies. Mira makes only half. How many cookies will there be?',
    'La recepta è per {n} biscuits. Mira fa mo la mesadad. Quants biscuits dat quai?',
  ],
  'village.sit.bakery-half.step.split': [
    'Teil {n} in zwei gleiche Teile: {eq}.',
    `Partage {n} en deux parts égales${C} {eq}.`,
    'Dividi {n} in due parti uguali: {eq}.',
    'Split {n} into two equal parts: {eq}.',
    'Parta {n} en duas parts egualas: {eq}.',
  ],
  'village.sit.bakery-half.step.ten': [
    'Zerlege die Zahl: {eq}.',
    `Décompose le nombre${C} {eq}.`,
    'Scomponi il numero: {eq}.',
    'Split the number: {eq}.',
    'Decumpona il dumber: {eq}.',
  ],
  'village.sit.bakery-half.step.halves': [
    'Die Hälfte von 10 ist 5. Die Hälfte von {u} ist {hu}.',
    `La moitié de 10 est 5. La moitié de {u} est {hu}.`,
    'La metà di 10 è 5. La metà di {u} è {hu}.',
    'Half of 10 is 5. Half of {u} is {hu}.',
    'La mesadad da 10 è 5. La mesadad da {u} è {hu}.',
  ],
  'village.sit.bakery-half.step.join': [
    'Zusammen: {eq}.',
    `Ensemble${C} {eq}.`,
    'Insieme: {eq}.',
    'Together: {eq}.',
    'Ensemen: {eq}.',
  ],
  'village.sit.bakery-half.step.done': [
    'Es gibt {h} Guetzli.',
    'Il y aura {h} biscuits.',
    'Ci saranno {h} biscotti.',
    'There will be {h} cookies.',
    'I dat {h} biscuits.',
  ],
  'village.sit.bakery-half.hint.split': [
    'Teil die Zahl in zwei gleiche Teile.',
    'Partage le nombre en deux parts égales.',
    'Dividi il numero in due parti uguali.',
    'Split the number into two equal parts.',
    'Parta il dumber en duas parts egualas.',
  ],
  'village.sit.bakery-half.hint.self': [
    'Welche Zahl plus sich selbst gibt {n}?',
    `Quel nombre plus lui-même donne {n}${Q}`,
    'Quale numero più sé stesso dà {n}?',
    'Which number plus itself makes {n}?',
    'Tge dumber plus sasez dat {n}?',
  ],
  'village.sit.bakery-half.feedback.doubled': [
    'Das ist das Doppelte. Die Hälfte ist weniger.',
    "Ça, c'est le double. La moitié, c'est moins.",
    'Questo è il doppio. La metà è meno.',
    'That is double. Half is less.',
    'Quai è il dubel. La mesadad è pli pauc.',
  ],
  'village.sit.bakery-half.feedback.neighbour': [
    'Fast! Beide Teile müssen gleich gross sein.',
    `Presque${EX} Les deux parts doivent être égales.`,
    'Quasi! Le due parti devono essere uguali.',
    'Nearly! Both parts must be the same size.',
    'Prest! Omaduas parts ston esser equalas.',
  ],
  'village.sit.bakery-half.feedback.ten': [
    'Halbiere auch den Zehner: Die Hälfte von 10 ist 5.',
    `Partage aussi la dizaine${C} la moitié de 10 est 5.`,
    'Dimezza anche la decina: la metà di 10 è 5.',
    'Halve the ten too: half of 10 is 5.',
    'Parta era la dieschina: la mesadad da 10 è 5.',
  ],

  'village.sit.oven-trays.prompt': [
    'Mira legt {r} Reihen mit je {c} Guetzli aufs Blech. Wie viele Guetzli sind es?',
    `Mira pose {r} rangées de {c} biscuits sur la plaque. Combien de biscuits y a-t-il${Q}`,
    'Mira mette sulla teglia {r} file da {c} biscotti. Quanti biscotti sono?',
    'Mira puts {r} rows of {c} cookies on the tray. How many cookies are there?',
    'Mira metta {r} lingias da {c} biscuits sin la platta. Quants biscuits èn quai?',
  ],
  'village.sit.oven-trays.prompt.missing': [
    'Auf dem Blech liegen {p} Guetzli in {r} gleichen Reihen. Wie viele sind in einer Reihe?',
    `Sur la plaque, il y a {p} biscuits en {r} rangées égales. Combien y en a-t-il dans une rangée${Q}`,
    'Sulla teglia ci sono {p} biscotti in {r} file uguali. Quanti ce ne sono in una fila?',
    'There are {p} cookies on the tray in {r} equal rows. How many are in one row?',
    'Sin la platta èn {p} biscuits en {r} lingias egualas. Quants èn en ina lingia?',
  ],
  'village.sit.oven-trays.step.rows': [
    '{k, plural, one {# Reihe} other {# Reihen}}: {eq}.',
    `{k, plural, one {# rangée} other {# rangées}}${C} {eq}.`,
    '{k, plural, one {# fila} other {# file}}: {eq}.',
    '{k, plural, one {# row} other {# rows}}: {eq}.',
    '{k, plural, one {# lingia} other {# lingias}}: {eq}.',
  ],
  'village.sit.oven-trays.step.total': [
    'Zusammen: {eq}. Auf dem Blech liegen {p} Guetzli.',
    `Ensemble${C} {eq}. Il y a {p} biscuits sur la plaque.`,
    'Insieme: {eq}. Sulla teglia ci sono {p} biscotti.',
    'Together: {eq}. There are {p} cookies on the tray.',
    'Ensemen: {eq}. Sin la platta èn {p} biscuits.',
  ],
  'village.sit.oven-trays.step.think': [
    'Welche Zahl mal {r} gibt {p}? Denk an die Reihe von {r}.',
    `Quel nombre fois {r} donne {p}${Q} Pense à la table de {r}.`,
    'Quale numero per {r} dà {p}? Pensa alla tabellina del {r}.',
    'What number times {r} makes {p}? Think of the {r} times table.',
    'Tge dumber giadas {r} dat {p}? Patratga a la tabella da {r}.',
  ],
  'village.sit.oven-trays.step.row': [
    '{eq}. In einer Reihe liegen {c} Guetzli.',
    '{eq}. Il y a {c} biscuits dans une rangée.',
    '{eq}. In una fila ci sono {c} biscotti.',
    '{eq}. There are {c} cookies in one row.',
    '{eq}. En ina lingia èn {c} biscuits.',
  ],
  'village.sit.oven-trays.hint.split': [
    'Teile die Reihen auf: {k} und {rest}.',
    `Partage les rangées${C} {k} et {rest}.`,
    'Dividi le file: {k} e {rest}.',
    'Split the rows: {k} and {rest}.',
    'Parta las lingias: {k} e {rest}.',
  ],
  'village.sit.oven-trays.hint.which': [
    'Welche Zahl mal {r} gibt {p}?',
    `Quel nombre fois {r} donne {p}${Q}`,
    'Quale numero per {r} dà {p}?',
    'What number times {r} makes {p}?',
    'Tge dumber giadas {r} dat {p}?',
  ],
  'village.sit.oven-trays.hint.steps': [
    'Zähl in Schritten von {r} bis {p}.',
    `Compte de {r} en {r} jusqu'à {p}.`,
    'Conta di {r} in {r} fino a {p}.',
    'Count in steps of {r} up to {p}.',
    'Dumbra en pass da {r} fin {p}.',
  ],
  'village.sit.oven-trays.feedback.added': [
    'Du hast zusammengezählt. Es sind {r} Reihen mit je {c} Guetzli.',
    'Tu as additionné. Il y a {r} rangées de {c} biscuits.',
    'Hai addizionato. Sono {r} file da {c} biscotti.',
    'You added. There are {r} rows of {c} cookies.',
    'Ti has fatg plus. I èn {r} lingias da {c} biscuits.',
  ],
  'village.sit.oven-trays.feedback.rows': [
    'Fast! Zähl die Reihen noch einmal.',
    `Presque${EX} Recompte les rangées.`,
    'Quasi! Conta di nuovo le file.',
    'Nearly! Count the rows again.',
    'Prest! Dumbra anc ina giada las lingias.',
  ],
  'village.sit.oven-trays.feedback.check': [
    'Fast! {r} mal deine Zahl muss {p} geben.',
    `Presque${EX} {r} fois ton nombre doit donner {p}.`,
    'Quasi! {r} per il tuo numero deve dare {p}.',
    'Nearly! {r} times your number must make {p}.',
    'Prest! {r} giadas tes dumber sto dar {p}.',
  ],
  'village.sit.oven-trays.feedback.share': [
    'Verteile die {p} Guetzli auf {r} Reihen.',
    'Répartis les {p} biscuits sur {r} rangées.',
    'Distribuisci i {p} biscotti su {r} file.',
    'Share the {p} cookies among {r} rows.',
    'Distribuescha ils {p} biscuits sin {r} lingias.',
  ],

  'village.sit.bakery-flour.prompt.part': [
    'Mira braucht {f} von {w} g Mehl. Wie viel Mehl wiegt sie ab?',
    `Mira a besoin de {f} de {w} g de farine. Combien de farine pèse-t-elle${Q}`,
    'A Mira serve {f} di {w} g di farina. Quanta farina pesa?',
    'Mira needs {f} of {w} g of flour. How much flour does she weigh out?',
    'Mira dovra {f} da {w} g farina. Quanta farina paisa ella?',
  ],
  'village.sit.bakery-flour.prompt.kg': [
    'Mira braucht {f} kg Mehl. Wie viele Gramm sind das?',
    `Mira a besoin de {f} kg de farine. Combien de grammes est-ce${Q}`,
    'A Mira serve {f} kg di farina. Quanti grammi sono?',
    'Mira needs {f} kg of flour. How many grams is that?',
    'Mira dovra {f} kg farina. Quants grams èn quai?',
  ],
  'village.sit.bakery-flour.prompt.left': [
    'Mira hat {w} g Mehl. Sie braucht {f} davon für Brot. Wie viel Mehl bleibt übrig?',
    `Mira a {w} g de farine. Elle en utilise {f} pour du pain. Combien de farine reste-t-il${Q}`,
    'Mira ha {w} g di farina. Ne usa {f} per il pane. Quanta farina resta?',
    'Mira has {w} g of flour. She uses {f} of it for bread. How much flour is left?',
    'Mira ha {w} g farina. Ella dovra {f} da quai per paun. Quanta farina resta?',
  ],
  'village.sit.bakery-flour.step.kg': [
    '1 kg sind {g} g.',
    `1 kg, c'est {g} g.`,
    '1 kg sono {g} g.',
    '1 kg is {g} g.',
    '1 kg èn {g} g.',
  ],
  'village.sit.bakery-flour.step.split': [
    'Teil {w} g in {b} gleiche Teile: {eq}.',
    `Partage {w} g en {b} parts égales${C} {eq}.`,
    'Dividi {w} g in {b} parti uguali: {eq}.',
    'Split {w} g into {b} equal parts: {eq}.',
    'Parta {w} g en {b} parts egualas: {eq}.',
  ],
  'village.sit.bakery-flour.step.parts': [
    '{a} Teile: {eq}.',
    `{a} parts${C} {eq}.`,
    '{a} parti: {eq}.',
    '{a} parts: {eq}.',
    '{a} parts: {eq}.',
  ],
  'village.sit.bakery-flour.step.done': [
    'Mira wiegt {x} g Mehl ab.',
    'Mira pèse {x} g de farine.',
    'Mira pesa {x} g di farina.',
    'Mira weighs out {x} g of flour.',
    'Mira paisa {x} g farina.',
  ],
  'village.sit.bakery-flour.step.kg-done': [
    '{f} kg sind {x} g.',
    `{f} kg, c'est {x} g.`,
    '{f} kg sono {x} g.',
    '{f} kg is {x} g.',
    '{f} kg èn {x} g.',
  ],
  'village.sit.bakery-flour.step.left': [
    '{eq}. Es bleiben {x} g Mehl übrig.',
    '{eq}. Il reste {x} g de farine.',
    '{eq}. Restano {x} g di farina.',
    '{eq}. {x} g of flour is left.',
    '{eq}. I restan {x} g farina.',
  ],
  'village.sit.bakery-flour.hint.divide': [
    'Teil zuerst durch {b}.',
    `Divise d'abord par {b}.`,
    'Prima dividi per {b}.',
    'Divide by {b} first.',
    "Parta l'emprim tras {b}.",
  ],
  'village.sit.bakery-flour.hint.parts': [
    'Ein Teil: {expr}. Dann nimm {a} Teile.',
    `Une part${C} {expr}. Puis prends {a} parts.`,
    'Una parte: {expr}. Poi prendi {a} parti.',
    'One part: {expr}. Then take {a} parts.',
    'Ina part: {expr}. Lura prenda {a} parts.',
  ],
  'village.sit.bakery-flour.hint.left': [
    'Was übrig bleibt, ist das ganze Mehl minus der Teil.',
    "Ce qui reste, c'est toute la farine moins la part.",
    'Quello che resta è tutta la farina meno la parte.',
    'What is left is all the flour minus the part.',
    'Quai che resta è tut la farina main la part.',
  ],
  'village.sit.bakery-flour.feedback.divide-only': [
    'Das ist erst ein Teil. Mira braucht {a} Teile.',
    "Ce n'est qu'une part. Mira a besoin de {a} parts.",
    'È solo una parte. A Mira servono {a} parti.',
    'That is only one part. Mira needs {a} parts.',
    'Quai è pir ina part. Mira dovra {a} parts.',
  ],
  'village.sit.bakery-flour.feedback.swapped': [
    'Teil durch {b}, nicht durch {a}.',
    'Divise par {b}, pas par {a}.',
    'Dividi per {b}, non per {a}.',
    'Divide by {b}, not by {a}.',
    'Parta tras {b}, betg tras {a}.',
  ],
  'village.sit.bakery-flour.feedback.kg': [
    '1 kg sind {g} g, nicht {wrong} g.',
    "1 kg, c'est {g} g, pas {wrong} g.",
    '1 kg sono {g} g, non {wrong} g.',
    '1 kg is {g} g, not {wrong} g.',
    '1 kg èn {g} g, betg {wrong} g.',
  ],
  'village.sit.bakery-flour.feedback.rest': [
    'So viel braucht Mira. Gefragt ist, was übrig bleibt.',
    "Ça, c'est ce que Mira utilise. On demande ce qui reste.",
    'Questo è quello che usa Mira. Si chiede quanto resta.',
    'That is what Mira uses. The question is what is left.',
    'Quai dovra Mira. I vegn dumandà quai che resta.',
  ],
})
