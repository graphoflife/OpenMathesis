/**
 * The village shop till, years 5–6: francs and rappen (prices in 5 rappen,
 * Swiss rounding). Sums and change (dec.addsub), several pieces at one price
 * (dec.mul.whole). Levels and b follow dec-add-sub and dec-mul-div.
 */
import { E } from '@openmathesis/core'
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
import { francs, money, moneyAnswer, moneyInput, n } from './shared.ts'

const Q = ' ?'
const C = ' :'

const rappenOf = (p: number) => p % 100
const francsOf = (p: number) => Math.floor(p / 100)
const bug = (tag: string, rappen: number): BugDef => ({ tag, answer: numberValue(francs(rappen)) })

// Sums and change (dec.addsub) --------------------------------------------------------------

type AddSubStage = 'aligned' | 'carry' | 'note' | 'three'

interface AddSubLevel extends LevelDef {
  readonly stage: AddSubStage
}

export interface AddSubData {
  readonly mode: 'sum' | 'change'
  /** Prices in rappen, multiples of 5. */
  readonly prices: readonly number[]
  /** The note in rappen for 'change', 0 for 'sum'. */
  readonly note: number
}

const total = (d: AddSubData) => d.prices.reduce((a, b) => a + b, 0)
const addSubAnswer = (d: AddSubData) => (d.mode === 'sum' ? total(d) : d.note - total(d))

/** A price in 5 rappen, not whole francs, from lo to hi rappen. */
function price(rng: { int(a: number, b: number): number }, lo: number, hi: number): number {
  const p = 5 * rng.int(Math.ceil(lo / 5), Math.floor(hi / 5))
  return p % 100 === 0 ? p + 5 * rng.int(1, 19) : p
}

