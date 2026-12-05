/**
 * The farm, years 2–4: Anna's eggs into boxes (num.div.facts), carrots in
 * bunches (num.mul.core) and bunches with carrots left over
 * (num.div1.remainder). Levels and b follow the math generators of these skills.
 */
import { E, rat, type AnswerSpec } from '@openmathesis/core'
import {
  distinctBugs,
  localized,
  numberValue,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
} from '@openmathesis/pack-sdk'
import { defineSituation } from '@openmathesis/world'
import { messages } from '../text.ts'
import { n, within } from './shared.ts'

const Q = ' ?'
const C = ' :'
const EX = ' !'

// Eggs into boxes (num.div.facts) ----------------------------------------------------------

interface BoxLevel extends LevelDef {
  readonly divisors: readonly number[]
  /** Inverse squares (36 : 6) of these divisors are part of the level too. */
  readonly squares: readonly number[]
  /** Sharing among baskets as well as filling boxes. */
  readonly share: boolean
}

export interface BoxData {
  /** Eggs. */
  readonly a: number
  /** Eggs per box, or baskets to share among. */
  readonly d: number
  readonly form: 'boxes' | 'share'
}

const quotient = (x: BoxData) => x.a / x.d

export const coopBoxes = defineSituation<BoxData, BoxLevel>({
  id: 'village.sit.coop-boxes',
  skill: 'num.div.facts',
  station: 'village.farm.coop',
  interaction: 'type',
  levels: [
    {
      b: -1,
      divisors: [2, 5, 10],
      squares: [],
      share: false,
      names: localized(
        'Durch 2, 5 und 10',
        'Divisé par 2, 5 et 10',
        'Diviso 2, 5 e 10',
        'Divided by 2, 5 and 10',
        'Dividì tras 2, 5 e 10',
      ),
    },
    {
      b: -0.4,
      divisors: [3, 4, 9],
      squares: [3, 4, 6, 7, 8, 9],
      share: false,
      names: localized(
        'Durch 3, 4 und 9, Quadratzahlen',
        'Divisé par 3, 4 et 9, nombres carrés',
        'Diviso 3, 4 e 9, numeri quadrati',
        'Divided by 3, 4 and 9, square numbers',
        'Dividì tras 3, 4 e 9, dumbers quadrats',
      ),
    },
    {
      b: 0.3,
      divisors: [6, 7, 8],
      squares: [],
      share: false,
      names: localized(
        'Durch 6, 7 und 8',
        'Divisé par 6, 7 et 8',
        'Diviso 6, 7 e 8',
        'Divided by 6, 7 and 8',
        'Dividì tras 6, 7 ed 8',
      ),
    },
    {
      b: 0.8,
      divisors: [2, 3, 4, 5, 6, 7, 8, 9, 10],
      squares: [2, 3, 4, 5, 6, 7, 8, 9, 10],
      share: true,
      names: localized(
        'Alle gemischt, auch verteilen',
        'Tout mélangé, aussi partager',
        'Tutto misto, anche distribuire',
        'All mixed, also sharing',
        'Tut maschadà, era distribuir',
      ),
    },
  ],
  generate(level, rng): BoxData {
    const form: BoxData['form'] = level.share && rng.chance(0.5) ? 'share' : 'boxes'
    if (level.squares.length > 0 && !level.share && rng.chance(0.25)) {
      const k = rng.pick(level.squares)
      return { a: k * k, d: k, form }
    }
    const d = rng.pick(level.divisors)
    let q = rng.int(2, 10)
    if (q === d && !level.share) q = q === 10 ? 9 : q + 1
    return { a: q * d, d, form }
  },
  check(x, level) {
    const q = quotient(x)
    const out: string[] = []
    if (!Number.isInteger(q) || q < 2 || q > 10) out.push('quotient must be 2–10')
    const square = q === x.d && level.squares.includes(x.d)
    if (!square && (!level.divisors.includes(x.d) || (q === x.d && !level.share)))
      out.push('divisor not in the level')
    if (x.form === 'share' && !level.share) out.push('sharing not in the level')
    return out
  },
  fact: (x) => `${Math.min(quotient(x), x.d)}x${Math.max(quotient(x), x.d)}`,
  answer: (x) => ({ kind: 'number', value: rat(quotient(x)) }),
  bugs(x) {
    const q = quotient(x)
    return distinctBugs(numberValue(q), [
      { tag: 'num.div.facts.off-by-one', answer: numberValue(q - 1) },
      { tag: 'num.div.facts.off-by-one', answer: numberValue(q + 1) },
      { tag: 'num.div.facts.subtracted', answer: numberValue(x.a - x.d) },
    ])
  },
  render(x, t) {
    return {
      ...t.say(`village.sit.coop-boxes.prompt.${x.form}`, { a: x.a, d: x.d }),
      input: { kind: 'number' },
    }
  },
  explain(x, t): Step[] {
    const q = quotient(x)
    return [
      t.say('village.sit.coop-boxes.step.think', { d: x.d, eq: E.eq(E.mul(n(q), n(x.d)), n(x.a)) }),
      t.say(`village.sit.coop-boxes.step.${x.form}`, {
        eq: E.eq(E.divide(n(x.a), n(x.d)), n(q)),
        q,
      }),
    ]
  },
  hints(x, t): Said[] {
    return [
      t.say(`village.sit.coop-boxes.hint.${x.form}`, { a: x.a, d: x.d }),
      t.say('village.sit.coop-boxes.hint.times', { a: x.a, d: x.d }),
    ]
  },
  feedback(tag, x, t) {
    switch (tag) {
      case 'num.div.facts.off-by-one':
        return t.say('village.sit.coop-boxes.feedback.off', { d: x.d })
      case 'num.div.facts.subtracted':
        return t.say('village.sit.coop-boxes.feedback.subtracted', { d: x.d })
      default:
        return undefined
    }
  },
})

