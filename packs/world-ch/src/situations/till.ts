/**
 * The village shop till, year 2: whole francs to 100 (num-add-sub-100). Two
 * prices together, and what is left or the change from a note.
 */
import { E, rat } from '@openmathesis/core'
import {
  distinctBugs,
  localized,
  numberValue,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { defineSituation } from '@openmathesis/world'
import { messages } from '../text.ts'
import { money, moneyInput, n, within } from './shared.ts'

const Q = ' ?'
const C = ' :'
const fr = (t: Toolkit, francs: number) => money(t, francs * 100)

// Two prices to 100 (num.add100.cross) -----------------------------------------------------

type Add100Kind = 'one' | 'two' | 'near'

interface Add100Level extends LevelDef {
  readonly kinds: readonly Add100Kind[]
}

export interface Add100Data {
  readonly kind: Add100Kind
  /** Francs: the poster and the flower. */
  readonly a: number
  readonly b: number
}

/** For 'near': b + k is a whole ten. */
const nearStep = (d: Add100Data) => 10 - (d.b % 10)

export const tillAdd100 = defineSituation<Add100Data, Add100Level>({
  id: 'village.sit.till-add100',
  skill: 'num.add100.cross',
  station: 'village.shop.till',
  interaction: 'pay',
  levels: [
    {
      b: -0.8,
      kinds: ['one'],
      names: localized(
        'Plus eine einstellige Zahl: 38 + 7',
        'Plus un nombre à un chiffre : 38 + 7',
        'Più un numero a una cifra: 38 + 7',
        'Plus a one-digit number: 38 + 7',
        "Plus in dumber d'ina cifra: 38 + 7",
      ),
    },
    {
      b: 0,
      kinds: ['two'],
      names: localized(
        'Plus eine zweistellige Zahl: 38 + 27',
        'Plus un nombre à deux chiffres : 38 + 27',
        'Più un numero a due cifre: 38 + 27',
        'Plus a two-digit number: 38 + 27',
        'Plus in dumber da duas cifras: 38 + 27',
      ),
    },
    {
      b: 0.6,
      kinds: ['near'],
      names: localized(
        'Preise mit 8 oder 9 am Ende',
        'Prix qui finissent par 8 ou 9',
        'Prezzi che finiscono con 8 o 9',
        'Prices ending in 8 or 9',
        'Pretschs che finan cun 8 u 9',
      ),
    },
    {
      b: 1.1,
      kinds: ['one', 'two', 'near'],
      names: localized('Gemischt', 'Mélangé', 'Misto', 'Mixed', 'Maschadà'),
    },
  ],
  generate(level, rng): Add100Data {
    const kind = rng.pick(level.kinds)
    if (kind === 'one') {
      const oa = rng.int(2, 9)
      return { kind, a: 10 * rng.int(1, 8) + oa, b: rng.int(Math.max(2, 11 - oa), 9) }
    }
    if (kind === 'two') {
      const oa = rng.int(2, 9)
      const ta = rng.int(1, 7)
      return { kind, a: 10 * ta + oa, b: 10 * rng.int(1, 8 - ta) + rng.int(11 - oa, 9) }
    }
    const tb = rng.int(0, 6)
    return { kind, a: 10 * rng.int(1, 8 - tb) + rng.int(3, 9), b: 10 * tb + rng.pick([8, 9]) }
  },
  check(d, level) {
    const out: string[] = []
    if (!level.kinds.includes(d.kind)) out.push('kind not in the level')
    if ((d.a % 10) + (d.b % 10) <= 10) out.push('the ones must cross ten')
    if (d.a + d.b > 100) out.push('the sum must be at most 100')
    if (d.kind === 'one') out.push(...within('b', d.b, 2, 9))
    if (d.kind === 'two' && (d.b < 10 || d.a < 10)) out.push('two two-digit prices')
    if (d.kind === 'near' && d.b % 10 < 8) out.push('the second price ends in 8 or 9')
    return out
  },
  answer: (d) => ({ kind: 'number', value: rat(d.a + d.b) }),
  bugs(d) {
    const s = d.a + d.b
    return distinctBugs(numberValue(s), [
      { tag: 'num.add100.cross.ten-not-carried', answer: numberValue(s - 10) },
      { tag: 'num.add100.cross.off-by-one', answer: numberValue(s - 1) },
      d.kind === 'near'
        ? { tag: 'num.add100.cross.compensate-wrong-way', answer: numberValue(s + 2 * nearStep(d)) }
        : undefined,
    ])
  },
  render(d, t) {
    return {
      ...t.say('village.sit.till-add100.prompt', { pa: fr(t, d.a), pb: fr(t, d.b) }),
      input: moneyInput(t),
    }
  },
  explain(d, t): Step[] {
    const s = d.a + d.b
    const total = t.say('village.sit.common.total', {
      eq: E.eq(E.add(n(d.a), n(d.b)), n(s)),
      price: fr(t, s),
    })
    if (d.kind === 'near') {
      const k = nearStep(d)
      const r = d.b + k
      return [
        t.say('village.sit.till-add100.step.near', {
          b: d.b,
          r,
          eq: E.eq(E.add(n(d.a), n(r)), n(d.a + r)),
        }),
        t.say('village.sit.till-add100.step.back', { k, eq: E.eq(E.sub(n(d.a + r), n(k)), n(s)) }),
        total,
      ]
    }
    const steps: Step[] = []
    const tens = d.b - (d.b % 10)
    let x = d.a
    if (tens > 0) {
      steps.push(
        t.say('village.sit.till-add100.step.tens', { eq: E.eq(E.add(n(x), n(tens)), n(x + tens)) }),
      )
      x += tens
    }
    const ones = d.b % 10
    const next = x - (x % 10) + 10
    steps.push(
      t.say('village.sit.till-add100.step.fill', { eq: E.eq(E.add(n(x), n(next - x)), n(next)) }),
      t.say('village.sit.common.add-rest', {
        rest: ones - (next - x),
        eq: E.eq(E.add(n(next), n(ones - (next - x))), n(s)),
      }),
      total,
    )
    return steps
  },
  hints(d, t): Said[] {
    if (d.kind === 'near') {
      const r = d.b + nearStep(d)
      return [
        t.say('village.sit.till-add100.hint.near', { b: d.b, r }),
        t.say('village.sit.common.calc', { expr: E.sub(E.add(n(d.a), n(r)), n(nearStep(d))) }),
      ]
    }
    return [
      t.say(
        d.kind === 'two' ? 'village.sit.till-add100.hint.tens' : 'village.sit.till-add100.hint.ten',
      ),
      t.say('village.sit.common.calc', { expr: E.add(n(d.a), n(d.b)) }),
    ]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.add100.cross.ten-not-carried':
        return t.say('village.sit.till-add100.feedback.carry')
      case 'num.add100.cross.off-by-one':
        return t.say('village.sit.till-add100.feedback.off')
      case 'num.add100.cross.compensate-wrong-way':
        return t.say('village.sit.till-add100.feedback.wrong-way', { k: nearStep(d) })
      default:
        return undefined
    }
  },
})