export const tillDecimal = defineSituation<AddSubData, AddSubLevel>({
  id: 'village.sit.till-decimal',
  skill: 'dec.addsub',
  station: 'village.shop.till',
  interaction: 'pay',
  levels: [
    {
      b: -1.2,
      stage: 'aligned',
      names: localized(
        'Zwei Preise ohne Übertrag',
        'Deux prix sans retenue',
        'Due prezzi senza riporto',
        'Two prices, no carrying',
        'Dus pretschs senza transport',
      ),
    },
    {
      b: -0.4,
      stage: 'carry',
      names: localized(
        'Mit Übertrag, Rückgeld bis 20 Franken',
        "Avec retenue, monnaie jusqu'à 20 francs",
        'Con riporto, resto fino a 20 franchi',
        'With carrying, change up to 20 francs',
        'Cun transport, daners enavos fin 20 francs',
      ),
    },
    {
      b: 0.4,
      stage: 'note',
      names: localized(
        'Rückgeld von 50 oder 100 Franken',
        'Monnaie sur 50 ou 100 francs',
        'Resto da 50 o 100 franchi',
        'Change from 50 or 100 francs',
        'Daners enavos da 50 u 100 francs',
      ),
    },
    {
      b: 1,
      stage: 'three',
      names: localized('Drei Preise', 'Trois prix', 'Tre prezzi', 'Three prices', 'Trais pretschs'),
    },
  ],
  generate(level, rng): AddSubData {
    switch (level.stage) {
      case 'aligned': {
        const t1 = rng.int(1, 8)
        const t2 = rng.int(0, 9 - t1)
        const [h1, h2] = rng.pick([
          [0, 0],
          [5, 0],
          [0, 5],
        ] as const)
        const p1 = 100 * rng.int(1, 9) + 10 * t1 + h1
        const p2 = 100 * rng.int(1, 9) + 10 * t2 + h2
        return { mode: 'sum', prices: [p1, p2], note: 0 }
      }
      case 'carry': {
        if (rng.chance(0.5)) {
          const note = rng.pick([1000, 2000])
          return { mode: 'change', prices: [price(rng, 105, note - 5)], note }
        }
        const r1 = 5 * rng.int(3, 19)
        const r2 = 5 * rng.int(Math.max(1, Math.ceil((105 - r1) / 5)), 19)
        const f1 = rng.int(1, 9)
        const f2 = rng.int(1, Math.min(9, 18 - f1))
        return { mode: 'sum', prices: [100 * f1 + r1, 100 * f2 + r2], note: 0 }
      }
      case 'note': {
        const note = rng.pick([5000, 10000])
        return { mode: 'change', prices: [price(rng, 1005, note - 5)], note }
      }
      case 'three': {
        const r1 = 5 * rng.int(1, 19)
        const r2 = 5 * rng.int(1, 19)
        const r3 = 5 * rng.int(Math.max(1, Math.ceil((105 - r1 - r2) / 5)), 19)
        const prices = [r1, r2, r3].map((r) => 100 * rng.int(1, 29) + r)
        return { mode: 'sum', prices, note: 0 }
      }
    }
  },
  check(d, level) {
    const out: string[] = []
    if (d.prices.some((p) => p <= 0 || p % 5 !== 0)) out.push('prices in 5 rappen')
    const rp = d.prices.reduce((a, p) => a + rappenOf(p), 0)
    if (d.mode === 'sum') {
      if (d.note !== 0) out.push('a sum has no note')
      const max = level.stage === 'three' ? 10000 : 2000
      if (total(d) >= max) out.push('total too large for the level')
      const carries =
        d.prices.reduce((a, p) => a + (p % 10), 0) >= 10 ||
        d.prices.reduce((a, p) => a + Math.floor(rappenOf(p) / 10), 0) >= 10
      if (level.stage === 'aligned' && carries) out.push('no carrying in this level')
      if ((level.stage === 'carry' || level.stage === 'three') && rp < 100)
        out.push('the rappen must make a franc')
      if (d.prices.length !== (level.stage === 'three' ? 3 : 2)) out.push('number of prices')
      if (level.stage === 'note') out.push('the note level gives change')
    } else {
      if (d.prices.length !== 1) out.push('change for one price')
      if (rp === 0) out.push('the price has rappen')
      const notes =
        level.stage === 'carry' ? [1000, 2000] : level.stage === 'note' ? [5000, 10000] : []
      if (!notes.includes(d.note)) out.push('note not in the level')
      if (total(d) >= d.note) out.push('the price must be below the note')
    }
    return out
  },
  answer: (d) => moneyAnswer(addSubAnswer(d)),
  bugs(d) {
    const x = addSubAnswer(d)
    if (d.mode === 'change') {
      const p = d.prices[0]!
      return distinctBugs(numberValue(francs(x)), [
        bug('dec.addsub.smaller-from-larger', d.note - 100 * francsOf(p) + rappenOf(p)),
        bug('dec.addsub.franc-not-reduced', x + 100),
      ])
    }
    const rp = d.prices.reduce((a, p) => a + rappenOf(p), 0)
    return distinctBugs(numberValue(francs(x)), [
      rp >= 100 ? bug('dec.addsub.carry-dropped', x - 100) : undefined,
      bug('dec.addsub.francs-only', x - rp),
    ])
  },
  render(d, t) {
    const ps = d.prices.map((p) => money(t, p))
    const said =
      d.mode === 'change'
        ? t.say('village.sit.till-decimal.prompt.change', { p: ps[0]!, note: d.note / 100 })
        : ps.length === 3
          ? t.say('village.sit.till-decimal.prompt.three', { p1: ps[0]!, p2: ps[1]!, p3: ps[2]! })
          : t.say('village.sit.till-decimal.prompt.two', { p1: ps[0]!, p2: ps[1]! })
    return { ...said, input: moneyInput(t) }
  },
  explain(d, t): Step[] {
    const x = addSubAnswer(d)
    if (d.mode === 'change') {
      const p = d.prices[0]!
      const next = Math.ceil(p / 100) * 100
      const steps: Step[] = [
        t.say('village.sit.common.span', {
          from: money(t, p),
          to: money(t, next),
          d: money(t, next - p),
        }),
      ]
      if (next < d.note) {
        steps.push(
          t.say('village.sit.common.span', {
            from: money(t, next),
            to: money(t, d.note),
            d: money(t, d.note - next),
          }),
          t.say('village.sit.till-decimal.step.change', {
            a: money(t, next - p),
            b: money(t, d.note - next),
            price: money(t, x),
          }),
        )
      } else steps.push(t.say('village.sit.till-decimal.step.back', { price: money(t, x) }))
      return steps
    }
    const fr = d.prices.map(francsOf)
    const rp = d.prices.map(rappenOf)
    const F = fr.reduce((a, b) => a + b, 0)
    const R = rp.reduce((a, b) => a + b, 0)
    const parts = rp.filter((r) => r > 0)
    const steps: Step[] = [
      t.say('village.sit.till-decimal.step.francs', { eq: E.eq(E.add(...fr.map(n)), n(F)) }),
      parts.length >= 2
        ? t.say('village.sit.till-decimal.step.rappen', { eq: E.eq(E.add(...parts.map(n)), n(R)) })
        : t.say('village.sit.till-decimal.step.rappen-one', { r: R }),
    ]
    if (R >= 100)
      steps.push(t.say('village.sit.till-decimal.step.carry', { r: R, price: money(t, R) }))
    steps.push(t.say('village.sit.common.total-only', { price: money(t, x) }))
    return steps
  },
  hints(d, t): Said[] {
    if (d.mode === 'change') {
      const next = Math.ceil(d.prices[0]! / 100) * 100
      return [
        t.say('village.sit.till-decimal.hint.count-up'),
        t.say('village.sit.till-decimal.hint.next', { next: money(t, next) }),
      ]
    }
    return [
      t.say('village.sit.till-decimal.hint.parts'),
      t.say('village.sit.till-decimal.hint.franc'),
    ]
  },
  feedback(tag, _d, t) {
    switch (tag) {
      case 'dec.addsub.carry-dropped':
        return t.say('village.sit.till-decimal.feedback.carry')
      case 'dec.addsub.francs-only':
        return t.say('village.sit.till-decimal.feedback.francs-only')
      case 'dec.addsub.smaller-from-larger':
        return t.say('village.sit.till-decimal.feedback.smaller')
      case 'dec.addsub.franc-not-reduced':
        return t.say('village.sit.till-decimal.feedback.franc')
      default:
        return undefined
    }
  },
})