// Carrots in bunches (num.mul.core) -------------------------------------------------------

type BunchKind = 'two-ten' | 'five' | 'square'

interface BunchLevel extends LevelDef {
  readonly kinds: readonly BunchKind[]
}

export interface BunchData {
  /** Bunches. */
  readonly r: number
  /** Carrots in a bunch. */
  readonly c: number
}

/** The kinds of core fact a bunch belongs to (2 · 2 is a square and a fact with 2). */
const bunchKinds = (d: BunchData): BunchKind[] => [
  ...(d.c === 2 || d.c === 10 ? (['two-ten'] as const) : []),
  ...(d.c === 5 ? (['five'] as const) : []),
  ...(d.r === d.c ? (['square'] as const) : []),
]

export const fieldBunches = defineSituation<BunchData, BunchLevel>({
  id: 'village.sit.field-bunches',
  skill: 'num.mul.core',
  station: 'village.farm.field',
  interaction: 'pick',
  thing: 'village.item.carrot',
  levels: [
    {
      b: -1,
      kinds: ['two-ten'],
      names: localized(
        'Mal 2 und mal 10',
        'Fois 2 et fois 10',
        'Per 2 e per 10',
        'Times 2 and times 10',
        'Giadas 2 e giadas 10',
      ),
    },
    {
      b: -0.4,
      kinds: ['five'],
      names: localized('Mal 5', 'Fois 5', 'Per 5', 'Times 5', 'Giadas 5'),
    },
    {
      b: 0.2,
      kinds: ['square'],
      names: localized(
        'Quadratzahlen',
        'Nombres carrés',
        'Numeri quadrati',
        'Square numbers',
        'Dumbers quadrats',
      ),
    },
    {
      b: 0.8,
      kinds: ['two-ten', 'five', 'square'],
      names: localized(
        'Alle Kernaufgaben gemischt',
        'Tous les calculs clés mélangés',
        'Tutti i calcoli chiave misti',
        'All core facts mixed',
        'Tut ils quints da basa maschadads',
      ),
    },
  ],
  generate(level, rng): BunchData {
    const kind = rng.pick(level.kinds)
    if (kind === 'square') {
      const k = rng.int(3, 9)
      return { r: k, c: k }
    }
    return { r: rng.int(2, 10), c: kind === 'five' ? 5 : rng.pick([2, 10]) }
  },
  check(d, level) {
    return [
      ...within('r', d.r, 2, 10),
      ...(bunchKinds(d).some((k) => level.kinds.includes(k)) ? [] : ['fact not in the level']),
    ]
  },
  fact: (d) => `${Math.min(d.r, d.c)}x${Math.max(d.r, d.c)}`,
  answer: (d) => ({ kind: 'number', value: rat(d.r * d.c) }),
  bugs(d) {
    const p = d.r * d.c
    return distinctBugs(numberValue(p), [
      { tag: 'num.mul.core.count-off-by-one', answer: numberValue((d.r - 1) * d.c) },
      { tag: 'num.mul.core.count-off-by-one', answer: numberValue((d.r + 1) * d.c) },
      { tag: 'num.mul.core.added', answer: numberValue(d.r + d.c) },
    ])
  },
  render(d, t) {
    return {
      ...t.say('village.sit.field-bunches.prompt', { r: d.r, c: d.c }),
      input: { kind: 'number' },
    }
  },
  explain(d, t): Step[] {
    const p = d.r * d.c
    const seq = Array.from({ length: d.r }, (_, i) => t.num((i + 1) * d.c)).join(', ')
    return [
      t.say('village.sit.field-bunches.step.steps', { c: d.c, seq }),
      t.say('village.sit.field-bunches.step.done', { eq: E.eq(E.mul(n(d.r), n(d.c)), n(p)), p }),
    ]
  },
  hints(d, t): Said[] {
    return [
      t.say('village.sit.field-bunches.hint.steps', { c: d.c }),
      t.say('village.sit.common.calc', { expr: E.mul(n(d.r), n(d.c)) }),
    ]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.mul.core.count-off-by-one':
        return t.say('village.sit.field-bunches.feedback.off')
      case 'num.mul.core.added':
        return t.say('village.sit.field-bunches.feedback.added', { r: d.r, c: d.c })
      default:
        return undefined
    }
  },
})