// What is left, change from a note (num.sub100.cross) --------------------------------------

type Sub100Kind = 'one' | 'two' | 'note' | 'missing'

interface Sub100Level extends LevelDef {
  readonly kind: Sub100Kind
}

export interface Sub100Data {
  readonly kind: Sub100Kind
  /** Francs before (for 'note' and 'missing': the note, 50 or 100). */
  readonly m: number
  /** The price. */
  readonly s: number
}

/** The subtraction the student does: m − s, or m − change for the price. */
const subtrahend = (d: Sub100Data) => (d.kind === 'missing' ? d.m - d.s : d.s)
const sub100Answer = (d: Sub100Data) => (d.kind === 'missing' ? d.s : d.m - d.s)

/** Tens first, then the ones (across the ten when needed). */
function subSteps(t: Toolkit, m: number, sub: number): Step[] {
  const steps: Step[] = []
  const ts = Math.floor(sub / 10) * 10
  const os = sub % 10
  const m1 = m - ts
  if (ts > 0)
    steps.push(t.say('village.sit.till-sub100.step.tens', { eq: E.eq(E.sub(n(m), n(ts)), n(m1)) }))
  const om = m1 % 10
  if (om > 0 && os > om) {
    steps.push(
      t.say('village.sit.till-sub100.step.back', { eq: E.eq(E.sub(n(m1), n(om)), n(m1 - om)) }),
      t.say('village.sit.common.take-rest', {
        rest: os - om,
        eq: E.eq(E.sub(n(m1 - om), n(os - om)), n(m1 - os)),
      }),
    )
  } else if (os > 0) {
    steps.push(
      t.say('village.sit.till-sub100.step.ones', { eq: E.eq(E.sub(n(m1), n(os)), n(m1 - os)) }),
    )
  }
  return steps
}