// Several pieces at one price (dec.mul.whole) ----------------------------------------------

type MulStage = 'tenths' | 'hundredths' | 'tens' | 'story'
type Thing = 'apple' | 'egg' | 'cookie' | 'pencil' | 'book' | 'ball'

interface MulLevel extends LevelDef {
  readonly stage: MulStage
  readonly things: readonly Thing[]
}

export interface MulData {
  readonly n: number
  /** Price of one piece in rappen. */
  readonly p: number
  readonly thing: Thing
}

export const tillTimes = defineSituation<MulData, MulLevel>({
  id: 'village.sit.till-times',
  skill: 'dec.mul.whole',
  station: 'village.shop.till',
  interaction: 'pay',
  levels: [
    {
      b: -1.1,
      stage: 'tenths',
      things: ['apple', 'egg', 'cookie'],
      names: localized(
        'Preise in 10 Rappen: 4 · Fr. 0.80',
        'Prix en dizaines de centimes : 4 · 0,80 fr.',
        'Prezzi in decine di centesimi: 4 · fr. 0.80',
        'Prices in 10 centimes: 4 × CHF 0.80',
        'Pretschs en 10 raps: 4 · fr. 0.80',
      ),
    },
    {
      b: -0.4,
      stage: 'hundredths',
      things: ['apple', 'egg', 'cookie', 'pencil'],
      names: localized(
        'Preise in 5 Rappen: 4 · Fr. 2.35',
        'Prix en 5 centimes : 4 · 2,35 fr.',
        'Prezzi in 5 centesimi: 4 · fr. 2.35',
        'Prices in 5 centimes: 4 × CHF 2.35',
        'Pretschs en 5 raps: 4 · fr. 2.35',
      ),
    },
    {
      b: 0.3,
      stage: 'tens',
      things: ['apple', 'egg', 'cookie', 'pencil'],
      names: localized(
        '10 bis 20 Stück',
        '10 à 20 pièces',
        'Da 10 a 20 pezzi',
        '10 to 20 pieces',
        '10 fin 20 tocs',
      ),
    },
    {
      b: 0.9,
      stage: 'story',
      things: ['book', 'ball'],
      names: localized(
        'Grössere Preise mit Überschlag',
        'Prix plus grands avec estimation',
        'Prezzi più grandi con stima',
        'Larger prices with an estimate',
        'Pretschs pli gronds cun stima',
      ),
    },
  ],
  generate(level, rng): MulData {
    const thing = rng.pick(level.things)
    switch (level.stage) {
      case 'tenths': {
        let k = rng.int(2, 19)
        if (k === 10) k = rng.int(2, 9)
        return { n: rng.int(2, 9), p: 10 * k, thing }
      }
      case 'hundredths':
        return { n: rng.int(2, 9), p: 10 * rng.int(10, 99) + 5, thing }
      case 'tens':
        return { n: rng.int(10, 20), p: price(rng, 25, 195), thing }
      case 'story':
        return { n: rng.int(2, 6), p: price(rng, 1005, 2495), thing }
    }
  },
  check(d, level) {
    const out: string[] = []
    if (!level.things.includes(d.thing)) out.push('thing not in the level')
    if (d.p % 5 !== 0 || d.p % 100 === 0) out.push('a price in 5 rappen with rappen')
    const range: Record<MulStage, readonly [number, number, number, number]> = {
      tenths: [2, 9, 20, 190],
      hundredths: [2, 9, 105, 995],
      tens: [10, 20, 25, 195],
      story: [2, 6, 1005, 2495],
    }
    const [n1, n2, p1, p2] = range[level.stage]
    if (d.n < n1 || d.n > n2) out.push('number of pieces not in the level')
    if (d.p < p1 || d.p > p2) out.push('price not in the level')
    if (level.stage === 'tenths' && d.p % 10 !== 0) out.push('tenths only')
    if (level.stage === 'hundredths' && d.p % 10 !== 5) out.push('hundredths')
    return out
  },
  answer: (d) => moneyAnswer(d.n * d.p),
  bugs(d) {
    const x = d.n * d.p
    const fr = francsOf(d.p)
    const rp = rappenOf(d.p)
    return distinctBugs(numberValue(francs(x)), [
      bug('dec.mul.whole.point-dropped', x * 100),
      rp * d.n >= 100
        ? bug('dec.mul.whole.rappen-carry-dropped', d.n * fr * 100 + ((rp * d.n) % 100))
        : undefined,
      fr >= 1 ? bug('dec.mul.whole.francs-only', d.n * fr * 100) : undefined,
    ])
  },
  render(d, t) {
    return {
      ...t.say('village.sit.till-times.prompt', { n: d.n, thing: d.thing, p: money(t, d.p) }),
      input: moneyInput(t),
    }
  },
  explain(d, t): Step[] {
    const x = d.n * d.p
    const steps: Step[] = []
    if (d.p >= 1000) {
      const r = Math.round(d.p / 100)
      steps.push(
        t.say('village.sit.till-times.step.estimate', {
          eq: E.eq(E.mul(n(d.n), n(r)), n(d.n * r)),
          price: money(t, d.n * r * 100),
        }),
      )
    }
    steps.push(
      t.say('village.sit.till-times.step.rappen', { p: money(t, d.p), r: d.p }),
      t.say('village.sit.till-times.step.mul', { n: d.n, eq: E.eq(E.mul(n(d.n), n(d.p)), n(x)) }),
      t.say('village.sit.till-times.step.back', { r: x, price: money(t, x) }),
    )
    return steps
  },
  hints(d, t): Said[] {
    return [
      t.say('village.sit.till-times.hint.rappen'),
      t.say('village.sit.till-times.hint.calc', {
        p: money(t, d.p),
        r: d.p,
        expr: E.mul(n(d.n), n(d.p)),
      }),
    ]
  },
  feedback(tag, _d, t) {
    switch (tag) {
      case 'dec.mul.whole.point-dropped':
        return t.say('village.sit.till-times.feedback.point')
      case 'dec.mul.whole.rappen-carry-dropped':
        return t.say('village.sit.till-times.feedback.carry')
      case 'dec.mul.whole.francs-only':
        return t.say('village.sit.till-times.feedback.francs-only')
      default:
        return undefined
    }
  },
})