// Bunches with carrots left over (num.div1.remainder) --------------------------------------

type RemainderForm = 'fact' | 'semi' | 'story'

interface RemainderLevel extends LevelDef {
  readonly form: RemainderForm
}

export interface RemainderData {
  readonly form: RemainderForm
  readonly a: number
  readonly d: number
}

const q = (x: RemainderData) => Math.floor(x.a / x.d)
const r = (x: RemainderData) => x.a % x.d

export const fieldRemainder = defineSituation<RemainderData, RemainderLevel>({
  id: 'village.sit.field-remainder',
  skill: 'num.div1.remainder',
  station: 'village.farm.field',
  interaction: 'type',
  levels: [
    {
      b: -0.8,
      form: 'fact',
      names: localized(
        'Einmaleins mit Rest: 38 : 7',
        'Livrets avec reste : 38 : 7',
        'Tabelline con resto: 38 : 7',
        'Times-table facts with a remainder: 38 ÷ 7',
        'Tabellas cun rest: 38 : 7',
      ),
    },
    {
      b: 0.3,
      form: 'semi',
      names: localized(
        'Grössere Zahlen mit Rest: 157 : 4',
        'Plus grands nombres avec reste : 157 : 4',
        'Numeri più grandi con resto: 157 : 4',
        'Larger numbers with a remainder: 157 ÷ 4',
        'Dumbers pli gronds cun rest: 157 : 4',
      ),
    },
    {
      b: 0.8,
      form: 'story',
      names: localized(
        'Der Rest in Geschichten',
        'Le reste dans les histoires',
        'Il resto nelle storie',
        'The remainder in stories',
        'Il rest en istorgias',
      ),
    },
  ],
  generate(level, rng): RemainderData {
    const d = rng.int(3, 9)
    const rest = rng.int(1, d - 1)
    if (level.form === 'semi') {
      let quot = rng.int(10, Math.floor((199 - rest) / d))
      if (quot % 10 === 0) quot += 1
      return { form: 'semi', a: quot * d + rest, d }
    }
    return { form: level.form, a: rng.int(2, 9) * d + rest, d }
  },
  check(x, level) {
    const out = [...within('d', x.d, 3, 9)]
    if (x.form !== level.form) out.push('form not in the level')
    if (r(x) === 0) out.push('there must be a remainder')
    if (x.form === 'semi') {
      if (q(x) < 10 || x.a > 199) out.push('quotient from 10, dividend below 200')
      if (q(x) % 10 === 0) out.push('the ones of the quotient must not be 0')
    } else out.push(...within('q', q(x), 2, 9))
    return out
  },
  answer(x): AnswerSpec {
    if (x.form === 'story') return { kind: 'number', value: rat(q(x) + 1) }
    return { kind: 'quotientRemainder', divisor: x.d, quotient: q(x), remainder: r(x) }
  },
  bugs(x): BugDef[] {
    if (x.form === 'story') {
      return [{ tag: 'num.div1.remainder.context-not-rounded-up', answer: numberValue(q(x)) }]
    }
    return [
      {
        tag: 'num.div1.remainder.too-large',
        answer: { kind: 'quotientRemainder', quotient: q(x) - 1, remainder: r(x) + x.d },
      },
      {
        tag: 'num.div1.remainder.dropped',
        answer: { kind: 'quotientRemainder', quotient: q(x), remainder: 0 },
      },
    ]
  },
  render(x, t) {
    if (x.form === 'story') {
      return {
        ...t.say('village.sit.field-remainder.prompt.story', { a: x.a, d: x.d }),
        input: { kind: 'number' },
      }
    }
    return {
      ...t.say('village.sit.field-remainder.prompt', { a: x.a, d: x.d }),
      input: { kind: 'quotientRemainder' },
    }
  },
  explain(x, t): Step[] {
    const qq = q(x)
    const rr = r(x)
    const div = E.eq(E.divide(n(x.a), n(x.d)), n(qq))
    const steps: Step[] = []
    if (x.form === 'semi') {
      const tens = qq - (qq % 10)
      const part = tens * x.d
      const restA = x.a - part
      steps.push(
        t.say('village.sit.field-remainder.step.first', {
          eq: E.eq(E.mul(n(tens), n(x.d)), n(part)),
        }),
        t.say('village.sit.field-remainder.step.rest', {
          eq: E.eq(E.sub(n(x.a), n(part)), n(restA)),
        }),
        t.say('village.sit.field-remainder.step.then', {
          eq: E.eq(E.divide(n(restA), n(x.d)), n(qq - tens)),
          r: rr,
        }),
        t.say('village.sit.field-remainder.step.sum', {
          eq: E.eq(E.add(n(tens), n(qq - tens)), n(qq)),
        }),
      )
    } else {
      steps.push(
        t.say('village.sit.field-remainder.step.fits', {
          fits: E.eq(E.mul(n(qq), n(x.d)), n(qq * x.d)),
          over: E.eq(E.mul(n(qq + 1), n(x.d)), n((qq + 1) * x.d)),
        }),
        t.say('village.sit.field-remainder.step.left', {
          eq: E.eq(E.sub(n(x.a), n(qq * x.d)), n(rr)),
        }),
      )
    }
    if (x.form === 'story') {
      steps.push(t.say('village.sit.field-remainder.step.crates', { eq: div, r: rr, x: qq + 1 }))
    } else steps.push(t.say('village.sit.field-remainder.step.result', { eq: div, q: qq, r: rr }))
    return steps
  },
  hints(x, t): Said[] {
    if (x.form === 'semi') {
      const tens = q(x) - (q(x) % 10)
      return [
        t.say('village.sit.common.calc', { expr: E.mul(n(tens), n(x.d)) }),
        t.say('village.sit.field-remainder.hint.smaller', { d: x.d }),
      ]
    }
    const first = t.say('village.sit.field-remainder.hint.row', { d: x.d, a: x.a })
    return x.form === 'story'
      ? [first, t.say('village.sit.field-remainder.hint.crate')]
      : [first, t.say('village.sit.field-remainder.hint.smaller', { d: x.d })]
  },
  feedback(tag, x, t) {
    switch (tag) {
      case 'num.div1.remainder.too-large':
        return t.say('village.sit.field-remainder.feedback.too-large', { rr: r(x) + x.d })
      case 'num.div1.remainder.dropped':
        return t.say('village.sit.field-remainder.feedback.dropped', {
          eq: E.eq(E.add(E.mul(n(q(x)), n(x.d)), n(r(x))), n(x.a)),
        })
      case 'num.div1.remainder.context-not-rounded-up':
        return t.say('village.sit.field-remainder.feedback.crate')
      default:
        return undefined
    }
  },
})

