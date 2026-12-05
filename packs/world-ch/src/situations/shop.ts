/**
 * The village shop, years 1–2: Ruedi at the shelf (counting apples into the
 * basket) and at the till (whole francs to 20). Levels and their b follow the
 * math generators of the same skills (num-numbers-20, num-add-sub-20).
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
import { money, moneyInput, n, within } from './shared.ts'

const Q = ' ?'
const C = ' :'

// Shelf: count apples into the basket (num.count20) ---------------------------------------

interface ShelfLevel extends LevelDef {
  readonly stage: 'glance' | 'teens' | 'neighbour'
}

export interface ShelfData {
  readonly mode: 'count' | 'more' | 'less'
  readonly n: number
}

const shelfAnswer = (d: ShelfData) =>
  d.mode === 'more' ? d.n + 1 : d.mode === 'less' ? d.n - 1 : d.n

/** 14 → 41; undefined where reversing makes no other number. */
const reversedTeen = (x: number) => (x >= 12 && x <= 19 ? (x % 10) * 10 + 1 : undefined)

export const shelfApples = defineSituation<ShelfData, ShelfLevel>({
  id: 'village.sit.shelf-apples',
  skill: 'num.count20',
  station: 'village.shop.shelf',
  interaction: 'pick',
  thing: 'village.item.apple',
  levels: [
    {
      b: -1.2,
      stage: 'glance',
      names: localized('Bis 10', "Jusqu'à 10", 'Fino a 10', 'Up to 10', 'Fin 10'),
    },
    {
      b: -0.4,
      stage: 'teens',
      names: localized('Bis 20', "Jusqu'à 20", 'Fino a 20', 'Up to 20', 'Fin 20'),
    },
    {
      b: 0.4,
      stage: 'neighbour',
      names: localized(
        'Einer mehr, einer weniger',
        'Un de plus, un de moins',
        'Uno in più, uno in meno',
        'One more, one fewer',
        'In dapli, in pli pauc',
      ),
    },
  ],
  generate(level, rng): ShelfData {
    if (level.stage === 'glance') return { mode: 'count', n: rng.int(3, 10) }
    if (level.stage === 'teens') return { mode: 'count', n: rng.int(11, 20) }
    return { mode: rng.pick(['more', 'less'] as const), n: rng.int(5, 19) }
  },
  check(d, level) {
    if (level.stage === 'glance')
      return [...within('n', d.n, 3, 10), ...(d.mode === 'count' ? [] : ['mode'])]
    if (level.stage === 'teens')
      return [...within('n', d.n, 11, 20), ...(d.mode === 'count' ? [] : ['mode'])]
    return [...within('n', d.n, 5, 19), ...(d.mode === 'count' ? ['mode'] : [])]
  },
  answer: (d) => ({ kind: 'number', value: rat(shelfAnswer(d)) }),
  bugs(d) {
    const x = shelfAnswer(d)
    if (d.mode === 'count') {
      const rev = reversedTeen(x)
      return distinctBugs(numberValue(x), [
        { tag: 'num.count20.counter-missed', answer: numberValue(x - 1) },
        { tag: 'num.count20.counter-counted-twice', answer: numberValue(x + 1) },
        rev === undefined
          ? undefined
          : { tag: 'num.count20.teen-digits-reversed', answer: numberValue(rev) },
      ])
    }
    return distinctBugs(numberValue(x), [
      {
        tag: 'num.count20.wrong-direction',
        answer: numberValue(d.mode === 'more' ? d.n - 1 : d.n + 1),
      },
      { tag: 'num.count20.number-given', answer: numberValue(d.n) },
    ])
  },
  render(d, t) {
    const key = `village.sit.shelf-apples.prompt.${d.mode}`
    return { ...t.say(key, { n: d.n }), input: { kind: 'number' } }
  },
  explain(d, t): Step[] {
    const x = shelfAnswer(d)
    const done = t.say('village.sit.shelf-apples.step.done', { n: x })
    if (d.mode === 'count') {
      if (x > 10) {
        return [
          t.say('village.sit.shelf-apples.step.teens', {
            ones: x - 10,
            eq: E.eq(E.add(n(10), n(x - 10)), n(x)),
          }),
          done,
        ]
      }
      return [t.say('village.sit.shelf-apples.step.count', { n: x }), done]
    }
    return [t.say(`village.sit.shelf-apples.step.${d.mode}`, { n: d.n, a: x }), done]
  },
  hints(d, t): Said[] {
    const x = shelfAnswer(d)
    if (d.mode === 'count') {
      return [
        t.say('village.sit.shelf-apples.hint.tap'),
        x > 10
          ? t.say('village.sit.shelf-apples.hint.ten')
          : t.say('village.sit.shelf-apples.hint.count', { n: x }),
      ]
    }
    return [t.say(`village.sit.shelf-apples.hint.${d.mode}`, { n: d.n })]
  },
  feedback(tag, d, t) {
    const x = shelfAnswer(d)
    switch (tag) {
      case 'num.count20.counter-missed':
        return t.say('village.sit.shelf-apples.feedback.missed')
      case 'num.count20.counter-counted-twice':
        return t.say('village.sit.shelf-apples.feedback.twice')
      case 'num.count20.teen-digits-reversed':
        return t.say('village.sit.shelf-apples.feedback.reversed', { n: x, ones: x - 10 })
      case 'num.count20.wrong-direction':
        return t.say(`village.sit.shelf-apples.feedback.direction-${d.mode}`)
      case 'num.count20.number-given':
        return t.say('village.sit.shelf-apples.feedback.given', { n: d.n, dir: d.mode })
      default:
        return undefined
    }
  },
})