export const MONEY_SITUATIONS = [tillDecimal, tillTimes]

export const MONEY_MESSAGES = messages({
  'village.sit.till-decimal.prompt.two': [
    'Du kaufst Brot für {p1} und Käse für {p2}. Wie viel kostet alles?',
    `Tu achètes du pain pour {p1} et du fromage pour {p2}. Combien coûte le tout${Q}`,
    'Compri pane per {p1} e formaggio per {p2}. Quanto costa tutto?',
    'You buy bread for {p1} and cheese for {p2}. How much is it all together?',
    'Ti cumpras paun per {p1} e chaschiel per {p2}. Quant custa tut?',
  ],
  'village.sit.till-decimal.prompt.three': [
    'Du kaufst ein für ein Fest: {p1}, {p2} und {p3}. Wie viel kostet alles?',
    `Tu fais les courses pour une fête${C} {p1}, {p2} et {p3}. Combien coûte le tout${Q}`,
    'Fai la spesa per una festa: {p1}, {p2} e {p3}. Quanto costa tutto?',
    'You shop for a party: {p1}, {p2} and {p3}. How much is it all together?',
    'Ti fas cumpras per ina festa: {p1}, {p2} e {p3}. Quant custa tut?',
  ],
  'village.sit.till-decimal.prompt.change': [
    'Dein Einkauf kostet {p}. Du zahlst mit einer {note}-Franken-Note. Wie viel bekommst du zurück?',
    `Tes achats coûtent {p}. Tu paies avec un billet de {note} francs. Combien Ruedi te rend-il${Q}`,
    'La tua spesa costa {p}. Paghi con una banconota da {note} franchi. Quanto ricevi di resto?',
    'Your shopping costs {p}. You pay with a {note}-franc note. How much change do you get?',
    'Tia cumpra custa {p}. Ti pajas cun ina bancnota da {note} francs. Quant survegns ti enavos?',
  ],
  'village.sit.till-decimal.step.francs': [
    'Franken: {eq}.',
    `Francs${C} {eq}.`,
    'Franchi: {eq}.',
    'Francs: {eq}.',
    'Francs: {eq}.',
  ],
  'village.sit.till-decimal.step.rappen': [
    'Rappen: {eq}.',
    `Centimes${C} {eq}.`,
    'Centesimi: {eq}.',
    'Centimes: {eq}.',
    'Raps: {eq}.',
  ],
  'village.sit.till-decimal.step.rappen-one': [
    'Rappen: {r}.',
    `Centimes${C} {r}.`,
    'Centesimi: {r}.',
    'Centimes: {r}.',
    'Raps: {r}.',
  ],
  'village.sit.till-decimal.step.carry': [
    '{r} Rappen sind {price}.',
    "{r} centimes, c'est {price}.",
    '{r} centesimi sono {price}.',
    '{r} centimes make {price}.',
    '{r} raps èn {price}.',
  ],
  'village.sit.till-decimal.step.change': [
    '{a} und {b} sind zusammen {price}. So viel bekommst du zurück.',
    "{a} et {b}, cela fait {price}. C'est ce qu'on te rend.",
    '{a} e {b} fanno {price}. È il tuo resto.',
    '{a} and {b} make {price}. That is your change.',
    '{a} e {b} fan ensemen {price}. Quai survegns ti enavos.',
  ],
  'village.sit.till-decimal.step.back': [
    'Du bekommst {price} zurück.',
    'On te rend {price}.',
    'Ricevi {price} di resto.',
    'You get {price} change.',
    'Ti survegns {price} enavos.',
  ],
  'village.sit.till-decimal.hint.parts': [
    'Rechne zuerst die Franken, dann die Rappen.',
    "Calcule d'abord les francs, puis les centimes.",
    'Calcola prima i franchi, poi i centesimi.',
    'Add the francs first, then the centimes.',
    "Quinta l'emprim ils francs, lura ils raps.",
  ],
  'village.sit.till-decimal.hint.franc': [
    '100 Rappen sind 1 Franken.',
    '100 centimes font 1 franc.',
    '100 centesimi fanno 1 franco.',
    '100 centimes make 1 franc.',
    '100 raps fan 1 franc.',
  ],
  'village.sit.till-decimal.hint.count-up': [
    'Zähl vom Preis bis zur Note hoch.',
    "Compte du prix jusqu'au billet.",
    'Conta dal prezzo fino alla banconota.',
    'Count up from the price to the note.',
    'Dumbra dal pretsch fin la bancnota.',
  ],
  'village.sit.till-decimal.hint.next': [
    'Geh zuerst bis {next}.',
    "Va d'abord jusqu'à {next}.",
    'Prima arriva a {next}.',
    'First go up to {next}.',
    "Va l'emprim fin {next}.",
  ],
  'village.sit.till-decimal.feedback.carry': [
    'Die Rappen geben mehr als 1 Franken. Zähl diesen Franken dazu.',
    "Les centimes font plus d'un franc. Ajoute ce franc.",
    'I centesimi fanno più di un franco. Aggiungi quel franco.',
    'The centimes make more than 1 franc. Add that franc.',
    "Ils raps fan dapli ch'in franc. Agiunscha quel franc.",
  ],
  'village.sit.till-decimal.feedback.francs-only': [
    'Du hast die Rappen vergessen.',
    'Tu as oublié les centimes.',
    'Hai dimenticato i centesimi.',
    'You forgot the centimes.',
    'Ti has emblidà ils raps.',
  ],
  'village.sit.till-decimal.feedback.smaller': [
    'Von 0 Rappen kannst du nichts wegnehmen. Wechsle zuerst einen Franken.',
    "On ne peut rien enlever de 0 centime. Change d'abord un franc.",
    'Da 0 centesimi non puoi togliere nulla. Prima cambia un franco.',
    'You cannot take centimes away from 0. Change one franc first.',
    "Da 0 raps na pos ti prender davent nagut. Mida l'emprim in franc.",
  ],
  'village.sit.till-decimal.feedback.franc': [
    'Du hast einen Franken gewechselt. Nimm ihn bei den Franken weg.',
    'Tu as changé un franc. Enlève-le aussi des francs.',
    'Hai cambiato un franco. Toglilo anche dai franchi.',
    'You changed one franc. Take it away from the francs too.',
    'Ti has midà in franc. Prenda el era davent dals francs.',
  ],

  'village.sit.till-times.prompt': [
    'Du kaufst {n} {thing, select, apple {Äpfel} egg {Eier} cookie {Guetzli} pencil {Farbstifte} book {Bücher} other {Bälle}}. Ein Stück kostet {p}. Wie viel zahlst du?',
    `Tu achètes {n} {thing, select, apple {pommes} egg {œufs} cookie {biscuits} pencil {crayons de couleur} book {livres} other {ballons}}. Une pièce coûte {p}. Combien paies-tu${Q}`,
    'Compri {n} {thing, select, apple {mele} egg {uova} cookie {biscotti} pencil {matite colorate} book {libri} other {palle}}. Un pezzo costa {p}. Quanto paghi?',
    'You buy {n} {thing, select, apple {apples} egg {eggs} cookie {cookies} pencil {coloured pencils} book {books} other {balls}}. One costs {p}. How much do you pay?',
    'Ti cumpras {n} {thing, select, apple {mails} egg {ovs} cookie {biscuits} pencil {rispli colurads} book {cudeschs} other {ballas}}. In toc custa {p}. Quant pajas ti?',
  ],
  'village.sit.till-times.step.estimate': [
    'Überschlag: {eq}. Das Ergebnis ist etwa {price}.',
    `Estimation${C} {eq}. Le résultat est d'environ {price}.`,
    'Stima: {eq}. Il risultato è circa {price}.',
    'Estimate: {eq}. The result is about {price}.',
    'Stima: {eq}. Il resultat è var {price}.',
  ],
  'village.sit.till-times.step.rappen': [
    'Rechne in Rappen: {p} sind {r} Rappen.',
    `Calcule en centimes${C} {p}, c'est {r} centimes.`,
    'Calcola in centesimi: {p} sono {r} centesimi.',
    'Work in centimes: {p} is {r} centimes.',
    'Quinta en raps: {p} èn {r} raps.',
  ],
  'village.sit.till-times.step.mul': [
    '{n} Stück: {eq}.',
    `{n} pièces${C} {eq}.`,
    '{n} pezzi: {eq}.',
    '{n} pieces: {eq}.',
    '{n} tocs: {eq}.',
  ],
  'village.sit.till-times.step.back': [
    '{r} Rappen sind {price}. Du zahlst {price}.',
    "{r} centimes, c'est {price}. Tu paies {price}.",
    '{r} centesimi sono {price}. Paghi {price}.',
    '{r} centimes are {price}. You pay {price}.',
    '{r} raps èn {price}. Ti pajas {price}.',
  ],
  'village.sit.till-times.hint.rappen': [
    'Rechne in Rappen.',
    'Calcule en centimes.',
    'Calcola in centesimi.',
    'Work in centimes.',
    'Quinta en raps.',
  ],
  'village.sit.till-times.hint.calc': [
    '{p} sind {r} Rappen. Rechne {expr}.',
    "{p}, c'est {r} centimes. Calcule {expr}.",
    '{p} sono {r} centesimi. Calcola {expr}.',
    '{p} is {r} centimes. Work out {expr}.',
    '{p} èn {r} raps. Quinta {expr}.',
  ],
  'village.sit.till-times.feedback.point': [
    'Das ist viel zu viel. Rechne in Rappen und dann zurück in Franken.',
    "C'est beaucoup trop. Calcule en centimes, puis repasse en francs.",
    'È davvero troppo. Calcola in centesimi e poi torna ai franchi.',
    'That is far too much. Work in centimes, then change back to francs.',
    'Quai è bler memia. Quinta en raps e lura puspè en francs.',
  ],
  'village.sit.till-times.feedback.carry': [
    'Die Rappen geben zusammen mehr als 1 Franken. Zähl diese Franken dazu.',
    "Les centimes font plus d'un franc. Ajoute ces francs.",
    'I centesimi fanno più di un franco. Aggiungi quei franchi.',
    'The centimes add up to more than 1 franc. Add those francs.',
    "Ils raps fan ensemen dapli ch'in franc. Agiunscha quels francs.",
  ],
  'village.sit.till-times.feedback.francs-only': [
    'Du hast die Rappen vergessen.',
    'Tu as oublié les centimes.',
    'Hai dimenticato i centesimi.',
    'You forgot the centimes.',
    'Ti has emblidà ils raps.',
  ],
})