export const tillSub100 = defineSituation<Sub100Data, Sub100Level>({
  id: 'village.sit.till-sub100',
  skill: 'num.sub100.cross',
  station: 'village.shop.till',
  interaction: 'pay',
  levels: [
    {
      b: -1,
      kind: 'one',
      names: localized(
        'Minus eine einstellige Zahl',
        'Moins un nombre à un chiffre',
        'Meno un numero a una cifra',
        'Minus a one-digit number',
        "Main in dumber d'ina cifra",
      ),
    },
    {
      b: -0.2,
      kind: 'two',
      names: localized(
        'Minus eine zweistellige Zahl',
        'Moins un nombre à deux chiffres',
        'Meno un numero a due cifre',
        'Minus a two-digit number',
        'Main in dumber da duas cifras',
      ),
    },
    {
      b: 0.4,
      kind: 'note',
      names: localized(
        'Rückgeld von einer Note',
        "Rendre la monnaie d'un billet",
        'Il resto di una banconota',
        'Change from a note',
        "Daners enavos d'ina bancnota",
      ),
    },
    {
      b: 1,
      kind: 'missing',
      names: localized(
        'Der Preis fehlt',
        'Le prix manque',
        'Manca il prezzo',
        'The price is missing',
        'Il pretsch manca',
      ),
    },
  ],
  generate(level, rng): Sub100Data {
    const kind = level.kind
    if (kind === 'one') {
      const om = rng.int(1, 8)
      return { kind, m: 10 * rng.int(2, 9) + om, s: rng.int(om + 1, 9) }
    }
    if (kind === 'two') {
      const om = rng.int(1, 8)
      const tm = rng.int(3, 9)
      return { kind, m: 10 * tm + om, s: 10 * rng.int(1, tm - 2) + rng.int(om + 1, 9) }
    }
    const m = rng.pick([50, 100])
    let s = rng.int(11, m - 1)
    if (s % 10 === 0) s += rng.int(1, 9)
    return { kind, m, s }
  },
  check(d, level) {
    const out: string[] = []
    if (d.kind !== level.kind) out.push('kind not in the level')
    if (d.s >= d.m || d.s < 2) out.push('the price must be below the money')
    const x = subtrahend(d)
    if (x % 10 <= d.m % 10) out.push('the ones must cross ten')
    if (d.kind === 'one') out.push(...within('s', d.s, 2, 9))
    if (d.kind === 'two' && d.s < 10) out.push('a two-digit price')
    if ((d.kind === 'note' || d.kind === 'missing') && d.m !== 50 && d.m !== 100)
      out.push('a 50 or 100 note')
    return out
  },
  answer: (d) => ({ kind: 'number', value: rat(sub100Answer(d)) }),
  bugs(d) {
    const x = sub100Answer(d)
    if (d.kind === 'missing') {
      return distinctBugs(numberValue(x), [
        { tag: 'num.sub100.cross.added', answer: numberValue(d.m + (d.m - d.s)) },
        { tag: 'num.sub100.cross.ten-not-reduced', answer: numberValue(x + 10) },
      ])
    }
    const tens = Math.floor(d.m / 10) - Math.floor(d.s / 10)
    return distinctBugs(numberValue(x), [
      {
        tag: 'num.sub100.cross.smaller-from-larger',
        answer: numberValue(10 * tens + (d.s % 10) - (d.m % 10)),
      },
      { tag: 'num.sub100.cross.ten-not-reduced', answer: numberValue(x + 10) },
    ])
  },
  render(d, t) {
    const said =
      d.kind === 'missing'
        ? t.say('village.sit.till-sub100.prompt.missing', { m: d.m, pc: fr(t, d.m - d.s) })
        : d.kind === 'note'
          ? t.say('village.sit.till-sub100.prompt.note', { m: d.m, ps: fr(t, d.s) })
          : t.say('village.sit.till-sub100.prompt', { pm: fr(t, d.m), ps: fr(t, d.s) })
    return { ...said, input: moneyInput(t) }
  },
  explain(d, t): Step[] {
    const x = sub100Answer(d)
    const sub = subtrahend(d)
    const eq = E.eq(E.sub(n(d.m), n(sub)), n(x))
    const last =
      d.kind === 'missing'
        ? t.say('village.sit.till-sub100.step.price', { eq, price: fr(t, x) })
        : d.kind === 'note'
          ? t.say('village.sit.till-sub100.step.change', { eq, price: fr(t, x) })
          : t.say('village.sit.till-sub100.step.left', { eq, price: fr(t, x) })
    const first =
      d.kind === 'missing'
        ? [t.say('village.sit.till-sub100.step.inverse', { expr: E.sub(n(d.m), n(sub)) })]
        : []
    return [...first, ...subSteps(t, d.m, sub), last]
  },
  hints(d, t): Said[] {
    const sub = subtrahend(d)
    const calc = t.say('village.sit.common.calc', { expr: E.sub(n(d.m), n(sub)) })
    if (d.kind === 'note') {
      return [t.say('village.sit.common.count-up', { from: fr(t, d.s), to: fr(t, d.m) }), calc]
    }
    if (d.kind === 'missing') return [t.say('village.sit.till-sub100.hint.inverse'), calc]
    return [
      t.say(
        d.kind === 'one'
          ? 'village.sit.till-sub100.hint.back'
          : 'village.sit.till-sub100.hint.tens',
      ),
      calc,
    ]
  },
  feedback(tag, d, t) {
    const sub = subtrahend(d)
    switch (tag) {
      case 'num.sub100.cross.smaller-from-larger':
        return t.say('village.sit.till-sub100.feedback.smaller', {
          expr: E.sub(n(d.m % 10), n(sub % 10)),
        })
      case 'num.sub100.cross.ten-not-reduced':
        return t.say('village.sit.till-sub100.feedback.ten')
      case 'num.sub100.cross.added':
        return t.say('village.sit.till-sub100.feedback.added', { pm: fr(t, d.m) })
      default:
        return undefined
    }
  },
})