// Till: two prices to 20 (num.add20.cross) ------------------------------------------------

interface Add20Level extends LevelDef {
  readonly firstMin: number
  readonly firstMax: number
  readonly largerFirst: boolean
  readonly missing: boolean
}

export interface Add20Data {
  /** Francs: the ball and the book. */
  readonly a: number
  readonly b: number
  /** The total is given and the price of the book is asked. */
  readonly missing: boolean
}

export const tillAdd20 = defineSituation<Add20Data, Add20Level>({
  id: 'village.sit.till-add20',
  skill: 'num.add20.cross',
  station: 'village.shop.till',
  interaction: 'pay',
  levels: [
    {
      b: -1,
      firstMin: 8,
      firstMax: 9,
      largerFirst: false,
      missing: false,
      names: localized(
        'Über 10 ab 9 oder 8',
        'Passer 10 depuis 9 ou 8',
        'Oltre il 10 da 9 o 8',
        'Crossing ten from 9 or 8',
        'Sur 10 da 9 u 8',
      ),
    },
    {
      b: -0.4,
      firstMin: 6,
      firstMax: 9,
      largerFirst: true,
      missing: false,
      names: localized(
        'Grössere Zahl zuerst',
        "Le plus grand nombre d'abord",
        'Prima il numero più grande',
        'Larger number first',
        "Il dumber pli grond l'emprim",
      ),
    },
    {
      b: 0.2,
      firstMin: 3,
      firstMax: 9,
      largerFirst: false,
      missing: false,
      names: localized(
        'Beliebige Reihenfolge',
        "Dans n'importe quel ordre",
        'In qualsiasi ordine',
        'Any order',
        'En tschert urden',
      ),
    },
    {
      b: 0.8,
      firstMin: 3,
      firstMax: 9,
      largerFirst: false,
      missing: true,
      names: localized(
        'Ein Preis fehlt',
        'Un prix manque',
        'Manca un prezzo',
        'A price is missing',
        'In pretsch manca',
      ),
    },
  ],
  generate(level, rng): Add20Data {
    const a = rng.int(level.firstMin, level.firstMax)
    const b = rng.int(Math.max(2, 11 - a), level.largerFirst ? a : 9)
    return { a, b, missing: level.missing }
  },
  check(d, level) {
    const out = [...within('a', d.a, level.firstMin, level.firstMax), ...within('b', d.b, 2, 9)]
    if (d.a + d.b <= 10) out.push('the sum must cross ten')
    if (level.largerFirst && d.b > d.a) out.push('the larger number comes first')
    if (d.missing !== level.missing) out.push('missing form not in the level')
    return out
  },
  fact: (d) => `${Math.min(d.a, d.b)}+${Math.max(d.a, d.b)}`,
  answer: (d) => ({ kind: 'number', value: rat(d.missing ? d.b : d.a + d.b) }),
  bugs(d) {
    const s = d.a + d.b
    if (d.missing) {
      return distinctBugs(numberValue(d.b), [
        { tag: 'num.add20.cross.adds-given-numbers', answer: numberValue(s + d.a) },
        { tag: 'num.add20.cross.count-on-includes-start', answer: numberValue(d.b + 1) },
      ])
    }
    return distinctBugs(numberValue(s), [
      { tag: 'num.add20.cross.count-on-includes-start', answer: numberValue(s - 1) },
      { tag: 'num.add20.cross.ten-dropped', answer: numberValue(s - 10) },
    ])
  },
  render(d, t) {
    const s = d.a + d.b
    const said = d.missing
      ? t.say('village.sit.till-add20.prompt.missing', {
          ps: money(t, s * 100),
          pa: money(t, d.a * 100),
        })
      : t.say('village.sit.till-add20.prompt', { pa: money(t, d.a * 100), pb: money(t, d.b * 100) })
    return { ...said, input: moneyInput(t) }
  },
  explain(d, t): Step[] {
    const s = d.a + d.b
    const fill = 10 - d.a
    const rest = d.b - fill
    if (d.missing) {
      return [
        t.say('village.sit.common.span', { from: d.a, to: 10, d: fill }),
        t.say('village.sit.common.span', { from: 10, to: s, d: rest }),
        t.say('village.sit.till-add20.step.book', {
          eq: E.eq(E.add(n(fill), n(rest)), n(d.b)),
          price: money(t, d.b * 100),
        }),
      ]
    }
    return [
      t.say('village.sit.till-add20.step.fill', { eq: E.eq(E.add(n(d.a), n(fill)), n(10)) }),
      t.say('village.sit.common.add-rest', { rest, eq: E.eq(E.add(n(10), n(rest)), n(s)) }),
      t.say('village.sit.common.total', {
        eq: E.eq(E.add(n(d.a), n(d.b)), n(s)),
        price: money(t, s * 100),
      }),
    ]
  },
  hints(d, t): Said[] {
    if (d.missing) {
      return [
        t.say('village.sit.common.count-up', { from: d.a, to: d.a + d.b }),
        t.say('village.sit.common.to-ten'),
      ]
    }
    return [
      t.say('village.sit.till-add20.hint.fill'),
      t.say('village.sit.till-add20.hint.split', {
        eq: E.eq(E.add(n(d.a), n(10 - d.a)), n(10)),
        b: d.b,
      }),
    ]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.add20.cross.count-on-includes-start':
        return t.say('village.sit.till-add20.feedback.start', { a: d.a })
      case 'num.add20.cross.ten-dropped':
        return t.say('village.sit.till-add20.feedback.ten')
      case 'num.add20.cross.adds-given-numbers':
        return t.say('village.sit.till-add20.feedback.both', { ps: money(t, (d.a + d.b) * 100) })
      default:
        return undefined
    }
  },
})