export const FARM_SITUATIONS = [coopBoxes, fieldBunches, fieldRemainder]

export const FARM_MESSAGES = messages({
  'village.sit.coop-boxes.prompt.boxes': [
    'Anna hat {a} Eier. In eine Schachtel passen {d}. Wie viele Schachteln füllt sie?',
    `Anna a {a} œufs. Une boîte contient {d} œufs. Combien de boîtes remplit-elle${Q}`,
    'Anna ha {a} uova. In una scatola ci stanno {d} uova. Quante scatole riempie?',
    'Anna has {a} eggs. A box holds {d}. How many boxes does she fill?',
    'Anna ha {a} ovs. En ina stgatla han {d} ovs plaz. Quantas stgatlas emplenescha ella?',
  ],
  'village.sit.coop-boxes.prompt.share': [
    'Anna verteilt {a} Eier gleich auf {d} Körbe. Wie viele Eier kommen in jeden Korb?',
    `Anna répartit {a} œufs également dans {d} paniers. Combien d'œufs y a-t-il dans chaque panier${Q}`,
    'Anna distribuisce {a} uova in parti uguali in {d} cestini. Quante uova vanno in ogni cestino?',
    'Anna shares {a} eggs equally among {d} baskets. How many eggs go in each basket?',
    'Anna distribuescha {a} ovs en parts egualas sin {d} chanastras. Quants ovs van en mintga chanastra?',
  ],
  'village.sit.coop-boxes.step.think': [
    'Denk an die Reihe von {d}: {eq}.',
    `Pense à la table de {d}${C} {eq}.`,
    'Pensa alla tabellina del {d}: {eq}.',
    'Think of the {d} times table: {eq}.',
    'Patratga a la tabella da {d}: {eq}.',
  ],
  'village.sit.coop-boxes.step.boxes': [
    'Also {eq}. Anna füllt {q} Schachteln.',
    'Donc {eq}. Anna remplit {q} boîtes.',
    'Quindi {eq}. Anna riempie {q} scatole.',
    'So {eq}. Anna fills {q} boxes.',
    'Pia {eq}. Anna emplenescha {q} stgatlas.',
  ],
  'village.sit.coop-boxes.step.share': [
    'Also {eq}. In jeden Korb kommen {q} Eier.',
    'Donc {eq}. Il y a {q} œufs dans chaque panier.',
    'Quindi {eq}. In ogni cestino vanno {q} uova.',
    'So {eq}. {q} eggs go in each basket.',
    'Pia {eq}. En mintga chanastra van {q} ovs.',
  ],
  'village.sit.coop-boxes.hint.boxes': [
    'Wie oft passt {d} in {a}?',
    `Combien de fois {d} va-t-il dans {a}${Q}`,
    'Quante volte sta il {d} nel {a}?',
    'How many times does {d} go into {a}?',
    'Quantas giadas ha {d} plaz en {a}?',
  ],
  'village.sit.coop-boxes.hint.share': [
    'Leg die Eier reihum in die {d} Körbe.',
    'Mets les œufs à tour de rôle dans les {d} paniers.',
    'Metti le uova a turno nei {d} cestini.',
    'Put the eggs into the {d} baskets one by one, in turn.',
    'Metta ils ovs per roda en las {d} chanastras.',
  ],
  'village.sit.coop-boxes.hint.times': [
    'Welche Zahl mal {d} gibt {a}?',
    `Quel nombre fois {d} donne {a}${Q}`,
    'Quale numero per {d} dà {a}?',
    'What number times {d} makes {a}?',
    'Tge dumber giadas {d} dat {a}?',
  ],
  'village.sit.coop-boxes.feedback.off': [
    'Fast! Prüfe mit der Reihe von {d}.',
    `Presque${EX} Vérifie avec la table de {d}.`,
    'Quasi! Controlla con la tabellina del {d}.',
    'Nearly! Check with the {d} times table.',
    'Prest! Controllescha cun la tabella da {d}.',
  ],
  'village.sit.coop-boxes.feedback.subtracted': [
    'Du hast {d} nur einmal weggenommen. Wie oft geht es?',
    `Tu n'as enlevé {d} qu'une fois. Combien de fois est-ce possible${Q}`,
    'Hai tolto {d} solo una volta. Quante volte ci sta?',
    'You took {d} away only once. How many times does it go?',
    'Ti has prendì davent {d} mo ina giada. Quantas giadas va quai?',
  ],

  'village.sit.field-bunches.prompt': [
    'Anna bindet {r} Bündel mit je {c} Rüebli. Leg alle Rüebli in den Korb.',
    'Anna fait {r} bottes de {c} carottes. Mets toutes les carottes dans le panier.',
    'Anna lega {r} mazzi da {c} carote. Metti tutte le carote nel cestino.',
    'Anna ties {r} bunches of {c} carrots. Put all the carrots in the basket.',
    'Anna liga {r} matgs da {c} carottas. Metta tut las carottas en la chanastra.',
  ],
  'village.sit.field-bunches.step.steps': [
    'Zähl in Schritten von {c}: {seq}.',
    `Compte de {c} en {c}${C} {seq}.`,
    'Conta di {c} in {c}: {seq}.',
    'Count in steps of {c}: {seq}.',
    'Dumbra en pass da {c}: {seq}.',
  ],
  'village.sit.field-bunches.step.done': [
    '{eq}. Im Korb sind {p} Rüebli.',
    '{eq}. Il y a {p} carottes dans le panier.',
    '{eq}. Nel cestino ci sono {p} carote.',
    '{eq}. There are {p} carrots in the basket.',
    '{eq}. En la chanastra èn {p} carottas.',
  ],
  'village.sit.field-bunches.hint.steps': [
    'Zähl in Schritten von {c}.',
    'Compte de {c} en {c}.',
    'Conta di {c} in {c}.',
    'Count in steps of {c}.',
    'Dumbra en pass da {c}.',
  ],
  'village.sit.field-bunches.feedback.off': [
    'Fast! Zähl die Bündel noch einmal.',
    `Presque${EX} Recompte les bottes.`,
    'Quasi! Conta di nuovo i mazzi.',
    'Nearly! Count the bunches again.',
    'Prest! Dumbra anc ina giada ils matgs.',
  ],
  'village.sit.field-bunches.feedback.added': [
    'Nicht plus! {r} Bündel mit je {c} Rüebli.',
    `Pas plus${EX} {r} bottes de {c} carottes.`,
    'Non più! {r} mazzi da {c} carote.',
    'Not plus! {r} bunches of {c} carrots each.',
    'Betg plus! {r} matgs da {c} carottas.',
  ],

  'village.sit.field-remainder.prompt': [
    'Anna hat {a} Rüebli. Sie bindet Bündel zu {d}. Wie viele Bündel gibt es, und wie viele Rüebli bleiben übrig?',
    `Anna a {a} carottes. Elle fait des bottes de {d}. Combien de bottes y a-t-il, et combien de carottes restent${Q}`,
    'Anna ha {a} carote. Fa mazzi da {d}. Quanti mazzi ci sono e quante carote restano?',
    'Anna has {a} carrots. She ties bunches of {d}. How many bunches are there, and how many carrots are left over?',
    'Anna ha {a} carottas. Ella liga matgs da {d}. Quants matgs dat quai e quantas carottas restan?',
  ],
  'village.sit.field-remainder.prompt.story': [
    'Anna hat {a} Rüebli. In eine Kiste passen {d}. Wie viele Kisten braucht sie für alle Rüebli?',
    `Anna a {a} carottes. Une caisse contient {d} carottes. Combien de caisses lui faut-il pour toutes les carottes${Q}`,
    'Anna ha {a} carote. In una cassetta ci stanno {d} carote. Quante cassette le servono per tutte le carote?',
    'Anna has {a} carrots. A crate holds {d}. How many crates does she need for all the carrots?',
    'Anna ha {a} carottas. En ina chista han {d} carottas plaz. Quantas chistas dovra ella per tut las carottas?',
  ],
  'village.sit.field-remainder.step.fits': [
    '{fits} passt. {over} ist zu viel.',
    "{fits}, ça va. {over}, c'est trop.",
    '{fits} va bene. {over} è troppo.',
    '{fits} fits. {over} is too much.',
    '{fits} va. {over} è memia.',
  ],
  'village.sit.field-remainder.step.left': [
    'Übrig bleiben {eq}.',
    `Il reste${C} {eq}.`,
    'Resta: {eq}.',
    'Left over: {eq}.',
    'I resta: {eq}.',
  ],
  'village.sit.field-remainder.step.first': [
    'Zuerst: {eq}.',
    `D'abord${C} {eq}.`,
    'Prima: {eq}.',
    'First: {eq}.',
    "L'emprim: {eq}.",
  ],
  'village.sit.field-remainder.step.rest': [
    'Es bleiben {eq}.',
    `Il reste${C} {eq}.`,
    'Restano: {eq}.',
    'What is left: {eq}.',
    'I restan: {eq}.',
  ],
  'village.sit.field-remainder.step.then': [
    'Dann: {eq} Rest {r}.',
    `Puis${C} {eq} reste {r}.`,
    'Poi: {eq} resto {r}.',
    'Then: {eq} remainder {r}.',
    'Lura: {eq} rest {r}.',
  ],
  'village.sit.field-remainder.step.sum': [
    'Zusammen: {eq}.',
    `Ensemble${C} {eq}.`,
    'Insieme: {eq}.',
    'Together: {eq}.',
    'Ensemen: {eq}.',
  ],
  'village.sit.field-remainder.step.result': [
    '{eq} Rest {r}. Es gibt {q} Bündel, und {r, plural, one {# Rüebli bleibt} other {# Rüebli bleiben}} übrig.',
    '{eq} reste {r}. Il y a {q} bottes, et {r, plural, one {# carotte reste} other {# carottes restent}}.',
    '{eq} resto {r}. Ci sono {q} mazzi e {r, plural, one {resta # carota} other {restano # carote}}.',
    '{eq} remainder {r}. There are {q} bunches, and {r, plural, one {# carrot is} other {# carrots are}} left over.',
    '{eq} rest {r}. I dat {q} matgs, e {r, plural, one {# carotta resta} other {# carottas restan}}.',
  ],
  'village.sit.field-remainder.step.crates': [
    '{eq} Rest {r}. Auch der Rest braucht eine Kiste. Anna braucht {x} Kisten.',
    "{eq} reste {r}. Le reste a aussi besoin d'une caisse. Anna a besoin de {x} caisses.",
    '{eq} resto {r}. Anche il resto ha bisogno di una cassetta. Ad Anna servono {x} cassette.',
    '{eq} remainder {r}. The rest needs a crate too. Anna needs {x} crates.',
    '{eq} rest {r}. Era il rest dovra ina chista. Anna dovra {x} chistas.',
  ],
  'village.sit.field-remainder.hint.row': [
    'Welche Zahl der Reihe von {d} liegt knapp unter {a}?',
    `Quel nombre de la table de {d} est juste en dessous de {a}${Q}`,
    'Quale numero della tabellina del {d} è appena sotto {a}?',
    'Which number in the {d} times table is just below {a}?',
    'Tge dumber da la tabella da {d} è gist sut {a}?',
  ],
  'village.sit.field-remainder.hint.smaller': [
    'Der Rest ist kleiner als {d}.',
    'Le reste est plus petit que {d}.',
    'Il resto è più piccolo di {d}.',
    'The remainder is smaller than {d}.',
    'Il rest è pli pitschen che {d}.',
  ],
  'village.sit.field-remainder.hint.crate': [
    'Auch die übrigen Rüebli brauchen eine Kiste.',
    "Les carottes en plus ont aussi besoin d'une caisse.",
    'Anche le carote che restano hanno bisogno di una cassetta.',
    'The carrots left over need a crate too.',
    'Era las carottas che restan dovran ina chista.',
  ],
  'village.sit.field-remainder.feedback.too-large': [
    'Der Rest {rr} ist zu gross. Es gibt noch ein Bündel mehr.',
    'Le reste {rr} est trop grand. Il y a encore une botte de plus.',
    "Il resto {rr} è troppo grande. C'è ancora un mazzo in più.",
    'The remainder {rr} is too big. One more bunch fits.',
    'Il rest {rr} è memia grond. I dat anc in matg dapli.',
  ],
  'village.sit.field-remainder.feedback.dropped': [
    'Vergiss den Rest nicht: {eq}.',
    `N'oublie pas le reste${C} {eq}.`,
    'Non dimenticare il resto: {eq}.',
    "Don't forget the remainder: {eq}.",
    "N'emblida betg il rest: {eq}.",
  ],
  'village.sit.field-remainder.feedback.crate': [
    'Die übrigen Rüebli brauchen auch eine Kiste.',
    "Les carottes en plus ont aussi besoin d'une caisse.",
    'Anche le carote che restano hanno bisogno di una cassetta.',
    'The carrots left over need a crate too.',
    'Las carottas che restan dovran era ina chista.',
  ],
})