export const TILL_SITUATIONS = [tillAdd100, tillSub100]

export const TILL_MESSAGES = messages({
  'village.sit.till-add100.prompt': [
    'Ein Poster kostet {pa}. Eine Blume kostet {pb}. Wie viel kostet beides?',
    `Un poster coûte {pa}. Une fleur coûte {pb}. Combien coûtent les deux${Q}`,
    'Un poster costa {pa}. Un fiore costa {pb}. Quanto costano insieme?',
    'A poster costs {pa}. A flower costs {pb}. How much are both together?',
    'In poster custa {pa}. Ina flur custa {pb}. Quant custan omadus?',
  ],
  'village.sit.till-add100.step.tens': [
    'Zuerst die Zehner: {eq}.',
    `D'abord les dizaines${C} {eq}.`,
    'Prima le decine: {eq}.',
    'First the tens: {eq}.',
    "L'emprim las dieschinas: {eq}.",
  ],
  'village.sit.till-add100.step.fill': [
    'Bis zum nächsten Zehner: {eq}.',
    `Jusqu'à la dizaine suivante${C} {eq}.`,
    'Fino alla decina successiva: {eq}.',
    'Up to the next ten: {eq}.',
    'Fin la proxima dieschina: {eq}.',
  ],
  'village.sit.till-add100.step.near': [
    '{b} ist fast {r}. Rechne zuerst {eq}.',
    "{b}, c'est presque {r}. Calcule d'abord {eq}.",
    '{b} è quasi {r}. Prima calcola {eq}.',
    '{b} is nearly {r}. First work out {eq}.',
    "{b} è quasi {r}. Quinta l'emprim {eq}.",
  ],
  'village.sit.till-add100.step.back': [
    'Jetzt wieder {k} weg: {eq}.',
    'Puis enlève de nouveau {k}\u00A0: {eq}.',
    'Poi togli di nuovo {k}: {eq}.',
    'Then take {k} away again: {eq}.',
    'Lura prenda puspè {k} davent: {eq}.',
  ],
  'village.sit.till-add100.hint.ten': [
    'Rechne zuerst bis zum nächsten Zehner.',
    "Calcule d'abord jusqu'à la dizaine suivante.",
    'Prima calcola fino alla decina successiva.',
    'First go up to the next ten.',
    "Quinta l'emprim fin la proxima dieschina.",
  ],
  'village.sit.till-add100.hint.tens': [
    'Rechne zuerst die Zehner dazu.',
    "Ajoute d'abord les dizaines.",
    'Prima aggiungi le decine.',
    'Add the tens first.',
    "Agiunscha l'emprim las dieschinas.",
  ],
  'village.sit.till-add100.hint.near': [
    '{b} ist fast {r}.',
    "{b}, c'est presque {r}.",
    '{b} è quasi {r}.',
    '{b} is nearly {r}.',
    '{b} è quasi {r}.',
  ],
  'village.sit.till-add100.feedback.carry': [
    'Du hast einen Zehner mehr. Vergiss ihn nicht.',
    "Tu as une dizaine de plus. Ne l'oublie pas.",
    'Hai una decina in più. Non dimenticarla.',
    "You get one more ten. Don't forget it.",
    "Ti has ina dieschina dapli. N'emblida betg ella.",
  ],
  'village.sit.till-add100.feedback.off': [
    'Fast! Prüfe die Einer noch einmal.',
    'Presque ! Vérifie encore les unités.',
    'Quasi! Controlla di nuovo le unità.',
    'Nearly! Check the ones again.',
    'Prest! Controllescha anc ina giada las unitads.',
  ],
  'village.sit.till-add100.feedback.wrong-way': [
    'Du hast {k} zu viel dazugetan. Nimm {k} wieder weg.',
    'Tu as ajouté {k} de trop. Enlève {k}.',
    'Hai aggiunto {k} di troppo. Togli {k}.',
    'You added {k} too many. Take {k} away again.',
    'Ti has agiuntà {k} memia. Prenda {k} puspè davent.',
  ],

  'village.sit.till-sub100.prompt': [
    'Du hast {pm}. Ein Buch kostet {ps}. Wie viel bleibt dir?',
    `Tu as {pm}. Un livre coûte {ps}. Combien te reste-t-il${Q}`,
    'Hai {pm}. Un libro costa {ps}. Quanto ti rimane?',
    'You have {pm}. A book costs {ps}. How much do you have left?',
    'Ti has {pm}. In cudesch custa {ps}. Quant ta resta?',
  ],
  'village.sit.till-sub100.prompt.note': [
    'Ein Buch kostet {ps}. Du zahlst mit einer {m}-Franken-Note. Wie viel gibt dir Ruedi zurück?',
    `Un livre coûte {ps}. Tu paies avec un billet de {m} francs. Combien Ruedi te rend-il${Q}`,
    'Un libro costa {ps}. Paghi con una banconota da {m} franchi. Quanto ti dà di resto Ruedi?',
    'A book costs {ps}. You pay with a {m}-franc note. How much change does Ruedi give you?',
    'In cudesch custa {ps}. Ti pajas cun ina bancnota da {m} francs. Quant ta dat Ruedi enavos?',
  ],
  'village.sit.till-sub100.prompt.missing': [
    'Du zahlst ein Buch mit einer {m}-Franken-Note. Ruedi gibt dir {pc} zurück. Wie viel kostet das Buch?',
    `Tu paies un livre avec un billet de {m} francs. Ruedi te rend {pc}. Combien coûte le livre${Q}`,
    'Paghi un libro con una banconota da {m} franchi. Ruedi ti dà {pc} di resto. Quanto costa il libro?',
    'You pay for a book with a {m}-franc note. Ruedi gives you {pc} change. How much is the book?',
    'Ti pajas in cudesch cun ina bancnota da {m} francs. Ruedi ta dat {pc} enavos. Quant custa il cudesch?',
  ],
  'village.sit.till-sub100.step.inverse': [
    'Der Preis ist die Note minus das Rückgeld: {expr}.',
    `Le prix, c'est le billet moins la monnaie rendue${C} {expr}.`,
    'Il prezzo è la banconota meno il resto: {expr}.',
    'The price is the note minus the change: {expr}.',
    'Il pretsch è la bancnota main ils daners enavos: {expr}.',
  ],
  'village.sit.till-sub100.step.tens': [
    'Zuerst die Zehner weg: {eq}.',
    `D'abord enlève les dizaines${C} {eq}.`,
    'Prima togli le decine: {eq}.',
    'First take away the tens: {eq}.',
    "Prenda l'emprim davent las dieschinas: {eq}.",
  ],
  'village.sit.till-sub100.step.back': [
    'Zurück bis zum Zehner: {eq}.',
    "Recule jusqu'à la dizaine\u00A0: {eq}.",
    'Torna indietro fino alla decina: {eq}.',
    'Go back to the ten: {eq}.',
    'Turna enavos fin la dieschina: {eq}.',
  ],
  'village.sit.till-sub100.step.ones': [
    'Die Einer weg: {eq}.',
    'Enlève les unités\u00A0: {eq}.',
    'Togli le unità: {eq}.',
    'Take away the ones: {eq}.',
    'Prenda davent las unitads: {eq}.',
  ],
  'village.sit.till-sub100.step.left': [
    '{eq}. Dir bleiben {price}.',
    '{eq}. Il te reste {price}.',
    '{eq}. Ti restano {price}.',
    '{eq}. You have {price} left.',
    '{eq}. Ta restan {price}.',
  ],
  'village.sit.till-sub100.step.change': [
    '{eq}. Du bekommst {price} zurück.',
    '{eq}. On te rend {price}.',
    '{eq}. Ricevi {price} di resto.',
    '{eq}. You get {price} change.',
    '{eq}. Ti survegns {price} enavos.',
  ],
  'village.sit.till-sub100.step.price': [
    '{eq}. Das Buch kostet {price}.',
    '{eq}. Le livre coûte {price}.',
    '{eq}. Il libro costa {price}.',
    '{eq}. The book costs {price}.',
    '{eq}. Il cudesch custa {price}.',
  ],
  'village.sit.till-sub100.hint.tens': [
    'Nimm zuerst die Zehner weg, dann die Einer.',
    "Enlève d'abord les dizaines, puis les unités.",
    'Prima togli le decine, poi le unità.',
    'Take away the tens first, then the ones.',
    "Prenda l'emprim davent las dieschinas, lura las unitads.",
  ],
  'village.sit.till-sub100.hint.back': [
    'Geh zuerst zurück bis zum Zehner.',
    "Recule d'abord jusqu'à la dizaine.",
    'Prima torna indietro fino alla decina.',
    'Go back to the ten first.',
    "Turna l'emprim enavos fin la dieschina.",
  ],
  'village.sit.till-sub100.hint.inverse': [
    'Die Note minus das Rückgeld ist der Preis.',
    "Le billet moins la monnaie rendue, c'est le prix.",
    'La banconota meno il resto è il prezzo.',
    'The note minus the change is the price.',
    'La bancnota main ils daners enavos è il pretsch.',
  ],
  'village.sit.till-sub100.feedback.smaller': [
    'Bei den Einern geht {expr} nicht. Nimm einen Zehner.',
    'Aux unités, {expr} ne va pas. Prends une dizaine.',
    'Nelle unità {expr} non va. Prendi una decina.',
    'In the ones, {expr} does not work. Break a ten.',
    'Tar las unitads na va {expr} betg. Prenda ina dieschina.',
  ],
  'village.sit.till-sub100.feedback.ten': [
    'Du hast einen Zehner geholt. Nimm ihn bei den Zehnern weg.',
    'Tu as pris une dizaine. Enlève-la aussi des dizaines.',
    'Hai preso una decina. Toglila anche dalle decine.',
    'You broke a ten. Take it away from the tens too.',
    'Ti has prendì ina dieschina. Prenda ella era davent da las dieschinas.',
  ],
  'village.sit.till-sub100.feedback.added': [
    'Der Preis ist kleiner als {pm}. Rechne minus.',
    'Le prix est plus petit que {pm}. Fais une soustraction.',
    'Il prezzo è più piccolo di {pm}. Fai una sottrazione.',
    'The price is less than {pm}. Subtract.',
    'Il pretsch è pli pitschen che {pm}. Fa ina subtracziun.',
  ],
})