// Till: what is left in the purse (num.sub20.cross) ---------------------------------------

interface Sub20Level extends LevelDef {
  readonly stage: 'eleven' | 'any' | 'close' | 'missing'
}

export interface Sub20Data {
  /** Francs in the purse before. */
  readonly m: number
  /** The price. */
  readonly s: number
  /** What is left is given and the price is asked. */
  readonly missing: boolean
}

/** Counting up (close numbers, missing price) or taking away to ten first. */
const countsUp = (d: Sub20Data) => d.missing || d.m - d.s <= 5

export const tillSub20 = defineSituation<Sub20Data, Sub20Level>({
  id: 'village.sit.till-sub20',
  skill: 'num.sub20.cross',
  station: 'village.shop.till',
  interaction: 'pay',
  levels: [
    {
      b: -1,
      stage: 'eleven',
      names: localized(
        'Von 11 und 12',
        'Depuis 11 et 12',
        'Da 11 e 12',
        'From 11 and 12',
        'Da 11 e 12',
      ),
    },
    {
      b: -0.3,
      stage: 'any',
      names: localized(
        'Alle Aufgaben',
        'Tous les calculs',
        'Tutti i calcoli',
        'All facts',
        'Tut ils quints',
      ),
    },
    {
      b: 0.4,
      stage: 'close',
      names: localized(
        'Nahe Zahlen: ergänzen',
        'Nombres proches : compléter',
        'Numeri vicini: completare',
        'Close numbers: count up',
        'Dumbers vischins: cumplettar',
      ),
    },
    {
      b: 1,
      stage: 'missing',
      names: localized(
        'Der Preis fehlt',
        'Le prix manque',
        'Manca il prezzo',
        'The price is missing',
        'Il pretsch manca',
      ),
    },
  ],
  generate(level, rng): Sub20Data {
    if (level.stage === 'eleven') {
      const m = rng.pick([11, 12])
      return { m, s: rng.int(m - 9, 9), missing: false }
    }
    if (level.stage === 'close') {
      const m = rng.int(11, 14)
      return { m, s: rng.int(m - 5, Math.min(9, m - 2)), missing: false }
    }
    const m = rng.int(11, 18)
    return { m, s: rng.int(Math.max(2, m - 9), 9), missing: level.stage === 'missing' }
  },
  check(d, level) {
    const out = [...within('s', d.s, 2, 9)]
    if (d.s <= d.m - 10) out.push('the subtraction must cross ten')
    if (level.stage === 'eleven') out.push(...within('m', d.m, 11, 12))
    else if (level.stage === 'close') {
      out.push(...within('m', d.m, 11, 14))
      if (d.m - d.s < 2 || d.m - d.s > 5) out.push('the numbers must be close')
    } else out.push(...within('m', d.m, 11, 18))
    if (d.missing !== (level.stage === 'missing')) out.push('missing form not in the level')
    return out
  },
  fact: (d) => `${d.m}-${d.s}`,
  answer: (d) => ({ kind: 'number', value: rat(d.missing ? d.s : d.m - d.s) }),
  bugs(d) {
    const x = d.m - d.s
    if (d.missing) {
      return distinctBugs(numberValue(d.s), [
        { tag: 'num.sub20.cross.added', answer: numberValue(d.m + x) },
        { tag: 'num.sub20.cross.off-by-one', answer: numberValue(d.s + 1) },
      ])
    }
    return distinctBugs(numberValue(x), [
      { tag: 'num.sub20.cross.smaller-from-larger', answer: numberValue(10 + d.s - (d.m - 10)) },
      { tag: 'num.sub20.cross.added', answer: numberValue(d.m + d.s) },
      { tag: 'num.sub20.cross.off-by-one', answer: numberValue(x + 1) },
    ])
  },
  render(d, t) {
    const said = d.missing
      ? t.say('village.sit.till-sub20.prompt.missing', {
          pm: money(t, d.m * 100),
          px: money(t, (d.m - d.s) * 100),
        })
      : t.say('village.sit.till-sub20.prompt', { pm: money(t, d.m * 100), ps: money(t, d.s * 100) })
    return { ...said, input: moneyInput(t) }
  },
  explain(d, t): Step[] {
    const x = d.m - d.s
    const ones = d.m - 10
    const eq = E.eq(E.sub(n(d.m), n(d.s)), n(x))
    if (d.missing) {
      return [
        t.say('village.sit.common.span', { from: x, to: 10, d: 10 - x }),
        t.say('village.sit.common.span', { from: 10, to: d.m, d: ones }),
        t.say('village.sit.common.join', { eq: E.eq(E.add(n(10 - x), n(ones)), n(d.s)) }),
        t.say('village.sit.till-sub20.step.paid', {
          eq: E.eq(E.sub(n(d.m), n(x)), n(d.s)),
          price: money(t, d.s * 100),
        }),
      ]
    }
    const left = t.say('village.sit.till-sub20.step.left', { eq, price: money(t, x * 100) })
    if (countsUp(d)) {
      return [
        t.say('village.sit.common.span', { from: d.s, to: 10, d: 10 - d.s }),
        t.say('village.sit.common.span', { from: 10, to: d.m, d: ones }),
        t.say('village.sit.common.join', { eq: E.eq(E.add(n(10 - d.s), n(ones)), n(x)) }),
        left,
      ]
    }
    return [
      t.say('village.sit.till-sub20.step.back', { eq: E.eq(E.sub(n(d.m), n(ones)), n(10)) }),
      t.say('village.sit.common.take-rest', {
        rest: d.s - ones,
        eq: E.eq(E.sub(n(10), n(d.s - ones)), n(x)),
      }),
      left,
    ]
  },
  hints(d, t): Said[] {
    const x = d.m - d.s
    if (d.missing) {
      return [
        t.say('village.sit.common.count-up', { from: x, to: d.m }),
        t.say('village.sit.common.to-ten'),
      ]
    }
    if (countsUp(d)) {
      return [
        t.say('village.sit.common.count-up', { from: d.s, to: d.m }),
        t.say('village.sit.common.to-ten'),
      ]
    }
    return [
      t.say('village.sit.till-sub20.hint.back'),
      t.say('village.sit.till-sub20.hint.back2', { eq: E.eq(E.sub(n(d.m), n(d.m - 10)), n(10)) }),
    ]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.sub20.cross.smaller-from-larger':
        return t.say('village.sit.till-sub20.feedback.smaller', {
          expr: E.sub(n(d.s), n(d.m - 10)),
        })
      case 'num.sub20.cross.added':
        return t.say('village.sit.till-sub20.feedback.added')
      case 'num.sub20.cross.off-by-one':
        return t.say('village.sit.till-sub20.feedback.off')
      default:
        return undefined
    }
  },
})

export const SHOP_SITUATIONS = [shelfApples, tillAdd20, tillSub20]

export const SHOP_MESSAGES = messages({
  // Shelf
  'village.sit.shelf-apples.prompt.count': [
    'Ruedi braucht {n} Äpfel. Leg sie in den Korb.',
    'Ruedi a besoin de {n} pommes. Mets-les dans le panier.',
    'Ruedi ha bisogno di {n} mele. Mettile nel cestino.',
    'Ruedi needs {n} apples. Put them in the basket.',
    'Ruedi dovra {n} mails. Metta els en la chanastra.',
  ],
  'village.sit.shelf-apples.prompt.more': [
    'Ruedi braucht einen Apfel mehr als {n}. Leg so viele in den Korb.',
    "Ruedi a besoin d'une pomme de plus que {n}. Mets-en autant dans le panier.",
    'Ruedi ha bisogno di una mela in più di {n}. Mettine tante nel cestino.',
    'Ruedi needs one apple more than {n}. Put that many in the basket.',
    'Ruedi dovra in mail dapli che {n}. Metta uschè blers en la chanastra.',
  ],
  'village.sit.shelf-apples.prompt.less': [
    'Ruedi braucht einen Apfel weniger als {n}. Leg so viele in den Korb.',
    "Ruedi a besoin d'une pomme de moins que {n}. Mets-en autant dans le panier.",
    'Ruedi ha bisogno di una mela in meno di {n}. Mettine tante nel cestino.',
    'Ruedi needs one apple fewer than {n}. Put that many in the basket.',
    'Ruedi dovra in mail pli pauc che {n}. Metta uschè blers en la chanastra.',
  ],
  'village.sit.shelf-apples.step.count': [
    'Zähl die Äpfel: 1, 2, 3 … bis {n}.',
    `Compte les pommes${C} 1, 2, 3 … jusqu'à {n}.`,
    'Conta le mele: 1, 2, 3 … fino a {n}.',
    'Count the apples: 1, 2, 3 … up to {n}.',
    'Dumbra ils mails: 1, 2, 3 … fin {n}.',
  ],
  'village.sit.shelf-apples.step.teens': [
    'Leg zuerst 10 Äpfel, dann noch {ones}: {eq}.',
    `Mets d'abord 10 pommes, puis encore {ones}${C} {eq}.`,
    'Metti prima 10 mele, poi ancora {ones}: {eq}.',
    'Put in 10 apples first, then {ones} more: {eq}.',
    "Metta l'emprim 10 mails, lura anc {ones}: {eq}.",
  ],
  'village.sit.shelf-apples.step.more': [
    'Einer mehr als {n} ist die Zahl nach {n}: {a}.',
    `Un de plus que {n}, c'est le nombre après {n}${C} {a}.`,
    'Uno in più di {n} è il numero dopo {n}: {a}.',
    'One more than {n} is the number after {n}: {a}.',
    'In dapli che {n} è il dumber suenter {n}: {a}.',
  ],
  'village.sit.shelf-apples.step.less': [
    'Einer weniger als {n} ist die Zahl vor {n}: {a}.',
    `Un de moins que {n}, c'est le nombre avant {n}${C} {a}.`,
    'Uno in meno di {n} è il numero prima di {n}: {a}.',
    'One fewer than {n} is the number before {n}: {a}.',
    'In pli pauc che {n} è il dumber avant {n}: {a}.',
  ],
  'village.sit.shelf-apples.step.done': [
    'Im Korb sind {n} Äpfel.',
    'Il y a {n} pommes dans le panier.',
    'Nel cestino ci sono {n} mele.',
    'There are {n} apples in the basket.',
    'En la chanastra èn {n} mails.',
  ],
  'village.sit.shelf-apples.hint.tap': [
    'Tipp jeden Apfel nur einmal an.',
    'Touche chaque pomme une seule fois.',
    'Tocca ogni mela una volta sola.',
    'Tap each apple only once.',
    'Tutga mintga mail mo ina giada.',
  ],
  'village.sit.shelf-apples.hint.ten': [
    'Leg zuerst 10 Äpfel. Dann den Rest.',
    "Mets d'abord 10 pommes. Puis le reste.",
    'Metti prima 10 mele. Poi il resto.',
    'Put 10 apples in first. Then the rest.',
    "Metta l'emprim 10 mails. Lura il rest.",
  ],
  'village.sit.shelf-apples.hint.count': [
    'Zähl laut bis {n}.',
    "Compte à voix haute jusqu'à {n}.",
    'Conta ad alta voce fino a {n}.',
    'Count out loud up to {n}.',
    'Dumbra ad auta vusch fin {n}.',
  ],
  'village.sit.shelf-apples.hint.more': [
    'Zähl bis {n}. Dann noch einen weiter.',
    "Compte jusqu'à {n}. Puis encore un.",
    'Conta fino a {n}. Poi ancora uno.',
    'Count to {n}. Then one more.',
    'Dumbra fin {n}. Lura anc in.',
  ],
  'village.sit.shelf-apples.hint.less': [
    'Zähl bis {n}. Dann einen zurück.',
    "Compte jusqu'à {n}. Puis recule d'un.",
    'Conta fino a {n}. Poi torna indietro di uno.',
    'Count to {n}. Then go back one.',
    'Dumbra fin {n}. Lura turna enavos per in.',
  ],
  'village.sit.shelf-apples.feedback.missed': [
    'Ein Apfel fehlt noch. Zähl noch einmal.',
    'Il manque une pomme. Compte encore une fois.',
    'Manca ancora una mela. Conta di nuovo.',
    'One apple is missing. Count again.',
    'I manca anc in mail. Dumbra anc ina giada.',
  ],
  'village.sit.shelf-apples.feedback.twice': [
    'Ein Apfel ist zu viel. Zähl langsam.',
    'Il y a une pomme de trop. Compte lentement.',
    "C'è una mela di troppo. Conta piano.",
    'That is one apple too many. Count slowly.',
    'In mail è memia. Dumbra plaun.',
  ],
  'village.sit.shelf-apples.feedback.reversed': [
    '{n} hat 1 Zehner und {ones} Einer.',
    "{n}, c'est 1 dizaine et {ones} unités.",
    '{n} ha 1 decina e {ones} unità.',
    '{n} is 1 ten and {ones} ones.',
    '{n} ha 1 dieschina e {ones} unitads.',
  ],
  'village.sit.shelf-apples.feedback.direction-more': [
    'Einer mehr: zähl weiter, nicht zurück.',
    `Un de plus${C} compte en avant, pas en arrière.`,
    'Uno in più: conta avanti, non indietro.',
    'One more: count on, not back.',
    'In dapli: dumbra vinavant, betg enavos.',
  ],
  'village.sit.shelf-apples.feedback.direction-less': [
    'Einer weniger: zähl zurück, nicht weiter.',
    `Un de moins${C} recule, ne va pas en avant.`,
    'Uno in meno: torna indietro, non avanti.',
    'One fewer: count back, not on.',
    'In pli pauc: dumbra enavos, betg vinavant.',
  ],
  'village.sit.shelf-apples.feedback.given': [
    '{n} ist Ruedis Zahl. Er braucht einen {dir, select, more {mehr} other {weniger}}.',
    "{n}, c'est le nombre de Ruedi. Il en faut une {dir, select, more {de plus} other {de moins}}.",
    '{n} è il numero di Ruedi. Ne serve una {dir, select, more {in più} other {in meno}}.',
    "{n} is Ruedi's number. He needs one {dir, select, more {more} other {fewer}}.",
    '{n} è il dumber da Ruedi. El dovra in {dir, select, more {dapli} other {pli pauc}}.',
  ],

  // Till, to 20
  'village.sit.till-add20.prompt': [
    'Ein Ball kostet {pa}. Ein Buch kostet {pb}. Wie viel kostet beides?',
    `Un ballon coûte {pa}. Un livre coûte {pb}. Combien coûtent les deux${Q}`,
    'Una palla costa {pa}. Un libro costa {pb}. Quanto costano insieme?',
    'A ball costs {pa}. A book costs {pb}. How much are both together?',
    'Ina balla custa {pa}. In cudesch custa {pb}. Quant custan omadus?',
  ],
  'village.sit.till-add20.prompt.missing': [
    'Ball und Buch kosten zusammen {ps}. Der Ball kostet {pa}. Wie viel kostet das Buch?',
    `Le ballon et le livre coûtent {ps} ensemble. Le ballon coûte {pa}. Combien coûte le livre${Q}`,
    'Palla e libro costano insieme {ps}. La palla costa {pa}. Quanto costa il libro?',
    'The ball and the book cost {ps} together. The ball costs {pa}. How much is the book?',
    'La balla ed il cudesch custan ensemen {ps}. La balla custa {pa}. Quant custa il cudesch?',
  ],
  'village.sit.till-add20.step.fill': [
    'Mach zuerst die 10 voll: {eq}.',
    `Complète d'abord jusqu'à 10${C} {eq}.`,
    'Prima arriva a 10: {eq}.',
    'First make 10: {eq}.',
    "Va l'emprim fin 10: {eq}.",
  ],
  'village.sit.till-add20.step.book': [
    '{eq}. Das Buch kostet {price}.',
    '{eq}. Le livre coûte {price}.',
    '{eq}. Il libro costa {price}.',
    '{eq}. The book costs {price}.',
    '{eq}. Il cudesch custa {price}.',
  ],
  'village.sit.till-add20.hint.fill': [
    'Mach zuerst die 10 voll.',
    "Complète d'abord jusqu'à 10.",
    'Prima arriva a 10.',
    'First make 10.',
    "Va l'emprim fin 10.",
  ],
  'village.sit.till-add20.hint.split': [
    '{eq}. Wie viel bleibt von {b}?',
    `{eq}. Combien reste-t-il de {b}${Q}`,
    '{eq}. Quanto resta di {b}?',
    '{eq}. How much is left of {b}?',
    '{eq}. Quant resta da {b}?',
  ],
  'village.sit.till-add20.feedback.start': [
    'Fang nach {a} an zu zählen.',
    'Commence à compter après {a}.',
    'Inizia a contare dopo {a}.',
    'Start counting after {a}.',
    'Cumenza a dumbrar suenter {a}.',
  ],
  'village.sit.till-add20.feedback.ten': [
    'Vergiss den Zehner nicht.',
    "N'oublie pas la dizaine.",
    'Non dimenticare la decina.',
    "Don't forget the ten.",
    "N'emblida betg la dieschina.",
  ],
  'village.sit.till-add20.feedback.both': [
    'Das ist zu viel. Zusammen kostet es nur {ps}.',
    "C'est trop. Ensemble, cela coûte seulement {ps}.",
    'È troppo. Insieme costa solo {ps}.',
    'That is too much. Together it costs only {ps}.',
    'Quai è memia. Ensemen custa quai mo {ps}.',
  ],

  // Till, purse
  'village.sit.till-sub20.prompt': [
    'Du hast {pm} im Portemonnaie. Ein Ball kostet {ps}. Wie viel bleibt dir?',
    `Tu as {pm} dans ton porte-monnaie. Un ballon coûte {ps}. Combien te reste-t-il${Q}`,
    'Hai {pm} nel borsellino. Una palla costa {ps}. Quanto ti rimane?',
    'You have {pm} in your purse. A ball costs {ps}. How much do you have left?',
    'Ti has {pm} en tia buorsa. Ina balla custa {ps}. Quant ta resta?',
  ],
  'village.sit.till-sub20.prompt.missing': [
    'Du hattest {pm}. Nach dem Einkauf hast du noch {px}. Wie viel hast du bezahlt?',
    `Tu avais {pm}. Après tes achats, il te reste {px}. Combien as-tu payé${Q}`,
    'Avevi {pm}. Dopo la spesa ti restano {px}. Quanto hai pagato?',
    'You had {pm}. After shopping you have {px} left. How much did you pay?',
    'Ti avevas {pm}. Suenter la cumpra has ti anc {px}. Quant has ti pajà?',
  ],
  'village.sit.till-sub20.step.back': [
    'Geh zuerst zurück bis 10: {eq}.',
    `Recule d'abord jusqu'à 10${C} {eq}.`,
    'Prima torna indietro fino a 10: {eq}.',
    'First go back to 10: {eq}.',
    "Turna l'emprim enavos fin 10: {eq}.",
  ],
  'village.sit.till-sub20.step.left': [
    '{eq}. Dir bleiben {price}.',
    '{eq}. Il te reste {price}.',
    '{eq}. Ti restano {price}.',
    '{eq}. You have {price} left.',
    '{eq}. Ta restan {price}.',
  ],
  'village.sit.till-sub20.step.paid': [
    '{eq}. Du hast {price} bezahlt.',
    '{eq}. Tu as payé {price}.',
    '{eq}. Hai pagato {price}.',
    '{eq}. You paid {price}.',
    '{eq}. Ti has pajà {price}.',
  ],
  'village.sit.till-sub20.hint.back': [
    'Geh zuerst zurück bis 10.',
    "Recule d'abord jusqu'à 10.",
    'Prima torna indietro fino a 10.',
    'Go back to 10 first.',
    "Turna l'emprim enavos fin 10.",
  ],
  'village.sit.till-sub20.hint.back2': [
    '{eq}. Wie viel musst du noch wegnehmen?',
    `{eq}. Combien dois-tu encore enlever${Q}`,
    '{eq}. Quanto devi ancora togliere?',
    '{eq}. How much more do you take away?',
    '{eq}. Quant stos ti anc prender davent?',
  ],
  'village.sit.till-sub20.feedback.smaller': [
    'Du hast {expr} gerechnet. Geh über die 10 zurück.',
    'Tu as calculé {expr}. Recule en passant par 10.',
    'Hai calcolato {expr}. Torna indietro passando per 10.',
    'You worked out {expr}. Go back past 10.',
    'Ti has quintà {expr}. Turna enavos sur il 10.',
  ],
  'village.sit.till-sub20.feedback.added': [
    'Du hast zusammengezählt. Es bleibt weniger als vorher.',
    "Tu as additionné. Il reste moins qu'avant.",
    'Hai addizionato. Rimane meno di prima.',
    'You added. There is less left than before.',
    'Ti has fatg plus. I resta pli pauc che avant.',
  ],
  'village.sit.till-sub20.feedback.off': [
    'Fast! Zähl die Schritte noch einmal.',
    'Presque ! Recompte les pas.',
    'Quasi! Conta di nuovo i passi.',
    'Nearly! Count the steps again.',
    'Prest! Dumbra anc ina giada ils pass.',
  ],
})
